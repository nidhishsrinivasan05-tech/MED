"""
=============================================================================
MediRoute77 — Naive Solver (Baseline)
=============================================================================
Implements: Phase 1 (Priority-based greedy assignment) + Phase 2 (Nearest Neighbor)
=============================================================================
"""

from typing import List, Dict, Tuple
from .models import (
    Location, DeliveryPoint, Vehicle, Driver, Route, RouteStop, Solution,
    Priority, ColdChain, road_distance_km, travel_time_minutes
)
from .instance import DEPOT


def is_vehicle_compatible(vehicle: Vehicle, delivery: DeliveryPoint) -> bool:
    return delivery.cold_chain in vehicle.cold_chain_capable


def is_driver_compatible(driver: Driver, vehicle: Vehicle, delivery: DeliveryPoint) -> bool:
    if vehicle.requires_permit_c and not driver.has_permit_c:
        return False
    if delivery.cold_chain != ColdChain.NONE and not driver.has_cold_chain_cert:
        return False
    return True


def can_fit_capacity(vehicle: Vehicle, current_kg: float, current_L: float,
                     delivery: DeliveryPoint) -> bool:
    return (current_kg + delivery.demand_kg <= vehicle.max_payload_kg and
            current_L + delivery.demand_liters <= vehicle.max_volume_liters)


def greedy_assignment(deliveries: List[DeliveryPoint], vehicles: List[Vehicle],
                      drivers: List[Driver]) -> Dict[Tuple[str, str], List[DeliveryPoint]]:
    sorted_deliveries = sorted(deliveries, key=lambda d: (-d.priority.value, d.window_width))

    remaining_kg = {v.id: v.max_payload_kg for v in vehicles}
    remaining_L = {v.id: v.max_volume_liters for v in vehicles}
    assignments: Dict[Tuple[str, str], List[DeliveryPoint]] = {}

    for delivery in sorted_deliveries:
        assigned = False
        for vehicle in vehicles:
            if not is_vehicle_compatible(vehicle, delivery):
                continue
            if not can_fit_capacity(vehicle, vehicle.max_payload_kg - remaining_kg[vehicle.id],
                                    vehicle.max_volume_liters - remaining_L[vehicle.id], delivery):
                continue
            for driver in drivers:
                if not is_driver_compatible(driver, vehicle, delivery):
                    continue
                if driver.shift_end < delivery.window_open:
                    continue
                key = (vehicle.id, driver.id)
                if key not in assignments:
                    assignments[key] = []
                assignments[key].append(delivery)
                remaining_kg[vehicle.id] -= delivery.demand_kg
                remaining_L[vehicle.id] -= delivery.demand_liters
                assigned = True
                break
            if assigned:
                break

    return assignments


def nearest_neighbor_route(depot: Location, deliveries: List[DeliveryPoint],
                           vehicle: Vehicle, driver: Driver) -> Route:
    route = Route(vehicle=vehicle, driver=driver)
    if not deliveries:
        return route

    unvisited = list(deliveries)
    current_location = depot
    current_time = driver.shift_start
    cumulative_distance = 0.0

    while unvisited:
        best_delivery = None
        best_distance = float('inf')

        for delivery in unvisited:
            dist = road_distance_km(current_location, delivery.location)
            if delivery.priority == Priority.URGENT:
                effective_dist = dist * 0.7
            elif delivery.priority == Priority.MEDIUM:
                effective_dist = dist * 0.85
            else:
                effective_dist = dist
            if effective_dist < best_distance:
                best_distance = effective_dist
                best_delivery = delivery

        actual_distance = road_distance_km(current_location, best_delivery.location)
        travel_time = travel_time_minutes(actual_distance, vehicle.avg_speed_kmh)
        arrival_time = current_time + travel_time

        waiting_time = 0
        lateness = 0
        if arrival_time < best_delivery.window_open:
            waiting_time = best_delivery.window_open - arrival_time
            arrival_time = best_delivery.window_open
        elif arrival_time > best_delivery.window_close:
            lateness = arrival_time - best_delivery.window_close

        cumulative_distance += actual_distance
        departure_time = arrival_time + best_delivery.service_time
        stop = RouteStop(delivery=best_delivery, arrival_time=arrival_time,
                         departure_time=departure_time, waiting_time=waiting_time,
                         lateness=lateness, cumulative_distance=cumulative_distance)
        route.stops.append(stop)

        if lateness > 0:
            route.violations.append(
                f"{best_delivery.id}: arrived {lateness} min late "
                f"(at {arrival_time // 60:02d}:{arrival_time % 60:02d}, "
                f"window closes {best_delivery.window_close // 60:02d}:"
                f"{best_delivery.window_close % 60:02d})")

        current_location = best_delivery.location
        current_time = departure_time
        unvisited.remove(best_delivery)

    return_distance = road_distance_km(current_location, depot)
    cumulative_distance += return_distance
    return_time = travel_time_minutes(return_distance, vehicle.avg_speed_kmh)
    current_time += return_time

    route.total_distance = cumulative_distance
    route.total_time = current_time - driver.shift_start
    route.total_cost = cumulative_distance * vehicle.fuel_cost_per_km
    route.total_co2 = cumulative_distance * vehicle.co2_per_km
    route.total_load_kg = sum(s.delivery.demand_kg for s in route.stops)
    route.total_load_liters = sum(s.delivery.demand_liters for s in route.stops)

    if current_time > driver.shift_end:
        route.feasible = False
        route.violations.append(f"Driver {driver.id} overtime")

    return route


def solve_naive(deliveries: List[DeliveryPoint], vehicles: List[Vehicle],
                drivers: List[Driver]) -> Solution:
    print("\n" + "=" * 60)
    print("  NAIVE SOLVER — Greedy Assignment + Nearest Neighbor")
    print("=" * 60)

    print("\n  Phase 1: Priority-based greedy assignment...")
    assignments = greedy_assignment(deliveries, vehicles, drivers)
    print(f"  -> {len(assignments)} routes created")
    for (vid, did), dps in assignments.items():
        print(f"    {vid} + {did}: {[dp.id for dp in dps]}")

    print("\n  Phase 2: Nearest Neighbor route construction...")
    solution = Solution()
    vehicle_map = {v.id: v for v in vehicles}
    driver_map = {d.id: d for d in drivers}

    for (vid, did), assigned_deliveries in assignments.items():
        vehicle = vehicle_map[vid]
        driver = driver_map[did]
        route = nearest_neighbor_route(DEPOT, assigned_deliveries, vehicle, driver)
        solution.routes.append(route)
        solution.total_distance += route.total_distance
        solution.total_cost += route.total_cost
        solution.total_co2 += route.total_co2
        for stop in route.stops:
            if stop.lateness == 0:
                solution.on_time_count += 1
            else:
                solution.late_count += 1

    return solution


def print_solution(solution: Solution, title: str = "SOLUTION") -> None:
    print(f"\n{'=' * 70}")
    print(f"  {title}")
    print(f"{'=' * 70}")

    for i, route in enumerate(solution.routes):
        if not route.stops:
            continue
        print(f"\n  Route {i+1}: {route.vehicle.name} + {route.driver.name}")
        print(f"  Load: {route.total_load_kg:.1f} kg | Dist: {route.total_distance:.1f} km | "
              f"Cost: EUR{route.total_cost:.2f} | CO2: {route.total_co2:.0f}g")
        print(f"  {'Stop':<6} {'Delivery':<22} {'Arrive':>7} {'Depart':>7} {'Late':>5}")
        print(f"  {'─' * 55}")
        for j, stop in enumerate(route.stops):
            arr = f"{stop.arrival_time // 60:02d}:{stop.arrival_time % 60:02d}"
            dep = f"{stop.departure_time // 60:02d}:{stop.departure_time % 60:02d}"
            late_str = f"{stop.lateness}m" if stop.lateness > 0 else "—"
            print(f"  {j+1:<6} {stop.delivery.name:<22} {arr:>7} {dep:>7} {late_str:>5}")
        if route.violations:
            for v in route.violations:
                print(f"  !! {v}")

    print(f"\n  {'─' * 55}")
    print(f"  TOTAL: {solution.total_distance:.1f} km | EUR{solution.total_cost:.2f} | "
          f"{solution.total_co2:.0f}g CO2")
    print(f"  On-time: {solution.on_time_rate*100:.1f}% ({solution.on_time_count}/{solution.on_time_count + solution.late_count})")
    print(f"  Late: {solution.late_count}")

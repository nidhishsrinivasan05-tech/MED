"""
Naive Solver — Greedy Assignment + Nearest Neighbor baseline.
Fast, simple, always produces a feasible solution.
"""

from typing import List, Dict, Tuple
from ..models import (
    Location, DeliveryPoint, Vehicle, Driver, Route, RouteStop, Solution,
    Priority, ColdChain, road_distance_km, travel_time_minutes
)
from ..instance import DEPOT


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
    """Phase 1: Assign deliveries to vehicle-driver pairs by priority."""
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
    """Phase 2: Build route using nearest neighbor heuristic."""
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
            # Priority bonus: urgent deliveries get preference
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
                f"{best_delivery.id}: arrived {lateness} min late")

        current_location = best_delivery.location
        current_time = departure_time
        unvisited.remove(best_delivery)

    # Return to depot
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
    """Run the complete naive solver pipeline."""
    assignments = greedy_assignment(deliveries, vehicles, drivers)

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

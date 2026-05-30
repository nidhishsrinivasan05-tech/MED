"""
=============================================================================
MediRoute77 — Advanced Solver (Genetic Algorithm + Local Search)
=============================================================================
Memetic Algorithm: GA + 2-opt local search for VRP optimization.
=============================================================================
"""

import random
import copy
from typing import List, Tuple, Optional
from .models import (
    Location, DeliveryPoint, Vehicle, Driver, Route, RouteStop, Solution,
    Priority, ColdChain, road_distance_km, travel_time_minutes
)
from .instance import DEPOT
from .naive_solver import is_vehicle_compatible, is_driver_compatible, nearest_neighbor_route

GA_CONFIG = {
    "population_size": 80, "max_generations": 300, "crossover_rate": 0.85,
    "mutation_rate": 0.20, "elite_ratio": 0.05, "tournament_size": 3,
    "local_search_frequency": 10, "stagnation_limit": 40,
}

WEIGHTS = {"cost": 0.35, "time": 0.25, "co2": 0.15, "penalties": 0.20, "balance": 0.05}


class Chromosome:
    def __init__(self, sequence: List[int], splits: List[int]):
        self.sequence = sequence
        self.splits = sorted(splits)
        self.fitness: float = float('inf')
        self.solution: Optional[Solution] = None

    def get_route_groups(self) -> List[List[int]]:
        groups = []
        prev = 0
        for split in self.splits:
            groups.append(self.sequence[prev:split])
            prev = split
        groups.append(self.sequence[prev:])
        return groups

    def copy(self) -> 'Chromosome':
        c = Chromosome(self.sequence.copy(), self.splits.copy())
        c.fitness = self.fitness
        c.solution = self.solution
        return c


def find_best_assignment(deliveries: List[DeliveryPoint], vehicles: List[Vehicle],
                         drivers: List[Driver]) -> Tuple[Optional[Vehicle], Optional[Driver]]:
    total_kg = sum(d.demand_kg for d in deliveries)
    total_L = sum(d.demand_liters for d in deliveries)
    max_cold = max(d.cold_chain for d in deliveries)
    best_vehicle, best_driver, best_score = None, None, float('inf')

    for vehicle in vehicles:
        if total_kg > vehicle.max_payload_kg or total_L > vehicle.max_volume_liters:
            continue
        if max_cold not in vehicle.cold_chain_capable:
            continue
        for driver in drivers:
            if not all(is_driver_compatible(driver, vehicle, d) for d in deliveries):
                continue
            score = vehicle.fuel_cost_per_km * 100 + driver.shift_start * 0.01
            if score < best_score:
                best_score = score
                best_vehicle, best_driver = vehicle, driver

    return best_vehicle, best_driver


def decode_chromosome(chromosome: Chromosome, deliveries: List[DeliveryPoint],
                      vehicles: List[Vehicle], drivers: List[Driver]) -> Solution:
    groups = chromosome.get_route_groups()
    solution = Solution()
    available_vehicles = list(vehicles)
    available_drivers = list(drivers)

    for group_indices in groups:
        if not group_indices:
            continue
        group_deliveries = [deliveries[i] for i in group_indices]
        vehicle, driver = find_best_assignment(group_deliveries, available_vehicles, available_drivers)

        if vehicle is None or driver is None:
            if available_vehicles and available_drivers:
                vehicle = available_vehicles[0]
                driver = available_drivers[0]
            else:
                for dp in group_deliveries:
                    solution.unserved.append(dp.id)
                continue

        route = nearest_neighbor_route(DEPOT, group_deliveries, vehicle, driver)
        solution.routes.append(route)
        if vehicle in available_vehicles:
            available_vehicles.remove(vehicle)
        if driver in available_drivers:
            available_drivers.remove(driver)

    solution.total_distance = sum(r.total_distance for r in solution.routes)
    solution.total_cost = sum(r.total_cost for r in solution.routes)
    solution.total_co2 = sum(r.total_co2 for r in solution.routes)
    solution.on_time_count = sum(1 for r in solution.routes for s in r.stops if s.lateness == 0)
    solution.late_count = sum(1 for r in solution.routes for s in r.stops if s.lateness > 0)
    return solution


def evaluate_fitness(chromosome: Chromosome, deliveries: List[DeliveryPoint],
                     vehicles: List[Vehicle], drivers: List[Driver]) -> float:
    solution = decode_chromosome(chromosome, deliveries, vehicles, drivers)
    chromosome.solution = solution

    penalty = 0.0
    for route in solution.routes:
        if not route.feasible:
            penalty += 500.0
        for stop in route.stops:
            if stop.lateness > 0:
                weight = 10.0 if stop.delivery.priority == Priority.URGENT else 3.0
                penalty += stop.lateness * weight
    penalty += len(solution.unserved) * 1000.0

    norm_cost = solution.total_cost / 200.0
    norm_time = solution.total_distance / 250.0
    norm_co2 = solution.total_co2 / 60000.0
    norm_penalty = penalty / 500.0

    distances = [r.total_distance for r in solution.routes if r.stops]
    if len(distances) > 1:
        mean_dist = sum(distances) / len(distances)
        variance = sum((d - mean_dist) ** 2 for d in distances) / len(distances)
        norm_balance = (variance ** 0.5) / 50.0
    else:
        norm_balance = 0.0

    fitness = (WEIGHTS["cost"] * norm_cost + WEIGHTS["time"] * norm_time +
               WEIGHTS["co2"] * norm_co2 + WEIGHTS["penalties"] * norm_penalty +
               WEIGHTS["balance"] * norm_balance)
    chromosome.fitness = fitness
    return fitness


def tournament_select(population: List[Chromosome], k: int = 3) -> Chromosome:
    candidates = random.sample(population, min(k, len(population)))
    return min(candidates, key=lambda c: c.fitness)


def order_crossover(parent1: Chromosome, parent2: Chromosome) -> Tuple[Chromosome, Chromosome]:
    n = len(parent1.sequence)
    i, j = sorted(random.sample(range(n), 2))

    child1_seq = [None] * n
    child1_seq[i:j+1] = parent1.sequence[i:j+1]
    segment_set = set(child1_seq[i:j+1])
    fill_values = [x for x in parent2.sequence if x not in segment_set]
    fill_idx = 0
    for k in range(n):
        if child1_seq[k] is None:
            child1_seq[k] = fill_values[fill_idx]
            fill_idx += 1

    child2_seq = [None] * n
    child2_seq[i:j+1] = parent2.sequence[i:j+1]
    segment_set = set(child2_seq[i:j+1])
    fill_values = [x for x in parent1.sequence if x not in segment_set]
    fill_idx = 0
    for k in range(n):
        if child2_seq[k] is None:
            child2_seq[k] = fill_values[fill_idx]
            fill_idx += 1

    return Chromosome(child1_seq, parent1.splits.copy()), Chromosome(child2_seq, parent2.splits.copy())


def mutate(chromosome: Chromosome, rate: float = 0.15) -> None:
    if random.random() > rate:
        return
    n = len(chromosome.sequence)
    r = random.random()
    if r < 0.4:
        i, j = random.sample(range(n), 2)
        chromosome.sequence[i], chromosome.sequence[j] = chromosome.sequence[j], chromosome.sequence[i]
    elif r < 0.7:
        i, j = sorted(random.sample(range(n), 2))
        chromosome.sequence[i:j+1] = reversed(chromosome.sequence[i:j+1])
    elif r < 0.9:
        if chromosome.splits:
            idx = random.randint(0, len(chromosome.splits) - 1)
            new_val = chromosome.splits[idx] + random.choice([-1, 1])
            if 1 <= new_val < n:
                chromosome.splits[idx] = new_val
                chromosome.splits = sorted(set(chromosome.splits))
    else:
        i = random.randint(0, n - 1)
        elem = chromosome.sequence.pop(i)
        j = random.randint(0, len(chromosome.sequence))
        chromosome.sequence.insert(j, elem)


def two_opt_improve(route_indices: List[int], deliveries: List[DeliveryPoint]) -> List[int]:
    def route_distance(indices):
        if not indices:
            return 0.0
        total = road_distance_km(DEPOT, deliveries[indices[0]].location)
        for i in range(len(indices) - 1):
            total += road_distance_km(deliveries[indices[i]].location, deliveries[indices[i+1]].location)
        total += road_distance_km(deliveries[indices[-1]].location, DEPOT)
        return total

    if len(route_indices) <= 2:
        return route_indices
    improved = True
    best = route_indices.copy()
    best_dist = route_distance(best)
    while improved:
        improved = False
        for i in range(len(best) - 1):
            for j in range(i + 1, len(best)):
                candidate = best[:i] + list(reversed(best[i:j+1])) + best[j+1:]
                d = route_distance(candidate)
                if d < best_dist - 0.01:
                    best = candidate
                    best_dist = d
                    improved = True
    return best


def apply_local_search(chromosome: Chromosome, deliveries: List[DeliveryPoint]) -> None:
    groups = chromosome.get_route_groups()
    new_sequence = []
    for group in groups:
        if len(group) > 2:
            new_sequence.extend(two_opt_improve(group, deliveries))
        else:
            new_sequence.extend(group)
    chromosome.sequence = new_sequence


def solve_advanced(deliveries: List[DeliveryPoint], vehicles: List[Vehicle],
                   drivers: List[Driver], verbose: bool = True) -> Solution:
    if verbose:
        print("\n" + "=" * 60)
        print("  ADVANCED SOLVER — Genetic Algorithm + 2-opt Local Search")
        print("=" * 60)

    config = GA_CONFIG
    n = len(deliveries)
    random.seed(42)

    population = []
    for _ in range(config["population_size"]):
        seq = list(range(n))
        random.shuffle(seq)
        n_routes = random.randint(2, min(len(vehicles), n // 2))
        splits = sorted(random.sample(range(1, n), n_routes - 1))
        population.append(Chromosome(seq, splits))

    for chromo in population:
        evaluate_fitness(chromo, deliveries, vehicles, drivers)

    best_ever = min(population, key=lambda c: c.fitness)
    initial_fitness = best_ever.fitness
    stagnation = 0

    if verbose:
        print(f"\n  Generation 0: Best fitness = {best_ever.fitness:.4f}")

    for gen in range(1, config["max_generations"] + 1):
        population.sort(key=lambda c: c.fitness)
        elite_count = max(1, int(config["elite_ratio"] * config["population_size"]))
        new_population = [c.copy() for c in population[:elite_count]]

        while len(new_population) < config["population_size"]:
            p1 = tournament_select(population, config["tournament_size"])
            p2 = tournament_select(population, config["tournament_size"])
            if random.random() < config["crossover_rate"]:
                c1, c2 = order_crossover(p1, p2)
            else:
                c1, c2 = p1.copy(), p2.copy()
            mutate(c1, config["mutation_rate"])
            mutate(c2, config["mutation_rate"])
            new_population.append(c1)
            if len(new_population) < config["population_size"]:
                new_population.append(c2)

        population = new_population
        for chromo in population:
            evaluate_fitness(chromo, deliveries, vehicles, drivers)

        if gen % config["local_search_frequency"] == 0:
            population.sort(key=lambda c: c.fitness)
            for chromo in population[:max(1, int(0.10 * len(population)))]:
                apply_local_search(chromo, deliveries)
                evaluate_fitness(chromo, deliveries, vehicles, drivers)

        current_best = min(population, key=lambda c: c.fitness)
        if current_best.fitness < best_ever.fitness:
            best_ever = current_best.copy()
            best_ever.solution = current_best.solution
            stagnation = 0
        else:
            stagnation += 1

        if verbose and gen % 50 == 0:
            print(f"  Generation {gen}: Best fitness = {best_ever.fitness:.4f} (stagnation: {stagnation})")

        if stagnation >= config["stagnation_limit"]:
            if verbose:
                print(f"  -> Converged at generation {gen}")
            break

    apply_local_search(best_ever, deliveries)
    evaluate_fitness(best_ever, deliveries, vehicles, drivers)

    if verbose:
        print(f"\n  Final best fitness: {best_ever.fitness:.4f}")
        improvement = (initial_fitness - best_ever.fitness) / initial_fitness * 100
        print(f"  Improvement from initial: {improvement:.1f}%")

    return best_ever.solution

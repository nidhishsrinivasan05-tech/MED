"""
=============================================================================
MediRoute77 — Main Execution Script
=============================================================================
Runs both solvers and compares results.
Usage: python -m src.main
=============================================================================
"""

import time
from .instance import build_delivery_points, build_vehicles, build_drivers
from .naive_solver import solve_naive, print_solution
from .advanced_solver import solve_advanced


def main():
    print("\n" + "=" * 70)
    print("  MediRoute77 — Medical Delivery Route Optimizer")
    print("  EPITA RLA Project — Prototype Demonstration")
    print("=" * 70)

    deliveries = build_delivery_points()
    vehicles = build_vehicles()
    drivers = build_drivers()

    print(f"\n  {len(deliveries)} delivery points | {len(vehicles)} vehicles | {len(drivers)} drivers")
    print(f"  Total demand: {sum(d.demand_kg for d in deliveries):.1f} kg / "
          f"{sum(d.demand_liters for d in deliveries):.1f} L")

    # Naive
    t0 = time.time()
    naive_solution = solve_naive(deliveries, vehicles, drivers)
    t_naive = time.time() - t0
    print_solution(naive_solution, "NAIVE SOLUTION (Greedy + Nearest Neighbor)")
    print(f"\n  Solve time: {t_naive*1000:.1f} ms")

    # Advanced
    print("\n" + "-" * 70)
    t0 = time.time()
    advanced_solution = solve_advanced(deliveries, vehicles, drivers)
    t_advanced = time.time() - t0
    print_solution(advanced_solution, "ADVANCED SOLUTION (GA + 2-opt)")
    print(f"\n  Solve time: {t_advanced*1000:.1f} ms ({t_advanced:.2f}s)")

    # Comparison
    print("\n" + "=" * 70)
    print("  COMPARISON")
    print("=" * 70)
    metrics = [
        ("Distance (km)", naive_solution.total_distance, advanced_solution.total_distance),
        ("Cost (EUR)", naive_solution.total_cost, advanced_solution.total_cost),
        ("CO2 (kg)", naive_solution.total_co2/1000, advanced_solution.total_co2/1000),
        ("On-time (%)", naive_solution.on_time_rate*100, advanced_solution.on_time_rate*100),
        ("Late deliveries", naive_solution.late_count, advanced_solution.late_count),
    ]
    print(f"  {'Metric':<20} {'Naive':>10} {'Advanced':>10} {'Change':>10}")
    print(f"  {'-'*55}")
    for name, n_val, a_val in metrics:
        if n_val != 0:
            pct = (a_val - n_val) / abs(n_val) * 100
            change = f"{pct:+.1f}%"
        else:
            change = "N/A"
        print(f"  {name:<20} {n_val:>10.1f} {a_val:>10.1f} {change:>10}")

    print(f"\n  VERDICT: Advanced solver achieves "
          f"{(naive_solution.total_distance - advanced_solution.total_distance)/naive_solution.total_distance*100:.1f}% "
          f"distance reduction and "
          f"{advanced_solution.on_time_rate*100:.0f}% on-time delivery.")
    print("=" * 70)


if __name__ == "__main__":
    main()

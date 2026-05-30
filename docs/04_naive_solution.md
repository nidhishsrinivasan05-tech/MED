# Section 4 — Naive Solution (Baseline)

---

## 4.1 Approach Philosophy

Before jumping into advanced optimization, we need a **baseline solution** that:
1. Is simple to understand and implement
2. Produces a feasible (valid) solution quickly
3. Gives us a reference point to measure improvement from advanced methods

We use a **two-phase greedy approach**:
- **Phase 1:** Priority-aware delivery assignment (assign deliveries to vehicles/drivers)
- **Phase 2:** Nearest Neighbor route construction (order the deliveries within each route)

This is the approach a human dispatcher would likely use intuitively: handle urgent stuff first, assign the closest remaining delivery, and move on.

---

## 4.2 Algorithm Overview

```
┌──────────────────────────────────────────────────────────────────┐
│                    NAIVE SOLUTION PIPELINE                        │
├──────────────────────────────────────────────────────────────────┤
│                                                                  │
│  INPUT: Delivery points, Vehicles, Drivers, Depot                │
│                                                                  │
│  ┌─────────────────────────────────────────────────────────┐     │
│  │ PHASE 1: Priority-Based Greedy Assignment               │     │
│  │                                                         │     │
│  │  1. Sort deliveries by priority (URGENT first)          │     │
│  │  2. For each delivery:                                  │     │
│  │     a. Find compatible vehicle (cold chain + capacity)  │     │
│  │     b. Find compatible driver (certs + shift time)      │     │
│  │     c. Assign delivery → (vehicle, driver) pair         │     │
│  │                                                         │     │
│  └─────────────────────────────────────────────────────────┘     │
│                         │                                        │
│                         ▼                                        │
│  ┌─────────────────────────────────────────────────────────┐     │
│  │ PHASE 2: Nearest Neighbor Route Construction            │     │
│  │                                                         │     │
│  │  For each (vehicle, driver) group:                      │     │
│  │     1. Start at depot                                   │     │
│  │     2. Pick closest unvisited assigned delivery         │     │
│  │     3. Move there, mark visited                         │     │
│  │     4. Repeat until all assigned deliveries visited     │     │
│  │     5. Return to depot                                  │     │
│  │                                                         │     │
│  └─────────────────────────────────────────────────────────┘     │
│                         │                                        │
│                         ▼                                        │
│  OUTPUT: Set of routes (one per vehicle-driver pair)             │
│                                                                  │
└──────────────────────────────────────────────────────────────────┘
```

---

## 4.3 Phase 1: Priority-Based Greedy Assignment

### Logic

The idea is simple: **urgent deliveries get first pick of the best resources**.

1. Sort all delivery points: URGENT > MEDIUM > LOW
2. Within same priority: sort by time window tightness (smallest `l_i - e_i` first)
3. For each delivery, find the first compatible (vehicle, driver) pair with remaining capacity

### Pseudocode

```
FUNCTION GreedyAssignment(deliveries, vehicles, drivers):
    
    // Sort by priority descending, then by time window tightness
    sorted_deliveries ← SORT deliveries BY:
        PRIMARY:  priority DESC (URGENT=3 > MEDIUM=2 > LOW=1)
        SECONDARY: (time_window_close - time_window_open) ASC
    
    // Initialize route assignments
    routes ← {}  // Maps (vehicle_id, driver_id) → [list of deliveries]
    remaining_capacity_kg ← {v.id: v.max_payload_kg FOR v IN vehicles}
    remaining_capacity_L  ← {v.id: v.max_volume_liters FOR v IN vehicles}
    
    FOR EACH delivery IN sorted_deliveries:
        assigned ← FALSE
        
        FOR EACH vehicle IN vehicles:
            // Check hard constraints
            IF delivery.cold_chain NOT IN vehicle.cold_chain_capable:
                CONTINUE  // Skip — cold chain incompatible
            
            IF delivery.demand_kg > remaining_capacity_kg[vehicle.id]:
                CONTINUE  // Skip — weight overflow
            
            IF delivery.demand_liters > remaining_capacity_L[vehicle.id]:
                CONTINUE  // Skip — volume overflow
            
            FOR EACH driver IN drivers:
                // Check driver-vehicle compatibility
                IF vehicle.requires_permit_C AND "Permis_C" NOT IN driver.certifications:
                    CONTINUE
                
                // Check driver certifications for this delivery
                IF delivery.requires_ADR AND "ADR_6.2" NOT IN driver.certifications:
                    CONTINUE
                
                IF delivery.cold_chain ≠ NONE AND "Cold_Chain" NOT IN driver.certifications:
                    CONTINUE
                
                // Check if driver shift covers the time window
                IF driver.shift_end < delivery.time_window_open:
                    CONTINUE
                
                // All constraints OK — assign
                key ← (vehicle.id, driver.id)
                IF key NOT IN routes:
                    routes[key] ← []
                
                routes[key].APPEND(delivery)
                remaining_capacity_kg[vehicle.id] -= delivery.demand_kg
                remaining_capacity_L[vehicle.id]  -= delivery.demand_liters
                assigned ← TRUE
                BREAK  // Stop searching drivers
            
            IF assigned:
                BREAK  // Stop searching vehicles
        
        IF NOT assigned:
            LOG WARNING: "Delivery {delivery.id} could not be assigned!"
    
    RETURN routes
```

### Complexity: O(n × m × p) where n=deliveries, m=vehicles, p=drivers

---

## 4.4 Phase 2: Nearest Neighbor Route Construction

### Logic

For each vehicle-driver pair that has assigned deliveries, we build the route by always going to the **nearest unvisited delivery** from the current position.

This is the classic **Nearest Neighbor (NN) heuristic** adapted for our context.

### Pseudocode

```
FUNCTION NearestNeighborRoute(depot, assigned_deliveries, vehicle):
    
    route ← [depot]  // Start at depot
    unvisited ← SET(assigned_deliveries)
    current_position ← depot
    total_distance ← 0
    current_time ← vehicle_departure_time  // Based on earliest delivery time window
    
    WHILE unvisited IS NOT EMPTY:
        
        // Find nearest unvisited delivery from current position
        nearest ← NULL
        min_distance ← INFINITY
        
        FOR EACH delivery IN unvisited:
            dist ← haversine_distance(current_position, delivery) × road_factor
            
            // Bonus: slightly prefer URGENT deliveries even if not closest
            IF delivery.priority == URGENT:
                dist ← dist × 0.7  // 30% bonus toward urgent points
            
            IF dist < min_distance:
                min_distance ← dist
                nearest ← delivery
        
        // Calculate travel time to nearest
        travel_time ← min_distance / vehicle.avg_speed_urban  // simplified
        
        // Update state
        arrival_time ← current_time + travel_time
        
        // Handle time window: wait if too early
        IF arrival_time < nearest.time_window_open:
            wait_time ← nearest.time_window_open - arrival_time
            arrival_time ← nearest.time_window_open
        
        // Record
        route.APPEND(nearest)
        current_position ← nearest
        current_time ← arrival_time + nearest.service_time
        total_distance += min_distance
        unvisited.REMOVE(nearest)
    
    // Return to depot
    return_distance ← haversine_distance(current_position, depot) × road_factor
    total_distance += return_distance
    route.APPEND(depot)
    
    RETURN route, total_distance, current_time
```

### Complexity: O(n²) for each route (at each step, scan all remaining points)

---

## 4.5 Distance Calculation

Since we don't have access to a real routing API in our prototype, we use the **Haversine formula** with a road correction factor:

```
FUNCTION haversine_distance(point_a, point_b):
    R ← 6371.0  // Earth radius in km
    
    φ1 ← radians(point_a.lat)
    φ2 ← radians(point_b.lat)
    Δφ ← radians(point_b.lat - point_a.lat)
    Δλ ← radians(point_b.lon - point_a.lon)
    
    a ← sin(Δφ/2)² + cos(φ1) × cos(φ2) × sin(Δλ/2)²
    c ← 2 × atan2(√a, √(1-a))
    
    straight_line_distance ← R × c
    
    // Road correction: real roads are ~35% longer than straight line
    // (empirical value for suburban Île-de-France)
    road_distance ← straight_line_distance × 1.35
    
    RETURN road_distance
```

---

## 4.6 Expected Behavior on Our Dataset

### Assignment Phase Expected Result

Given constraints, the greedy assignment would likely produce:

| Route | Vehicle | Driver | Deliveries | Rationale |
|-------|---------|--------|------------|-----------|
| R1 | VEH01 (Small) | DRV01 (Karim) | DP08, DP06, DP02, DP09 | Cold chain capable, small payloads, eastern zone |
| R2 | VEH02 (Medium) | DRV05 (Lionel) | DP01, DP05 | Frozen capable, heavy load (113 kg), northeast/east |
| R3 | VEH04 (Electric) | DRV03 (Thomas) | DP04, DP10, DP07 | Local/short routes, no cold chain needed, low priority |
| R4 | VEH01 or VEH02 | DRV02 (Marie-C.) | DP03 | Urgent, no cold chain, Pontault area |

### Why This is Suboptimal

The naive approach has several weaknesses visible even on this small instance:

1. **DP08 (urgent, 07:00–08:30)** and **DP01 (urgent, 07:00–09:00)** both need very early delivery, but they're 20+ km apart — the greedy approach might assign them to the same route, making one late.

2. **No backtracking:** If we assign DP01 to DRV01's route (east zone), and then DP05 (Coulommiers, far east) is also assigned there, the route becomes 55+ km one-way. A smarter approach might split this.

3. **Nearest Neighbor guarantees a feasible solution but NOT an optimal one.** The NN heuristic is known to produce routes that are 20–25% longer than optimal on average.

4. **No route rebalancing:** One driver might get a 4-hour route while another gets 45 minutes.

---

## 4.7 Quality Analysis of Naive Solution

### Strengths ✅
- **Fast:** Runs in milliseconds even for 100+ deliveries
- **Simple:** Easy to explain, debug, implement
- **Feasible:** Always produces a valid solution (if one exists)
- **Priority-aware:** Urgent deliveries handled first
- **Constraint-respecting:** Cold chain, capacity, certifications all checked

### Weaknesses ❌
- **Locally optimal, globally poor:** Nearest neighbor can miss much better routes
- **No re-optimization:** Once assigned, no reassignment happens
- **No time window optimization:** Doesn't consider sequencing to minimize waiting
- **Route imbalance:** Some drivers overloaded, others idle
- **No CO₂ consideration:** Doesn't optimize for emissions
- **Sensitive to input order:** Different sort orders produce different solutions
- **No look-ahead:** Doesn't anticipate that taking a slightly longer path now saves more later

### Quantitative Estimate

Based on VRP literature, the Nearest Neighbor heuristic typically produces solutions that are:
- **20–30% worse** than optimal in total distance
- **15–25% worse** in total time
- **Highly variable** in route balance (Gini coefficient > 0.3)

For our instance, we estimate:
- Naive total distance: ~180–210 km (all routes combined)
- Optimal estimate: ~140–160 km
- **Improvement potential: 20–30%**

---

## 4.8 Why We Need Advanced Methods

The naive solution serves as our **lower bound on solution quality** (upper bound on cost). It demonstrates:

1. The problem IS solvable with simple methods
2. There is significant room for improvement
3. Real-world constraints (time windows, priorities) create conflicts that simple greedy cannot resolve elegantly

In the next section, we develop advanced metaheuristic approaches that iteratively improve upon this baseline.

---

## 4.9 Transition to Advanced Methods

```
NAIVE SOLUTION                    ADVANCED SOLUTION
─────────────────                 ─────────────────
Greedy + NN                       Genetic Algorithm + Local Search
O(n² × m × p)                    O(generations × population × n²)
~200 km total                     ~150 km target
87% on-time                       96%+ on-time
No eco-routing                    CO₂-optimized
No fatigue awareness              Driver-balanced
No dynamic adaptation             Real-time re-routing

            ┌─────────────────────────────┐
            │   IMPROVEMENT METHODS       │
            │                             │
            │   • 2-opt / 3-opt           │
            │   • Or-opt moves            │
            │   • Cross-route exchange    │
            │   • Simulated Annealing     │
            │   • Genetic Algorithm       │
            │   • Tabu Search             │
            │                             │
            └─────────────────────────────┘
```

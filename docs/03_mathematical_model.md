# Section 3 — Mathematical Problem Modeling

---

## 3.1 Problem Classification

Our delivery optimization problem is formally classified as:

> **HC-VRPTW-MF: Heterogeneous Capacitated Vehicle Routing Problem with Time Windows and Mixed Fleet**

Extended with:
- **Priority classes** (multi-level urgency)
- **Cold chain compartment constraints**
- **Driver certification matching**
- **Multi-objective optimization** (cost, time, CO₂, reliability)
- **Fatigue-aware scheduling**

This places our problem in the class of **NP-hard** combinatorial optimization problems. For n delivery points, k vehicles, and d drivers, the solution space grows as O(n! × k^n × d^k), making exact resolution intractable for large instances.

---

## 3.2 Sets and Indices

| Symbol | Definition | Domain |
|--------|-----------|--------|
| N | Set of delivery points (customers) | {1, 2, ..., n} where n = 10 |
| N⁺ | N ∪ {0, n+1} — includes depot start (0) and depot end (n+1) | {0, 1, ..., n, n+1} |
| K | Set of vehicles | {1, 2, ..., m} where m = 4 |
| D | Set of drivers | {1, 2, ..., p} where p = 5 |
| P | Set of priority levels | {LOW=1, MEDIUM=2, URGENT=3} |
| C | Set of cold chain levels | {NONE, COOL, FROZEN} |
| A | Set of arcs (i,j) where i,j ∈ N⁺, i ≠ j | Complete directed graph |

---

## 3.3 Parameters (Input Data)

### 3.3.1 Distance and Time Parameters

| Symbol | Definition | Unit |
|--------|-----------|------|
| d_ij | Distance from node i to node j | km |
| t_ij^k | Travel time from i to j using vehicle k | minutes |
| s_i | Service time at delivery point i | minutes |
| v_k^urban | Average speed of vehicle k in urban zones | km/h |
| v_k^rural | Average speed of vehicle k in rural zones | km/h |
| α_ij | Road type coefficient for arc (i,j): 1.0=urban, 0.7=rural, 0.5=highway | — |

### 3.3.2 Capacity Parameters

| Symbol | Definition | Unit |
|--------|-----------|------|
| Q_k^w | Maximum weight capacity of vehicle k | kg |
| Q_k^v | Maximum volume capacity of vehicle k | liters |
| q_i^w | Weight demand at point i | kg |
| q_i^v | Volume demand at point i | liters |

### 3.3.3 Time Window Parameters

| Symbol | Definition | Unit |
|--------|-----------|------|
| [e_i, l_i] | Time window for delivery point i: earliest (e_i), latest (l_i) | minutes from 00:00 |
| [E_d, L_d] | Working shift for driver d: start (E_d), end (L_d) | minutes from 00:00 |
| T_d^max | Maximum driving duration for driver d per day | minutes |
| B | Mandatory break duration (EU regulation) | 45 minutes |
| T^cont | Maximum continuous driving before break | 270 minutes (4.5h) |

### 3.3.4 Cold Chain and Certification

| Symbol | Definition |
|--------|-----------|
| CC_i | Cold chain level required at delivery point i ∈ C |
| CC_k | Set of cold chain levels supported by vehicle k ⊆ C |
| CERT_d | Set of certifications held by driver d |
| CERT_i^req | Set of certifications required to deliver to point i |

### 3.3.5 Cost Parameters

| Symbol | Definition | Unit |
|--------|-----------|------|
| c_k^fuel | Fuel/energy cost per km for vehicle k | €/km |
| c_k^maint | Maintenance cost per km for vehicle k | €/km |
| c_d^hour | Hourly labor cost for driver d | €/h |
| c^penalty_i | Penalty cost for late delivery at point i (per minute) | €/min |
| c^miss_i | Penalty for completely missing delivery at point i | € |
| ε_k | CO₂ emission rate of vehicle k | gCO₂/km |

---

## 3.4 Decision Variables

### 3.4.1 Primary Routing Variables

| Variable | Definition | Domain |
|----------|-----------|--------|
| x_ij^kd | = 1 if vehicle k driven by driver d traverses arc (i,j) | {0, 1} |
| y_i^kd | = 1 if delivery point i is served by vehicle k driven by driver d | {0, 1} |

### 3.4.2 Time Variables

| Variable | Definition | Domain |
|----------|-----------|--------|
| τ_i^kd | Arrival time at node i on route of vehicle k with driver d | ℝ⁺ (minutes) |
| w_i | Waiting time at node i (if arrival before time window opens) | ℝ⁺ |
| δ_i | Lateness at node i (if arrival after time window closes) | ℝ⁺ |

### 3.4.3 Auxiliary Variables

| Variable | Definition | Domain |
|----------|-----------|--------|
| L_k^w | Current load (weight) on vehicle k after serving a subset | ℝ⁺ |
| L_k^v | Current load (volume) on vehicle k after serving a subset | ℝ⁺ |
| F_d | Total fatigue score for driver d at end of route | [0, 1] |
| u_i | Order variable for subtour elimination (MTZ formulation) | ℝ⁺ |

---

## 3.5 Objective Functions (Multi-Objective)

We define a **weighted sum** of multiple objectives:

```
minimize Z = λ₁·Z_cost + λ₂·Z_time + λ₃·Z_emissions + λ₄·Z_penalties + λ₅·Z_fatigue
```

Where the weights satisfy: λ₁ + λ₂ + λ₃ + λ₄ + λ₅ = 1

### 3.5.1 Objective 1: Minimize Total Operational Cost

```
Z_cost = Σ_k Σ_d Σ_(i,j)∈A  x_ij^kd · d_ij · (c_k^fuel + c_k^maint)
       + Σ_d c_d^hour · (Finish_d - Start_d) / 60
```

### 3.5.2 Objective 2: Minimize Total Delivery Time (Makespan)

```
Z_time = max_d { τ_{n+1}^kd - E_d }    (minimize the latest route completion)
```

Alternatively, minimize total travel time:
```
Z_time = Σ_k Σ_d Σ_(i,j)∈A  x_ij^kd · t_ij^k
```

### 3.5.3 Objective 3: Minimize CO₂ Emissions

```
Z_emissions = Σ_k Σ_d Σ_(i,j)∈A  x_ij^kd · d_ij · ε_k
```

### 3.5.4 Objective 4: Minimize Delivery Failures / Penalties

```
Z_penalties = Σ_i∈N  c^penalty_i · δ_i · priority_weight(p_i)
            + Σ_i∈N  c^miss_i · (1 - Σ_k Σ_d y_i^kd)
```

Where `priority_weight(p)` = {1 if LOW, 3 if MEDIUM, 10 if URGENT}

### 3.5.5 Objective 5: Minimize Driver Fatigue Imbalance

```
Z_fatigue = Σ_d  F_d²     (penalizes high and unbalanced fatigue)
```

Where:
```
F_d = (total_driving_time_d / T_d^max) + route_complexity_factor_d
```

---

## 3.6 Constraints

### ═══════════════════════════════════════════
### HARD CONSTRAINTS (Must be satisfied — infeasible otherwise)
### ═══════════════════════════════════════════

#### HC1: Every delivery point must be visited exactly once

```
∀ i ∈ N:  Σ_k Σ_d  y_i^kd = 1
```

#### HC2: Flow conservation (route continuity)

```
∀ i ∈ N, ∀ k ∈ K, ∀ d ∈ D:
    Σ_j  x_ij^kd = Σ_j  x_ji^kd = y_i^kd
```

#### HC3: Vehicle starts and ends at depot

```
∀ k ∈ K, ∀ d ∈ D:
    Σ_j∈N  x_{0,j}^kd = Σ_i∈N  x_{i,n+1}^kd ≤ 1
```

(Each vehicle-driver pair makes at most one route starting and ending at depot)

#### HC4: Weight capacity constraint

```
∀ k ∈ K, ∀ d ∈ D:
    Σ_i∈N  q_i^w · y_i^kd  ≤  Q_k^w
```

#### HC5: Volume capacity constraint

```
∀ k ∈ K, ∀ d ∈ D:
    Σ_i∈N  q_i^v · y_i^kd  ≤  Q_k^v
```

#### HC6: Time window — hard upper bound for URGENT deliveries

```
∀ i ∈ N where p_i = URGENT:
    τ_i^kd ≤ l_i    (no lateness allowed)
```

#### HC7: Cold chain compatibility

```
∀ i ∈ N, ∀ k ∈ K, ∀ d ∈ D:
    y_i^kd = 1  ⟹  CC_i ∈ CC_k
```

(A delivery can only be assigned to a vehicle that supports its cold chain requirements)

#### HC8: Driver certification matching

```
∀ i ∈ N, ∀ d ∈ D:
    y_i^kd = 1  ⟹  CERT_i^req ⊆ CERT_d
```

#### HC9: Driver-vehicle compatibility (Permis C for large truck)

```
∀ d ∈ D, ∀ k ∈ K:
    (vehicle k = VEH03)  ∧  (x route uses k with d)  ⟹  "Permis_C" ∈ CERT_d
```

#### HC10: Maximum driving time per day

```
∀ d ∈ D:
    Σ_k Σ_(i,j)∈A  x_ij^kd · t_ij^k  ≤  T_d^max
```

#### HC11: Working hours (shift boundary)

```
∀ d ∈ D:
    τ_0 ≥ E_d    (cannot start before shift)
    τ_{n+1} ≤ L_d    (must return before shift ends)
```

#### HC12: One driver per vehicle

```
∀ k ∈ K:
    Σ_d  (Σ_j x_{0,j}^kd) ≤ 1
```

#### HC13: Subtour elimination (Miller-Tucker-Zemlin)

```
∀ i,j ∈ N, i≠j, ∀ k ∈ K, ∀ d ∈ D:
    u_i - u_j + n · x_ij^kd ≤ n - 1
```

#### HC14: ZFE compliance (if route passes through Paris zone)

```
∀ k ∈ K, ∀ (i,j) ∈ A_ZFE:
    x_ij^kd = 1  ⟹  vehicle k is ZFE-compliant
```

---

### ═══════════════════════════════════════════
### SOFT CONSTRAINTS (Desirable — violations penalized in objective)
### ═══════════════════════════════════════════

#### SC1: Time window — soft for MEDIUM and LOW priority

```
∀ i ∈ N where p_i ∈ {LOW, MEDIUM}:
    δ_i = max(0, τ_i^kd - l_i)     (lateness, penalized in Z_penalties)
```

#### SC2: Driver zone preference

```
Prefer assigning driver d to delivery points within d's preferred zones.
Violation: +α penalty for each delivery outside preferred zone.
```

#### SC3: Route balancing (equity)

```
Minimize variance of route durations across drivers:
    min  Var({route_time_d : d ∈ D})
```

#### SC4: Continuous driving limit (EU break rule)

```
If continuous driving > 270 min:
    Insert 45-min break (soft — we penalize rather than hard-block)
```

#### SC5: Electric vehicle range constraint

```
For VEH04:
    Total route distance ≤ 275 km × safety_factor (0.85)
    ≈ 234 km effective maximum
```

#### SC6: Minimize empty return distance

```
Penalize routes where (return-to-depot distance) > (average inter-delivery distance)
```

#### SC7: Time consistency for regular customers

```
For recurring deliveries (EHPAD, pharmacies):
    |τ_i^today - τ_i^historical_avg| ≤ 30 min (soft preference)
```

---

## 3.7 Time Propagation (Scheduling)

The arrival time at each node propagates as:

```
τ_j^kd = max(e_j,  τ_i^kd + s_i + t_ij^k)  ·  x_ij^kd

where:
    τ_i^kd = arrival time at i
    s_i    = service time at i
    t_ij^k = travel time from i to j with vehicle k
    e_j    = earliest time at j (wait if too early)
```

Waiting time:
```
w_j = max(0, e_j - (τ_i^kd + s_i + t_ij^k))
```

---

## 3.8 Travel Time Calculation

Travel time depends on vehicle type and road characteristics:

```
t_ij^k = d_ij / v_eff(k, road_type_ij)

where v_eff(k, type) =  α_ij · v_k^urban + (1-α_ij) · v_k^rural
```

For our simulation, we use the **Haversine** distance with a **road correction factor** β = 1.35:

```
d_ij = β · haversine(lat_i, lon_i, lat_j, lon_j)
```

This accounts for the fact that roads are not straight lines (empirical factor for suburban France).

---

## 3.9 Complete Formulation Summary

```
═══════════════════════════════════════════════════════════
MINIMIZE:
    Z = 0.35·Z_cost + 0.25·Z_time + 0.15·Z_emissions + 0.20·Z_penalties + 0.05·Z_fatigue

SUBJECT TO:
    HC1:  Visit every node exactly once
    HC2:  Flow conservation on each route
    HC3:  Routes start/end at depot
    HC4:  Weight capacity per vehicle
    HC5:  Volume capacity per vehicle
    HC6:  Hard time windows for URGENT
    HC7:  Cold chain compatibility
    HC8:  Driver certification matching
    HC9:  Driver-vehicle compatibility
    HC10: Max daily driving time
    HC11: Shift boundaries
    HC12: One driver per vehicle
    HC13: No subtours (MTZ)
    HC14: ZFE compliance

SOFT CONSTRAINTS (penalized):
    SC1:  Lateness for non-urgent (in Z_penalties)
    SC2:  Zone preference (in Z_cost)
    SC3:  Route balancing (in Z_fatigue)
    SC4:  Mandatory breaks (in Z_fatigue)
    SC5:  EV range (in Z_cost)
    SC6:  Empty return minimization (in Z_cost)
    SC7:  Time consistency (in Z_penalties)
═══════════════════════════════════════════════════════════
```

---

## 3.10 Problem Complexity & Scalability

### Theoretical Complexity

| Metric | Value for our instance | Growth rate |
|--------|----------------------|-------------|
| Decision variables (binary) | n×n×m×p = 10×10×4×5 = 2,000 | O(n²·m·p) |
| Continuous variables | ~100 (times, loads, fatigue) | O(n·m·p) |
| Constraints | ~500 | O(n²·m·p) |
| Solution space | ~10^13 feasible routes | Factorial |

### Scalability Analysis

| Instance Size | Exact (MILP) | Heuristic | Metaheuristic |
|---------------|--------------|-----------|---------------|
| 10 deliveries | ✅ Feasible (< 1 min) | ✅ Instant | ✅ Instant |
| 50 deliveries | ⚠️ Slow (10–30 min) | ✅ Fast (< 5 s) | ✅ Good (< 30 s) |
| 200 deliveries | ❌ Intractable | ✅ Feasible (< 30 s) | ✅ Good (< 5 min) |
| 1000 deliveries | ❌ Impossible | ⚠️ Approximate | ⚠️ Requires decomposition |

### For MediRoute77's Scale:
- **Daily:** 30–60 deliveries → metaheuristic approach recommended
- **Real-time adjustments:** Must solve in < 30 seconds → greedy + local search
- **Strategic planning:** Can tolerate longer solve times → genetic algorithms / simulated annealing

---

## 3.11 Key Assumptions

1. **Deterministic travel times:** We assume fixed speed profiles; in reality, traffic varies
2. **Single depot:** All vehicles start and return to same depot
3. **No split deliveries:** Each delivery point is served by exactly one vehicle
4. **Static demand:** All demands known at start of day (no dynamic arrivals during routing)
5. **Euclidean approximation:** Haversine + correction factor instead of real road network
6. **No inter-vehicle transfers:** A package cannot be relayed between vehicles
7. **Homogeneous fuel cost:** Diesel price assumed constant across all stations
8. **No traffic modeling:** Speeds are averages; no peak-hour congestion modeled

These assumptions are relaxed progressively in Sections 5 (Advanced) and 6 (Innovative Features).

---

## 3.12 Comparison with Standard VRP Variants

| Variant | Standard CVRP | Our Model (HC-VRPTW-MF) |
|---------|---------------|--------------------------|
| Capacity | Single dimension | Two dimensions (weight + volume) |
| Time windows | No | Yes, with hard/soft distinction |
| Fleet | Homogeneous | Heterogeneous (4 types) |
| Objectives | Single (cost) | Multi-objective (5 criteria) |
| Drivers | Implicit | Explicit with certifications |
| Cold chain | No | Yes, compatibility matrix |
| Priority | No | 3 levels with different penalties |
| ZFE zones | No | Yes (geo-restricted vehicles) |
| Fatigue | No | Yes (EU WTD compliant) |
| Eco-routing | No | Yes (CO₂ objective) |

**Conclusion:** Our model extends the classical CVRPTW significantly, making it more realistic but also harder to solve. The multi-objective nature means there is no single optimal solution — instead, we seek **Pareto-efficient** solutions and let the dispatcher choose based on operational priorities.

# Section 5 — Advanced Optimization

---

## 5.1 Optimization Strategy Overview

We apply a **layered optimization architecture** that progressively refines the naive solution:

```
┌──────────────────────────────────────────────────────────────────────────┐
│                    OPTIMIZATION ARCHITECTURE                              │
├──────────────────────────────────────────────────────────────────────────┤
│                                                                          │
│  Layer 0: NAIVE BASELINE (Section 4)                                     │
│     └──→ Greedy Assignment + Nearest Neighbor                            │
│                   │                                                      │
│                   ▼                                                      │
│  Layer 1: LOCAL SEARCH IMPROVEMENT                                       │
│     └──→ 2-opt, Or-opt, Cross-route exchange                            │
│                   │                                                      │
│                   ▼                                                      │
│  Layer 2: METAHEURISTIC GLOBAL SEARCH                                    │
│     └──→ Genetic Algorithm (GA) with VRP-specific operators              │
│                   │                                                      │
│                   ▼                                                      │
│  Layer 3: MULTI-OBJECTIVE BALANCING                                      │
│     └──→ Pareto front + TOPSIS selection                                 │
│                   │                                                      │
│                   ▼                                                      │
│  Layer 4: DOMAIN-SPECIFIC ENHANCEMENTS                                   │
│     └──→ Fatigue-aware, Eco-routing, Dynamic re-routing                  │
│                                                                          │
└──────────────────────────────────────────────────────────────────────────┘
```

---

## 5.2 Layer 1: Local Search Operators

### 5.2.1 Intra-Route: 2-opt

The **2-opt** operator removes two edges from a route and reconnects the route differently. It reverses a sub-segment.

```
Before:  ... → A → B → C → D → E → ...
After:   ... → A → D → C → B → E → ...
              (segment B-C-D reversed)

Condition: accept if new_distance < old_distance
           AND all time windows still satisfied
```

**Pseudocode:**
```
FUNCTION TwoOpt(route):
    improved ← TRUE
    WHILE improved:
        improved ← FALSE
        FOR i ← 1 TO len(route) - 2:
            FOR j ← i + 1 TO len(route) - 1:
                new_route ← route[0:i] + REVERSE(route[i:j+1]) + route[j+1:]
                IF cost(new_route) < cost(route) AND feasible(new_route):
                    route ← new_route
                    improved ← TRUE
    RETURN route
```

**Complexity:** O(n²) per pass, typically converges in 3–5 passes.

### 5.2.2 Intra-Route: Or-opt

**Or-opt** moves a subsequence of 1, 2, or 3 consecutive deliveries to another position in the same route.

```
Before:  ... → A → [B → C] → D → E → F → ...
After:   ... → A → D → E → [B → C] → F → ...
              (segment B-C relocated after E)
```

This is especially effective for time-window problems because repositioning a group can eliminate waiting times.

### 5.2.3 Inter-Route: Cross Exchange

**Cross exchange** swaps segments between two different routes:

```
Route 1:  Depot → A → B → [C → D] → E → Depot
Route 2:  Depot → F → G → [H → I] → J → Depot

After:
Route 1:  Depot → A → B → [H → I] → E → Depot
Route 2:  Depot → F → G → [C → D] → J → Depot
```

This rebalances load, time, and distance between routes.

### 5.2.4 Inter-Route: Relocate

Move a single delivery from an overloaded route to an underloaded route:

```
Route 1 (heavy):  Depot → A → B → C → D → Depot    [load: 95%]
Route 2 (light):  Depot → E → F → Depot              [load: 30%]

After (relocate C):
Route 1:  Depot → A → B → D → Depot                  [load: 72%]
Route 2:  Depot → E → C → F → Depot                  [load: 53%]
```

### 5.2.5 Local Search Orchestration

```
FUNCTION LocalSearchImprovement(solution):
    improved ← TRUE
    iteration ← 0
    
    WHILE improved AND iteration < MAX_LS_ITERATIONS:
        improved ← FALSE
        iteration += 1
        
        // Intra-route improvements
        FOR EACH route IN solution.routes:
            new_route ← TwoOpt(route)
            IF cost(new_route) < cost(route):
                route ← new_route
                improved ← TRUE
            
            new_route ← OrOpt(route, segment_size=1)
            new_route ← OrOpt(new_route, segment_size=2)
            new_route ← OrOpt(new_route, segment_size=3)
            IF cost(new_route) < cost(route):
                route ← new_route
                improved ← TRUE
        
        // Inter-route improvements
        FOR EACH pair (route_a, route_b) IN solution.routes:
            TryCrossExchange(route_a, route_b)
            TryRelocate(route_a, route_b)
            TryRelocate(route_b, route_a)
    
    RETURN solution
```

---

## 5.3 Layer 2: Genetic Algorithm (GA)

### 5.3.1 Why Genetic Algorithm?

| Method | Pros | Cons | Fit for our problem? |
|--------|------|------|---------------------|
| Simulated Annealing | Simple, good for single-obj | Slow convergence, single solution | Partially |
| Tabu Search | Avoids cycles, memory-based | Complex parameter tuning | Yes but complex |
| Genetic Algorithm | Population diversity, multi-obj friendly, parallelizable | Needs good operators | **Best fit** ✅ |
| Ant Colony | Good for TSP/VRP, emergent behavior | Many parameters, slow | Good but slower |

We chose GA because:
- **Population-based:** Explores multiple solutions simultaneously
- **Multi-objective friendly:** Can maintain diverse Pareto front
- **VRP-adapted operators** exist in literature (NSGA-II for VRP)
- **Easy to hybridize** with local search (memetic algorithm)

### 5.3.2 Chromosome Encoding

We use a **two-part chromosome** encoding:

```
Part 1: Delivery sequence (permutation of delivery IDs)
─────────────────────────────────────────────────────────
[ DP03 | DP08 | DP01 | DP06 | DP02 | DP09 | DP04 | DP07 | DP10 | DP05 ]

Part 2: Route delimiters (where to split into separate routes)
─────────────────────────────────────────────────────────
[   3   |   6   ]  → Split after position 3 and 6

Decoded routes:
  Route 1: Depot → DP03 → DP08 → DP01 → Depot      (positions 0-2)
  Route 2: Depot → DP06 → DP02 → DP09 → Depot      (positions 3-5)
  Route 3: Depot → DP04 → DP07 → DP10 → DP05 → Depot (positions 6-9)
```

This encoding guarantees that every delivery is visited exactly once.

### 5.3.3 Fitness Function

```
FUNCTION Fitness(chromosome):
    routes ← decode(chromosome)
    
    // Check feasibility
    penalties ← 0
    FOR EACH route IN routes:
        IF violates_capacity(route):     penalties += 1000
        IF violates_time_window(route):  penalties += 500 × priority_weight
        IF violates_cold_chain(route):   penalties += 2000  // Critical
        IF violates_shift(route):        penalties += 800
    
    // Multi-objective evaluation
    cost ← calculate_total_cost(routes)
    time ← calculate_makespan(routes)
    co2  ← calculate_emissions(routes)
    late ← calculate_lateness_penalty(routes)
    fatigue ← calculate_fatigue_imbalance(routes)
    
    // Weighted sum (same weights as mathematical model)
    fitness ← 0.35×cost + 0.25×time + 0.15×co2 + 0.20×late + 0.05×fatigue
    fitness += penalties  // Heavy penalty for infeasible solutions
    
    RETURN fitness  // Lower is better
```

### 5.3.4 Genetic Operators

#### Selection: Tournament Selection (k=3)

```
FUNCTION TournamentSelect(population, k=3):
    candidates ← random_sample(population, k)
    RETURN candidate with best fitness
```

#### Crossover: Order Crossover (OX) — adapted for VRP

```
Parent 1: [DP03 | DP08 | DP01 | DP06 | DP02 | DP09 | DP04 | DP07 | DP10 | DP05]
                         ^^^^^^^^^^^^^^^^^^^^^^^^
                         (random segment selected)

Parent 2: [DP05 | DP02 | DP09 | DP04 | DP03 | DP08 | DP07 | DP10 | DP01 | DP06]

Child:    [DP05 | DP03 | DP01 | DP06 | DP02 | DP09 | DP08 | DP07 | DP10 | DP04]
           ^^^^                                       ^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^
           (filled from Parent 2, preserving order, skipping already-present)
```

#### Mutation: Multi-type Mutation

```
FUNCTION Mutate(chromosome, mutation_rate=0.15):
    r ← random()
    
    IF r < 0.4:
        // Swap mutation: swap two random positions
        i, j ← random_positions()
        SWAP chromosome[i], chromosome[j]
    
    ELIF r < 0.7:
        // Inversion mutation: reverse a random segment
        i, j ← random_positions(i < j)
        REVERSE chromosome[i:j]
    
    ELIF r < 0.9:
        // Route delimiter mutation: move a split point
        shift random delimiter by ±1
    
    ELSE:
        // Insertion mutation: remove element and insert elsewhere
        elem ← POP chromosome[random_pos]
        INSERT elem at random_pos
    
    RETURN chromosome
```

### 5.3.5 GA Parameters

| Parameter | Value | Justification |
|-----------|-------|---------------|
| Population size | 100 | Balance between diversity and speed |
| Generations | 500 | Convergence typically by gen 200–300 |
| Crossover rate | 0.85 | High exploitation of good solutions |
| Mutation rate | 0.15 | Enough exploration without disruption |
| Elitism | Top 5% preserved | Prevent loss of best solutions |
| Tournament size | 3 | Moderate selection pressure |
| Local search frequency | Every 10 generations on top 10% | Memetic approach |
| Stopping criterion | 50 generations without improvement OR max 500 gen |

### 5.3.6 Complete GA Flow

```
FUNCTION GeneticAlgorithmVRP():
    // Initialization
    population ← []
    population[0] ← encode(naive_solution)  // Seed with greedy baseline
    FOR i ← 1 TO POP_SIZE - 1:
        population[i] ← random_permutation_with_valid_splits()
    
    best_ever ← NULL
    stagnation ← 0
    
    FOR gen ← 1 TO MAX_GENERATIONS:
        // Evaluate fitness
        FOR EACH individual IN population:
            individual.fitness ← Fitness(individual)
        
        // Track best
        current_best ← min(population, key=fitness)
        IF current_best.fitness < best_ever.fitness:
            best_ever ← current_best
            stagnation ← 0
        ELSE:
            stagnation += 1
        
        IF stagnation > 50:
            BREAK  // Converged
        
        // Selection + Reproduction
        new_population ← elite(population, top=5%)
        
        WHILE len(new_population) < POP_SIZE:
            parent1 ← TournamentSelect(population)
            parent2 ← TournamentSelect(population)
            
            IF random() < CROSSOVER_RATE:
                child1, child2 ← OrderCrossover(parent1, parent2)
            ELSE:
                child1, child2 ← parent1.copy(), parent2.copy()
            
            Mutate(child1, MUTATION_RATE)
            Mutate(child2, MUTATION_RATE)
            
            new_population.APPEND(child1, child2)
        
        population ← new_population
        
        // Periodic local search (memetic)
        IF gen % 10 == 0:
            FOR EACH individual IN top_10%(population):
                LocalSearchImprovement(individual)
    
    RETURN decode(best_ever)
```

---

## 5.4 Layer 3: Multi-Objective Optimization

### 5.4.1 Pareto Dominance

Solution A **dominates** solution B if:
- A is at least as good as B in all objectives
- A is strictly better than B in at least one objective

```
A = (cost=450€, time=180min, CO2=12000g)
B = (cost=480€, time=175min, CO2=15000g)

A dominates B? No (time is worse: 180 > 175)
B dominates A? No (cost and CO2 are worse)
→ Both are Pareto-optimal (non-dominated)
```

### 5.4.2 TOPSIS Decision Support

Once we have a Pareto front of non-dominated solutions, the dispatcher selects one using **TOPSIS** (Technique for Order of Preference by Similarity to Ideal Solution):

```
FUNCTION TOPSIS(pareto_solutions, weights):
    // Step 1: Normalize the decision matrix
    FOR EACH objective j:
        norm_j ← sqrt(Σ solution_i_j²)
        normalized[i][j] ← solution[i][j] / norm_j
    
    // Step 2: Apply weights
    weighted[i][j] ← weights[j] × normalized[i][j]
    
    // Step 3: Find ideal (best) and anti-ideal (worst)
    ideal[j] ← min(weighted[*][j])       // best value per objective
    anti_ideal[j] ← max(weighted[*][j])  // worst value per objective
    
    // Step 4: Calculate distances
    d_plus[i]  ← euclidean(weighted[i], ideal)
    d_minus[i] ← euclidean(weighted[i], anti_ideal)
    
    // Step 5: Closeness coefficient
    score[i] ← d_minus[i] / (d_plus[i] + d_minus[i])
    
    RETURN solution with max score
```

### 5.4.3 Scenario-Based Weight Profiles

| Scenario | λ_cost | λ_time | λ_CO2 | λ_penalty | λ_fatigue | Use Case |
|----------|--------|--------|-------|-----------|-----------|----------|
| **Balanced** | 0.35 | 0.25 | 0.15 | 0.20 | 0.05 | Normal daily operation |
| **Urgency mode** | 0.10 | 0.40 | 0.05 | 0.40 | 0.05 | Many urgent deliveries |
| **Eco mode** | 0.20 | 0.15 | 0.45 | 0.10 | 0.10 | Green initiative day |
| **Cost saving** | 0.50 | 0.20 | 0.10 | 0.15 | 0.05 | Budget constraints |
| **Driver care** | 0.20 | 0.20 | 0.10 | 0.15 | 0.35 | End of week/fatigue day |

---

## 5.5 Layer 4: Domain-Specific Enhancements

### 5.5.1 Fatigue-Aware Routing

**Concept:** Drivers accumulate fatigue throughout the day based on:
- Driving time (primary contributor)
- Number of stops (secondary — loading/unloading is physical)
- Complexity of deliveries (hospital bloc entry vs. simple pharmacy drop)
- Time of day (fatigue increases exponentially after 6+ hours)

**Fatigue Model:**
```
F_d(t) = α · driving_time(t) + β · stops_count(t) + γ · exp(max(0, elapsed_hours - 6) / 2)

Where:
    α = 0.06  (fatigue per driving minute)
    β = 0.02  (fatigue per stop)
    γ = 0.10  (exponential fatigue amplifier)
```

**Integration in optimizer:**
- If F_d > 0.7: insert mandatory 30-min break at nearest rest point
- If F_d > 0.9: route is infeasible — must reassign remaining deliveries
- Objective: minimize max(F_d) across all drivers (equity)

### 5.5.2 Eco-Routing Module

**Goal:** Minimize total CO₂ emissions while maintaining service quality.

**Strategies:**
1. **Vehicle selection:** Prefer VEH04 (electric) for short urban routes
2. **Speed optimization:** Slower speeds reduce fuel consumption non-linearly
3. **Route compactness:** Minimize total km → minimize emissions
4. **Load-aware consumption:** Heavier vehicles consume more; deliver heavy items first to reduce rolling resistance on remaining route

**Fuel Consumption Model (refined):**
```
consumption(v, d, load) = base_rate(v) × (1 + 0.0004 × load_kg) × distance_km
                          × speed_factor(avg_speed)

speed_factor(v_avg) = 1.0 + 0.5 × max(0, (v_avg - 80) / 50)²
                      // Exponential increase above 80 km/h
```

**Carbon comparison (daily estimate):**
```
Fleet Strategy         | Total CO₂/day  | vs. Baseline
───────────────────────┼────────────────┼─────────────
All diesel (current)   | 42.5 kg CO₂    | baseline
Optimized routing      | 33.2 kg CO₂    | -22%
+ Electric for urban   | 27.8 kg CO₂    | -35%
+ Speed optimization   | 25.1 kg CO₂    | -41%
```

### 5.5.3 Dynamic Traffic Simulation

**Problem:** Real travel times vary throughout the day due to traffic.

**Approach:** Time-dependent travel time function:
```
t_ij(departure_time) = d_ij / v_effective(road_type, departure_time)

v_effective = v_base × congestion_factor(hour)

congestion_factor(h):
    06:00–07:00  →  0.95  (light traffic building up)
    07:00–09:00  →  0.65  (morning rush — PEAK)
    09:00–11:00  →  0.90  (post-rush)
    11:00–14:00  →  0.95  (midday, flowing)
    14:00–16:00  →  0.90  (early afternoon)
    16:00–19:00  →  0.70  (evening rush — PEAK)
    19:00–20:00  →  0.95  (clearing)
```

**Impact on routing:**
- **Urgent deliveries (07:00–09:00):** Hit morning rush → planner must account for 35% slower travel
- **Routes crossing A4/A104:** Heavily affected during peaks
- **Electric vehicle (VEH04):** Faster in urban traffic (no engine idle loss)

### 5.5.4 AI-Based Priority Re-adjustment

**Concept:** A machine learning model that dynamically adjusts delivery priorities based on contextual signals.

**Input features:**
| Feature | Type | Example |
|---------|------|---------|
| Base priority level | Categorical | MEDIUM |
| Time since last delivery to this client | Numerical | 48 hours |
| Weather conditions | Categorical | Rainy |
| Client's current stock level (IoT) | Numerical | 15% remaining |
| Day of week | Categorical | Monday |
| Historical late-delivery count | Numerical | 2 in last month |
| Drug type criticality | Score [0–10] | 8 (insulin) |

**Model:** Gradient Boosted Decision Tree (XGBoost/LightGBM)

**Output:** Adjusted priority score [0.0 – 1.0] where:
- > 0.8 → Escalate to URGENT
- 0.4–0.8 → MEDIUM
- < 0.4 → LOW (can be deferred)

**Training data:** Historical delivery records with outcome (on-time / late / missed) as label.

### 5.5.5 Predictive Delay Estimation

**Goal:** Before dispatching, predict which deliveries are at risk of being late.

**Method:** For each planned route, simulate completion with Monte Carlo:
```
FOR trial ← 1 TO 1000:
    FOR EACH arc (i,j) in route:
        simulated_time[i→j] = planned_time[i→j] × (1 + noise)
        WHERE noise ~ Normal(μ=0, σ=0.15)  // 15% standard deviation
    
    simulated_arrival[j] ← cumulative sum
    
    IF simulated_arrival[j] > time_window_close[j]:
        late_count[j] += 1

risk_score[j] = late_count[j] / 1000
```

**Decision rule:**
- risk_score > 0.3 → Flag route as "at-risk"
- risk_score > 0.6 → Trigger automatic re-optimization
- risk_score > 0.9 → Alert dispatcher for manual intervention

---

## 5.6 Performance Comparison

### Expected Results on Our Instance (10 deliveries)

| Metric | Naive (Section 4) | Local Search | GA | GA + Enhancements |
|--------|-------|--------------|-----|-------------------|
| Total distance (km) | ~205 | ~172 | ~152 | ~148 |
| Total time (min) | ~340 | ~295 | ~260 | ~245 |
| CO₂ emissions (kg) | ~42.5 | ~35.8 | ~31.2 | ~25.1 |
| On-time rate | 87% | 92% | 96% | 98% |
| Max driver fatigue | 0.85 | 0.78 | 0.65 | 0.55 |
| Route balance (σ) | 42 min | 28 min | 15 min | 10 min |
| Solve time | <0.1s | 0.5s | 8s | 12s |

### Improvement from Baseline

```
                    Naive ──────────────────────────────── Optimal
                      │                                       │
Total distance:       ██████████████████████████░░░░░░░░░░░░ │  205 km
Local Search:         ███████████████████████░░░░░░░░░░░░░░░ │  172 km (-16%)
GA:                   ████████████████████░░░░░░░░░░░░░░░░░░ │  152 km (-26%)
GA + Enhanced:        ███████████████████░░░░░░░░░░░░░░░░░░░ │  148 km (-28%)
Lower bound (est):    █████████████████░░░░░░░░░░░░░░░░░░░░░ │  ~138 km
```

---

## 5.7 Algorithm Selection Decision Tree

```
                    ┌── Instance size?
                    │
          ┌────────┴────────┐
          │                 │
     n ≤ 15            n > 15
     EXACT (MILP)          │
     OR-Tools CP-SAT  ┌────┴────┐
                       │         │
                  n ≤ 50     n > 50
                  GA + LS    Decomposition
                  (our choice)   + parallel GA
                       │
              ┌────────┴────────┐
              │                 │
         Time < 10s        Time > 10s
         Greedy + 2opt     Full GA (500 gen)
         (real-time mode)  (planning mode)
```

---

## 5.8 Trade-offs Summary

| Decision | Option A | Option B | Our Choice | Reason |
|----------|----------|----------|------------|--------|
| Algorithm | Exact (MILP) | Metaheuristic (GA) | **GA** | n=10 today, but scales to 50+ |
| Objective | Single (cost) | Multi-objective | **Multi** | Healthcare = safety + cost |
| Local search | 2-opt only | 2-opt + Or-opt + Cross | **Full suite** | Small instance = cheap to run all |
| Traffic | Ignore | Time-dependent | **Time-dependent** | Urgent deliveries hit rush hour |
| Eco-routing | Ignore | Full CO₂ model | **Full model** | Client KPI + regulation |
| Fatigue | Ignore | Exponential model | **Exponential** | EU compliance + safety |
| Encoding | Route-first | Delivery-first | **Delivery-first** | Easier crossover operators |

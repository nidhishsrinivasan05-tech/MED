# Section 7 — Limitations & Assumptions

---

## 7.1 Simplifications Made

Our prototype makes several simplifications compared to a production system. We list them here honestly, as understanding limitations is as important as showcasing capabilities.

### 7.1.1 Distance & Routing Simplifications

| Simplification | Reality | Impact on Results |
|---------------|---------|-------------------|
| Haversine + 1.35× correction factor | Real road network (OSRM, Google Maps) | ±10–15% error on individual distances |
| Single average speed per vehicle | Speed varies by road type, time of day, traffic | Travel time estimates may be off by 20–30% during rush hour |
| No real road graph | One-way streets, bridges, tunnels, road closures | Some routes may be physically impossible |
| Symmetric distances (d_ij = d_ji) | One-way streets make some paths asymmetric | Minor impact in suburban areas |
| No altitude / slope consideration | Hills affect fuel consumption and speed | Marginal in Seine-et-Marne (flat terrain) |

### 7.1.2 Operational Simplifications

| Simplification | Reality | Impact |
|---------------|---------|--------|
| All demands known at day start | Dynamic orders arrive during the day | Misses 10–15% of daily volume |
| No split deliveries | Large orders sometimes split across vehicles | May force suboptimal vehicle assignment |
| Instantaneous loading at depot | Loading takes 15–45 min depending on order size | Underestimates departure time |
| No lunch break modeling | Drivers need 30–45 min lunch break | Routes > 5 hours are unrealistic without break |
| No parking difficulty | Urban deliveries often require circling for parking | Adds 5–15 min per stop in dense areas |
| Deterministic service times | Service time varies (elevator wait, signature issues) | Adds variance to route completion |

### 7.1.3 Algorithm Limitations

| Limitation | Explanation | Consequence |
|-----------|-------------|-------------|
| GA convergence not guaranteed | Metaheuristics find near-optimal, not provably optimal | Gap to true optimum unknown (estimated 5–10%) |
| Fixed number of routes | Split points in chromosome fix route count | May not find best number of vehicles to use |
| No dynamic re-optimization | Solution computed once, not updated during execution | Cannot react to real-time events |
| Fitness function weights are arbitrary | λ values chosen by judgment, not calibrated | Different weights may produce better real-world outcomes |
| Small population size (80) | Production GA would use 500–1000 | Limits exploration of solution space |
| Limited generations (300) | Complex instances may need 1000+ | May terminate before convergence on larger problems |

### 7.1.4 Data Limitations

| Limitation | Explanation |
|-----------|-------------|
| Only 10 delivery points | Real daily operation has 30–60 points |
| GPS coordinates are approximate | ±100m accuracy vs precise geocoding |
| No historical delivery data | Cannot validate against actual performance |
| No real traffic data integrated | Using static speed estimates |
| Demand values are estimates | Real demand varies daily by ±30% |

---

## 7.2 What's Missing for Production

```
┌─────────────────────────────────────────────────────────────────┐
│              PROTOTYPE vs. PRODUCTION GAP                        │
├─────────────────────────────────────────────────────────────────┤
│                                                                 │
│  OUR PROTOTYPE                    PRODUCTION SYSTEM             │
│  ─────────────                    ─────────────────             │
│  • 10 delivery points             • 30–100 per day             │
│  • Static instance                • Dynamic (orders arriving)  │
│  • Haversine distances            • OSRM / Google Maps API     │
│  • No traffic                     • Real-time traffic feed     │
│  • Console output                 • Web dashboard + mobile app │
│  • Single run                     • Continuous re-optimization │
│  • No database                    • PostgreSQL + Redis + TSDB  │
│  • No authentication              • RBAC + audit trail         │
│  • No IoT integration             • BLE sensors + MQTT + cloud │
│  • No API                         • REST API + WebSocket       │
│  • Single machine                 • Kubernetes cluster         │
│                                                                 │
└─────────────────────────────────────────────────────────────────┘
```

---

## 7.3 Algorithm Weaknesses (Honest Assessment)

### Naive Solver
- **Greedy is myopic:** Assigns deliveries without considering future consequences
- **Nearest Neighbor is shortsighted:** Going to the nearest point NOW may create very long paths LATER
- **No backtracking:** Once assigned, a delivery cannot be reassigned even if a better assignment exists
- **Priority bonus (0.7×) is arbitrary:** The 30% distance reduction for urgent points is a heuristic, not mathematically justified

### Genetic Algorithm
- **Parameter sensitivity:** Performance depends heavily on population size, mutation rate, crossover rate
- **No formal convergence proof:** Unlike exact methods (MILP), we cannot prove optimality
- **Chromosome encoding bias:** The delivery-first encoding makes it hard to explore certain route structures
- **Crossover disruption:** OX crossover can destroy good sub-routes built by local search
- **Scalability concern:** For 100+ deliveries, the fitness evaluation becomes expensive (O(n²) per individual)

### 2-opt Local Search
- **Only intra-route:** Our implementation only improves individual routes, not inter-route exchanges
- **Trapped in local optima:** 2-opt cannot escape certain locally optimal configurations
- **No time-window awareness:** May create distance-optimal routes that violate time windows

---

## 7.4 Validity of Results

| Metric | Our Result | Expected Real-World | Confidence |
|--------|-----------|-------------------|------------|
| Distance reduction (vs naive) | -14.6% | -15% to -25% (literature) | Medium ✓ |
| On-time improvement | 50% → 100% | 85% → 96% (realistic) | High on trend, values optimistic |
| CO₂ reduction | -20.5% | -15% to -30% (with EV) | High ✓ |
| Solve time (GA) | 1.7 s | 5–30 s for 50 points | Consistent ✓ |
| Cost reduction | -13.8% | -10% to -20% (industry) | Medium ✓ |

> **Note:** Our 100% on-time rate is achievable because the instance is small (10 points) and the GA has enough flexibility to find feasible solutions. On larger, more constrained instances, 96–98% would be more realistic.

# The Classes That Were Useful for Our Group

## RLA #2 — Delivery Optimization (MediRoute77)

**Group:** Alice Martin, Benoît Nakamura, Clara Dubois  
**Date:** May 2026

---

## Overview

This document maps the courses we took during our BSc at EPITA to the specific parts of the RLA project where they were directly applied. For each course, we explain **what** we used and **how** it contributed.

---

## 1. Algorithms & Data Structures

| Aspect | Application in our project |
|--------|---------------------------|
| **Graph theory** | The delivery network is modeled as a complete directed graph (nodes = delivery points + depot, arcs = road connections). Route construction = finding paths in this graph. |
| **Sorting algorithms** | Priority-based sorting of deliveries (URGENT > MEDIUM > LOW) in the greedy assignment phase. |
| **Complexity analysis** | We analyzed our algorithms: naive solver = O(n² × m × p), GA fitness = O(n² per individual). Helped us understand scalability limits. |
| **Greedy algorithms** | The entire naive solution (nearest neighbor heuristic) is a textbook greedy algorithm — locally optimal choices at each step. |
| **Search algorithms** | 2-opt local search is a systematic neighborhood exploration (similar to BFS on solution space). |

**Contribution level:** ★★★★★ (Core — used everywhere)

---

## 2. Mathematics (Linear Algebra, Optimization, Statistics)

| Aspect | Application in our project |
|--------|---------------------------|
| **Linear programming** | The mathematical formulation (Section 4) uses LP/MILP concepts: decision variables, objective function, constraint inequalities. |
| **Multi-objective optimization** | Weighted sum of 5 objectives (cost, time, CO₂, penalties, fatigue). Pareto dominance concepts for solution comparison. |
| **Statistics** | Standard deviation for route balancing, Monte Carlo simulation for delay prediction, variance analysis in results. |
| **Trigonometry** | Haversine formula for GPS distance calculation (sin, cos, atan2 on spherical coordinates). |
| **Combinatorics** | Solution space analysis: 10! × 4^10 × 5^4 ≈ 10^13 configurations. Understanding why exhaustive search is impossible. |

**Contribution level:** ★★★★★ (Core — the mathematical model is central)

---

## 3. Programming (Python)

| Aspect | Application in our project |
|--------|---------------------------|
| **Object-oriented design** | Dataclasses for DeliveryPoint, Vehicle, Driver, Route, Solution. Clean separation of concerns. |
| **Modules and packages** | Project structured as Python package (`src/` with `__init__.py`, importable modules). |
| **Enumerations** | Priority, ColdChain, VehicleType enums for type-safe categorical data. |
| **List comprehensions & functional style** | Used extensively in fitness evaluation, filtering, metric computation. |
| **Testing methodology** | Running `python -m src.main` as integration test; `data/dataset.py` as unit validation. |

**Contribution level:** ★★★★★ (Core — entire prototype in Python)

---

## 4. Software Engineering / Project Management

| Aspect | Application in our project |
|--------|---------------------------|
| **RACI matrix** | Defined clear responsibilities for each team member (Section 9 of docs). |
| **Gantt chart** | 6-week timeline with dependencies, milestones, and critical path. |
| **Risk management** | Identified 6 project risks with probability, impact, and mitigation strategies. |
| **Version control (Git)** | Used Git throughout development; branching for features. |
| **Code documentation** | Docstrings on every function, module-level documentation explaining purpose. |
| **Requirements engineering** | Client interview → structured requirements (R1–R11) with traceability to solution components. |

**Contribution level:** ★★★★☆ (Important — especially for project organization)

---

## 5. Databases & Data Modeling

| Aspect | Application in our project |
|--------|---------------------------|
| **Data modeling** | Designed the dataset structure: entities (DeliveryPoint, Vehicle, Driver), relationships, attributes, constraints. |
| **Normalization** | No data duplication in our models; clean separation of depot, vehicles, drivers, delivery points. |
| **Query-like operations** | `get_urgent_deliveries()`, `get_cold_chain_deliveries()` — filter/select pattern similar to SQL WHERE clauses. |

**Contribution level:** ★★★☆☆ (Supporting — data design)

---

## 6. Physics / Science (for modeling)

| Aspect | Application in our project |
|--------|---------------------------|
| **Thermodynamics (basic)** | Cold chain modeling: temperature ranges, excursion thresholds, heat transfer concepts for IoT monitoring. |
| **Kinematics** | Distance = speed × time; fuel consumption models; CO₂ emission per km calculations. |
| **Units and dimensional analysis** | Consistent units throughout (km, minutes, kg, liters, g CO₂, €). Conversion functions clearly documented. |

**Contribution level:** ★★☆☆☆ (Supporting — domain-specific realism)

---

## 7. Communication & Professional Skills

| Aspect | Application in our project |
|--------|---------------------------|
| **Client interview** | Semi-structured interview with open/closed questions, active listening, requirement extraction. |
| **Technical writing** | Full report in professional yet accessible style. Clear sections, tables, diagrams. |
| **Presentation skills** | Structured arguments, visual aids (ASCII diagrams, comparison tables), progressive disclosure. |
| **Stakeholder management** | Identified different audiences (client = Philippe Garnier, evaluators = professors) and adapted communication. |

**Contribution level:** ★★★★☆ (Important — for deliverables quality)

---

## 8. Economics / Business

| Aspect | Application in our project |
|--------|---------------------------|
| **Cost analysis** | Fuel cost/km, maintenance cost/km, labor cost/hour — used in objective function. |
| **ROI calculation** | Estimated 35K€/year savings vs 50K€ investment → 18-month payback for client. |
| **Market analysis (SWOT)** | Structured competitive analysis with strengths, weaknesses, opportunities, threats. |
| **KPI definition** | On-time rate, cost per delivery, CO₂ per delivery, driver overtime — measurable targets. |

**Contribution level:** ★★★☆☆ (Supporting — business context)

---

## Summary Table

| Course | Contribution Level | Where Applied |
|--------|:--:|----------------|
| Algorithms & Data Structures | ★★★★★ | Solvers, distance calc, complexity |
| Mathematics (Optimization) | ★★★★★ | Model formulation, multi-objective |
| Programming (Python) | ★★★★★ | Entire prototype implementation |
| Software Engineering / PM | ★★★★☆ | Project organization, requirements |
| Communication Skills | ★★★★☆ | Interview, report, presentation |
| Databases & Data Modeling | ★★★☆☆ | Dataset structure, data design |
| Economics / Business | ★★★☆☆ | Cost analysis, SWOT, ROI |
| Physics / Science | ★★☆☆☆ | Cold chain, kinematics, units |

---

## Reflection

What surprised us most is how **integrative** this project turned out to be. We didn't use any single course in isolation — it was always a combination. For example:

- Building the mathematical model required **math** (formulation) + **algorithms** (complexity analysis) + **communication** (explaining it clearly)
- The client interview required **communication** (asking questions) + **software engineering** (requirements extraction) + **business** (understanding constraints)
- The prototype required **programming** (code) + **algorithms** (GA, 2-opt) + **math** (distance calculations)

This is probably the first project where we genuinely felt like all the courses connected into something useful and coherent. That's the whole point of an RLA, we suppose.

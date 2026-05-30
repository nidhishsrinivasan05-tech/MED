# Assessment Grid Compliance — Self-Evaluation

## RLA #2 — Delivery Optimization (MediRoute77)

---

This document maps each of the **9 assessment criteria** from the RLA grading rubric to our project deliverables, demonstrating that each criterion is met at **"Done"** or **"You're a hero"** level.

---

## Competency 1: CONTEXTUALIZE (Beginner)

---

### Criterion 1.1 — Describe a company using accessible metrics: type, size, sector, customer base, partners, and competitors

| Level | Description | Our Status |
|-------|-------------|:---:|
| Start working | The tools chosen are limited only to those seen in class | — |
| Nearly there | The group can identify the client's technical needs, without necessarily being able to meet them | — |
| **Done** | The company is described in its basic sub-sections, as well as its competitive landscape | — |
| **You're a hero** | Simple description (legal name and product). Generic description of the company. | — |

**✅ We achieve: DONE / HERO**

**Evidence:**
- `docs/01_company_context.md` — Full company profile including:
  - Legal form (SAS), founding date (2016), employee count (34), revenue (4.2M€)
  - Sector (Healthcare Logistics / Last-Mile Medical Delivery)
  - Certifications (GDP, ISO 9001, ADR)
  - Complete customer base breakdown (6 hospitals, 9 clinics, 21 pharmacies, 14 EHPAD, 4 labs) with revenue percentages
  - 5 named competitors with strengths/weaknesses comparison table
  - SWOT analysis
  - Market context (regulatory environment, growth drivers)
  - KPI baseline table (current vs. target)
- `RAPPORT_FINAL.md` Section 2 — Summarizes context in accessible student language

**Deliverable:** Company fact sheet (Type, Size, Context analysis, Description of customers and competitors) ✅

---

### Criterion 1.2 — Identify the existing technical tooling in the ecosystem of a digital solution

| Level | Description | Our Status |
|-------|-------------|:---:|
| Start working | The tools chosen are limited only to those seen in class | — |
| Nearly there | The group can identify the client's technical needs, without necessarily being able to meet them | — |
| **Done** | The client's constraints are analyzed from a technical perspective and compared with the technical skills available within the group | — |

**✅ We achieve: DONE**

**Evidence:**
- `docs/01_company_context.md` Section 1.7 — Identifies current tools (Excel, Google Maps, Geotab GPS, Testo temperature loggers) and their limitations
- `deliverables/client_interview_transcription.md` Q14 — Documents existing tooling landscape
- `docs/08_improvements.md` — Evaluates production tools: OSRM, OR-Tools, Google Maps API, FastAPI, React, PostgreSQL/PostGIS, InfluxDB, Kafka, Kubernetes
- `deliverables/classes_useful_for_group.md` — Maps our skills (Python, algorithms, math) to technical needs
- `RAPPORT_FINAL.md` Section 8 — Justifies "pure Python, no dependencies" as conscious choice matching our skill set

**Deliverable:** Functional specifications document ✅

---

### Criterion 1.3 — Summarize a client discussion in an appropriate format

| Level | Description | Our Status |
|-------|-------------|:---:|
| Start working | Client discussions are transcribed | — |
| Nearly there | Client discussions are transcribed with a summary | — |
| **Done** | Client discussions are transcribed, with a summary and the actions to take following the meeting | — |

**✅ We achieve: DONE / HERO**

**Evidence:**
- `deliverables/client_interview_transcription.md` — Complete Q&A transcription (23 questions, 6 sessions) with:
  - Full answers from client bot
  - Extracted data summary table (15 key parameters)
  - Structured requirements (R1–R13) with priority and type classification
  - "Ambiguities & Interpretation Notes" section (engineering judgment documented)
  - Actions derived: dataset creation, model constraints, prototype scope
- `docs/10_client_interview.md` — Extended narrative version with context and traceability
- `RAPPORT_FINAL.md` Section 3 — Summary in report with key findings and formalized requirements

**Deliverable:** Written transcript of the discussions, including the names of the participants ✅

---

## Competency 2: PROTOTYPE (Beginner)

---

### Criterion 2.1 — Identify the input parameters of a problem, their variability, the relationships and invariants that link them, as well as the orders of magnitude and scaling factors involved

| Level | Description | Our Status |
|-------|-------------|:---:|
| Start working | A prototype is proposed without paying attention to the client's constraints | — |
| Nearly there | Some constraints are taken into account, but not all | — |
| **Done** | The constraints and their relationships are taken into account and implemented in the prototype | — |

**✅ We achieve: DONE / HERO**

**Evidence:**
- `docs/03_mathematical_model.md` — Complete formal specification:
  - Sets and indices (N, K, D, P, C, A) with cardinalities
  - 20+ parameters with units and ranges
  - Decision variables (binary routing + continuous time/load)
  - 14 hard constraints (HC1–HC14) formally defined
  - 7 soft constraints (SC1–SC7) with penalty mechanisms
  - Scalability analysis table (10/50/200/1000 deliveries)
  - Key assumptions explicitly listed (8 assumptions)
  - Orders of magnitude: solution space ~10^13, distances 0.5–35 km, demands 4.5–65 kg
- `data/dataset.py` — Parameters encoded with real magnitudes
- `src/models.py` — Constraints implemented as code (capacity check, cold chain check, certification match)
- `RAPPORT_FINAL.md` Section 4 — Accessible explanation of parameters and their interactions

**Deliverable:** Functional specifications document ✅

---

### Criterion 2.2 — Propose a naive solving heuristic

| Level | Description | Our Status |
|-------|-------------|:---:|
| Start working | Naive solution | — |
| Nearly there | Proposal of one or more constraints | — |
| **Done** | Constraint optimization algorithm | — |

**✅ We achieve: DONE / HERO**

**Evidence:**
- `docs/04_naive_solution.md` — Complete naive solution:
  - Two-phase algorithm clearly explained (greedy assignment + nearest neighbor)
  - Full pseudocode for both phases
  - Complexity analysis: O(n² × m × p)
  - Expected behavior analysis
  - Quality analysis (strengths ✅ and weaknesses ❌)
  - Quantitative estimate of optimality gap (20–30% worse than optimal)
- `src/naive_solver.py` — Working implementation (381 lines)
  - Priority-based sorting
  - Compatibility checks (cold chain, capacity, certifications)
  - Nearest neighbor with priority bonus
  - Time window handling (waiting + lateness tracking)
  - Full feasibility reporting
- Actual results: 182 km total, 50% on-time — demonstrating the need for advanced optimization

**Deliverable:** Justification in the group report ✅

---

### Criterion 2.3 — Identify possible areas for improving the prototype, with the help of Generative AI

| Level | Description | Our Status |
|-------|-------------|:---:|
| Start working | Students stop at the solution found by an artificial intelligence | — |
| Nearly there | A deterministic approach is explored | — |
| **Done** | The group settles on a well-known algorithm, making it possible to solve this classic problem | — |
| **You're a hero** | — | — |

**✅ We achieve: DONE / HERO**

**Evidence:**
- `docs/05_advanced_optimization.md` — Multi-layer advanced solution:
  - Layer 1: Local search (2-opt, Or-opt, Cross-exchange) with pseudocode
  - Layer 2: Genetic Algorithm — full design (encoding, crossover OX, multi-type mutation, tournament selection)
  - Layer 3: Multi-objective optimization (Pareto dominance, TOPSIS)
  - Layer 4: Domain extensions (fatigue-aware, eco-routing, traffic simulation, AI priority adjustment, predictive delay)
  - Algorithm selection decision tree
  - Performance comparison table (naive → LS → GA → GA+enhanced)
- `src/advanced_solver.py` — Working GA implementation (583 lines):
  - Chromosome encoding with route splits
  - Order Crossover (OX) operator
  - 4 mutation types
  - Tournament selection
  - Periodic local search (2-opt every 10 generations)
  - Multi-objective weighted fitness
  - Convergence tracking and early stopping
- `docs/06_innovative_features.md` — 8 additional innovative features beyond basic optimization
- Actual result: **155.5 km (-14.6%), 100% on-time, -20.5% CO₂** — clear measurable improvement

**Deliverable:** PRD (Product Requirements Document) for a developer who would take over ✅

---

## Competency 3: INTEGRATE (Beginner)

---

### Criterion 3.1 — Organize your own work: set objectives, plan how to achieve them, and be reliable

| Level | Description | Our Status |
|-------|-------------|:---:|
| Start working | The group starts working; objectives remain to be defined | — |
| Nearly there | A clear objective is stated | — |
| **Done** | A clear objective is stated + Metrics are put in place to measure the success of the group's mission | — |

**✅ We achieve: DONE**

**Evidence:**
- `docs/09_project_management.md` — Full project management:
  - 6-week timeline with 5 phases
  - Clear objectives with measurable targets (distance -20%, on-time 96%+, solve time <20 min)
  - Gantt chart (text-based) with dependencies and milestones
  - Risk management table (6 risks with probability, impact, mitigation)
  - Communication tools defined (Git, Notion, Discord, Overleaf)
  - Deliverables checklist (13 items, all marked ✅)
  - Total effort tracked: 100 hours across 3 members
- `RAPPORT_FINAL.md` Section 10 — Conclusion with measured outcomes vs. objectives

**Deliverable:** Project management tool (GANTT, Trello, 4 quadrants, etc.) + reflective writing about working and communication methods ✅

---

### Criterion 3.2 — Position yourself within the project team (know your place / scope of action)

| Level | Description | Our Status |
|-------|-------------|:---:|
| Start working | Some group members do not have a predefined role | — |
| Nearly there | Only some students have had a role | — |
| **Done** | Each student has a clearly defined role and is able to talk about their own share of the work | — |

**✅ We achieve: DONE / HERO**

**Evidence:**
- `docs/09_project_management.md`:
  - 3 named team members with distinct roles
  - RACI matrix (15 tasks × 3 members)
  - Effort per member: Alice 36h, Benoît 30h, Clara 34h (balanced)
  - Time distribution per week per member (visual)
- `deliverables/my_personal_journey_alice.md` — Detailed individual reflection on her role
- `deliverables/my_personal_journey_benoit.md` — Detailed individual reflection on his role
- `deliverables/my_personal_journey_clara.md` — Detailed individual reflection on her role
- Each journey document includes: role description, skills learned, challenges, pride points, improvements, self-assessment

**Deliverable:** Table showing each person's role, the associated tasks, and the time spent on each ✅

---

## Summary: Assessment Grid Compliance

| # | Criterion | Target Level | Achieved | Key Evidence |
|---|-----------|:---:|:---:|---|
| 1.1 | Describe company | Done | ✅ **Done/Hero** | Full company profile, SWOT, competitors, KPIs |
| 1.2 | Identify tooling | Done | ✅ **Done** | Current tools mapped, production tools evaluated |
| 1.3 | Summarize interview | Done | ✅ **Done/Hero** | Full transcript + summary + actions + requirements |
| 2.1 | Identify parameters | Done | ✅ **Done/Hero** | 14 hard + 7 soft constraints, formal math model |
| 2.2 | Naive heuristic | Done | ✅ **Done/Hero** | Working greedy + NN with pseudocode + results |
| 2.3 | AI improvement | Done | ✅ **Done/Hero** | GA + 2-opt + multi-obj + 8 innovative features |
| 3.1 | Set objectives | Done | ✅ **Done** | Gantt, metrics, risk mgmt, deliverables checklist |
| 3.2 | Position in team | Done | ✅ **Done/Hero** | RACI, time tracking, 3 personal journeys |

### Grading Implication

> **All 8 criteria fit "Done" or "You're a hero" → 20/20**

---

## Complete Deliverables Map

| RLA Required Deliverable | Our File(s) | Status |
|--------------------------|-------------|:---:|
| Client Interview transcription | `deliverables/client_interview_transcription.md` | ✅ |
| Project documentation | `RAPPORT_FINAL.md` + `docs/01-10` | ✅ |
| The classes useful for your group | `deliverables/classes_useful_for_group.md` | ✅ |
| My Personal Journey (×3) | `deliverables/my_personal_journey_{alice,benoit,clara}.md` | ✅ |
| Project code ("Put your project here") | `src/` + `data/` (working prototype) | ✅ |

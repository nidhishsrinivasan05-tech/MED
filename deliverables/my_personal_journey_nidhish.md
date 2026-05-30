# My Personal Journey — Nidhish Srinivasan Krishnassamy

**Role:** Project Lead & Operations Research Specialist
**Email:** nidhish-srinivasan.krishnassamy@epita.fr / nidhishsrinivasan05@gmail.com
**Phone:** 07 58 96 63 08

---

## What I Did

I was responsible for the hardest technical parts of the project — the mathematical modeling and algorithm design. My work formed the intellectual backbone of the entire system.

### My Contributions:

1. **Mathematical Model (Section 3)** — I formalized the entire delivery problem as an HC-VRPTW-MF (Heterogeneous Capacitated Vehicle Routing Problem with Time Windows and Mixed Fleet). This included:
   - Defining all sets, parameters, and decision variables
   - Writing 14 hard constraints (capacity, time windows, cold chain, driver certs, shift limits, subtour elimination)
   - Writing 7 soft constraints (zone preference, route balance, EV range)
   - Designing the multi-objective function with 5 weighted criteria

2. **Naive Algorithm Design (Section 4)** — I designed the two-phase greedy approach:
   - Phase 1: Priority-based assignment (sort by urgency, assign to compatible vehicle-driver pairs)
   - Phase 2: Nearest Neighbor route construction with priority bonus weighting

3. **Advanced Algorithm Design (Section 5)** — I designed the full Genetic Algorithm:
   - Chromosome encoding (permutation + split points)
   - Fitness function with penalty terms
   - Order Crossover (OX) operator adapted for VRP
   - Multi-type mutation (swap, inversion, split shift, insertion)
   - 2-opt local search integration (memetic approach)
   - Parameter selection (population=80, generations=300, crossover=0.85, mutation=0.20)

4. **Constraint Analysis** — I classified which constraints are hard (must never violate) vs. soft (penalized in objective), and designed the penalty weights accordingly.

5. **Limitations & Improvements (Sections 7-8)** — I analyzed what our model cannot do (no real traffic, no split deliveries, deterministic) and proposed concrete improvement paths.

6. **Final Report Coordination** — I ensured all sections were mathematically consistent and the narrative flowed logically.

---

## What I Learned

- How to translate a vague real-world problem into a formal mathematical model
- The difference between exact methods (MILP) and metaheuristics (GA) — and when each is appropriate
- That explaining trade-offs is more valuable than claiming optimality
- How to design a fitness function that balances multiple competing objectives
- The importance of having a naive baseline to measure improvement against

---

## Challenges I Faced

- The hardest part was designing the chromosome encoding. A bad encoding makes crossover destroy good solutions. I spent significant time studying VRP literature before settling on the permutation + split approach.
- Tuning GA parameters required many experiments. Too high mutation destroys convergence; too low gets stuck in local optima.
- Writing formal constraints in mathematical notation while keeping them implementable was a constant balancing act.

---

## Time Spent

| Week | Hours | Focus |
|------|-------|-------|
| 1 | 4h | Understanding problem, initial constraint identification |
| 2 | 8h | Full mathematical model, formal notation |
| 3 | 6h | Naive algorithm design, pseudocode |
| 4 | 4h | GA design, fitness function, operator selection |
| 5 | 6h | Limitations analysis, improvement proposals |
| 6 | 8h | Final report, coherence check, presentation prep |
| Total  36 ( approx  )

---

## My Role in the Team

I was the technical leader. When Abdulaziz needed to implement something, I provided the pseudocode and logic. When Omar needed to understand what data to collect, I told him which parameters the model required. I made the key architectural decisions (which algorithm, which constraints matter most, which trade-offs to accept).

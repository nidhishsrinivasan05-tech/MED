# My Personal Journey — Abdulaziz Eusman

**Role:** Software Engineer & Frontend/UI Designer
**Email:** abdulaziz.eusman@epita.fr / azoz.eusman@gmail.com
**Phone:** 06 27 36 83 65

---

## What I Did

I was responsible for turning the mathematical designs into working software. I built both the Python optimization prototype and the full web application.

### My Contributions:

1. **Python Prototype — Data Models (`models.py`)** — I implemented all the core data structures: Location, DeliveryPoint, Vehicle, Driver, Route, RouteStop, Solution. Also the Haversine distance function and travel time calculator.

2. **Naive Solver Implementation (`naive_solver.py`)** — I coded the greedy assignment algorithm and nearest neighbor route builder based on Nidhish's pseudocode. Made sure all constraints (capacity, cold chain, driver certs) were checked correctly.

3. **Advanced Solver Implementation (`advanced_solver.py`)** — I implemented the full Genetic Algorithm:
   - Chromosome class with sequence + splits
   - Population initialization
   - Fitness evaluation (decoding chromosomes into routes)
   - Tournament selection, Order Crossover, multi-type mutation
   - 2-opt local search
   - Convergence detection (stagnation limit)

4. **Web Application (Frontend)** — I built the complete React application:
   - Login page with JWT authentication
   - Admin dashboard with charts (Recharts)
   - Route optimizer page with solver comparison
   - Interactive map (Leaflet) showing delivery routes
   - Fleet management (vehicles + drivers)
   - Delivery list with search, filter, sort
   - Live tracking system
   - Medical inventory page
   - Employee logs table
   - Responsive design with TailwindCSS + Framer Motion animations

5. **Web Application (Backend)** — I built the Node.js/Express API:
   - REST endpoints for all resources
   - JWT authentication with role-based access (admin/driver/hospital)
   - Request approval system
   - Notification system
   - Cloud backup simulation

6. **Testing & Debugging** — I ran the solvers, verified results matched expected values, and fixed edge cases.

---

## What I Learned

- How to translate pseudocode into efficient Python
- React component architecture and state management
- Building REST APIs with proper authentication
- The importance of code modularity — separating models, solvers, and presentation
- How genetic algorithms work in practice (not just theory)

---

## Challenges I Faced

- The GA crossover operator was tricky — standard crossover doesn't work for permutations. I had to implement Order Crossover (OX) which preserves relative order.
- Making the web app responsive while keeping the premium dark theme consistent across all pages.
- Connecting the Python optimization engine to the web frontend required careful API design.

---

## Time Spent

| Week | Hours | Focus |
|------|-------|-------|
| 1 | 2h | Project setup, understanding requirements |
| 2 | 4h | Data models, instance builder |
| 3 | 8h | Naive solver, advanced solver implementation |
| 4 | 8h | Web app frontend + backend |
| 5 | 4h | Map integration, tracking, polish |
| 6 | 4h | Testing, bug fixes, final demo |
| Total  30 (approx) |

---

## My Role in the Team

I was the builder. Nidhish designed the algorithms and I made them run. Omar provided the data and I structured it into code. I also owned the entire web application — from UI design to API endpoints. When something needed to work, I made it work.

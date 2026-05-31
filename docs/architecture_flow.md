# MediRoute77 — Architecture Flow & Technology Choices

---

## System Architecture Overview

```
┌──────────────────────────────────────────────────────────────────────────────┐
│                              USER (Browser)                                   │
│                                                                              │
│   Admin sees: Dashboard, Drivers, Deliveries, Map, Tracking, Inventory,      │
│               Requests, Orders, Logs, Notifications                          │
│   Driver sees: My Tasks, My Route Map, Notifications                         │
│   Hospital sees: My Deliveries, Order Products, Delivery Map, Notifications  │
└──────────────────────────────────┬───────────────────────────────────────────┘
                                   │
                                   │ HTTP Requests
                                   ▼
┌──────────────────────────────────────────────────────────────────────────────┐
│                     FRONTEND — React + Vite (port 5173)                       │
│                                                                              │
│  App.jsx ─── Routes + Sidebar + Role-based navigation                        │
│     │                                                                        │
│     ├── pages/Login.jsx ──────── Authentication form                         │
│     ├── pages/Landing.jsx ────── Animated home page                          │
│     ├── pages/AdminDashboard.jsx ── KPI cards + charts (Recharts)            │
│     ├── pages/Drivers.jsx ────── Driver fleet with photos + abilities        │
│     ├── pages/Deliveries.jsx ─── CRUD + status management                   │
│     ├── pages/Tracking.jsx ──── Auto-refresh GPS (every 5s)                  │
│     ├── pages/MapPage.jsx ───── Leaflet map + animated routes                │
│     ├── pages/Inventory.jsx ─── Stock levels + expiry alerts                 │
│     ├── pages/Requests.jsx ──── Approve/reject driver requests               │
│     ├── pages/Orders.jsx ────── Hospital order management                    │
│     ├── pages/Logs.jsx ──────── Employee activity history                    │
│     ├── pages/Notifications.jsx ── Alert system                              │
│     ├── pages/DriverView.jsx ─── Driver's personal tasks                     │
│     ├── pages/DriverMap.jsx ──── Driver's route on map                       │
│     ├── pages/HospitalView.jsx ── Hospital's deliveries                      │
│     ├── pages/HospitalMap.jsx ─── Hospital's delivery map                    │
│     └── pages/OrderProducts.jsx ── Hospital ordering interface               │
│                                                                              │
│  services/api.js ─── THE LINK: connects all pages to backend                │
│     │                                                                        │
│     └── Every page calls api.method() → fetch('/api/...') with JWT token     │
│                                                                              │
│  vite.config.js ─── proxy: '/api' → http://localhost:4000                    │
└──────────────────────────────────┬───────────────────────────────────────────┘
                                   │
                    Vite Dev Proxy: /api → localhost:4000
                                   │
                                   ▼
┌──────────────────────────────────────────────────────────────────────────────┐
│                    BACKEND — Node.js + Express (port 4000)                    │
│                                                                              │
│  index.js ─── Entry point, mounts routes, starts server                      │
│     │                                                                        │
│     ├── routes/auth.js ──── POST /api/auth/login → verify password → JWT     │
│     │                                                                        │
│     └── routes/api.js ──── ALL protected endpoints:                          │
│            │                                                                 │
│            ├── GET  /api/dashboard ──── aggregated stats                     │
│            ├── GET  /api/drivers ─────── all driver profiles                 │
│            ├── GET  /api/drivers/:id ─── single driver + deliveries          │
│            ├── GET  /api/vehicles ────── fleet specs                         │
│            ├── GET  /api/hospitals ───── client list                         │
│            ├── GET  /api/deliveries ──── all deliveries (role-filtered)      │
│            ├── PATCH /api/deliveries/:id/status ── update status             │
│            ├── POST /api/deliveries/:id/assign ─── assign driver             │
│            ├── GET  /api/inventory ───── 20 medical items                    │
│            ├── GET  /api/inventory/critical ── expiring items                │
│            ├── GET  /api/requests ────── driver requests                     │
│            ├── POST /api/requests ────── create request                      │
│            ├── PATCH /api/requests/:id ── approve/reject                     │
│            ├── GET  /api/notifications ── user alerts                        │
│            ├── PATCH /api/notifications/:id/read ── mark read               │
│            ├── GET  /api/logs ────────── activity history                    │
│            ├── GET  /api/tracking ────── simulated GPS positions             │
│            ├── POST /api/backup ──────── cloud sync                          │
│            ├── GET  /api/orders ──────── hospital orders                     │
│            ├── POST /api/orders ──────── place order                         │
│            ├── PATCH /api/orders/:id/approve ── approve + assign             │
│            └── PATCH /api/orders/:id/reject ─── reject with reason           │
│                                                                              │
│  middlewares/auth.js ─── JWT verification + role-based access control         │
│     │                                                                        │
│     └── Checks: token valid? → token expired? → user role allowed?           │
│                                                                              │
│  database/data.js ─── In-memory database (auto-generated)                    │
│     │                                                                        │
│     └── 16 users, 10 drivers, 12 vehicles, 10 hospitals,                     │
│         30 deliveries, 20 items, 10 requests, 50 logs, 30 notifications      │
└──────────────────────────────────────────────────────────────────────────────┘

                                   │
            ┌──────────────────────┼──────────────────────┐
            │                      │                      │
            ▼                      ▼                      ▼
┌───────────────────┐  ┌───────────────────┐  ┌───────────────────────┐
│  Python FastAPI   │  │  Java Spring Boot │  │  PostgreSQL / H2      │
│  (port 8000)      │  │  (port 8080)      │  │  (Database)           │
│                   │  │                   │  │                       │
│  Optimization     │  │  Enterprise       │  │  schema.sql           │
│  Engine           │  │  Alternative      │  │  • app_users          │
│                   │  │                   │  │  • delivery_points    │
│  /api/optimize    │  │  Same endpoints   │  │  • vehicles           │
│  → naive solver   │  │  + JPA + Security │  │  • drivers            │
│  → GA + 2-opt     │  │  + H2/PostgreSQL  │  │  • optimization_runs  │
└───────────────────┘  └───────────────────┘  └───────────────────────┘
```

---

## Data Flow — Step by Step

### 1. User Opens App
```
Browser → localhost:5173 → Vite serves React app → Login page renders
```

### 2. User Logs In
```
Login.jsx → api.login(username, password)
         → POST /api/auth/login { username, password }
         → Express receives → bcrypt.compare(password, hash)
         → If valid → jwt.sign({ userId, role, username })
         → Returns { token, user }
         → Frontend stores in localStorage (mr_token, mr_user)
         → Redirects to dashboard
```

### 3. User Views a Page (e.g., Dashboard)
```
AdminDashboard.jsx → useEffect → api.dashboard()
                   → fetch('/api/dashboard', { headers: { Authorization: 'Bearer <token>' } })
                   → Vite proxy → http://localhost:4000/api/dashboard
                   → Express → middlewares/auth.js verifies JWT
                   → routes/api.js → reads from database/data.js
                   → Returns JSON { totalDeliveries, activeDrivers, ... }
                   → React renders KPI cards + charts
```

### 4. Admin Assigns a Driver to Delivery
```
Deliveries.jsx → api.assignDelivery(deliveryId, driverId)
              → POST /api/deliveries/DEL025/assign { driverId: 'DRV003' }
              → Middleware checks: role === 'admin'? ✓
              → Updates delivery in memory
              → Returns updated delivery
              → React re-renders delivery card with new driver
```

### 5. Route Optimization (Python Backend)
```
Optimizer page → POST /api/optimize { mode: 'compare' }
             → FastAPI receives request
             → Builds instance (14 delivery points, vehicles, drivers)
             → Runs naive_solver → 182 km, 50% on-time
             → Runs advanced_solver (GA + 2-opt) → 155.5 km, 100% on-time
             → Returns both solutions with route details
             → Frontend renders comparison charts
```

---

## Technology Choices — What We Used & Why

### Frontend

| Technology | What It Does | Why We Chose It |
|-----------|-------------|-----------------|
| **React 18** | UI framework — builds all pages as components | Component-based architecture, virtual DOM for fast updates, massive ecosystem, industry standard |
| **Vite 5** | Build tool + dev server | 10x faster than Webpack, instant Hot Module Replacement (HMR), built-in proxy for API calls |
| **TailwindCSS 3** | Styling — all visual design | Utility-first (no separate CSS files), consistent spacing/colors, responsive design built-in |
| **Framer Motion** | Animations — page transitions, card entrances | Declarative API (just add `initial` + `animate` props), smooth 60fps, React-native |
| **Leaflet + React-Leaflet** | Maps — route visualization, driver tracking | Free & open-source (no API key), lightweight (40KB), supports markers + polylines + custom tiles |
| **Recharts** | Charts — dashboard KPIs, delivery stats | Built specifically for React, responsive, lightweight compared to D3 |
| **Lucide React** | Icons — sidebar, buttons, status indicators | Modern design, tree-shakeable (only imports what you use), consistent style |
| **React Router v6** | Navigation — page routing, role-based redirects | Declarative routes, lazy loading with `React.lazy()`, nested routes |
| **clsx** | Conditional CSS classes | Clean syntax for dynamic class names (status colors, active states) |

### Backend (Node.js — Primary)

| Technology | What It Does | Why We Chose It |
|-----------|-------------|-----------------|
| **Node.js** | Runtime — executes JavaScript server-side | Same language as frontend (JavaScript everywhere), non-blocking I/O, fast for API servers |
| **Express 4** | Web framework — handles HTTP requests/responses | Minimal, flexible, middleware-based, most popular Node.js framework |
| **jsonwebtoken** | Authentication — creates and verifies JWT tokens | Stateless auth (no sessions), scalable, token contains user info |
| **bcryptjs** | Security — hashes passwords | Industry standard, resistant to brute force (salt + rounds), pure JS (no native deps) |
| **cors** | Cross-origin — allows frontend to call backend | Required when frontend and backend run on different ports |
| **uuid** | Unique IDs — generates IDs for new records | RFC-compliant, collision-resistant, no database needed |

### Backend (Python — Optimization)

| Technology | What It Does | Why We Chose It |
|-----------|-------------|-----------------|
| **FastAPI** | Web framework — serves optimization endpoints | Async by default, auto-generates Swagger docs, type validation with Pydantic |
| **Pydantic** | Data validation — request/response schemas | Automatic type checking, clear error messages, integrates with FastAPI |
| **python-jose** | JWT — authentication tokens | Same JWT standard as Node.js backend, compatible tokens |
| **bcrypt** | Password hashing | Same algorithm as Node.js backend, interoperable |
| **cachetools** | Caching — stores optimization results (5 min TTL) | Avoids re-running expensive GA solver for same inputs |
| **uvicorn** | ASGI server — runs FastAPI | High performance, supports async, auto-reload in dev |

### Backend (Java — Enterprise)

| Technology | What It Does | Why We Chose It |
|-----------|-------------|-----------------|
| **Spring Boot 3.2** | Framework — full enterprise backend | Auto-configuration, production-ready, massive ecosystem |
| **Spring Data JPA** | Database — ORM for entities | No SQL writing needed, repository pattern, automatic queries |
| **Spring Security** | Auth — JWT filter chain | Industry standard for Java security, role-based access |
| **H2 Database** | Dev database — in-memory SQL | Zero config, auto-creates tables, perfect for demos |
| **PostgreSQL** | Prod database — persistent storage | ACID-compliant, handles complex queries, scales well |
| **Lombok** | Code reduction — auto-generates getters/setters | Less boilerplate, cleaner entity classes |
| **JJWT** | JWT library — token creation/verification | Well-maintained, supports all JWT algorithms |

### Optimization Algorithms

| Algorithm | What It Does | Why We Chose It |
|-----------|-------------|-----------------|
| **Greedy Assignment** | Phase 1 of naive solver — assigns deliveries to vehicles | Simple, fast, always produces a feasible solution as baseline |
| **Nearest Neighbor** | Phase 2 of naive solver — builds route order | O(n²) complexity, intuitive, good starting point |
| **Genetic Algorithm** | Advanced solver — evolves population of solutions | Handles multi-objective optimization, explores diverse solutions, well-studied for VRP |
| **Order Crossover (OX)** | GA operator — combines two parent solutions | Preserves relative order (critical for permutation problems like routing) |
| **2-opt Local Search** | Refinement — improves routes by uncrossing | Simple but effective, O(n²) per route, guaranteed improvement |
| **Haversine Formula** | Distance calculation — GPS to km | Accurate for short distances (<100km), accounts for Earth's curvature |

### Data & Infrastructure

| Technology | What It Does | Why We Chose It |
|-----------|-------------|-----------------|
| **In-Memory Database** | Stores all data in JavaScript objects | Zero setup, instant startup, perfect for demo (no DB install needed) |
| **JSON** | Data format — API communication | Universal, human-readable, native to JavaScript |
| **localStorage** | Client storage — JWT token + user info | Persists across page refreshes, simple key-value API |
| **Vite Proxy** | Dev networking — forwards /api to backend | No CORS issues in development, transparent to frontend code |

---

## File Connection Map — What Links to What

```
┌─────────────────────────────────────────────────────────────────┐
│                    THE CRITICAL FILES                             │
└─────────────────────────────────────────────────────────────────┘

services/api.js ←──── EVERY page imports this
       │
       │  api.req('/dashboard') → fetch with JWT header
       │
       ▼
vite.config.js ←──── proxy config: '/api' → 'http://localhost:4000'
       │
       │  rewrites URL transparently
       │
       ▼
server/index.js ←──── Express entry point
       │
       ├── mounts routes/auth.js (public: login)
       └── mounts routes/api.js (protected: everything else)
              │
              │  every route passes through:
              ▼
       middlewares/auth.js ←──── JWT verification gate
              │
              │  if valid token + correct role:
              ▼
       database/data.js ←──── all data lives here
              │
              │  generated by:
              ▼
       database/generate-data.js ←──── run this to regenerate data
```

---

## Authentication Flow Diagram

```
┌──────────┐         ┌──────────┐         ┌──────────────┐
│  Browser │         │ Express  │         │ data.js      │
│  (React) │         │ Server   │         │ (users DB)   │
└────┬─────┘         └────┬─────┘         └──────┬───────┘
     │                     │                      │
     │ POST /api/auth/login│                      │
     │ { user, pass }      │                      │
     │────────────────────>│                      │
     │                     │  find user           │
     │                     │─────────────────────>│
     │                     │  return user record  │
     │                     │<─────────────────────│
     │                     │                      │
     │                     │ bcrypt.compare(pass, hash)
     │                     │                      │
     │                     │ jwt.sign({ id, role, name })
     │                     │                      │
     │ { token, user }     │                      │
     │<────────────────────│                      │
     │                     │                      │
     │ Store token in      │                      │
     │ localStorage        │                      │
     │                     │                      │
     │ GET /api/dashboard  │                      │
     │ Authorization:      │                      │
     │ Bearer <token>      │                      │
     │────────────────────>│                      │
     │                     │ jwt.verify(token)    │
     │                     │ check role           │
     │                     │─────────────────────>│
     │                     │  return data         │
     │ { stats... }        │<─────────────────────│
     │<────────────────────│                      │
     │                     │                      │
```

---

## Role-Based Access — Who Sees What

```
                    ┌─────────────────────┐
                    │      LOGIN          │
                    │  (all users enter)  │
                    └──────────┬──────────┘
                               │
              ┌────────────────┼────────────────┐
              │                │                │
              ▼                ▼                ▼
     ┌────────────┐   ┌────────────┐   ┌────────────┐
     │   ADMIN    │   │   DRIVER   │   │  HOSPITAL  │
     │            │   │            │   │            │
     │ Dashboard  │   │ My Tasks   │   │ My Orders  │
     │ Drivers    │   │ My Map     │   │ Order New  │
     │ Deliveries │   │ Notifs     │   │ Track Map  │
     │ Tracking   │   │            │   │ Notifs     │
     │ Map        │   └────────────┘   └────────────┘
     │ Inventory  │
     │ Requests   │
     │ Orders     │
     │ Logs       │
     │ Notifs     │
     └────────────┘
```

---

## Optimization Engine — Algorithm Flow

```
┌─────────────────────────────────────────────────────────────────┐
│                    INPUT                                          │
│                                                                  │
│  14 Delivery Points (real GPS in Seine-et-Marne 77)              │
│  5 Vehicles (Kangoo, Boxer, Sprinter, e-Berlingo, Iveco)         │
│  10 Drivers (with certs: ADR, Cold Chain, Permis C)              │
│  Depot: Brou-sur-Chantereine (48.8747°N, 2.6452°E)              │
└──────────────────────────────────┬──────────────────────────────┘
                                   │
                    ┌──────────────┼──────────────┐
                    │                             │
                    ▼                             ▼
┌──────────────────────────┐    ┌──────────────────────────────────┐
│     NAIVE SOLVER         │    │     ADVANCED SOLVER (GA + 2-opt) │
│                          │    │                                  │
│  1. Sort by priority     │    │  1. Random population (80)       │
│     (URGENT first)       │    │                                  │
│                          │    │  2. Evaluate fitness:            │
│  2. Greedy assign to     │    │     cost×0.35 + time×0.25 +     │
│     first compatible     │    │     CO₂×0.15 + penalty×0.20 +   │
│     vehicle+driver       │    │     balance×0.05                 │
│                          │    │                                  │
│  3. Nearest neighbor     │    │  3. Tournament select (k=3)      │
│     route from depot     │    │                                  │
│                          │    │  4. Order Crossover (85%)        │
│  Result:                 │    │                                  │
│  • 182 km               │    │  5. Mutation (20%):              │
│  • €42.45               │    │     swap/invert/split/insert     │
│  • 42.5 kg CO₂          │    │                                  │
│  • 50% on-time          │    │  6. 2-opt every 10 gen           │
│                          │    │     (top 10% of population)      │
└──────────────────────────┘    │                                  │
                                │  7. Stop: 300 gen or 40 stagnant │
                                │                                  │
                                │  Result:                         │
                                │  • 155.5 km (-14.6%)             │
                                │  • €36.58 (-13.8%)               │
                                │  • 33.8 kg CO₂ (-20.5%)         │
                                │  • 100% on-time (+50 pts)        │
                                └──────────────────────────────────┘
```

---

## Deployment Architecture

```
┌─────────────────────────────────────────────────────────┐
│                    start.bat (one-click)                  │
│                                                          │
│  1. Starts: cd mediroute-pro/server && node index.js     │
│     → Express backend on port 4000                       │
│                                                          │
│  2. Starts: cd mediroute-pro/client && npm run dev       │
│     → Vite dev server on port 5173                       │
│                                                          │
│  3. Opens: http://localhost:5173                          │
└─────────────────────────────────────────────────────────┘
```

---

## Summary — One Sentence Per Technology

| Tech | One-liner |
|------|-----------|
| React | Builds the UI as reusable components |
| Vite | Bundles code and proxies API calls to backend |
| TailwindCSS | Styles everything with utility classes |
| Framer Motion | Animates page transitions and card entrances |
| Leaflet | Renders interactive maps with delivery routes |
| Recharts | Draws dashboard charts (bar, pie, line) |
| Express | Handles all HTTP requests and serves JSON |
| JWT | Authenticates users without server-side sessions |
| bcrypt | Hashes passwords so they're never stored in plain text |
| FastAPI | Serves the optimization endpoint with auto-docs |
| Genetic Algorithm | Evolves delivery routes over 300 generations |
| 2-opt | Uncrosses routes by reversing segments |
| Spring Boot | Enterprise Java backend with database persistence |
| H2/PostgreSQL | Stores data permanently (vs in-memory for demo) |

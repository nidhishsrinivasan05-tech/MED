# MediRoute77 — Medical Delivery Route Optimization Platform

## EPITA Real-Life Assessment (RLA) Project

> **A full-stack medical delivery logistics platform** that optimizes delivery routes for pharmaceutical and medical supplies across Seine-et-Marne (77), France using Genetic Algorithm + 2-opt Local Search.

---

## Table of Contents

1. [Project Overview](#project-overview)
2. [Architecture Flow](#architecture-flow)
3. [Folder Structure — Where Everything Lives](#folder-structure--where-everything-lives)
4. [Tech Stack — Why We Used It](#tech-stack--why-we-used-it)
5. [How the Parts Connect](#how-the-parts-connect)
6. [The Optimization Engine](#the-optimization-engine)
7. [Authentication Flow](#authentication-flow)
8. [API Endpoints](#api-endpoints)
9. [Pages & Features](#pages--features)
10. [Dataset](#dataset)
11. [Results](#results)
12. [How to Run](#how-to-run)
13. [Login Credentials](#login-credentials)
14. [Team](#team)

---

## Project Overview

MediRoute77 solves the **HC-VRPTW-MF** (Heterogeneous Capacitated Vehicle Routing Problem with Time Windows and Mixed Fleet) — an NP-hard combinatorial optimization problem.

The platform manages:
- **Route optimization** for medical deliveries (oxygen, vaccines, blood packs, plasma)
- **Fleet management** (4 vehicle types: small, medium, large, electric)
- **Driver scheduling** with certifications (ADR, GDP, Cold Chain, Permis C)
- **10 drivers** with special abilities and status tracking (active, delivering, on_break, fired)
- **10 drivers** with unique special abilities and status tracking
- **Cold chain compliance** (ambient, refrigerated +2°C to +8°C, frozen -18°C to -25°C)
- **Real-time tracking** with simulated GPS
- **Multi-role access** (Admin, Driver, Hospital)
- **Hospital ordering system** for medical supplies

---

## Architecture Flow

```
┌─────────────────────────────────────────────────────────────────────────┐
│                        USER (Browser)                                    │
└───────────────────────────────┬─────────────────────────────────────────┘
                                │
                    ┌───────────▼───────────┐
                    │   React Frontend      │
                    │   (Vite, port 5173)   │
                    │                       │
                    │  • Login Page          │
                    │  • Admin Dashboard     │
                    │  • Driver Dashboard    │
                    │  • Hospital Portal     │
                    │  • Live Map (Leaflet)  │
                    │  • Route Optimizer     │
                    │  • Inventory           │
                    │  • Orders              │
                    └───────────┬───────────┘
                                │
                    Vite Proxy: /api → localhost:4000
                                │
                    ┌───────────▼───────────┐
                    │   Express Backend     │
                    │   (Node.js, port 4000)│
                    │                       │
                    │  /api/auth → JWT      │
                    │  /api/dashboard       │
                    │  /api/deliveries      │
                    │  /api/drivers         │
                    │  /api/vehicles        │
                    │  /api/hospitals       │
                    │  /api/inventory       │
                    │  /api/tracking        │
                    │  /api/requests        │
                    │  /api/orders          │
                    │  /api/logs            │
                    │  /api/notifications   │
                    │  /api/backup          │
                    └───────────┬───────────┘
                                │
              ┌─────────────────┼─────────────────┐
              │                 │                   │
    ┌─────────▼──────┐  ┌──────▼──────┐  ┌───────▼────────┐
    │  JWT Middleware │  │ Role-Based  │  │  In-Memory DB  │
    │  (Verify Token)│  │ Access Ctrl │  │                │
    └────────────────┘  │ admin/driver│  │ • 16 Users     │
                        │ /hospital   │  │ • 10 Drivers   │
                        └─────────────┘  │ • 12 Vehicles  │
                                         │ • 10 Hospitals │
                                         │ • 30 Deliveries│
                                         │ • 20 Med Items │
                                         └────────────────┘

    ┌─────────────────────────────────────────────────────────────────┐
    │              OPTIMIZATION ENGINE (Python FastAPI, port 8000)     │
    │                                                                  │
    │  ┌──────────────────┐         ┌──────────────────────────────┐  │
    │  │  Naive Solver    │         │  Advanced Solver (GA + 2-opt)│  │
    │  │                  │         │                              │  │
    │  │ 1. Greedy Assign │         │ 1. Population Init (80)      │  │
    │  │    (by priority) │         │ 2. Tournament Selection      │  │
    │  │ 2. Nearest       │         │ 3. Order Crossover (OX)      │  │
    │  │    Neighbor Route│         │ 4. Multi-type Mutation       │  │
    │  │                  │         │ 5. 2-opt Local Search        │  │
    │  │ Result: Baseline │         │ 6. Elitism (top 5%)          │  │
    │  │ 182 km, 50% OT   │         │                              │  │
    │  └──────────────────┘         │ Result: Optimized            │  │
    │                               │ 155.5 km, 100% OT            │  │
    │                               └──────────────────────────────┘  │
    │                                                                  │
    │  Domain Models: Vehicle, Driver, DeliveryPoint, Route, Solution  │
    │  Instance: 14 delivery points, 5 vehicles, 10 drivers (real GPS) │
    └─────────────────────────────────────────────────────────────────┘
```

---

## Folder Structure — Where Everything Lives

```
mediroute_rla-main/
│
├── start.bat                          ← ONE-CLICK LAUNCHER (starts server + client)
├── README.md                          ← THIS FILE
│
├── mediroute-pro/                     ← MAIN APPLICATION (what you demo)
│   ├── client/                        ← FRONTEND (React + Vite)
│   │   ├── src/
│   │   │   ├── App.jsx               ← ROUTING + SIDEBAR + ROLE LOGIC
│   │   │   ├── services/api.js       ← API CLIENT (connects frontend → backend)
│   │   │   ├── driverImages.js       ← Driver photo mapping
│   │   │   ├── components/           ← Reusable UI components (Avatar, etc.)
│   │   │   └── pages/                ← All page components:
│   │   │       ├── Login.jsx         ← Authentication page
│   │   │       ├── Landing.jsx       ← Home/landing page
│   │   │       ├── AdminDashboard.jsx← Admin stats + charts
│   │   │       ├── Deliveries.jsx    ← Delivery management (CRUD)
│   │   │       ├── Drivers.jsx       ← Fleet driver profiles
│   │   │       ├── Tracking.jsx      ← Live GPS tracking (auto-refresh 5s)
│   │   │       ├── MapPage.jsx       ← Route map (Leaflet + animated routes)
│   │   │       ├── Inventory.jsx     ← Medical inventory + expiry alerts
│   │   │       ├── Requests.jsx      ← Driver requests (approve/reject)
│   │   │       ├── Orders.jsx        ← Hospital order management
│   │   │       ├── OrderProducts.jsx ← Hospital product ordering
│   │   │       ├── Logs.jsx          ← Employee activity history
│   │   │       ├── Notifications.jsx ← Real-time alert system
│   │   │       ├── DriverView.jsx    ← Driver's personal dashboard
│   │   │       ├── DriverMap.jsx     ← Driver's route map
│   │   │       ├── HospitalView.jsx  ← Hospital's delivery view
│   │   │       └── HospitalMap.jsx   ← Hospital's delivery map
│   │   ├── public/images/            ← Driver profile photos + logo
│   │   ├── package.json              ← Frontend dependencies
│   │   └── vite.config.js            ← Vite config (proxy /api → :4000)
│   │
│   └── server/                        ← BACKEND (Node.js + Express)
│       ├── index.js                   ← Express app entry point (port 4000)
│       ├── routes/
│       │   ├── auth.js               ← Login + JWT token generation
│       │   └── api.js                ← ALL API routes (dashboard, CRUD, etc.)
│       ├── middlewares/
│       │   └── auth.js               ← JWT verification + role checking
│       ├── database/
│       │   ├── data.js               ← Pre-loaded in-memory database (3000+ lines)
│       │   ├── generate-data.js      ← Data generation script
│       │   └── generate.js           ← Alternative data generator
│       └── package.json              ← Backend dependencies
│
├── mediroute-app/                     ← OPTIMIZATION-FOCUSED APP
│   ├── backend/                       ← PYTHON FASTAPI (port 8000)
│   │   ├── app/
│   │   │   ├── main.py              ← FastAPI app + all endpoints
│   │   │   ├── models.py            ← Domain models (Vehicle, Driver, Route, etc.)
│   │   │   ├── schemas.py           ← Pydantic request/response validation
│   │   │   ├── auth.py              ← JWT auth + multi-role user database
│   │   │   ├── config.py            ← App settings (JWT secret, expiry)
│   │   │   ├── instance.py          ← Problem instance (14 delivery points, real GPS)
│   │   │   ├── tracking.py          ← Live tracking + notifications + inventory
│   │   │   └── solvers/
│   │   │       ├── __init__.py       ← Solver exports
│   │   │       ├── naive_solver.py   ← GREEDY + NEAREST NEIGHBOR
│   │   │       └── advanced_solver.py← GENETIC ALGORITHM + 2-OPT
│   │   └── requirements.txt          ← Python dependencies
│   │
│   ├── backend-java/                  ← JAVA SPRING BOOT (port 8080)
│   │   ├── pom.xml                   ← Maven config (Spring Boot 3.2.1, JPA, JWT)
│   │   └── src/main/java/com/mediroute77/
│   │       ├── MediRouteApplication.java  ← Spring Boot entry point
│   │       ├── model/               ← JPA entities (DeliveryPoint, Vehicle, etc.)
│   │       ├── repository/          ← Spring Data JPA repositories
│   │       ├── service/             ← OptimizerService, DistanceService
│   │       ├── controller/          ← REST controllers (Auth, Dashboard, Optimizer)
│   │       ├── security/            ← JwtService, JwtAuthFilter, SecurityConfig
│   │       ├── dto/                 ← Data Transfer Objects
│   │       └── config/              ← DataSeeder (auto-populates H2 database)
│   │
│   ├── frontend/                      ← REACT FRONTEND (shared with Python/Java)
│   │   └── src/pages/               ← Dashboard, Optimizer, MapView, Fleet, etc.
│   │
│   ├── database/
│   │   └── schema.sql               ← PostgreSQL/H2 schema + seed data
│   └── README.md                     ← mediroute-app specific docs
│
├── data/
│   └── dataset.py                    ← COMPLETE REALISTIC DATASET
│                                        (10 delivery points, 5 drivers, 4 vehicles,
│                                         all real GPS in Seine-et-Marne 77)
│
├── docs/                              ← FULL DOCUMENTATION (10 sections)
│   ├── 01_company_context.md         ← Company SWOT, KPIs, market analysis
│   ├── 02_dataset.md                 ← Dataset description + justification
│   ├── 03_mathematical_model.md      ← Formal MILP formulation (constraints)
│   ├── 04_naive_solution.md          ← Greedy + Nearest Neighbor explanation
│   ├── 05_advanced_optimization.md   ← GA + 2-opt algorithm details
│   ├── 06_innovative_features.md     ← What makes this project unique
│   ├── 07_limitations.md             ← Known limitations
│   ├── 08_improvements.md            ← Future improvements
│   ├── 09_project_management.md      ← Team workflow, timeline
│   ├── 10_client_interview.md        ← Client interview notes
│   └── architecture.mmd             ← Mermaid architecture diagram
│
├── deliverables/                      ← RLA SUBMISSION FILES
│   ├── assessment_grid_compliance.md
│   ├── classes_useful_for_group.md
│   ├── client_interview_transcription.md
│   ├── my_personal_journey_nidhish.md
│   ├── my_personal_journey_omar.md
│   └── my_personal_journey_abdulaziz.md
│
└── png/                               ← Driver profile images (source)
```

---

## Tech Stack — Why We Used It

| Layer | Technology | Why We Chose It |
|-------|-----------|-----------------|
| **Frontend Framework** | React 18 | Component-based, huge ecosystem, fast rendering with virtual DOM |
| **Build Tool** | Vite 5 | Instant HMR (Hot Module Replacement), 10x faster than Webpack |
| **Styling** | TailwindCSS 3 | Utility-first CSS, no context switching, consistent design system |
| **Animations** | Framer Motion | Declarative animations, smooth page transitions, React-native |
| **Maps** | Leaflet + React-Leaflet | Free, open-source, lightweight, no API key needed |
| **Charts** | Recharts | Built for React, responsive, lightweight vs D3 |
| **Icons** | Lucide React | Modern, consistent, tree-shakeable icon set |
| **Backend (Primary)** | Node.js + Express | Fast I/O, JavaScript everywhere, simple REST APIs |
| **Backend (Optimizer)** | Python FastAPI | Async, auto-docs (Swagger), Python has best math/algo libraries |
| **Backend (Enterprise)** | Java Spring Boot 3.2 | JPA, Security, production-grade, enterprise standard |
| **Authentication** | JWT (JSON Web Tokens) | Stateless, scalable, no server-side sessions needed |
| **Password Hashing** | bcrypt | Industry standard, resistant to rainbow table attacks |
| **Database (Dev)** | In-Memory / H2 | Zero config, instant startup, perfect for demos |
| **Database (Prod)** | PostgreSQL | Robust, ACID-compliant, handles complex queries |
| **Optimization** | Genetic Algorithm + 2-opt | Best balance of solution quality vs computation time for NP-hard VRP |
| **Routing** | React Router v6 | Declarative routing, lazy loading, nested routes |

---

## How the Parts Connect

### The Link That Connects Everything: `api.js`

**File:** `mediroute-pro/client/src/services/api.js`

This is the **single file that connects the frontend to the backend**. Every page calls methods from this API class:

```javascript
// Frontend calls api.dashboard() → sends GET /api/dashboard → Express handles it → returns JSON
const BASE = '/api';  // Vite proxies this to localhost:4000

class Api {
    async req(path, opts = {}) {
        headers.Authorization = `Bearer ${this.token}`;  // JWT attached to every request
        const res = await fetch(`${BASE}${path}`, { ...opts, headers });
        return res.json();
    }

    dashboard()    { return this.req('/dashboard'); }
    drivers()      { return this.req('/drivers'); }
    deliveries()   { return this.req('/deliveries'); }
    tracking()     { return this.req('/tracking'); }
    inventory()    { return this.req('/inventory'); }
    // ... all other endpoints
}
```

### Connection Chain:

```
React Page (e.g., AdminDashboard.jsx)
    │
    │ calls api.dashboard()
    ▼
api.js → fetch('/api/dashboard')
    │
    │ Vite proxy rewrites /api → http://localhost:4000/api
    ▼
Express server (index.js, port 4000)
    │
    │ routes to api.js router
    ▼
routes/api.js → router.get('/dashboard', ...)
    │
    │ passes through middleware
    ▼
middlewares/auth.js → verifies JWT token + checks role
    │
    │ reads from data store
    ▼
database/data.js → returns in-memory data
    │
    │ response sent back
    ▼
React Page receives JSON → renders UI
```

### Vite Proxy Config (the invisible link):

**File:** `mediroute-pro/client/vite.config.js`

```javascript
server: {
    proxy: {
        '/api': 'http://localhost:4000'  // This is what connects frontend to backend
    }
}
```

---

## The Optimization Engine

### Problem: HC-VRPTW-MF (NP-Hard)

Deliver medical supplies to 14 hospitals/pharmacies with:
- Time windows (e.g., "deliver between 07:00–09:00")
- Vehicle capacity limits (weight + volume)
- Cold chain requirements (some items need refrigeration)
- Driver shift constraints + certifications
- Minimize: distance, cost, CO₂ emissions
- Maximize: on-time delivery rate

### Solver 1: Naive (Baseline)

**File:** `mediroute-app/backend/app/solvers/naive_solver.py`

```
Phase 1: Greedy Assignment
  → Sort deliveries by priority (URGENT first)
  → Assign each to first compatible vehicle+driver pair

Phase 2: Nearest Neighbor Routing
  → From depot, always go to closest unvisited point
  → Priority bonus: urgent gets 0.7x distance weight
```

### Solver 2: Advanced (Genetic Algorithm + 2-opt)

**File:** `mediroute-app/backend/app/solvers/advanced_solver.py`

```
1. INITIALIZATION
   → Population of 80 random chromosomes (delivery sequences + route splits)

2. EVALUATION (Multi-Objective Fitness)
   → Cost (35%) + Time (25%) + CO₂ (15%) + Penalties (20%) + Balance (5%)
   → Penalties: 500 per infeasible route, 1000 per unserved point
   → Urgent late penalty: 10x weight vs normal 3x

3. SELECTION
   → Tournament selection (k=3)

4. CROSSOVER
   → Order Crossover (OX) at rate 85%
   → Preserves relative order of deliveries

5. MUTATION (rate 20%)
   → Swap (40%): exchange two positions
   → Inversion (30%): reverse a segment
   → Split shift (20%): move route boundary
   → Insertion (10%): relocate one delivery

6. LOCAL SEARCH (every 10 generations)
   → 2-opt improvement on top 10% of population
   → Reverses segments to uncross routes

7. TERMINATION
   → Max 300 generations OR 40 generations without improvement
```

### Where the Solvers Are Called:

**File:** `mediroute-app/backend/app/main.py`

```python
@app.post("/api/optimize")
async def optimize(request: OptimizeRequest):
    if request.mode == "naive":
        solution = solve_naive(deliveries, vehicles, drivers)
    elif request.mode == "advanced":
        solution = solve_advanced(deliveries, vehicles, drivers)
    elif request.mode == "compare":
        naive_sol = solve_naive(deliveries, vehicles, drivers)
        advanced_sol = solve_advanced(deliveries, vehicles, drivers)
        # Returns both for comparison
```

---

## Authentication Flow

```
1. User enters credentials on Login page
       │
2. POST /api/auth/login { username, password }
       │
3. Server verifies password (bcrypt compare)
       │
4. Server generates JWT token (24h expiry)
       │  Payload: { userId, username, role, driverId? }
       │
5. Token + user info returned to frontend
       │
6. Frontend stores in localStorage:
       │  • mr_token (JWT string)
       │  • mr_user (user object with role)
       │
7. Every subsequent API call includes:
       │  Authorization: Bearer <token>
       │
8. Middleware verifies token on every request
       │  → Invalid/expired → 401 → auto-redirect to login
       │
9. Role-based access:
       • Admin: sees everything (dashboard, drivers, deliveries, inventory, etc.)
       • Driver: sees only their tasks + route map
       • Hospital: sees their deliveries + can order products
```

**Where auth lives:**
- Frontend login: `mediroute-pro/client/src/pages/Login.jsx`
- Token storage: `mediroute-pro/client/src/services/api.js` (localStorage)
- Backend auth route: `mediroute-pro/server/routes/auth.js`
- JWT middleware: `mediroute-pro/server/middlewares/auth.js`
- User database: `mediroute-pro/server/database/data.js`

---

## API Endpoints

| Method | Endpoint | Description | Access |
|--------|----------|-------------|--------|
| POST | `/api/auth/login` | Authenticate + get JWT | Public |
| GET | `/api/health` | Server health check | Public |
| GET | `/api/dashboard` | Aggregated stats | All roles |
| GET | `/api/drivers` | All driver profiles | Admin |
| GET | `/api/drivers/:id` | Single driver + their deliveries | Admin |
| GET | `/api/vehicles` | Fleet vehicle specs | Admin |
| GET | `/api/hospitals` | Hospital client list | Admin |
| GET | `/api/deliveries` | All deliveries (filtered by role) | All roles |
| PATCH | `/api/deliveries/:id/status` | Update delivery status | Driver |
| POST | `/api/deliveries/:id/assign` | Assign driver to delivery | Admin |
| GET | `/api/inventory` | Medical inventory (20 items) | Admin |
| GET | `/api/inventory/critical` | Items expiring within 24h | Admin |
| GET | `/api/requests` | Driver requests (break, vehicle swap) | Admin/Driver |
| POST | `/api/requests` | Create new request | Driver |
| PATCH | `/api/requests/:id` | Approve/reject request | Admin |
| GET | `/api/notifications` | User notifications | All roles |
| PATCH | `/api/notifications/:id/read` | Mark notification as read | All roles |
| GET | `/api/logs` | Employee activity logs | Admin |
| GET | `/api/tracking` | Simulated GPS positions | All roles |
| POST | `/api/backup` | Trigger cloud backup | Admin |
| GET | `/api/orders` | Hospital orders | Admin/Hospital |
| POST | `/api/orders` | Place new order | Hospital |
| PATCH | `/api/orders/:id/approve` | Approve order + assign driver | Admin |
| PATCH | `/api/orders/:id/reject` | Reject order with reason | Admin |

---

## Pages & Features

### Admin Pages
| Page | File | What It Does |
|------|------|-------------|
| Landing | `Landing.jsx` | Animated home page with role-based navigation |
| Dashboard | `AdminDashboard.jsx` | KPI cards, delivery charts, fleet status, critical alerts |
| Deliveries | `Deliveries.jsx` | Full CRUD, status updates, assign drivers, search/filter |
| Drivers | `Drivers.jsx` | Driver profiles with photos, ratings, special abilities, status |
| Live Tracking | `Tracking.jsx` | Auto-refreshing GPS positions (every 5 seconds) |
| Route Map | `MapPage.jsx` | Leaflet map with animated delivery routes |
| Inventory | `Inventory.jsx` | 20 medical items, stock levels, expiry countdown |
| Requests | `Requests.jsx` | Driver requests: break, vehicle change, overtime, route change |
| Orders | `Orders.jsx` | Hospital order management (approve/reject/assign) |
| Logs | `Logs.jsx` | Full employee activity history |
| Notifications | `Notifications.jsx` | Real-time alert system |

### Driver Pages
| Page | File | What It Does |
|------|------|-------------|
| My Tasks | `DriverView.jsx` | Personal delivery queue, status updates |
| My Route Map | `DriverMap.jsx` | Personal route visualization on map |
| Notifications | `Notifications.jsx` | Delivery assignments, alerts |

### Hospital Pages
| Page | File | What It Does |
|------|------|-------------|
| My Deliveries | `HospitalView.jsx` | Track incoming deliveries + ETA |
| Order Products | `OrderProducts.jsx` | Browse and order medical supplies |
| Delivery Map | `HospitalMap.jsx` | See delivery driver locations on map |
| Notifications | `Notifications.jsx` | Delivery updates, order status |

---

## Dataset

**File:** `data/dataset.py`

All locations are **real addresses** in Seine-et-Marne (77), France:

- **Depot:** ZA Les Bordes, 77177 Brou-sur-Chantereine (48.8747°N, 2.6452°E)
- **10 Delivery Points:** CH Meaux, Pharmacie Lagny, Clinique du Bois, EHPAD Korian, CH Coulommiers, Pharmacie Chelles, Cabinet St-Thibault, Synlab Torcy, Polyclinique Lagny, DomusVi Noisiel
- **5 Drivers:** With certifications (ADR, GDP, Cold Chain), shift constraints, fatigue coefficients
- **4 Vehicles:** Kangoo (small), Boxer (medium), Sprinter (large), e-Berlingo (electric)
- **Priority Levels:** LOW (routine), MEDIUM (same-day), URGENT (within 2h)
- **Cold Chain:** Ambient (15–25°C), Refrigerated (+2°C to +8°C), Frozen (-18°C to -25°C)

---

## Results

| Metric | Naive Baseline | GA + 2-opt | Improvement |
|--------|---------------|------------|-------------|
| Total Distance | 182 km | 155.5 km | **-14.6%** |
| Total Cost | €42.45 | €36.58 | **-13.8%** |
| CO₂ Emissions | 42.5 kg | 33.8 kg | **-20.5%** |
| On-Time Rate | 50% | 100% | **+50 pts** |

---

## How to Run

### Option 1: One-Click (Windows) — Recommended

Double-click `start.bat` — it launches both server and client automatically.

### Option 2: Manual (mediroute-pro)

```bash
# Terminal 1 — Backend (port 4000)
cd mediroute-pro/server
npm install
node index.js

# Terminal 2 — Frontend (port 5173)
cd mediroute-pro/client
npm install
npm run dev
```

Open **http://localhost:5173**

### Option 3: Python Optimizer Backend (mediroute-app)

```bash
# Terminal 1 — Python Backend (port 8000)
cd mediroute-app/backend
pip install -r requirements.txt
uvicorn app.main:app --reload --port 8000

# Terminal 2 — Frontend (port 5173)
cd mediroute-app/frontend
npm install
npm run dev
```

### Option 4: Java Spring Boot Backend (mediroute-app)

```bash
# Requires Java 17+ and Maven
cd mediroute-app/backend-java
mvn spring-boot:run

# Frontend same as above
```

---

## Login Credentials

### mediroute-pro (all passwords: `password123`)

| Username | Role | What They See |
|----------|------|---------------|
| `admin` | Admin | Full dashboard, all management features |
| `anirudh` | Driver | Personal tasks, route map |
| `homelander` | Driver | Personal tasks, route map |
| `superman` | Driver | Personal tasks, route map |
| `songoku` | Driver | Personal tasks, route map |
| `vegeta` | Driver | Personal tasks, route map |
| `woman` | Driver | Personal tasks, route map |
| `tomcruise` | Driver | Personal tasks, route map |
| `vindiesel` | Driver | Personal tasks, route map |
| `woman` | Driver | Personal tasks, route map |
| `pitie` | Hospital | Deliveries, order products, map |
| `necker` | Hospital | Deliveries, order products, map |
| `saintlouis` | Hospital | Deliveries, order products, map |

### mediroute-app

| Username | Password | Role |
|----------|----------|------|
| `admin` | `mediroute2024` | Admin |
| `anirudh` | `driver123` | Driver |
| `homelander` | `driver123` | Driver |

---

## Team

- **NIDHISH SRINIVASAN**
- **OMAR**
- **ABDULAZIZ**

---

*Built for EPITA RLA Project — MediRoute77 Team*

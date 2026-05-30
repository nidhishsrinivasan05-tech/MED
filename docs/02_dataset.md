# Section 2 — Realistic Dataset

---

## 2.1 Overview

| Element          | Count | Total Demand | Notes                           |
|------------------|-------|--------------|----------------------------------|
| Delivery Points  | 10    | 212.5 kg / 284.5 L | 3 urgent, 4 medium, 3 low |
| Drivers          | 5     | —            | Various shift patterns            |
| Vehicles         | 4     | Payload range: 650–3500 kg | Mixed fleet (3 diesel + 1 EV) |
| Depot            | 1     | —            | 77177 Brou-sur-Chantereine        |

---

## 2.2 Delivery Points (10 Realistic Locations)

All locations are real healthcare facilities or pharmacies in Seine-et-Marne (77).

| ID   | Name                                   | City                  | Postal | Priority | Window        | Demand (kg/L) | Cold Chain    |
|------|----------------------------------------|-----------------------|--------|----------|---------------|---------------|---------------|
| DP01 | Centre Hospitalier de Meaux            | Meaux                 | 77100  | URGENT   | 07:00–09:00   | 48.0 / 62.0   | Refrigerated  |
| DP02 | Pharmacie des Deux Rivières            | Lagny-sur-Marne       | 77400  | MEDIUM   | 09:00–12:00   | 12.5 / 18.0   | Refrigerated  |
| DP03 | Clinique du Bois — Chirurgie           | Pontault-Combault     | 77340  | URGENT   | 07:30–09:30   | 22.0 / 28.5   | Ambient       |
| DP04 | EHPAD Korian La Dhuys                  | Brou-sur-Chantereine  | 77177  | LOW      | 10:00–16:00   | 9.0 / 14.0    | Ambient       |
| DP05 | CH de Coulommiers                      | Coulommiers           | 77120  | MEDIUM   | 08:00–11:00   | 65.0 / 85.0   | Frozen        |
| DP06 | Pharmacie Centrale de Chelles          | Chelles               | 77500  | MEDIUM   | 09:30–12:30   | 8.0 / 11.0    | Refrigerated  |
| DP07 | Cabinet Médical Saint-Thibault         | Saint-Thibault-Vignes | 77400  | LOW      | 11:00–17:00   | 4.5 / 6.5     | Ambient       |
| DP08 | Laboratoire Synlab 77 — Torcy          | Torcy                 | 77200  | URGENT   | 07:00–08:30   | 5.5 / 7.0     | Refrigerated  |
| DP09 | Polyclinique de Lagny-sur-Marne        | Lagny-sur-Marne       | 77400  | MEDIUM   | 08:30–11:30   | 31.0 / 42.0   | Refrigerated  |
| DP10 | DomusVi Les Merisiers                  | Noisiel               | 77186  | LOW      | 10:00–15:00   | 7.0 / 10.5    | Ambient       |

### Priority Distribution
```
URGENT  ███████░░░░░░░  3/10 (30%)  — DP01, DP03, DP08
MEDIUM  █████████░░░░░  4/10 (40%)  — DP02, DP05, DP06, DP09
LOW     ███░░░░░░░░░░░  3/10 (30%)  — DP04, DP07, DP10
```

### Cold Chain Requirements
```
Refrigerated (+2°C to +8°C)  ████████████  5/10  — DP01, DP02, DP06, DP08, DP09
Frozen (-18°C to -25°C)     ██░░░░░░░░░░  1/10  — DP05
Ambient (15–25°C)           ████████░░░░  4/10  — DP03, DP04, DP07, DP10
```

---

## 2.3 Drivers (5 Profiles)

| ID    | Name               | Shift        | Max Hours | Key Certifications          | Home Base           |
|-------|--------------------|--------------|-----------|------------------------------|---------------------|
| DRV01 | Karim Benzara      | 06:30–15:00  | 9.0 h     | GDP, ADR, Cold Chain, CACES  | Lagny-sur-Marne     |
| DRV02 | Marie-Claire O.    | 07:00–15:30  | 9.0 h     | GDP, Cold Chain, Permis C    | Meaux               |
| DRV03 | Thomas Guillard    | 07:30–16:00  | 9.0 h     | GDP, ADR                     | Brou-sur-Chantereine|
| DRV04 | Sandra Petit       | 08:00–16:30  | 8.0 h     | GDP, Cold Chain              | Chelles             |
| DRV05 | Lionel Marchetti   | 06:00–14:30  | 9.0 h     | GDP, ADR, Cold Chain, C, CACES| Coulommiers         |

### Key Constraints:
- **EU Working Time Directive:** max 9h driving per day, 4.5h continuous before mandatory 45-min break
- **ADR 6.2 certification** required to handle hazardous biological materials
- **Permis C** required for vehicle VEH03 (large truck, > 3.5 tonnes PTAC)
- **Cold Chain certification** required for handling refrigerated/frozen products

---

## 2.4 Vehicles (4 Types — Heterogeneous Fleet)

| ID    | Type     | Model                             | Payload | Volume  | Fuel     | CO₂/km | Speed (U/R/H)  | Range  | ZFE |
|-------|----------|-----------------------------------|---------|---------|----------|---------|-----------------|--------|-----|
| VEH01 | Small    | Renault Kangoo Express 1.5 dCi    | 650 kg  | 750 L   | Diesel   | 178 g   | 28/72/110 km/h  | 580 km | ✅  |
| VEH02 | Medium   | Peugeot Boxer L3H2 BlueHDi       | 1400 kg | 3300 L  | Diesel   | 293 g   | 24/65/100 km/h  | 640 km | ✅  |
| VEH03 | Large    | Mercedes Sprinter 519 CDI         | 3500 kg | 8100 L  | Diesel   | 380 g   | 20/60/90 km/h   | 520 km | ❌  |
| VEH04 | Electric | Citroën ë-Berlingo L2             | 800 kg  | 1050 L  | Electric | 0 g     | 30/70/100 km/h  | 275 km | ✅  |

### Cold Chain Capability Matrix

| Vehicle | Ambient | Refrigerated | Frozen |
|---------|---------|--------------|--------|
| VEH01   | ✅      | ✅           | ❌     |
| VEH02   | ✅      | ✅           | ✅     |
| VEH03   | ✅      | ✅           | ✅     |
| VEH04   | ✅      | ✅           | ❌     |

### Vehicle Selection Trade-offs

```
                  Cost ←────────────────────→ Capacity
     VEH04 (eco)  ███░░░░░░░  low cost, low capacity
     VEH01 (small) █████░░░░░  moderate cost, limited payload
     VEH02 (medium) ███████░░░  balanced
     VEH03 (large)  ██████████  high cost, max capacity
     
                  Speed ←────────────────────→ Environmental Impact
     VEH04 (eco)  ██████████  fastest urban, zero emission
     VEH01 (small) ████████░░  fast, moderate emissions
     VEH02 (medium) █████░░░░░  moderate speed, high emissions
     VEH03 (large)  ███░░░░░░░  slowest, highest emissions
```

---

## 2.5 Geographic Visualization

```
                    NORTH
                      │
                      │     ★ CH Meaux (DP01) — URGENT
                      │         48.96, 2.88
                      │
    ■ DEPOT           │
    48.87, 2.65       │
         ·─── Chelles (DP06) ───── Lagny (DP02, DP09)
         │                              │
    Torcy (DP08)                        └── St-Thibault (DP07)
    URGENT                              
         │
    Noisiel (DP10)
         │                                         ★ CH Coulommiers (DP05)
    Pontault (DP03)                                   48.81, 3.08
    URGENT                                            (furthest point, ~35km)
                      │
                    SOUTH

    Legend: ■ = Depot  ★ = Hospital  ● = Pharmacy/Clinic  ○ = EHPAD
    
    Distance from depot (approx):
    DP04: 0.5 km   (EHPAD Korian — almost next door)
    DP06: 5.0 km   (Chelles — southwest)
    DP08: 2.8 km   (Synlab Torcy — south)
    DP10: 3.8 km   (Noisiel — south)
    DP03: 9.2 km   (Pontault — south-southwest)
    DP02: 6.4 km   (Lagny pharmacie — east)
    DP09: 6.2 km   (Polyclinique Lagny — east)
    DP07: 5.5 km   (St-Thibault — east)
    DP01: 20.8 km  (CH Meaux — northeast)
    DP05: 34.7 km  (CH Coulommiers — far east)
```

---

## 2.6 Data Source & Methodology

| Aspect              | Approach                                                         |
|---------------------|------------------------------------------------------------------|
| Addresses           | Based on real healthcare facilities (verified via Pages Jaunes)   |
| GPS Coordinates     | Approximate centroids from OpenStreetMap data                     |
| Time Windows        | Estimated from typical hospital receiving hours in France         |
| Demand (kg/L)       | Estimated from published pharmaceutical logistics case studies    |
| Vehicle Specs       | Sourced from manufacturer datasheets (Renault, Peugeot, MB, etc) |
| CO2 Values          | ADEME (Agence de la transition écologique) reference values       |
| Driver constraints  | EU Regulation EC 561/2006 on driving hours                        |

> **Note:** In a production system, coordinates would be obtained from geocoding APIs (Nominatim, Google Maps) and distances from OSRM or Google Distance Matrix API.

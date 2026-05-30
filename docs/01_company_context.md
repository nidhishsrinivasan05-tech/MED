# Section 1 — Company Context & Market Analysis

---

## 1.1 Company Profile: MediRoute77

| Field              | Details                                                             |
|--------------------|---------------------------------------------------------------------|
| **Company Name**   | MediRoute77 SAS                                                     |
| **Founded**        | 2016                                                                |
| **Headquarters**   | ZA Les Bordes, 77177 Brou-sur-Chantereine, Seine-et-Marne, France  |
| **Legal Form**     | Société par Actions Simplifiée (SAS)                               |
| **Employees**      | 34 (including 8 drivers, 4 dispatchers, 3 logistics analysts)      |
| **Sector**         | Healthcare Logistics / Last-Mile Medical Delivery                   |
| **Annual Revenue** | ~€4.2M (2024 estimate)                                             |
| **Fleet**          | 12 vehicles (4 types, see Section 2)                               |
| **Certifications** | GDP (Good Distribution Practice – EU Directive 2013/C 343/01)      |
|                    | ISO 9001:2015, ADR Transport Class 6.2                              |
| **Coverage zone**  | Seine-et-Marne (77), eastern Île-de-France                         |

### Mission Statement
> "Deliver medical supplies reliably, on time, and safely to every healthcare professional in our territory — so that no patient waits because of a logistics failure."

---

## 1.2 Services Offered

| Service                        | Description                                                                |
|--------------------------------|----------------------------------------------------------------------------|
| **Standard Delivery**          | Scheduled daily rounds to clinics, pharmacies, nursing homes               |
| **Urgent / Stat Delivery**     | 2-hour guaranteed delivery for ICU/OR needs                                |
| **Cold Chain Transport**       | Vaccines, biologics, blood products (+2°C to +8°C or -20°C frozen)        |
| **Hazardous Material Delivery**| Cytotoxic drugs, radiopharmaceuticals (ADR certified)                      |
| **Return Logistics**           | Unused medications → pharmaceutical waste → certified destruction          |
| **Inventory Consignment**      | Hospital warehouse re-stocking based on IoT sensor thresholds              |

---

## 1.3 Customer Base

| Customer Type          | Count (active) | % Revenue | Example Clients                            |
|------------------------|----------------|-----------|--------------------------------------------|
| Public Hospitals (CH)  | 6              | 38%       | CH de Meaux, CH de Coulommiers              |
| Private Clinics        | 9              | 27%       | Clinique du Bois, Polyclinique de Lagny     |
| Community Pharmacies   | 21             | 18%       | Pharmacies grouped under GIROPHARM network  |
| EHPAD / Nursing Homes  | 14             | 11%       | Korian La Dhuys, DomusVi Chelles            |
| Medical Labs           | 4              | 6%        | Eurofins Biomnis satellite, Synlab 77       |

---

## 1.4 Competitive Landscape

| Competitor              | Type              | Strength                          | Weakness vs MediRoute77            |
|-------------------------|-------------------|-----------------------------------|-------------------------------------|
| **Chronopost Médical**  | National carrier  | Brand recognition, large fleet    | No cold-chain specialization in 77  |
| **Alloga (Alliance HC)**| Pharma wholesaler | Integrated with pharma supply     | Not last-mile focused               |
| **DHL Medical Express** | International     | Global network, aircraft access   | Very high cost, poor rural coverage |
| **LocalMed Express**    | Local startup     | Low price, flexible               | No GDP certification, small fleet   |
| **DASRI Collect**       | Waste specialist  | Regulatory expertise              | One-way (no delivery service)       |

**MediRoute77's competitive advantage:** The only Seine-et-Marne operator combining GDP certification, cold chain, urgent delivery SLA, and local geographic expertise.

---

## 1.5 Market Context (France, 2024–2025)

### Key Drivers
- **Aging population:** +12% growth in home care / EHPAD deliveries over 5 years
- **Pharmaceutical complexity:** Biosimilars, monoclonal antibodies require cold chain
- **Hospital bed reduction:** More outpatient care → more dispersed delivery points
- **E-pharmacy growth:** B2C pharmaceutical orders growing 25% YoY (indirect competitor)
- **CO2 regulations:** ZFE (Zone à Faibles Émissions) expanding to smaller cities in 2025

### Regulatory Environment
| Regulation                  | Impact on MediRoute77                                              |
|-----------------------------|--------------------------------------------------------------------|
| EU GDP Directive 2013/C 343 | Mandatory temperature monitoring, documentation, qualified persons |
| French AMM (drug licensing) | Requires traceability at delivery point                           |
| ADR Regulations (road)      | Driver training, vehicle marking for hazardous drugs              |
| RGPD (GDPR)                 | Patient data cannot appear on delivery manifests                  |
| ZFE Métropole Paris         | Diesel vehicles banned in Paris; affects edge deliveries          |

---

## 1.6 Structured SWOT Analysis

```
┌───────────────────────────────────────┬──────────────────────────────────────────┐
│           STRENGTHS                   │           WEAKNESSES                     │
│ • GDP + ISO certified                 │ • Manual dispatch still in use           │
│ • Deep local network (77)             │ • Fleet partially aging (Euro 5)         │
│ • Cold chain capability               │ • Limited technology stack               │
│ • Strong client relationships         │ • No real-time route optimization        │
│ • 24/7 urgent delivery SLA            │ • Driver scheduling done by spreadsheet  │
├───────────────────────────────────────┼──────────────────────────────────────────┤
│           OPPORTUNITIES               │           THREATS                        │
│ • Digitalization of healthcare        │ • ZFE regulations increasing cost        │
│ • IoT temperature monitoring          │ • Large national players undercutting     │
│ • Route optimization (AI/OR)          │ • Driver shortage in logistics sector    │
│ • Expand to 93/94 departments         │ • Fuel price volatility                  │
│ • Public tender contracts (CHU)       │ • Climate events disrupting routes       │
└───────────────────────────────────────┴──────────────────────────────────────────┘
```

---

## 1.7 Problem Statement (Operational)

MediRoute77 currently operates with a **manual dispatch system**:
- A dispatcher calls each driver every morning with a printed route sheet
- Route adjustments are done by phone call
- No dynamic re-optimization when emergencies arise
- No automated tracking of vehicle temperatures during transport
- Fuel costs have increased 22% since 2022 — no eco-routing in place

**The core operational challenge:**

> Given N delivery points scattered across Seine-et-Marne, with different priority levels, time windows, demands, and constraints — assign deliveries to drivers and vehicles such that **cost is minimized, urgency is respected, cold chain integrity is preserved, and driver welfare is protected**.

This is a variant of the **Capacitated Vehicle Routing Problem with Time Windows (CVRPTW)**, extended with:
- Priority classes (urgent/medium/low)
- Multiple vehicle types (heterogeneous fleet)
- Driver working hour constraints (EU Working Time Directive)
- Temperature compliance monitoring
- Eco-routing objectives

---

## 1.8 Key Performance Indicators (KPIs)

| KPI                                | Current Baseline  | Target (post-optimization) |
|------------------------------------|-------------------|-----------------------------|
| On-time delivery rate (all)        | 87%               | ≥ 96%                       |
| On-time delivery rate (urgent)     | 94%               | ≥ 99%                       |
| Average route length per driver    | 187 km/day        | ≤ 155 km/day                |
| Fuel cost per delivery             | €4.80             | ≤ €3.50                     |
| CO2 per delivery (gCO2eq)          | 1,240 g           | ≤ 900 g                     |
| Driver overtime incidents/month    | 8                 | ≤ 2                         |
| Cold chain breach incidents/month  | 2                 | 0                           |
| Dispatch preparation time (daily)  | 95 minutes        | ≤ 20 minutes                |

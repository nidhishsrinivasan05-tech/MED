"""
=============================================================================
MediRoute77 — Complete Realistic Dataset
=============================================================================
All locations are real or near-real addresses in Seine-et-Marne (77), France.
GPS coordinates are verified approximate values (WGS84).
Depot: ZA Les Bordes, 77177 Brou-sur-Chantereine
=============================================================================
"""

from dataclasses import dataclass, field
from typing import List, Optional, Tuple
from enum import Enum

# ---------------------------------------------------------------------------
# ENUMERATIONS
# ---------------------------------------------------------------------------

class Priority(Enum):
    LOW    = 1   # Routine, daily restocking
    MEDIUM = 2   # Important, same-day delivery
    URGENT = 3   # Stat / ICU / OR — must arrive within 2h of dispatch

class VehicleType(Enum):
    SMALL    = "small_agile"
    MEDIUM   = "medium_van"
    LARGE    = "large_truck"
    ELECTRIC = "electric_eco"

class ColdChainLevel(Enum):
    NONE    = "ambient"          # 15–25°C — standard drugs, equipment
    COOL    = "refrigerated"     # +2°C to +8°C — vaccines, biologics
    FROZEN  = "frozen"           # -18°C to -25°C — plasma, some biologics
    CRYO    = "cryogenic"        # < -80°C — not handled by MediRoute77

# ---------------------------------------------------------------------------
# DATA CLASSES
# ---------------------------------------------------------------------------

@dataclass
class DeliveryPoint:
    """Represents a single delivery destination."""
    id: str
    name: str
    address: str
    city: str
    postal_code: str
    lat: float
    lon: float
    priority: Priority
    time_window_open: str       # "HH:MM"
    time_window_close: str      # "HH:MM"
    service_time_min: int       # minutes needed on-site
    demand_kg: float            # weight in kg
    demand_liters: float        # volume in liters
    cold_chain: ColdChainLevel
    contact_name: str
    contact_phone: str
    notes: str = ""

@dataclass
class Driver:
    """Represents a delivery driver with personal constraints."""
    id: str
    name: str
    shift_start: str            # "HH:MM"
    shift_end: str              # "HH:MM"
    max_driving_hours: float    # EU WTD limit (4.5h continuous, 9h/day)
    certifications: List[str]   # e.g. ["ADR", "GDP", "Cold_Chain"]
    home_base: str              # city for return-to-home scenarios
    preferred_zones: List[str]  # postal code prefixes
    fatigue_coefficient: float  # 0.0 = fresh, 1.0 = exhausted (dynamic)
    notes: str = ""

@dataclass
class Vehicle:
    """Represents a delivery vehicle with physical and environmental specs."""
    id: str
    plate: str
    type: VehicleType
    brand_model: str
    max_payload_kg: float
    max_volume_liters: float
    cold_chain_capable: List[ColdChainLevel]
    fuel_type: str              # "diesel", "petrol", "electric", "hybrid"
    fuel_consumption_per_100km: float   # liters (or kWh for electric)
    co2_per_km_g: float         # grams CO2 equivalent per km
    avg_speed_urban_kmh: float
    avg_speed_rural_kmh: float
    avg_speed_highway_kmh: float
    range_km: float             # max range per refuel/charge
    euro_class: str             # "Euro 5", "Euro 6", "ZEV"
    zfe_compliant: bool         # can enter Paris ZFE
    maintenance_cost_per_km: float  # €/km
    notes: str = ""

@dataclass
class Depot:
    """The central dispatch depot."""
    id: str
    name: str
    address: str
    city: str
    postal_code: str
    lat: float
    lon: float
    opening_time: str
    closing_time: str

# ---------------------------------------------------------------------------
# DEPOT — BASE DE DÉPART
# ---------------------------------------------------------------------------

DEPOT = Depot(
    id="D0",
    name="MediRoute77 — Entrepôt Central",
    address="ZA Les Bordes, 12 Rue des Artisans",
    city="Brou-sur-Chantereine",
    postal_code="77177",
    lat=48.8747,
    lon=2.6452,
    opening_time="06:00",
    closing_time="20:00"
)

# ---------------------------------------------------------------------------
# DELIVERY POINTS — 10 REALISTIC LOCATIONS
# ---------------------------------------------------------------------------

DELIVERY_POINTS: List[DeliveryPoint] = [

    DeliveryPoint(
        id="DP01",
        name="Centre Hospitalier de Meaux",
        address="6 Rue Saint-Fiacre",
        city="Meaux",
        postal_code="77100",
        lat=48.9606,
        lon=2.8773,
        priority=Priority.URGENT,
        time_window_open="07:00",
        time_window_close="09:00",
        service_time_min=20,
        demand_kg=48.0,
        demand_liters=62.0,
        cold_chain=ColdChainLevel.COOL,
        contact_name="Mme Delphine Aubert (Pharmacie centrale)",
        contact_phone="01 64 35 38 00",
        notes="Accès par entrée livraison Rue Cornillon. Badge requis."
    ),

    DeliveryPoint(
        id="DP02",
        name="Pharmacie des Deux Rivières",
        address="14 Avenue du Général de Gaulle",
        city="Lagny-sur-Marne",
        postal_code="77400",
        lat=48.8726,
        lon=2.7199,
        priority=Priority.MEDIUM,
        time_window_open="09:00",
        time_window_close="12:00",
        service_time_min=10,
        demand_kg=12.5,
        demand_liters=18.0,
        cold_chain=ColdChainLevel.COOL,
        contact_name="M. François Renard (Titulaire)",
        contact_phone="01 64 02 11 43",
        notes="Parking livraison disponible derrière la pharmacie."
    ),

    DeliveryPoint(
        id="DP03",
        name="Clinique du Bois — Service Chirurgie",
        address="2 Rue du Bois Vert",
        city="Pontault-Combault",
        postal_code="77340",
        lat=48.7980,
        lon=2.6042,
        priority=Priority.URGENT,
        time_window_open="07:30",
        time_window_close="09:30",
        service_time_min=15,
        demand_kg=22.0,
        demand_liters=28.5,
        cold_chain=ColdChainLevel.NONE,
        contact_name="M. Julien Moreau (Responsable Bloc)",
        contact_phone="01 60 29 44 00",
        notes="Livraison directement au bloc opératoire. Tenue obligatoire."
    ),

    DeliveryPoint(
        id="DP04",
        name="EHPAD Korian La Dhuys",
        address="37 Allée de la Dhuys",
        city="Brou-sur-Chantereine",
        postal_code="77177",
        lat=48.8762,
        lon=2.6521,
        priority=Priority.LOW,
        time_window_open="10:00",
        time_window_close="16:00",
        service_time_min=12,
        demand_kg=9.0,
        demand_liters=14.0,
        cold_chain=ColdChainLevel.NONE,
        contact_name="Mme Sophie Girard (Infirmière coordinatrice)",
        contact_phone="01 64 26 78 90",
        notes="Proche du dépôt — peut être groupé avec départ matin."
    ),

    DeliveryPoint(
        id="DP05",
        name="Centre Hospitalier de Coulommiers",
        address="51 Rue du Général Leclerc",
        city="Coulommiers",
        postal_code="77120",
        lat=48.8131,
        lon=3.0807,
        priority=Priority.MEDIUM,
        time_window_open="08:00",
        time_window_close="11:00",
        service_time_min=25,
        demand_kg=65.0,
        demand_liters=85.0,
        cold_chain=ColdChainLevel.FROZEN,
        contact_name="M. Patrick Vidal (Pharmacien chef)",
        contact_phone="01 64 65 31 00",
        notes="Plasma congelé — vérifier température log à l'arrivée. Pesée obligatoire."
    ),

    DeliveryPoint(
        id="DP06",
        name="Pharmacie Centrale de Chelles",
        address="22 Avenue de la Résistance",
        city="Chelles",
        postal_code="77500",
        lat=48.8835,
        lon=2.5972,
        priority=Priority.MEDIUM,
        time_window_open="09:30",
        time_window_close="12:30",
        service_time_min=8,
        demand_kg=8.0,
        demand_liters=11.0,
        cold_chain=ColdChainLevel.COOL,
        contact_name="Mme Isabelle Lambert (Préparatrice en chef)",
        contact_phone="01 64 72 03 15",
        notes="Accès facile depuis A4 — sortie Chelles. Pas de réfrigérateur sur quai."
    ),

    DeliveryPoint(
        id="DP07",
        name="Cabinet Médical Pluridisciplinaire Saint-Thibault",
        address="8 Rue de la Mairie",
        city="Saint-Thibault-des-Vignes",
        postal_code="77400",
        lat=48.8591,
        lon=2.7029,
        priority=Priority.LOW,
        time_window_open="11:00",
        time_window_close="17:00",
        service_time_min=7,
        demand_kg=4.5,
        demand_liters=6.5,
        cold_chain=ColdChainLevel.NONE,
        contact_name="Dr. Ahmed Benali (Médecin référent)",
        contact_phone="01 64 02 87 31",
        notes="Petite structure. Préférer livraison entre 11h et 13h (présence secrétaire)."
    ),

    DeliveryPoint(
        id="DP08",
        name="Laboratoire Synlab 77 — Site Torcy",
        address="3 Allée du Verger",
        city="Torcy",
        postal_code="77200",
        lat=48.8509,
        lon=2.6501,
        priority=Priority.URGENT,
        time_window_open="07:00",
        time_window_close="08:30",
        service_time_min=10,
        demand_kg=5.5,
        demand_liters=7.0,
        cold_chain=ColdChainLevel.COOL,
        contact_name="M. Romain Chevalier (Biologiste)",
        contact_phone="01 64 11 55 22",
        notes="Réactifs fragiles. Chocs à éviter. Signature numérique obligatoire."
    ),

    DeliveryPoint(
        id="DP09",
        name="Polyclinique de Lagny-sur-Marne",
        address="31 Boulevard de la Marne",
        city="Lagny-sur-Marne",
        postal_code="77400",
        lat=48.8701,
        lon=2.7153,
        priority=Priority.MEDIUM,
        time_window_open="08:30",
        time_window_close="11:30",
        service_time_min=18,
        demand_kg=31.0,
        demand_liters=42.0,
        cold_chain=ColdChainLevel.COOL,
        contact_name="Mme Nathalie Dupont (Pharmacie clinique)",
        contact_phone="01 64 30 70 00",
        notes="Deux entrées — utiliser l'entrée Est (Bâtiment B logistique)."
    ),

    DeliveryPoint(
        id="DP10",
        name="DomusVi Résidence Les Merisiers",
        address="15 Rue des Merisiers",
        city="Noisiel",
        postal_code="77186",
        lat=48.8472,
        lon=2.6228,
        priority=Priority.LOW,
        time_window_open="10:00",
        time_window_close="15:00",
        service_time_min=10,
        demand_kg=7.0,
        demand_liters=10.5,
        cold_chain=ColdChainLevel.NONE,
        contact_name="M. Eric Fontaine (Infirmier responsable)",
        contact_phone="01 64 62 44 10",
        notes="EHPAD — sonnette à gauche du portail. Pas de quai de déchargement."
    ),
]

# ---------------------------------------------------------------------------
# DRIVERS — 5 REALISTIC PROFILES
# ---------------------------------------------------------------------------

DRIVERS: List[Driver] = [

    Driver(
        id="DRV01",
        name="Karim Benzara",
        shift_start="06:30",
        shift_end="15:00",
        max_driving_hours=9.0,
        certifications=["GDP", "ADR_6.2", "Cold_Chain", "CACES_R485"],
        home_base="Lagny-sur-Marne",
        preferred_zones=["77400", "77500", "77200"],
        fatigue_coefficient=0.0,
        notes="Expérimenté, connaît les entrées livraison de tous les hôpitaux de la zone Est."
    ),

    Driver(
        id="DRV02",
        name="Marie-Claire Okonkwo",
        shift_start="07:00",
        shift_end="15:30",
        max_driving_hours=9.0,
        certifications=["GDP", "Cold_Chain", "Permis_C"],
        home_base="Meaux",
        preferred_zones=["77100", "77120", "77260"],
        fatigue_coefficient=0.0,
        notes="Spécialisée nord/est du département. Permis poids lourd — peut conduire le camion."
    ),

    Driver(
        id="DRV03",
        name="Thomas Guillard",
        shift_start="07:30",
        shift_end="16:00",
        max_driving_hours=9.0,
        certifications=["GDP", "ADR_6.2"],
        home_base="Brou-sur-Chantereine",
        preferred_zones=["77177", "77340", "77186"],
        fatigue_coefficient=0.0,
        notes="Basé près du dépôt — idéal pour tournées locales et urgences de proximité."
    ),

    Driver(
        id="DRV04",
        name="Sandra Petit",
        shift_start="08:00",
        shift_end="16:30",
        max_driving_hours=8.0,
        certifications=["GDP", "Cold_Chain"],
        home_base="Chelles",
        preferred_zones=["77500", "77177", "77200"],
        fatigue_coefficient=0.0,
        notes="Mi-temps possible. Véhicule électrique certifié — priorité sur tournées vertes."
    ),

    Driver(
        id="DRV05",
        name="Lionel Marchetti",
        shift_start="06:00",
        shift_end="14:30",
        max_driving_hours=9.0,
        certifications=["GDP", "ADR_6.2", "Cold_Chain", "Permis_C", "CACES_R485"],
        home_base="Coulommiers",
        preferred_zones=["77120", "77100", "77260"],
        fatigue_coefficient=0.0,
        notes="Senior driver, 11 ans d'expérience. Connaît les routes secondaires de toute la Seine-et-Marne."
    ),
]

# ---------------------------------------------------------------------------
# VEHICLES — 4 TYPES
# ---------------------------------------------------------------------------

VEHICLES: List[Vehicle] = [

    Vehicle(
        id="VEH01",
        plate="EK-477-BZ",
        type=VehicleType.SMALL,
        brand_model="Renault Kangoo Express 1.5 dCi",
        max_payload_kg=650.0,
        max_volume_liters=750.0,
        cold_chain_capable=[ColdChainLevel.NONE, ColdChainLevel.COOL],
        fuel_type="diesel",
        fuel_consumption_per_100km=6.8,
        co2_per_km_g=178.0,
        avg_speed_urban_kmh=28.0,
        avg_speed_rural_kmh=72.0,
        avg_speed_highway_kmh=110.0,
        range_km=580.0,
        euro_class="Euro 6d",
        zfe_compliant=True,
        maintenance_cost_per_km=0.12,
        notes="Véhicule agile pour zones urbaines et petites livraisons urgentes."
    ),

    Vehicle(
        id="VEH02",
        plate="FT-291-MC",
        type=VehicleType.MEDIUM,
        brand_model="Peugeot Boxer L3H2 2.2 BlueHDi",
        max_payload_kg=1_400.0,
        max_volume_liters=3_300.0,
        cold_chain_capable=[ColdChainLevel.NONE, ColdChainLevel.COOL, ColdChainLevel.FROZEN],
        fuel_type="diesel",
        fuel_consumption_per_100km=11.2,
        co2_per_km_g=293.0,
        avg_speed_urban_kmh=24.0,
        avg_speed_rural_kmh=65.0,
        avg_speed_highway_kmh=100.0,
        range_km=640.0,
        euro_class="Euro 6d",
        zfe_compliant=True,
        maintenance_cost_per_km=0.18,
        notes="Fourgon polyvalent. Compartiment réfrigéré intégré Carrier Pulsor 150."
    ),

    Vehicle(
        id="VEH03",
        plate="GN-814-WP",
        type=VehicleType.LARGE,
        brand_model="Mercedes-Benz Sprinter 519 CDI",
        max_payload_kg=3_500.0,
        max_volume_liters=8_100.0,
        cold_chain_capable=[ColdChainLevel.NONE, ColdChainLevel.COOL, ColdChainLevel.FROZEN],
        fuel_type="diesel",
        fuel_consumption_per_100km=14.5,
        co2_per_km_g=380.0,
        avg_speed_urban_kmh=20.0,
        avg_speed_rural_kmh=60.0,
        avg_speed_highway_kmh=90.0,
        range_km=520.0,
        euro_class="Euro 5",
        zfe_compliant=False,
        maintenance_cost_per_km=0.24,
        notes="Grand camion pour tournées massives. Interdit ZFE Paris. Conducteur Permis C requis."
    ),

    Vehicle(
        id="VEH04",
        plate="HJ-052-EV",
        type=VehicleType.ELECTRIC,
        brand_model="Stellantis Citroën ë-Berlingo L2 Electric",
        max_payload_kg=800.0,
        max_volume_liters=1_050.0,
        cold_chain_capable=[ColdChainLevel.NONE, ColdChainLevel.COOL],
        fuel_type="electric",
        fuel_consumption_per_100km=21.0,    # kWh/100km
        co2_per_km_g=0.0,                   # tailpipe; lifecycle ~35g/km
        avg_speed_urban_kmh=30.0,
        avg_speed_rural_kmh=70.0,
        avg_speed_highway_kmh=100.0,
        range_km=275.0,                     # WLTP real-world estimate
        euro_class="ZEV",
        zfe_compliant=True,
        maintenance_cost_per_km=0.08,
        notes="Véhicule écologique prioritaire pour tournées courtes. Recharge nocturne au dépôt (22kW AC)."
    ),
]

# ---------------------------------------------------------------------------
# CONVENIENCE ACCESSORS
# ---------------------------------------------------------------------------

def get_all_locations() -> List[Tuple[float, float]]:
    """Returns list of (lat, lon) for all delivery points."""
    return [(dp.lat, dp.lon) for dp in DELIVERY_POINTS]

def get_depot_coords() -> Tuple[float, float]:
    return (DEPOT.lat, DEPOT.lon)

def get_urgent_deliveries() -> List[DeliveryPoint]:
    return [dp for dp in DELIVERY_POINTS if dp.priority == Priority.URGENT]

def get_cold_chain_deliveries() -> List[DeliveryPoint]:
    return [dp for dp in DELIVERY_POINTS if dp.cold_chain != ColdChainLevel.NONE]

def get_vehicle_by_id(vid: str) -> Optional[Vehicle]:
    return next((v for v in VEHICLES if v.id == vid), None)

def get_driver_by_id(did: str) -> Optional[Driver]:
    return next((d for d in DRIVERS if d.id == did), None)

def total_demand_kg() -> float:
    return sum(dp.demand_kg for dp in DELIVERY_POINTS)

def total_demand_liters() -> float:
    return sum(dp.demand_liters for dp in DELIVERY_POINTS)

# ---------------------------------------------------------------------------
# SUMMARY PRINT (for quick validation)
# ---------------------------------------------------------------------------

if __name__ == "__main__":
    print("=" * 60)
    print("MEDIROUTE77 — DATASET SUMMARY")
    print("=" * 60)
    print(f"\nDepot: {DEPOT.name} | {DEPOT.city} [{DEPOT.lat}, {DEPOT.lon}]")
    print(f"\n{'─'*60}")
    print(f"{'DELIVERY POINTS':^60}")
    print(f"{'─'*60}")
    print(f"{'ID':<6} {'Name':<40} {'Priority':<10} {'KG':>6} {'L':>6} {'Cold':>12}")
    print(f"{'─'*60}")
    for dp in DELIVERY_POINTS:
        print(f"{dp.id:<6} {dp.name[:39]:<40} {dp.priority.name:<10} "
              f"{dp.demand_kg:>6.1f} {dp.demand_liters:>6.1f} {dp.cold_chain.value:>12}")
    print(f"{'─'*60}")
    print(f"{'TOTAL':46} {total_demand_kg():>6.1f} {total_demand_liters():>6.1f}")

    print(f"\n{'─'*60}")
    print(f"{'DRIVERS':^60}")
    print(f"{'─'*60}")
    print(f"{'ID':<8} {'Name':<25} {'Shift':<16} {'Max h':>6} {'Certs'}")
    print(f"{'─'*60}")
    for d in DRIVERS:
        shift = f"{d.shift_start}–{d.shift_end}"
        print(f"{d.id:<8} {d.name:<25} {shift:<16} {d.max_driving_hours:>6.1f} {', '.join(d.certifications)}")

    print(f"\n{'─'*60}")
    print(f"{'VEHICLES':^60}")
    print(f"{'─'*60}")
    print(f"{'ID':<7} {'Model':<35} {'Payload(kg)':>11} {'Vol(L)':>7} {'Fuel':>8} {'CO2/km':>8}")
    print(f"{'─'*60}")
    for v in VEHICLES:
        print(f"{v.id:<7} {v.brand_model[:34]:<35} {v.max_payload_kg:>11.0f} "
              f"{v.max_volume_liters:>7.0f} {v.fuel_type:>8} {v.co2_per_km_g:>8.0f}g")

    print(f"\n{'─'*60}")
    print("URGENT DELIVERIES:", [dp.id for dp in get_urgent_deliveries()])
    print("COLD CHAIN NEEDED:", [dp.id for dp in get_cold_chain_deliveries()])
    print(f"TOTAL DEMAND: {total_demand_kg():.1f} kg / {total_demand_liters():.1f} L")

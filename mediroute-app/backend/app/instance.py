"""
Problem instance builder — 9 drivers, expanded medical inventory, 4 vehicles.
All locations are real addresses in Seine-et-Marne (77), France.
"""

from typing import List
from .models import Location, DeliveryPoint, Vehicle, Driver, Priority, ColdChain


def time_to_minutes(time_str: str) -> int:
    h, m = map(int, time_str.split(":"))
    return h * 60 + m


DEPOT = Location(lat=48.8747, lon=2.6452)


def build_delivery_points() -> List[DeliveryPoint]:
    return [
        DeliveryPoint(id="DP01", name="CH Meaux — Oxygen Cylinders", location=Location(48.9606, 2.8773),
            priority=Priority.URGENT, time_window=(time_to_minutes("07:00"), time_to_minutes("09:00")),
            service_time=20, demand_kg=48.0, demand_liters=62.0, cold_chain=ColdChain.COOL),
        DeliveryPoint(id="DP02", name="Pharmacie Lagny — Vaccines", location=Location(48.8726, 2.7199),
            priority=Priority.MEDIUM, time_window=(time_to_minutes("09:00"), time_to_minutes("12:00")),
            service_time=10, demand_kg=12.5, demand_liters=18.0, cold_chain=ColdChain.COOL),
        DeliveryPoint(id="DP03", name="Clinique du Bois — Emergency Kits", location=Location(48.7980, 2.6042),
            priority=Priority.URGENT, time_window=(time_to_minutes("07:30"), time_to_minutes("09:30")),
            service_time=15, demand_kg=22.0, demand_liters=28.5, cold_chain=ColdChain.NONE),
        DeliveryPoint(id="DP04", name="EHPAD Korian — Medicines", location=Location(48.8762, 2.6521),
            priority=Priority.LOW, time_window=(time_to_minutes("10:00"), time_to_minutes("16:00")),
            service_time=12, demand_kg=9.0, demand_liters=14.0, cold_chain=ColdChain.NONE),
        DeliveryPoint(id="DP05", name="CH Coulommiers — Plasma Units", location=Location(48.8131, 3.0807),
            priority=Priority.MEDIUM, time_window=(time_to_minutes("08:00"), time_to_minutes("11:00")),
            service_time=25, demand_kg=65.0, demand_liters=85.0, cold_chain=ColdChain.FROZEN),
        DeliveryPoint(id="DP06", name="Pharmacie Chelles — Blood Packs", location=Location(48.8835, 2.5972),
            priority=Priority.MEDIUM, time_window=(time_to_minutes("09:30"), time_to_minutes("12:30")),
            service_time=8, demand_kg=8.0, demand_liters=11.0, cold_chain=ColdChain.COOL),
        DeliveryPoint(id="DP07", name="Cabinet St-Thibault — Medicines", location=Location(48.8591, 2.7029),
            priority=Priority.LOW, time_window=(time_to_minutes("11:00"), time_to_minutes("17:00")),
            service_time=7, demand_kg=4.5, demand_liters=6.5, cold_chain=ColdChain.NONE),
        DeliveryPoint(id="DP08", name="Synlab Torcy — Vaccines (Cold)", location=Location(48.8509, 2.6501),
            priority=Priority.URGENT, time_window=(time_to_minutes("07:00"), time_to_minutes("08:30")),
            service_time=10, demand_kg=5.5, demand_liters=7.0, cold_chain=ColdChain.COOL),
        DeliveryPoint(id="DP09", name="Polyclinique Lagny — Blood Packs", location=Location(48.8701, 2.7153),
            priority=Priority.MEDIUM, time_window=(time_to_minutes("08:30"), time_to_minutes("11:30")),
            service_time=18, demand_kg=31.0, demand_liters=42.0, cold_chain=ColdChain.COOL),
        DeliveryPoint(id="DP10", name="DomusVi Noisiel — Emergency Kits", location=Location(48.8472, 2.6228),
            priority=Priority.LOW, time_window=(time_to_minutes("10:00"), time_to_minutes("15:00")),
            service_time=10, demand_kg=7.0, demand_liters=10.5, cold_chain=ColdChain.NONE),
        DeliveryPoint(id="DP11", name="Hôpital Marne — Oxygen Cylinders", location=Location(48.8900, 2.7500),
            priority=Priority.URGENT, time_window=(time_to_minutes("06:30"), time_to_minutes("08:00")),
            service_time=15, demand_kg=35.0, demand_liters=45.0, cold_chain=ColdChain.NONE),
        DeliveryPoint(id="DP12", name="Centre Médical Torcy — Vaccines", location=Location(48.8450, 2.6600),
            priority=Priority.MEDIUM, time_window=(time_to_minutes("09:00"), time_to_minutes("13:00")),
            service_time=12, demand_kg=14.0, demand_liters=20.0, cold_chain=ColdChain.COOL),
        DeliveryPoint(id="DP13", name="Clinique Pontault — Plasma Units", location=Location(48.7920, 2.6150),
            priority=Priority.URGENT, time_window=(time_to_minutes("07:00"), time_to_minutes("09:00")),
            service_time=20, demand_kg=40.0, demand_liters=55.0, cold_chain=ColdChain.FROZEN),
        DeliveryPoint(id="DP14", name="Pharmacie Noisiel — Medicines", location=Location(48.8500, 2.6300),
            priority=Priority.LOW, time_window=(time_to_minutes("10:00"), time_to_minutes("16:00")),
            service_time=8, demand_kg=6.0, demand_liters=9.0, cold_chain=ColdChain.NONE),
    ]


def build_vehicles() -> List[Vehicle]:
    return [
        Vehicle(id="VEH01", name="Kangoo (Small)", max_payload_kg=650, max_volume_liters=750,
            cold_chain_capable=[ColdChain.NONE, ColdChain.COOL], fuel_cost_per_km=0.18,
            co2_per_km=178.0, avg_speed_kmh=38.0, range_km=580, requires_permit_c=False),
        Vehicle(id="VEH02", name="Boxer (Medium)", max_payload_kg=1400, max_volume_liters=3300,
            cold_chain_capable=[ColdChain.NONE, ColdChain.COOL, ColdChain.FROZEN], fuel_cost_per_km=0.29,
            co2_per_km=293.0, avg_speed_kmh=34.0, range_km=640, requires_permit_c=False),
        Vehicle(id="VEH03", name="Sprinter (Large)", max_payload_kg=3500, max_volume_liters=8100,
            cold_chain_capable=[ColdChain.NONE, ColdChain.COOL, ColdChain.FROZEN], fuel_cost_per_km=0.38,
            co2_per_km=380.0, avg_speed_kmh=30.0, range_km=520, requires_permit_c=True, zfe_compliant=False),
        Vehicle(id="VEH04", name="e-Berlingo (Electric)", max_payload_kg=800, max_volume_liters=1050,
            cold_chain_capable=[ColdChain.NONE, ColdChain.COOL], fuel_cost_per_km=0.10,
            co2_per_km=0.0, avg_speed_kmh=40.0, range_km=275, requires_permit_c=False),
        Vehicle(id="VEH05", name="Iveco Daily (XL)", max_payload_kg=4200, max_volume_liters=9500,
            cold_chain_capable=[ColdChain.NONE, ColdChain.COOL, ColdChain.FROZEN], fuel_cost_per_km=0.42,
            co2_per_km=410.0, avg_speed_kmh=28.0, range_km=480, requires_permit_c=True, zfe_compliant=False),
    ]


def build_drivers() -> List[Driver]:
    return [
        Driver(id="DRV01", name="Anirudh", shift_start=time_to_minutes("06:00"),
            shift_end=time_to_minutes("14:30"), max_driving_minutes=540,
            has_permit_c=False, has_cold_chain_cert=True, has_adr_cert=True),
        Driver(id="DRV02", name="Karim Benali", shift_start=time_to_minutes("06:30"),
            shift_end=time_to_minutes("15:00"), max_driving_minutes=540,
            has_permit_c=True, has_cold_chain_cert=True, has_adr_cert=False),
        Driver(id="DRV03", name="Marie-Claire Okafor", shift_start=time_to_minutes("07:00"),
            shift_end=time_to_minutes("15:30"), max_driving_minutes=540,
            has_permit_c=False, has_cold_chain_cert=True, has_adr_cert=True),
        Driver(id="DRV04", name="Thomas Girard", shift_start=time_to_minutes("07:00"),
            shift_end=time_to_minutes("16:00"), max_driving_minutes=540,
            has_permit_c=True, has_cold_chain_cert=True, has_adr_cert=True),
        Driver(id="DRV05", name="Sandra Petit", shift_start=time_to_minutes("07:30"),
            shift_end=time_to_minutes("16:00"), max_driving_minutes=480,
            has_permit_c=False, has_cold_chain_cert=False, has_adr_cert=True),
        Driver(id="DRV06", name="Lionel Moreau", shift_start=time_to_minutes("08:00"),
            shift_end=time_to_minutes("16:30"), max_driving_minutes=480,
            has_permit_c=False, has_cold_chain_cert=True, has_adr_cert=False),
        Driver(id="DRV07", name="Julien Fabre", shift_start=time_to_minutes("06:00"),
            shift_end=time_to_minutes("14:00"), max_driving_minutes=540,
            has_permit_c=True, has_cold_chain_cert=True, has_adr_cert=True),
        Driver(id="DRV08", name="Nadia Rousseau", shift_start=time_to_minutes("06:30"),
            shift_end=time_to_minutes("15:00"), max_driving_minutes=540,
            has_permit_c=False, has_cold_chain_cert=True, has_adr_cert=False),
        Driver(id="DRV09", name="Philippe Dumont", shift_start=time_to_minutes("07:00"),
            shift_end=time_to_minutes("15:30"), max_driving_minutes=540,
            has_permit_c=True, has_cold_chain_cert=False, has_adr_cert=True),
    ]

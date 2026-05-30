"""
=============================================================================
MediRoute77 — Core Data Models
=============================================================================
Defines the core data structures used throughout the optimizer.
=============================================================================
"""

from dataclasses import dataclass, field
from typing import List, Tuple, Optional
from enum import IntEnum
import math


class Priority(IntEnum):
    LOW = 1
    MEDIUM = 2
    URGENT = 3


class ColdChain(IntEnum):
    NONE = 0
    COOL = 1
    FROZEN = 2


@dataclass
class Location:
    lat: float
    lon: float
    def to_tuple(self) -> Tuple[float, float]:
        return (self.lat, self.lon)


@dataclass
class DeliveryPoint:
    id: str
    name: str
    location: Location
    priority: Priority
    time_window: Tuple[int, int]
    service_time: int
    demand_kg: float
    demand_liters: float
    cold_chain: ColdChain

    @property
    def window_open(self) -> int:
        return self.time_window[0]

    @property
    def window_close(self) -> int:
        return self.time_window[1]

    @property
    def window_width(self) -> int:
        return self.time_window[1] - self.time_window[0]


@dataclass
class Vehicle:
    id: str
    name: str
    max_payload_kg: float
    max_volume_liters: float
    cold_chain_capable: List[ColdChain]
    fuel_cost_per_km: float
    co2_per_km: float
    avg_speed_kmh: float
    range_km: float
    requires_permit_c: bool = False
    zfe_compliant: bool = True


@dataclass
class Driver:
    id: str
    name: str
    shift_start: int
    shift_end: int
    max_driving_minutes: int
    has_permit_c: bool = False
    has_cold_chain_cert: bool = False
    has_adr_cert: bool = False


@dataclass
class RouteStop:
    delivery: DeliveryPoint
    arrival_time: int
    departure_time: int
    waiting_time: int = 0
    lateness: int = 0
    cumulative_distance: float = 0.0


@dataclass
class Route:
    vehicle: Vehicle
    driver: Driver
    stops: List[RouteStop] = field(default_factory=list)
    total_distance: float = 0.0
    total_time: int = 0
    total_cost: float = 0.0
    total_co2: float = 0.0
    total_load_kg: float = 0.0
    total_load_liters: float = 0.0
    feasible: bool = True
    violations: List[str] = field(default_factory=list)


@dataclass
class Solution:
    routes: List[Route] = field(default_factory=list)
    total_distance: float = 0.0
    total_cost: float = 0.0
    total_co2: float = 0.0
    total_time: int = 0
    on_time_count: int = 0
    late_count: int = 0
    unserved: List[str] = field(default_factory=list)

    @property
    def on_time_rate(self) -> float:
        total = self.on_time_count + self.late_count
        return self.on_time_count / total if total > 0 else 0.0

    @property
    def num_vehicles_used(self) -> int:
        return len([r for r in self.routes if r.stops])


def haversine_km(loc1: Location, loc2: Location) -> float:
    R = 6371.0
    lat1, lon1 = math.radians(loc1.lat), math.radians(loc1.lon)
    lat2, lon2 = math.radians(loc2.lat), math.radians(loc2.lon)
    dlat = lat2 - lat1
    dlon = lon2 - lon1
    a = math.sin(dlat / 2) ** 2 + \
        math.cos(lat1) * math.cos(lat2) * math.sin(dlon / 2) ** 2
    c = 2 * math.atan2(math.sqrt(a), math.sqrt(1 - a))
    return R * c


def road_distance_km(loc1: Location, loc2: Location, correction_factor: float = 1.35) -> float:
    return haversine_km(loc1, loc2) * correction_factor


def travel_time_minutes(distance_km: float, speed_kmh: float) -> int:
    if speed_kmh <= 0:
        return 9999
    return int(math.ceil((distance_km / speed_kmh) * 60))

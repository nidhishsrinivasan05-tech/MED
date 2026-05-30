"""
Pydantic schemas for API request/response serialization.
"""

from pydantic import BaseModel, Field
from typing import List, Optional
from enum import Enum


class PriorityEnum(str, Enum):
    LOW = "LOW"
    MEDIUM = "MEDIUM"
    URGENT = "URGENT"


class ColdChainEnum(str, Enum):
    NONE = "NONE"
    COOL = "COOL"
    FROZEN = "FROZEN"


class SolverMode(str, Enum):
    NAIVE = "naive"
    ADVANCED = "advanced"
    BOTH = "both"


class LocationSchema(BaseModel):
    lat: float
    lon: float


class DeliveryPointSchema(BaseModel):
    id: str
    name: str
    location: LocationSchema
    priority: PriorityEnum
    time_window_open: str
    time_window_close: str
    service_time: int
    demand_kg: float
    demand_liters: float
    cold_chain: ColdChainEnum


class VehicleSchema(BaseModel):
    id: str
    name: str
    max_payload_kg: float
    max_volume_liters: float
    cold_chain_capable: List[ColdChainEnum]
    fuel_cost_per_km: float
    co2_per_km: float
    avg_speed_kmh: float
    range_km: float
    requires_permit_c: bool
    zfe_compliant: bool


class DriverSchema(BaseModel):
    id: str
    name: str
    shift_start: str
    shift_end: str
    max_driving_minutes: int
    has_permit_c: bool
    has_cold_chain_cert: bool
    has_adr_cert: bool


class RouteStopSchema(BaseModel):
    delivery_id: str
    delivery_name: str
    location: LocationSchema
    priority: PriorityEnum
    arrival_time: str
    departure_time: str
    waiting_time: int
    lateness: int
    cumulative_distance: float


class RouteSchema(BaseModel):
    vehicle_id: str
    vehicle_name: str
    driver_id: str
    driver_name: str
    stops: List[RouteStopSchema]
    total_distance: float
    total_time: int
    total_cost: float
    total_co2: float
    total_load_kg: float
    total_load_liters: float
    feasible: bool
    violations: List[str]


class SolutionSchema(BaseModel):
    routes: List[RouteSchema]
    total_distance: float
    total_cost: float
    total_co2: float
    on_time_count: int
    late_count: int
    on_time_rate: float
    num_vehicles_used: int
    unserved: List[str]


class OptimizeRequest(BaseModel):
    mode: SolverMode = SolverMode.BOTH


class OptimizeResponse(BaseModel):
    naive: Optional[SolutionSchema] = None
    advanced: Optional[SolutionSchema] = None
    solve_time_naive_ms: Optional[float] = None
    solve_time_advanced_ms: Optional[float] = None
    improvement_distance_pct: Optional[float] = None
    improvement_cost_pct: Optional[float] = None
    improvement_co2_pct: Optional[float] = None


class DashboardStats(BaseModel):
    total_deliveries: int
    urgent_count: int
    medium_count: int
    low_count: int
    total_demand_kg: float
    total_demand_liters: float
    cold_chain_count: int
    vehicles_available: int
    drivers_available: int
    depot_location: LocationSchema


class LoginRequest(BaseModel):
    username: str
    password: str


class TokenResponse(BaseModel):
    access_token: str
    token_type: str = "bearer"
    username: str
    role: str = "admin"
    display_name: str = ""

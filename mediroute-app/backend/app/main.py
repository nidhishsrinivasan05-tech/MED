"""
MediRoute77 — FastAPI Application v3.0
Full-featured medical delivery platform with multi-role auth,
live tracking, inventory management, and employee logs.
"""

import time
from typing import Optional
from fastapi import FastAPI, Depends, HTTPException, status, Query
from fastapi.middleware.cors import CORSMiddleware
from cachetools import TTLCache
from dataclasses import asdict

from .config import settings
from .auth import authenticate_user, create_access_token, get_current_user
from .schemas import (
    OptimizeRequest, OptimizeResponse, SolutionSchema, RouteSchema,
    RouteStopSchema, LocationSchema, DashboardStats, SolverMode,
    DeliveryPointSchema, VehicleSchema, DriverSchema,
    LoginRequest, TokenResponse, PriorityEnum, ColdChainEnum
)
from .instance import build_delivery_points, build_vehicles, build_drivers, DEPOT
from .models import Priority, ColdChain
from .solvers import solve_naive, solve_advanced
from .tracking import (
    assign_delivery, dispatch_delivery, complete_delivery,
    get_tracking, get_all_tracking, get_notifications,
    get_employee_logs, get_driver_summary, get_inventory,
    get_critical_inventory, create_backup, get_last_backup,
    init_inventory, DeliveryStatus
)

app = FastAPI(
    title="MediRoute77 API",
    description="Premium Medical Delivery Route Optimization Platform",
    version="3.0.0",
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Initialize inventory on startup
init_inventory()

# Cache optimization results
solution_cache = TTLCache(maxsize=10, ttl=300)


def minutes_to_time_str(minutes: int) -> str:
    return f"{minutes // 60:02d}:{minutes % 60:02d}"


def priority_to_enum(p: Priority) -> PriorityEnum:
    return PriorityEnum(p.name)


def cold_chain_to_enum(c: ColdChain) -> ColdChainEnum:
    return ColdChainEnum(c.name)


def solution_to_schema(solution) -> SolutionSchema:
    routes = []
    for route in solution.routes:
        if not route.stops:
            continue
        stops = []
        for stop in route.stops:
            stops.append(RouteStopSchema(
                delivery_id=stop.delivery.id,
                delivery_name=stop.delivery.name,
                location=LocationSchema(lat=stop.delivery.location.lat, lon=stop.delivery.location.lon),
                priority=priority_to_enum(stop.delivery.priority),
                arrival_time=minutes_to_time_str(stop.arrival_time),
                departure_time=minutes_to_time_str(stop.departure_time),
                waiting_time=stop.waiting_time,
                lateness=stop.lateness,
                cumulative_distance=round(stop.cumulative_distance, 2),
            ))
        routes.append(RouteSchema(
            vehicle_id=route.vehicle.id,
            vehicle_name=route.vehicle.name,
            driver_id=route.driver.id,
            driver_name=route.driver.name,
            stops=stops,
            total_distance=round(route.total_distance, 2),
            total_time=route.total_time,
            total_cost=round(route.total_cost, 2),
            total_co2=round(route.total_co2, 1),
            total_load_kg=round(route.total_load_kg, 1),
            total_load_liters=round(route.total_load_liters, 1),
            feasible=route.feasible,
            violations=route.violations,
        ))
    return SolutionSchema(
        routes=routes,
        total_distance=round(solution.total_distance, 2),
        total_cost=round(solution.total_cost, 2),
        total_co2=round(solution.total_co2, 1),
        on_time_count=solution.on_time_count,
        late_count=solution.late_count,
        on_time_rate=round(solution.on_time_rate, 4),
        num_vehicles_used=solution.num_vehicles_used,
        unserved=solution.unserved,
    )


# ═══════════════════════════════════════════
# AUTH ENDPOINTS
# ═══════════════════════════════════════════

@app.post("/api/auth/login", response_model=TokenResponse)
async def login(request: LoginRequest):
    user = authenticate_user(request.username, request.password)
    if not user:
        raise HTTPException(status_code=status.HTTP_401_UNAUTHORIZED, detail="Incorrect username or password")
    token = create_access_token(data={"sub": user["username"], "role": user["role"]})
    return TokenResponse(
        access_token=token,
        username=user["username"],
        role=user["role"],
        display_name=user.get("display_name", user["username"]),
    )


# ═══════════════════════════════════════════
# DASHBOARD
# ═══════════════════════════════════════════

@app.get("/api/dashboard")
async def get_dashboard(user: dict = Depends(get_current_user)):
    deliveries = build_delivery_points()
    vehicles = build_vehicles()
    drivers = build_drivers()
    tracking = get_all_tracking()
    inventory = get_inventory()
    critical = get_critical_inventory()

    return {
        "total_deliveries": len(deliveries),
        "urgent_count": sum(1 for d in deliveries if d.priority == Priority.URGENT),
        "medium_count": sum(1 for d in deliveries if d.priority == Priority.MEDIUM),
        "low_count": sum(1 for d in deliveries if d.priority == Priority.LOW),
        "total_demand_kg": round(sum(d.demand_kg for d in deliveries), 1),
        "total_demand_liters": round(sum(d.demand_liters for d in deliveries), 1),
        "cold_chain_count": sum(1 for d in deliveries if d.cold_chain != ColdChain.NONE),
        "vehicles_available": len(vehicles),
        "drivers_available": len(drivers),
        "depot_location": {"lat": DEPOT.lat, "lon": DEPOT.lon},
        "active_deliveries": sum(1 for t in tracking if t.status != DeliveryStatus.DELIVERED),
        "completed_deliveries": sum(1 for t in tracking if t.status == DeliveryStatus.DELIVERED),
        "inventory_items": len(inventory),
        "critical_items": len(critical),
    }


# ═══════════════════════════════════════════
# DELIVERIES
# ═══════════════════════════════════════════

@app.get("/api/deliveries")
async def get_deliveries(user: dict = Depends(get_current_user)):
    deliveries = build_delivery_points()

    # Customer role: only see their own deliveries
    if user.get("role") == "customer":
        hospital_id = user.get("hospital_id")
        deliveries = [d for d in deliveries if d.id == hospital_id]

    return [
        {
            "id": d.id, "name": d.name,
            "location": {"lat": d.location.lat, "lon": d.location.lon},
            "priority": d.priority.name,
            "time_window_open": minutes_to_time_str(d.window_open),
            "time_window_close": minutes_to_time_str(d.window_close),
            "service_time": d.service_time,
            "demand_kg": d.demand_kg,
            "demand_liters": d.demand_liters,
            "cold_chain": d.cold_chain.name,
        }
        for d in deliveries
    ]


# ═══════════════════════════════════════════
# VEHICLES & DRIVERS
# ═══════════════════════════════════════════

@app.get("/api/vehicles")
async def get_vehicles(user: dict = Depends(get_current_user)):
    vehicles = build_vehicles()
    return [
        {
            "id": v.id, "name": v.name,
            "max_payload_kg": v.max_payload_kg,
            "max_volume_liters": v.max_volume_liters,
            "cold_chain_capable": [c.name for c in v.cold_chain_capable],
            "fuel_cost_per_km": v.fuel_cost_per_km,
            "co2_per_km": v.co2_per_km,
            "avg_speed_kmh": v.avg_speed_kmh,
            "range_km": v.range_km,
            "requires_permit_c": v.requires_permit_c,
            "zfe_compliant": v.zfe_compliant,
        }
        for v in vehicles
    ]


@app.get("/api/drivers")
async def get_drivers(user: dict = Depends(get_current_user)):
    drivers = build_drivers()
    return [
        {
            "id": d.id, "name": d.name,
            "shift_start": minutes_to_time_str(d.shift_start),
            "shift_end": minutes_to_time_str(d.shift_end),
            "max_driving_minutes": d.max_driving_minutes,
            "has_permit_c": d.has_permit_c,
            "has_cold_chain_cert": d.has_cold_chain_cert,
            "has_adr_cert": d.has_adr_cert,
        }
        for d in drivers
    ]


# ═══════════════════════════════════════════
# OPTIMIZATION
# ═══════════════════════════════════════════

@app.post("/api/optimize")
async def optimize_routes(request: OptimizeRequest, user: dict = Depends(get_current_user)):
    if user.get("role") == "customer":
        raise HTTPException(status_code=403, detail="Customers cannot run optimization")

    cache_key = request.mode.value
    if cache_key in solution_cache:
        return solution_cache[cache_key]

    deliveries = build_delivery_points()
    vehicles = build_vehicles()
    drivers = build_drivers()

    response = OptimizeResponse()

    if request.mode in (SolverMode.NAIVE, SolverMode.BOTH):
        t0 = time.time()
        naive_sol = solve_naive(deliveries, vehicles, drivers)
        response.solve_time_naive_ms = round((time.time() - t0) * 1000, 1)
        response.naive = solution_to_schema(naive_sol)

    if request.mode in (SolverMode.ADVANCED, SolverMode.BOTH):
        t0 = time.time()
        advanced_sol = solve_advanced(deliveries, vehicles, drivers)
        response.solve_time_advanced_ms = round((time.time() - t0) * 1000, 1)
        response.advanced = solution_to_schema(advanced_sol)

    if response.naive and response.advanced and response.naive.total_distance > 0:
        response.improvement_distance_pct = round(
            (response.naive.total_distance - response.advanced.total_distance) / response.naive.total_distance * 100, 1)
        response.improvement_cost_pct = round(
            (response.naive.total_cost - response.advanced.total_cost) / response.naive.total_cost * 100, 1)
        if response.naive.total_co2 > 0:
            response.improvement_co2_pct = round(
                (response.naive.total_co2 - response.advanced.total_co2) / response.naive.total_co2 * 100, 1)

    solution_cache[cache_key] = response
    return response


# ═══════════════════════════════════════════
# LIVE TRACKING
# ═══════════════════════════════════════════

@app.post("/api/tracking/assign")
async def api_assign_delivery(delivery_id: str, driver_id: str, user: dict = Depends(get_current_user)):
    if user.get("role") not in ("admin", "driver"):
        raise HTTPException(status_code=403, detail="Not authorized")
    drivers = build_drivers()
    driver = next((d for d in drivers if d.id == driver_id), None)
    if not driver:
        raise HTTPException(status_code=404, detail="Driver not found")
    t = assign_delivery(delivery_id, driver_id, driver.name)
    return asdict(t)


@app.post("/api/tracking/dispatch/{delivery_id}")
async def api_dispatch(delivery_id: str, user: dict = Depends(get_current_user)):
    t = dispatch_delivery(delivery_id)
    if not t:
        raise HTTPException(status_code=404, detail="Tracking not found")
    return asdict(t)


@app.post("/api/tracking/complete/{delivery_id}")
async def api_complete(delivery_id: str, user: dict = Depends(get_current_user)):
    t = complete_delivery(delivery_id)
    if not t:
        raise HTTPException(status_code=404, detail="Tracking not found")
    return asdict(t)


@app.get("/api/tracking")
async def api_get_tracking(delivery_id: Optional[str] = None, user: dict = Depends(get_current_user)):
    if delivery_id:
        t = get_tracking(delivery_id)
        return asdict(t) if t else {"status": "not_found"}
    return [asdict(t) for t in get_all_tracking()]


# ═══════════════════════════════════════════
# NOTIFICATIONS
# ═══════════════════════════════════════════

@app.get("/api/notifications")
async def api_notifications(recipient: Optional[str] = None, user: dict = Depends(get_current_user)):
    # Customers only see their own notifications
    if user.get("role") == "customer":
        recipient = user.get("hospital_id")
    notifs = get_notifications(recipient)
    return [asdict(n) for n in notifs]


# ═══════════════════════════════════════════
# EMPLOYEE LOGS
# ═══════════════════════════════════════════

@app.get("/api/logs")
async def api_logs(driver_id: Optional[str] = None, user: dict = Depends(get_current_user)):
    if user.get("role") == "customer":
        raise HTTPException(status_code=403, detail="Not authorized")
    # Drivers only see their own logs
    if user.get("role") == "driver":
        driver_id = user.get("driver_id")
    logs = get_employee_logs(driver_id)
    return [asdict(l) for l in logs]


@app.get("/api/logs/summary/{driver_id}")
async def api_driver_summary(driver_id: str, user: dict = Depends(get_current_user)):
    if user.get("role") == "customer":
        raise HTTPException(status_code=403, detail="Not authorized")
    return get_driver_summary(driver_id)


# ═══════════════════════════════════════════
# INVENTORY
# ═══════════════════════════════════════════

@app.get("/api/inventory")
async def api_inventory(user: dict = Depends(get_current_user)):
    items = get_inventory()
    return [asdict(i) for i in items]


@app.get("/api/inventory/critical")
async def api_critical_inventory(user: dict = Depends(get_current_user)):
    items = get_critical_inventory()
    return [asdict(i) for i in items]


# ═══════════════════════════════════════════
# CLOUD BACKUP
# ═══════════════════════════════════════════

@app.post("/api/backup")
async def api_create_backup(user: dict = Depends(get_current_user)):
    if user.get("role") != "admin":
        raise HTTPException(status_code=403, detail="Admin only")
    return create_backup()


@app.get("/api/backup")
async def api_get_backup(user: dict = Depends(get_current_user)):
    if user.get("role") != "admin":
        raise HTTPException(status_code=403, detail="Admin only")
    return get_last_backup()


# ═══════════════════════════════════════════
# HEALTH
# ═══════════════════════════════════════════

@app.get("/api/health")
async def health_check():
    return {"status": "healthy", "version": "3.0.0", "service": "MediRoute77"}

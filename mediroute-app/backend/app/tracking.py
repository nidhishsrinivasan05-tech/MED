"""
Live tracking, notifications, employee logs, and inventory management.
Simulated real-time system for delivery status tracking.
"""

from datetime import datetime
from typing import List, Dict, Optional
from dataclasses import dataclass, field
from enum import Enum


class DeliveryStatus(str, Enum):
    ASSIGNED = "assigned"
    IN_TRANSIT = "in_transit"
    DELIVERED = "delivered"


class MedicalItemType(str, Enum):
    OXYGEN_CYLINDER = "Oxygen Cylinders"
    MEDICINES = "Medicines"
    VACCINES = "Vaccines"
    PLASMA_UNITS = "Plasma Units"
    BLOOD_PACKS = "Blood Packs"
    EMERGENCY_KITS = "Emergency Kits"


@dataclass
class Notification:
    id: str
    recipient: str
    message: str
    timestamp: str
    read: bool = False


@dataclass
class DeliveryTracking:
    delivery_id: str
    driver_id: str
    driver_name: str
    status: DeliveryStatus
    assigned_at: str
    dispatched_at: Optional[str] = None
    delivered_at: Optional[str] = None
    eta_minutes: Optional[int] = None


@dataclass
class EmployeeLog:
    driver_id: str
    driver_name: str
    action: str
    delivery_id: str
    timestamp: str
    details: str = ""


@dataclass
class InventoryItem:
    id: str
    name: str
    item_type: MedicalItemType
    quantity: int
    unit: str
    expiry_hours_remaining: float
    cold_chain_required: bool
    batch_id: str


# In-memory stores (simulated database)
_tracking_store: Dict[str, DeliveryTracking] = {}
_notifications: List[Notification] = []
_employee_logs: List[EmployeeLog] = []
_inventory: List[InventoryItem] = []
_notification_counter = 0
_backup_store: Dict[str, any] = {}


def _now() -> str:
    return datetime.now().strftime("%Y-%m-%d %H:%M:%S")


def _gen_notif_id() -> str:
    global _notification_counter
    _notification_counter += 1
    return f"NOTIF-{_notification_counter:04d}"


# --- Tracking ---

def assign_delivery(delivery_id: str, driver_id: str, driver_name: str, eta: int = 45) -> DeliveryTracking:
    tracking = DeliveryTracking(
        delivery_id=delivery_id,
        driver_id=driver_id,
        driver_name=driver_name,
        status=DeliveryStatus.ASSIGNED,
        assigned_at=_now(),
        eta_minutes=eta,
    )
    _tracking_store[delivery_id] = tracking
    _add_log(driver_id, driver_name, "ASSIGNED", delivery_id, f"ETA: {eta} min")
    return tracking


def dispatch_delivery(delivery_id: str) -> Optional[DeliveryTracking]:
    t = _tracking_store.get(delivery_id)
    if t:
        t.status = DeliveryStatus.IN_TRANSIT
        t.dispatched_at = _now()
        _add_log(t.driver_id, t.driver_name, "DISPATCHED", delivery_id, "Vehicle departed depot")
        _add_notification(delivery_id, f"Your delivery {delivery_id} is now in transit. Driver: {t.driver_name}")
    return t


def complete_delivery(delivery_id: str) -> Optional[DeliveryTracking]:
    t = _tracking_store.get(delivery_id)
    if t:
        t.status = DeliveryStatus.DELIVERED
        t.delivered_at = _now()
        t.eta_minutes = 0
        _add_log(t.driver_id, t.driver_name, "DELIVERED", delivery_id, "Delivery confirmed")
        _add_notification(delivery_id, f"Delivery {delivery_id} has been completed by {t.driver_name}.")
    return t


def get_tracking(delivery_id: str) -> Optional[DeliveryTracking]:
    return _tracking_store.get(delivery_id)


def get_all_tracking() -> List[DeliveryTracking]:
    return list(_tracking_store.values())


# --- Notifications ---

def _add_notification(delivery_id: str, message: str):
    _notifications.append(Notification(
        id=_gen_notif_id(),
        recipient=delivery_id,
        message=message,
        timestamp=_now(),
    ))


def get_notifications(recipient: Optional[str] = None) -> List[Notification]:
    if recipient:
        return [n for n in _notifications if n.recipient == recipient]
    return _notifications


# --- Employee Logs ---

def _add_log(driver_id: str, driver_name: str, action: str, delivery_id: str, details: str = ""):
    _employee_logs.append(EmployeeLog(
        driver_id=driver_id,
        driver_name=driver_name,
        action=action,
        delivery_id=delivery_id,
        timestamp=_now(),
        details=details,
    ))


def get_employee_logs(driver_id: Optional[str] = None) -> List[EmployeeLog]:
    if driver_id:
        return [l for l in _employee_logs if l.driver_id == driver_id]
    return _employee_logs


def get_driver_summary(driver_id: str) -> dict:
    logs = [l for l in _employee_logs if l.driver_id == driver_id]
    delivered = sum(1 for l in logs if l.action == "DELIVERED")
    assigned = sum(1 for l in logs if l.action == "ASSIGNED")
    return {
        "driver_id": driver_id,
        "total_assignments": assigned,
        "total_delivered": delivered,
        "completion_rate": round(delivered / assigned * 100, 1) if assigned > 0 else 0,
        "log_count": len(logs),
    }


# --- Inventory ---

def init_inventory():
    """Initialize medical inventory with realistic items."""
    global _inventory
    _inventory = [
        InventoryItem("INV01", "O2 Cylinder 10L", MedicalItemType.OXYGEN_CYLINDER, 45, "units", 720, False, "BATCH-O2-001"),
        InventoryItem("INV02", "O2 Cylinder 5L", MedicalItemType.OXYGEN_CYLINDER, 30, "units", 720, False, "BATCH-O2-002"),
        InventoryItem("INV03", "Paracetamol 500mg", MedicalItemType.MEDICINES, 2000, "boxes", 8760, False, "BATCH-MED-001"),
        InventoryItem("INV04", "Amoxicillin 250mg", MedicalItemType.MEDICINES, 800, "boxes", 4380, False, "BATCH-MED-002"),
        InventoryItem("INV05", "COVID-19 Vaccine", MedicalItemType.VACCINES, 500, "doses", 18, True, "BATCH-VAX-001"),
        InventoryItem("INV06", "Flu Vaccine 2024", MedicalItemType.VACCINES, 300, "doses", 22, True, "BATCH-VAX-002"),
        InventoryItem("INV07", "Fresh Frozen Plasma", MedicalItemType.PLASMA_UNITS, 120, "units", 12, True, "BATCH-PLS-001"),
        InventoryItem("INV08", "Platelet Concentrate", MedicalItemType.PLASMA_UNITS, 60, "units", 8, True, "BATCH-PLS-002"),
        InventoryItem("INV09", "Packed Red Blood Cells", MedicalItemType.BLOOD_PACKS, 200, "units", 20, True, "BATCH-BLD-001"),
        InventoryItem("INV10", "Whole Blood O-", MedicalItemType.BLOOD_PACKS, 80, "units", 16, True, "BATCH-BLD-002"),
        InventoryItem("INV11", "Trauma Kit A", MedicalItemType.EMERGENCY_KITS, 50, "kits", 2160, False, "BATCH-EMG-001"),
        InventoryItem("INV12", "Cardiac Emergency Kit", MedicalItemType.EMERGENCY_KITS, 25, "kits", 1440, False, "BATCH-EMG-002"),
    ]


def get_inventory() -> List[InventoryItem]:
    if not _inventory:
        init_inventory()
    return _inventory


def get_critical_inventory() -> List[InventoryItem]:
    """Items expiring within 24 hours."""
    return [i for i in get_inventory() if i.expiry_hours_remaining <= 24]


# --- Cloud Backup (Simulated) ---

def create_backup() -> dict:
    """Simulate cloud backup of all system data."""
    global _backup_store
    _backup_store = {
        "timestamp": _now(),
        "tracking_count": len(_tracking_store),
        "notifications_count": len(_notifications),
        "logs_count": len(_employee_logs),
        "inventory_count": len(get_inventory()),
        "status": "success",
        "backup_id": f"BKP-{datetime.now().strftime('%Y%m%d%H%M%S')}",
        "size_kb": len(_tracking_store) * 2 + len(_notifications) + len(_employee_logs) * 3 + len(get_inventory()) * 5,
    }
    return _backup_store


def get_last_backup() -> dict:
    if not _backup_store:
        return {"status": "no_backup", "message": "No backup has been created yet"}
    return _backup_store

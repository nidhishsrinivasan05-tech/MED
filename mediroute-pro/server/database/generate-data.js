/**
 * MediRoute Pro — Full Dataset Generator
 * Generates production-level data and writes to data.js
 * Run: node database/generate-data.js
 */
import { writeFileSync } from 'fs';
import { fileURLToPath } from 'url';
import { dirname, join } from 'path';

const __dirname = dirname(fileURLToPath(import.meta.url));

// Helpers
const rnd = (min, max) => Math.floor(Math.random() * (max - min + 1)) + min;
const pick = arr => arr[rnd(0, arr.length - 1)];
const coord = (base, range) => +(base + (Math.random() - 0.5) * range).toFixed(4);
const pad = (n, len = 3) => String(n).padStart(len, '0');
const ts = (daysAgo, h, m) => {
    const d = new Date(); d.setDate(d.getDate() - daysAgo);
    d.setHours(h || rnd(6, 18), m || rnd(0, 59), 0, 0);
    return d.toISOString();
};

// ═══════════════════════════════════════════
// HOSPITALS (10) — Famous French Hospitals
// ═══════════════════════════════════════════
const hospitals = [
    { id: 'H001', name: 'Hôpital Pitié-Salpêtrière', address: '47 Bd de l\'Hôpital, Paris 75013', phone: '+33 1 42 16 00 00', email: 'logistique@pitie.aphp.fr', lat: 48.8380, lon: 2.3650, priority: 'high', contact: 'Dr. Jean-Marc Tréluyer' },
    { id: 'H002', name: 'Hôpital Necker-Enfants Malades', address: '149 Rue de Sèvres, Paris 75015', phone: '+33 1 44 49 40 00', email: 'pharmacie@necker.aphp.fr', lat: 48.8460, lon: 2.3150, priority: 'high', contact: 'Dr. Marie Desmarest' },
    { id: 'H003', name: 'Hôpital Saint-Louis', address: '1 Avenue Claude Vellefaux, Paris 75010', phone: '+33 1 42 49 49 49', email: 'supply@saintlouis.aphp.fr', lat: 48.8740, lon: 2.3690, priority: 'medium', contact: 'Dr. Philippe Morel' },
    { id: 'H004', name: 'Hôpital Cochin', address: '27 Rue du Faubourg Saint-Jacques, Paris 75014', phone: '+33 1 58 41 41 41', email: 'supply@cochin.aphp.fr', lat: 48.8370, lon: 2.3390, priority: 'medium', contact: 'Dr. Isabelle Durand' },
    { id: 'H005', name: 'Hôpital Georges-Pompidou', address: '20 Rue Leblanc, Paris 75015', phone: '+33 1 56 09 20 00', email: 'logistique@hegp.aphp.fr', lat: 48.8390, lon: 2.2730, priority: 'high', contact: 'Dr. Laurent Fabre' },
    { id: 'H006', name: 'Hôpital Beaujon', address: '100 Bd du Général Leclerc, Clichy 92110', phone: '+33 1 40 87 50 00', email: 'pharmacie@beaujon.aphp.fr', lat: 48.9040, lon: 2.3060, priority: 'medium', contact: 'Dr. Sophie Girard' },
    { id: 'H007', name: 'Hôpital Henri-Mondor', address: '51 Av du Maréchal de Lattre, Créteil 94010', phone: '+33 1 49 81 21 11', email: 'supply@mondor.aphp.fr', lat: 48.7900, lon: 2.4510, priority: 'high', contact: 'Dr. François Lemoine' },
    { id: 'H008', name: 'Hôpital Robert-Debré', address: '48 Bd Sérurier, Paris 75019', phone: '+33 1 40 03 20 00', email: 'logistique@robertdebre.aphp.fr', lat: 48.8790, lon: 2.4010, priority: 'medium', contact: 'Dr. Claire Fontaine' },
    { id: 'H009', name: 'Hôpital Bichat-Claude Bernard', address: '46 Rue Henri Huchard, Paris 75018', phone: '+33 1 40 25 80 80', email: 'pharmacie@bichat.aphp.fr', lat: 48.8990, lon: 2.3280, priority: 'high', contact: 'Dr. Marc Lefèvre' },
    { id: 'H010', name: 'Hôpital Lariboisière', address: '2 Rue Ambroise Paré, Paris 75010', phone: '+33 1 49 95 65 65', email: 'supply@lariboisiere.aphp.fr', lat: 48.8810, lon: 2.3500, priority: 'high', contact: 'Dr. Antoine Rousseau' },
];

// ═══════════════════════════════════════════
// VEHICLES (12)
// ═══════════════════════════════════════════
const vehicles = [
    { id: 'VEH01', name: 'Renault Kangoo ZE', type: 'small', capacity: 650, fuel: 0.10, co2: 0, speed: 40, range: 270, status: 'active', coldChain: true },
    { id: 'VEH02', name: 'Peugeot Boxer L2H2', type: 'medium', capacity: 1400, fuel: 0.29, co2: 293, speed: 34, range: 640, status: 'active', coldChain: true },
    { id: 'VEH03', name: 'Mercedes Sprinter 519', type: 'large', capacity: 3500, fuel: 0.38, co2: 380, speed: 30, range: 520, status: 'active', coldChain: true },
    { id: 'VEH04', name: 'Citroën ë-Berlingo', type: 'small', capacity: 800, fuel: 0.10, co2: 0, speed: 40, range: 275, status: 'active', coldChain: true },
    { id: 'VEH05', name: 'Iveco Daily 35S', type: 'large', capacity: 4200, fuel: 0.42, co2: 410, speed: 28, range: 480, status: 'active', coldChain: true },
    { id: 'VEH06', name: 'Fiat Ducato L3', type: 'medium', capacity: 1600, fuel: 0.31, co2: 305, speed: 32, range: 600, status: 'active', coldChain: true },
    { id: 'VEH07', name: 'Renault Master ZE', type: 'medium', capacity: 1200, fuel: 0.12, co2: 0, speed: 38, range: 200, status: 'active', coldChain: true },
    { id: 'VEH08', name: 'VW Crafter 35', type: 'large', capacity: 3000, fuel: 0.36, co2: 360, speed: 31, range: 550, status: 'maintenance', coldChain: true },
    { id: 'VEH09', name: 'Nissan e-NV200', type: 'small', capacity: 700, fuel: 0.09, co2: 0, speed: 42, range: 280, status: 'active', coldChain: false },
    { id: 'VEH10', name: 'Ford Transit Custom', type: 'medium', capacity: 1300, fuel: 0.28, co2: 280, speed: 35, range: 650, status: 'active', coldChain: true },
    { id: 'VEH11', name: 'MAN TGE 3.140', type: 'large', capacity: 3800, fuel: 0.40, co2: 395, speed: 29, range: 500, status: 'active', coldChain: true },
    { id: 'VEH12', name: 'Toyota Proace Electric', type: 'small', capacity: 750, fuel: 0.11, co2: 0, speed: 41, range: 260, status: 'active', coldChain: true },
];

// ═══════════════════════════════════════════
// DRIVERS (10 named + data)
// ═══════════════════════════════════════════
const driverNames = ['Anirudh', 'Homelander', 'Superman', 'Son Goku', 'Epstein', 'Diddy', 'Vegeta', 'Tom Cruise', 'Vin Diesel', 'Woman'];
const statuses = ['active', 'active', 'active', 'delivering', 'fired', 'on_break', 'active', 'delivering', 'active', 'active'];
const ratings = [4.8, 4.9, 5.0, 4.7, 4.5, 4.6, 4.9, 4.7, 4.8, 1.0];
const totalDels = [247, 312, 389, 198, 156, 134, 298, 221, 267, 12];
const specialAbilities = ['Gooner', 'Milk', 'God of Hope', 'Powerful Driver', 'Kid Specialist', 'Baby Oil', 'Angry Issue', 'Stunt Driver', 'Family Driver', 'Bad Driver'];

const drivers = driverNames.map((name, i) => ({
    id: `DRV${pad(i + 1)}`,
    name,
    status: statuses[i],
    specialAbility: specialAbilities[i],
    vehicleId: vehicles[i % vehicles.length].id,
    lat: coord(48.86, 0.12),
    lon: coord(2.68, 0.25),
    shiftStart: ['06:00', '06:30', '07:00', '07:00', '07:30', '08:00', '06:00', '06:30', '07:00', '08:00'][i],
    shiftEnd: ['14:30', '15:00', '15:30', '16:00', '16:00', '16:30', '14:00', '15:00', '15:30', '14:00'][i],
    rating: ratings[i],
    totalDeliveries: totalDels[i],
    todayDeliveries: rnd(2, 7),
    hoursWorked: +(rnd(5, 8) + Math.random()).toFixed(1),
    avatar: ['🚗', '⚡', '🦸', '🐉', '🏎️', '🎵', '💪', '🎬', '🏁', '👩'][i],
}));

// ═══════════════════════════════════════════
// MEDICAL ITEMS (20)
// ═══════════════════════════════════════════
const medicalItems = [
    { id: 'MED01', name: 'Surgical Gloves (Nitrile)', quantity: 12000, unit: 'pairs', demand: 'Too Frequent', expiryHours: 8760, coldChain: false, location: 'Warehouse A - Shelf 1', restockLevel: 2000 },
    { id: 'MED02', name: 'Syringes 10ml (Sterile)', quantity: 8500, unit: 'units', demand: 'Too Frequent', expiryHours: 4380, coldChain: false, location: 'Warehouse A - Shelf 2', restockLevel: 1500 },
    { id: 'MED03', name: 'Face Masks N95', quantity: 15000, unit: 'units', demand: 'Too Frequent', expiryHours: 2160, coldChain: false, location: 'Warehouse A - Shelf 3', restockLevel: 3000 },
    { id: 'MED04', name: 'IV Cannulas (20G)', quantity: 3200, unit: 'units', demand: 'Moderate', expiryHours: 1440, coldChain: false, location: 'Warehouse B - Shelf 1', restockLevel: 500 },
    { id: 'MED05', name: 'Bandages & Gauze Rolls', quantity: 6000, unit: 'rolls', demand: 'Moderate', expiryHours: 4380, coldChain: false, location: 'Warehouse B - Shelf 2', restockLevel: 1000 },
    { id: 'MED06', name: 'Disposable PPE Kits', quantity: 900, unit: 'kits', demand: 'Moderate', expiryHours: 2160, coldChain: false, location: 'Warehouse B - Shelf 3', restockLevel: 200 },
    { id: 'MED07', name: 'Digital Thermometer', quantity: 350, unit: 'units', demand: 'Moderate', expiryHours: 43800, coldChain: false, location: 'Warehouse C - Equipment', restockLevel: 50 },
    { id: 'MED08', name: 'Stethoscope (Littmann)', quantity: 120, unit: 'units', demand: 'Rare', expiryHours: 87600, coldChain: false, location: 'Warehouse C - Equipment', restockLevel: 20 },
    { id: 'MED09', name: 'Cotton Rolls (Absorbent)', quantity: 9500, unit: 'rolls', demand: 'Too Frequent', expiryHours: 8760, coldChain: false, location: 'Warehouse A - Shelf 4', restockLevel: 2000 },
    { id: 'MED10', name: 'Hand Sanitizer 500ml', quantity: 2200, unit: 'bottles', demand: 'Too Frequent', expiryHours: 720, coldChain: false, location: 'Warehouse A - Shelf 5', restockLevel: 500 },
    { id: 'MED11', name: 'Surgical Tape (Micropore)', quantity: 7000, unit: 'rolls', demand: 'Moderate', expiryHours: 4380, coldChain: false, location: 'Warehouse B - Shelf 4', restockLevel: 1000 },
    { id: 'MED12', name: 'Urine Collection Bags', quantity: 1800, unit: 'units', demand: 'Moderate', expiryHours: 2160, coldChain: false, location: 'Warehouse B - Shelf 5', restockLevel: 300 },
    { id: 'MED13', name: 'Blood Pressure Monitor', quantity: 85, unit: 'units', demand: 'Rare', expiryHours: 87600, coldChain: false, location: 'Warehouse C - Equipment', restockLevel: 15 },
    { id: 'MED14', name: 'Pulse Oximeter (Fingertip)', quantity: 220, unit: 'units', demand: 'Moderate', expiryHours: 43800, coldChain: false, location: 'Warehouse C - Equipment', restockLevel: 40 },
    { id: 'MED15', name: 'Nebulizer Machine', quantity: 45, unit: 'units', demand: 'Rare', expiryHours: 87600, coldChain: false, location: 'Warehouse D - Heavy', restockLevel: 10 },
    { id: 'MED16', name: 'ECG Machine (12-Lead)', quantity: 12, unit: 'units', demand: 'Rare', expiryHours: 87600, coldChain: false, location: 'Warehouse D - Heavy', restockLevel: 3 },
    { id: 'MED17', name: 'Infusion Pump (IV)', quantity: 38, unit: 'units', demand: 'Rare', expiryHours: 87600, coldChain: false, location: 'Warehouse D - Heavy', restockLevel: 8 },
    { id: 'MED18', name: 'Defibrillator (AED)', quantity: 18, unit: 'units', demand: 'Rare', expiryHours: 87600, coldChain: false, location: 'Warehouse D - Heavy', restockLevel: 5 },
    { id: 'MED19', name: 'MRI Machine (Portable)', quantity: 3, unit: 'units', demand: 'Rare', expiryHours: 87600, coldChain: false, location: 'Warehouse D - Imaging', restockLevel: 1 },
    { id: 'MED20', name: 'CT Scanner (Mobile)', quantity: 2, unit: 'units', demand: 'Rare', expiryHours: 87600, coldChain: false, location: 'Warehouse D - Imaging', restockLevel: 1 },
];

// ═══════════════════════════════════════════
// DELIVERIES (30)
// ═══════════════════════════════════════════
const deliveryStatuses = ['in_warehouse', 'picked_up', 'in_transit', 'near_delivery', 'delivered'];
const itemSets = [
    ['Surgical Gloves x500', 'Face Masks x200', 'Sanitizer x50'],
    ['Syringes x300', 'IV Cannulas x100', 'Bandages x200'],
    ['PPE Kits x20', 'Thermometer x10', 'Cotton Rolls x100'],
    ['ECG Machine x1', 'Defibrillator x1', 'Pulse Oximeter x5'],
    ['Nebulizer x3', 'Infusion Pump x2', 'BP Monitor x5'],
    ['Stethoscope x5', 'Surgical Tape x100', 'Urine Bags x50'],
    ['MRI Machine x1', 'CT Scanner x1'],
    ['Face Masks x1000', 'Gloves x2000', 'Sanitizer x200'],
    ['Blood Packs x20', 'Plasma Units x10', 'IV Cannulas x50'],
    ['Oxygen Cylinders x10', 'PPE Kits x30', 'Bandages x500'],
];

const deliveries = [];
for (let i = 1; i <= 30; i++) {
    const hosp = hospitals[(i - 1) % hospitals.length];
    const drv = drivers[(i - 1) % drivers.length];
    const status = i <= 8 ? 'delivered' : i <= 14 ? 'in_transit' : i <= 20 ? 'picked_up' : i <= 25 ? 'assigned' : 'in_warehouse';
    const daysAgo = i <= 8 ? rnd(1, 5) : 0;
    const items = itemSets[(i - 1) % itemSets.length];

    // Generate route path (5-8 waypoints from depot to hospital)
    const routePath = [];
    const steps = rnd(5, 8);
    for (let s = 0; s <= steps; s++) {
        const t = s / steps;
        routePath.push([
            +(48.8747 + (hosp.lat - 48.8747) * t + (Math.random() - 0.5) * 0.01).toFixed(4),
            +(2.6452 + (hosp.lon - 2.6452) * t + (Math.random() - 0.5) * 0.01).toFixed(4),
        ]);
    }

    deliveries.push({
        id: `DEL${pad(i)}`,
        hospitalId: hosp.id,
        hospitalName: hosp.name,
        driverId: drv.id,
        driverName: drv.name,
        vehicleId: drv.vehicleId,
        items,
        status,
        priority: ['urgent', 'medium', 'low'][i % 3],
        routePath,
        eta: status === 'delivered' ? 0 : rnd(8, 90),
        createdAt: ts(daysAgo, rnd(6, 10)),
        pickedUpAt: ['picked_up', 'in_transit', 'near_delivery', 'delivered'].includes(status) ? ts(daysAgo, rnd(7, 11)) : null,
        inTransitAt: ['in_transit', 'near_delivery', 'delivered'].includes(status) ? ts(daysAgo, rnd(8, 12)) : null,
        deliveredAt: status === 'delivered' ? ts(daysAgo, rnd(9, 14)) : null,
    });
}

// ═══════════════════════════════════════════
// REQUESTS (10)
// ═══════════════════════════════════════════
const requests = [
    { id: 'REQ001', driverId: 'DRV004', driverName: 'Son Goku', type: 'delivery_request', message: 'Requesting to take DEL026 — closest to Sunrise Health Hub', status: 'pending', createdAt: ts(0, 9, 50), resolvedAt: null },
    { id: 'REQ002', driverId: 'DRV005', driverName: 'Epstein', type: 'break_request', message: 'Requesting 30-min break — fatigue after 6 consecutive deliveries', status: 'approved', createdAt: ts(0, 8, 30), resolvedAt: ts(0, 8, 35) },
    { id: 'REQ003', driverId: 'DRV006', driverName: 'Diddy', type: 'vehicle_change', message: 'VEH06 AC malfunction — requesting swap to VEH07', status: 'pending', createdAt: ts(0, 9, 15), resolvedAt: null },
    { id: 'REQ004', driverId: 'DRV001', driverName: 'Anirudh', type: 'overtime_request', message: 'Willing to extend shift 2 hours for pending urgent deliveries', status: 'pending', createdAt: ts(0, 10, 0), resolvedAt: null },
    { id: 'REQ005', driverId: 'DRV007', driverName: 'Vegeta', type: 'route_change', message: 'Road blocked on D934 — requesting alternate route via A4', status: 'approved', createdAt: ts(0, 7, 45), resolvedAt: ts(0, 7, 50) },
    { id: 'REQ006', driverId: 'DRV003', driverName: 'Superman', type: 'delivery_request', message: 'Can handle DEL030 — already near NovaMed area', status: 'pending', createdAt: ts(0, 10, 20), resolvedAt: null },
    { id: 'REQ007', driverId: 'DRV008', driverName: 'Tom Cruise', type: 'break_request', message: 'Need 15-min break for vehicle refuel', status: 'approved', createdAt: ts(0, 11, 0), resolvedAt: ts(0, 11, 5) },
    { id: 'REQ008', driverId: 'DRV009', driverName: 'Vin Diesel', type: 'vehicle_change', message: 'VEH04 battery low — need swap to VEH09', status: 'rejected', createdAt: ts(1, 14, 0), resolvedAt: ts(1, 14, 10) },
    { id: 'REQ009', driverId: 'DRV002', driverName: 'Homelander', type: 'overtime_request', message: 'Available for evening emergency shift if needed', status: 'pending', createdAt: ts(0, 13, 30), resolvedAt: null },
    { id: 'REQ010', driverId: 'DRV004', driverName: 'Son Goku', type: 'route_change', message: 'Traffic jam on N34 — requesting reroute through Lagny', status: 'approved', createdAt: ts(0, 8, 15), resolvedAt: ts(0, 8, 18) },
];

// ═══════════════════════════════════════════
// LOGS (50 entries)
// ═══════════════════════════════════════════
const logActions = ['SHIFT_START', 'ASSIGNED', 'PICKED_UP', 'DISPATCHED', 'IN_TRANSIT', 'NEAR_DELIVERY', 'DELIVERED', 'BREAK_START', 'BREAK_END', 'SHIFT_END'];
const logs = [];
for (let i = 1; i <= 50; i++) {
    const drv = drivers[(i - 1) % drivers.length];
    const action = logActions[i % logActions.length];
    const del = deliveries[(i - 1) % deliveries.length];
    logs.push({
        id: `L${pad(i)}`,
        driverId: drv.id,
        driverName: drv.name,
        action,
        deliveryId: ['SHIFT_START', 'BREAK_START', 'BREAK_END', 'SHIFT_END'].includes(action) ? null : del.id,
        timestamp: ts(rnd(0, 3), rnd(6, 17), rnd(0, 59)),
        details: {
            SHIFT_START: `Clocked in — Vehicle ${drv.vehicleId} checked`,
            ASSIGNED: `Assigned ${del.id} to ${del.hospitalName}`,
            PICKED_UP: `Items loaded from warehouse`,
            DISPATCHED: `En route to ${del.hospitalName}`,
            IN_TRANSIT: `Passing checkpoint — ETA ${rnd(10, 40)}min`,
            NEAR_DELIVERY: `500m from ${del.hospitalName}`,
            DELIVERED: `Delivery confirmed at ${del.hospitalName}`,
            BREAK_START: `Break started — 15min`,
            BREAK_END: `Break ended — resuming route`,
            SHIFT_END: `Shift completed — ${rnd(4, 8)} deliveries today`,
        }[action],
    });
}

// ═══════════════════════════════════════════
// NOTIFICATIONS (30)
// ═══════════════════════════════════════════
const notifications = [
    // Admin notifications
    { id: 'N001', userId: 'U001', message: 'New delivery request from Son Goku', type: 'request', read: false, createdAt: ts(0, 9, 50) },
    { id: 'N002', userId: 'U001', message: 'Diddy requests vehicle change — VEH06 AC issue', type: 'request', read: false, createdAt: ts(0, 9, 15) },
    { id: 'N003', userId: 'U001', message: 'Anirudh requests overtime extension', type: 'request', read: false, createdAt: ts(0, 10, 0) },
    { id: 'N004', userId: 'U001', message: 'DEL001 delivered to CityCare Hospital', type: 'delivery', read: true, createdAt: ts(1, 7, 45) },
    { id: 'N005', userId: 'U001', message: 'DEL003 delivered to Apollo Medical Center', type: 'delivery', read: true, createdAt: ts(1, 9, 20) },
    { id: 'N006', userId: 'U001', message: 'System backup completed — 245KB synced', type: 'system', read: true, createdAt: ts(0, 6, 0) },
    { id: 'N007', userId: 'U001', message: 'Superman requests to take DEL030', type: 'request', read: false, createdAt: ts(0, 10, 20) },
    { id: 'N008', userId: 'U001', message: 'Homelander offers evening emergency shift', type: 'request', read: false, createdAt: ts(0, 13, 30) },
    { id: 'N009', userId: 'U001', message: '3 items below restock level — check inventory', type: 'system', read: false, createdAt: ts(0, 7, 0) },
    { id: 'N010', userId: 'U001', message: 'VEH08 scheduled for maintenance today', type: 'system', read: true, createdAt: ts(0, 6, 30) },
    // Driver notifications
    { id: 'N011', userId: 'U002', message: 'You have been assigned DEL009 to CityCare Hospital', type: 'assignment', read: true, createdAt: ts(0, 7, 0) },
    { id: 'N012', userId: 'U002', message: 'DEL001 delivery confirmed — great job!', type: 'delivery', read: true, createdAt: ts(1, 7, 45) },
    { id: 'N013', userId: 'U003', message: 'You have been assigned DEL010 to MedicoPlus Clinic', type: 'assignment', read: false, createdAt: ts(0, 7, 30) },
    { id: 'N014', userId: 'U004', message: 'You have been assigned DEL011 to Apollo Medical', type: 'assignment', read: true, createdAt: ts(0, 8, 0) },
    { id: 'N015', userId: 'U005', message: 'Your delivery request has been approved', type: 'request', read: false, createdAt: ts(0, 8, 18) },
    { id: 'N016', userId: 'U006', message: 'Your break request has been approved — 30min', type: 'request', read: true, createdAt: ts(0, 8, 35) },
    { id: 'N017', userId: 'U007', message: 'Vehicle change request rejected — VEH09 unavailable', type: 'request', read: true, createdAt: ts(1, 14, 10) },
    { id: 'N018', userId: 'U008', message: 'Route change approved — use A4 alternate', type: 'request', read: true, createdAt: ts(0, 7, 50) },
    { id: 'N019', userId: 'U009', message: 'Your break request approved — 15min refuel', type: 'request', read: true, createdAt: ts(0, 11, 5) },
    { id: 'N020', userId: 'U010', message: 'Vehicle swap rejected — charge VEH04 at next stop', type: 'request', read: true, createdAt: ts(1, 14, 10) },
    // Hospital notifications
    { id: 'N021', userId: 'U011', message: 'Your order DEL001 has been delivered', type: 'delivery', read: false, createdAt: ts(1, 7, 45) },
    { id: 'N022', userId: 'U011', message: 'New delivery DEL009 assigned — Driver: Anirudh, ETA 35min', type: 'tracking', read: false, createdAt: ts(0, 7, 5) },
    { id: 'N023', userId: 'U012', message: 'Delivery DEL010 in transit — ETA 22min', type: 'tracking', read: false, createdAt: ts(0, 9, 0) },
    { id: 'N024', userId: 'U013', message: 'Your order DEL003 has been delivered', type: 'delivery', read: true, createdAt: ts(1, 9, 20) },
    { id: 'N025', userId: 'U013', message: 'New delivery DEL011 assigned — Driver: Superman', type: 'tracking', read: false, createdAt: ts(0, 8, 5) },
    { id: 'N026', userId: 'U014', message: 'Delivery DEL012 picked up from warehouse', type: 'tracking', read: false, createdAt: ts(0, 8, 30) },
    { id: 'N027', userId: 'U015', message: 'Delivery DEL013 near your location — prepare receiving', type: 'tracking', read: false, createdAt: ts(0, 10, 45) },
    { id: 'N028', userId: 'U011', message: 'Delivery DEL009 is near your facility — ETA 5min', type: 'tracking', read: false, createdAt: ts(0, 10, 50) },
    { id: 'N029', userId: 'U012', message: 'Your order DEL002 has been delivered', type: 'delivery', read: true, createdAt: ts(2, 10, 15) },
    { id: 'N030', userId: 'U014', message: 'Delivery DEL004 completed — signed by M. Renard', type: 'delivery', read: true, createdAt: ts(3, 11, 30) },
];

// ═══════════════════════════════════════════
// USERS (admin + 9 drivers + 5 hospitals)
// ═══════════════════════════════════════════
const users = [
    { id: 'U001', username: 'admin', role: 'admin', name: 'System Administrator', avatar: '👑' },
    ...drivers.map((d, i) => ({ id: `U${pad(i + 2)}`, username: d.name.toLowerCase().replace(/[^a-z]/g, ''), role: 'driver', name: d.name, driverId: d.id, avatar: d.avatar })),
    ...hospitals.slice(0, 5).map((h, i) => ({ id: `U${pad(i + 11)}`, username: ['pitie', 'necker', 'saintlouis', 'cochin', 'pompidou'][i], role: 'hospital', name: h.name, hospitalId: h.id, avatar: '🏥' })),
];

// ═══════════════════════════════════════════
// BACKUP
// ═══════════════════════════════════════════
const lastBackup = { status: 'synced', timestamp: ts(0, 6, 0), id: 'BKP-20260528060000', sizeKb: 245, records: { users: users.length, deliveries: deliveries.length, logs: logs.length, inventory: medicalItems.length } };

// ═══════════════════════════════════════════
// WRITE OUTPUT
// ═══════════════════════════════════════════
const output = `/**
 * MediRoute Pro — Production Database (Auto-Generated)
 * ${new Date().toISOString()}
 * ${users.length} users | ${drivers.length} drivers | ${vehicles.length} vehicles
 * ${hospitals.length} hospitals | ${medicalItems.length} inventory items
 * ${deliveries.length} deliveries | ${logs.length} logs | ${notifications.length} notifications
 */

export const users = ${JSON.stringify(users, null, 2)};

export const drivers = ${JSON.stringify(drivers, null, 2)};

export const vehicles = ${JSON.stringify(vehicles, null, 2)};

export const hospitals = ${JSON.stringify(hospitals, null, 2)};

export const medicalItems = ${JSON.stringify(medicalItems, null, 2)};

export const deliveries = ${JSON.stringify(deliveries, null, 2)};

export const requests = ${JSON.stringify(requests, null, 2)};

export const notifications = ${JSON.stringify(notifications, null, 2)};

export const logs = ${JSON.stringify(logs, null, 2)};

export let lastBackup = ${JSON.stringify(lastBackup, null, 2)};
`;

const outPath = join(__dirname, 'data.js');
writeFileSync(outPath, output, 'utf-8');
console.log('✅ Generated data.js');
console.log(`   Users: ${users.length} | Drivers: ${drivers.length} | Vehicles: ${vehicles.length}`);
console.log(`   Hospitals: ${hospitals.length} | Items: ${medicalItems.length} | Deliveries: ${deliveries.length}`);
console.log(`   Logs: ${logs.length} | Notifications: ${notifications.length} | Requests: ${requests.length}`);

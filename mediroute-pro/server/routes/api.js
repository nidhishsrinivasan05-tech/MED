import { Router } from 'express';
import { authMiddleware, adminOnly } from '../middlewares/auth.js';
import { users, drivers, vehicles, hospitals, medicalItems, deliveries, requests, notifications, logs, lastBackup } from '../database/data.js';

const router = Router();

// All routes require auth
router.use(authMiddleware);

// ═══════════════════════════════════════════
// DASHBOARD
// ═══════════════════════════════════════════
router.get('/dashboard', (req, res) => {
    const activeDeliveries = deliveries.filter(d => !['delivered', 'pending'].includes(d.status)).length;
    const completedToday = deliveries.filter(d => d.status === 'delivered').length;
    const pendingRequests = requests.filter(r => r.status === 'pending').length;
    const criticalItems = medicalItems.filter(i => i.expiryHours <= 24).length;

    res.json({
        totalDeliveries: deliveries.length,
        activeDeliveries,
        completedToday,
        pendingDeliveries: deliveries.filter(d => d.status === 'pending').length,
        totalDrivers: drivers.length,
        activeDrivers: drivers.filter(d => d.status === 'active').length,
        totalVehicles: vehicles.length,
        totalHospitals: hospitals.length,
        inventoryItems: medicalItems.length,
        criticalItems,
        pendingRequests,
        lastBackup,
    });
});

// ═══════════════════════════════════════════
// DRIVERS
// ═══════════════════════════════════════════
router.get('/drivers', (req, res) => res.json(drivers));
router.get('/drivers/:id', (req, res) => {
    const d = drivers.find(x => x.id === req.params.id);
    if (!d) return res.status(404).json({ error: 'Driver not found' });
    const driverDeliveries = deliveries.filter(del => del.driverId === d.id);
    const driverLogs = logs.filter(l => l.driverId === d.id);
    res.json({ ...d, deliveries: driverDeliveries, logs: driverLogs });
});

// ═══════════════════════════════════════════
// VEHICLES
// ═══════════════════════════════════════════
router.get('/vehicles', (req, res) => res.json(vehicles));

// ═══════════════════════════════════════════
// HOSPITALS
// ═══════════════════════════════════════════
router.get('/hospitals', (req, res) => res.json(hospitals));

// ═══════════════════════════════════════════
// DELIVERIES
// ═══════════════════════════════════════════
router.get('/deliveries', (req, res) => {
    const { role } = req.user;
    if (role === 'hospital') {
        const user = users.find(u => u.id === req.user.id);
        return res.json(deliveries.filter(d => d.hospitalId === user?.hospitalId));
    }
    if (role === 'driver') {
        const user = users.find(u => u.id === req.user.id);
        return res.json(deliveries.filter(d => d.driverId === user?.driverId));
    }
    res.json(deliveries);
});

router.patch('/deliveries/:id/status', (req, res) => {
    const del = deliveries.find(d => d.id === req.params.id);
    if (!del) return res.status(404).json({ error: 'Delivery not found' });
    const { status } = req.body;
    const validStatuses = ['pending', 'assigned', 'in_warehouse', 'picked_up', 'in_transit', 'near_delivery', 'delivered'];
    if (!validStatuses.includes(status)) return res.status(400).json({ error: 'Invalid status' });
    del.status = status;
    if (status === 'delivered') del.deliveredAt = new Date().toISOString();

    // Add notification
    const hospitalUser = users.find(u => u.hospitalId === del.hospitalId);
    if (hospitalUser) {
        notifications.push({
            id: `N${String(notifications.length + 1).padStart(3, '0')}`,
            userId: hospitalUser.id,
            message: `Delivery ${del.id} status: ${status.replace('_', ' ')}`,
            type: 'tracking',
            read: false,
            createdAt: new Date().toISOString(),
        });
    }

    // Add log
    if (del.driverId) {
        logs.push({
            id: `L${String(logs.length + 1).padStart(3, '0')}`,
            driverId: del.driverId,
            driverName: del.driverName,
            action: status.toUpperCase(),
            deliveryId: del.id,
            timestamp: new Date().toISOString(),
            details: `Status updated to ${status}`,
        });
    }

    res.json(del);
});

router.post('/deliveries/:id/assign', adminOnly, (req, res) => {
    const del = deliveries.find(d => d.id === req.params.id);
    if (!del) return res.status(404).json({ error: 'Delivery not found' });
    const { driverId } = req.body;
    const driver = drivers.find(d => d.id === driverId);
    if (!driver) return res.status(404).json({ error: 'Driver not found' });

    del.driverId = driver.id;
    del.driverName = driver.name;
    del.vehicleId = driver.vehicleId;
    del.status = 'assigned';
    del.eta = Math.floor(Math.random() * 40) + 20;

    // Notify driver
    const driverUser = users.find(u => u.driverId === driverId);
    if (driverUser) {
        notifications.push({
            id: `N${String(notifications.length + 1).padStart(3, '0')}`,
            userId: driverUser.id,
            message: `You have been assigned delivery ${del.id} to ${del.hospitalName}`,
            type: 'assignment',
            read: false,
            createdAt: new Date().toISOString(),
        });
    }

    res.json(del);
});

// ═══════════════════════════════════════════
// INVENTORY
// ═══════════════════════════════════════════
router.get('/inventory', (req, res) => res.json(medicalItems));
router.get('/inventory/critical', (req, res) => res.json(medicalItems.filter(i => i.expiryHours <= 24)));

// ═══════════════════════════════════════════
// REQUESTS
// ═══════════════════════════════════════════
router.get('/requests', (req, res) => {
    if (req.user.role === 'driver') {
        const user = users.find(u => u.id === req.user.id);
        return res.json(requests.filter(r => r.driverId === user?.driverId));
    }
    res.json(requests);
});

router.post('/requests', (req, res) => {
    const { type, message } = req.body;
    const user = users.find(u => u.id === req.user.id);
    const newReq = {
        id: `REQ${String(requests.length + 1).padStart(3, '0')}`,
        driverId: user?.driverId,
        driverName: user?.name || req.user.name,
        type: type || 'general',
        message,
        status: 'pending',
        createdAt: new Date().toISOString(),
    };
    requests.push(newReq);

    // Notify admin
    notifications.push({
        id: `N${String(notifications.length + 1).padStart(3, '0')}`,
        userId: 'U001',
        message: `New ${type} request from ${newReq.driverName}`,
        type: 'request',
        read: false,
        createdAt: new Date().toISOString(),
    });

    res.status(201).json(newReq);
});

router.patch('/requests/:id', adminOnly, (req, res) => {
    const r = requests.find(x => x.id === req.params.id);
    if (!r) return res.status(404).json({ error: 'Request not found' });
    const { status } = req.body;
    if (!['approved', 'rejected'].includes(status)) return res.status(400).json({ error: 'Invalid status' });
    r.status = status;
    r.resolvedAt = new Date().toISOString();

    // Notify driver
    const driverUser = users.find(u => u.driverId === r.driverId);
    if (driverUser) {
        notifications.push({
            id: `N${String(notifications.length + 1).padStart(3, '0')}`,
            userId: driverUser.id,
            message: `Your ${r.type} request has been ${status}`,
            type: 'request',
            read: false,
            createdAt: new Date().toISOString(),
        });
    }

    res.json(r);
});

// ═══════════════════════════════════════════
// NOTIFICATIONS
// ═══════════════════════════════════════════
router.get('/notifications', (req, res) => {
    const userNotifs = notifications.filter(n => n.userId === req.user.id);
    res.json(userNotifs.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt)));
});

router.patch('/notifications/:id/read', (req, res) => {
    const n = notifications.find(x => x.id === req.params.id);
    if (n) n.read = true;
    res.json({ success: true });
});

// ═══════════════════════════════════════════
// LOGS
// ═══════════════════════════════════════════
router.get('/logs', (req, res) => {
    if (req.user.role === 'driver') {
        const user = users.find(u => u.id === req.user.id);
        return res.json(logs.filter(l => l.driverId === user?.driverId));
    }
    if (req.user.role === 'hospital') return res.status(403).json({ error: 'Not authorized' });
    res.json(logs);
});

// ═══════════════════════════════════════════
// TRACKING (simulated GPS)
// ═══════════════════════════════════════════
router.get('/tracking', (req, res) => {
    const activeDrivers = drivers.map(d => ({
        driverId: d.id,
        name: d.name,
        lat: d.lat + (Math.random() - 0.5) * 0.005, // simulate movement
        lon: d.lon + (Math.random() - 0.5) * 0.005,
        status: d.status,
        currentDelivery: deliveries.find(del => del.driverId === d.id && del.status === 'in_transit')?.id || null,
    }));
    res.json(activeDrivers);
});

// ═══════════════════════════════════════════
// BACKUP
// ═══════════════════════════════════════════
router.post('/backup', adminOnly, (req, res) => {
    const backup = {
        status: 'synced',
        timestamp: new Date().toISOString(),
        id: `BKP-${Date.now()}`,
        sizeKb: Math.floor(Math.random() * 200) + 150,
        records: { users: users.length, deliveries: deliveries.length, logs: logs.length, inventory: medicalItems.length },
    };
    res.json(backup);
});

router.get('/backup', (req, res) => res.json(lastBackup));

// ═══════════════════════════════════════════
// ORDERS (Hospital Ordering System)
// ═══════════════════════════════════════════
const orders = [
    { id: 'ORD001', hospitalId: 'H001', hospitalName: 'Hôpital Pitié-Salpêtrière', items: [{ name: 'Surgical Gloves (Nitrile)', qty: 500 }, { name: 'Face Masks N95', qty: 200 }], status: 'approved', driverId: 'DRV001', driverName: 'Anirudh', createdAt: '2026-05-27T08:30:00', approvedAt: '2026-05-27T09:00:00' },
    { id: 'ORD002', hospitalId: 'H002', hospitalName: 'Hôpital Necker-Enfants Malades', items: [{ name: 'ECG Machine (12-Lead)', qty: 1 }, { name: 'Pulse Oximeter (Fingertip)', qty: 5 }], status: 'pending', driverId: null, driverName: null, createdAt: '2026-05-28T10:15:00', approvedAt: null },
    { id: 'ORD003', hospitalId: 'H003', hospitalName: 'Hôpital Saint-Louis', items: [{ name: 'IV Cannulas (20G)', qty: 100 }, { name: 'Syringes 10ml (Sterile)', qty: 300 }, { name: 'Bandages & Gauze Rolls', qty: 150 }], status: 'pending', driverId: null, driverName: null, createdAt: '2026-05-28T11:00:00', approvedAt: null },
    { id: 'ORD004', hospitalId: 'H001', hospitalName: 'Hôpital Pitié-Salpêtrière', items: [{ name: 'Defibrillator (AED)', qty: 1 }, { name: 'Infusion Pump (IV)', qty: 2 }], status: 'rejected', driverId: null, driverName: null, createdAt: '2026-05-26T14:00:00', approvedAt: null, rejectedAt: '2026-05-26T14:30:00', reason: 'Insufficient stock — reorder scheduled for next week' },
];

// Get orders (hospital sees own, admin sees all)
router.get('/orders', (req, res) => {
    if (req.user.role === 'hospital') {
        const user = users.find(u => u.id === req.user.id);
        return res.json(orders.filter(o => o.hospitalId === user?.hospitalId));
    }
    if (req.user.role === 'driver') return res.status(403).json({ error: 'Not authorized' });
    res.json(orders);
});

// Hospital places a new order
router.post('/orders', (req, res) => {
    if (req.user.role !== 'hospital') return res.status(403).json({ error: 'Only hospitals can place orders' });
    const { items } = req.body;
    if (!items || !items.length) return res.status(400).json({ error: 'Items required' });

    const user = users.find(u => u.id === req.user.id);
    const hospital = hospitals.find(h => h.id === user?.hospitalId);

    const newOrder = {
        id: `ORD${String(orders.length + 1).padStart(3, '0')}`,
        hospitalId: hospital?.id || user?.hospitalId,
        hospitalName: hospital?.name || user?.name,
        items,
        status: 'pending',
        driverId: null,
        driverName: null,
        createdAt: new Date().toISOString(),
        approvedAt: null,
    };
    orders.push(newOrder);

    // Notify admin
    notifications.push({
        id: `N${String(notifications.length + 1).padStart(3, '0')}`,
        userId: 'U001',
        message: `New order request from ${newOrder.hospitalName} — ${items.length} item(s)`,
        type: 'order',
        read: false,
        createdAt: new Date().toISOString(),
    });

    // Notify hospital (confirmation)
    notifications.push({
        id: `N${String(notifications.length + 1).padStart(3, '0')}`,
        userId: user.id,
        message: `Your order ${newOrder.id} has been submitted — awaiting admin approval`,
        type: 'order',
        read: false,
        createdAt: new Date().toISOString(),
    });

    res.status(201).json(newOrder);
});

// Admin approves order (assigns driver, creates delivery)
router.patch('/orders/:id/approve', adminOnly, (req, res) => {
    const order = orders.find(o => o.id === req.params.id);
    if (!order) return res.status(404).json({ error: 'Order not found' });
    if (order.status !== 'pending') return res.status(400).json({ error: 'Order already processed' });

    const { driverId } = req.body;
    const driver = drivers.find(d => d.id === driverId);
    if (!driver) return res.status(400).json({ error: 'Valid driverId required' });

    order.status = 'approved';
    order.driverId = driver.id;
    order.driverName = driver.name;
    order.approvedAt = new Date().toISOString();

    // Create delivery from order
    const hospital = hospitals.find(h => h.id === order.hospitalId);
    const newDelivery = {
        id: `DEL${String(deliveries.length + 1).padStart(3, '0')}`,
        hospitalId: order.hospitalId,
        hospitalName: order.hospitalName,
        driverId: driver.id,
        driverName: driver.name,
        vehicleId: driver.vehicleId,
        items: order.items.map(i => `${i.name} x${i.qty}`),
        status: 'assigned',
        priority: 'medium',
        routePath: hospital ? [[48.8747, 2.6452], [hospital.lat, hospital.lon]] : [],
        eta: Math.floor(Math.random() * 40) + 20,
        createdAt: new Date().toISOString(),
        pickedUpAt: null,
        inTransitAt: null,
        deliveredAt: null,
    };
    deliveries.push(newDelivery);

    // Notify hospital
    const hospUser = users.find(u => u.hospitalId === order.hospitalId);
    if (hospUser) {
        notifications.push({
            id: `N${String(notifications.length + 1).padStart(3, '0')}`,
            userId: hospUser.id,
            message: `Your order ${order.id} has been APPROVED — Driver: ${driver.name}, Delivery: ${newDelivery.id}`,
            type: 'order',
            read: false,
            createdAt: new Date().toISOString(),
        });
    }

    // Notify driver
    const drvUser = users.find(u => u.driverId === driver.id);
    if (drvUser) {
        notifications.push({
            id: `N${String(notifications.length + 1).padStart(3, '0')}`,
            userId: drvUser.id,
            message: `New delivery ${newDelivery.id} assigned to you — ${order.hospitalName}`,
            type: 'assignment',
            read: false,
            createdAt: new Date().toISOString(),
        });
    }

    res.json({ order, delivery: newDelivery });
});

// Admin rejects order
router.patch('/orders/:id/reject', adminOnly, (req, res) => {
    const order = orders.find(o => o.id === req.params.id);
    if (!order) return res.status(404).json({ error: 'Order not found' });
    if (order.status !== 'pending') return res.status(400).json({ error: 'Order already processed' });

    const { reason } = req.body;
    order.status = 'rejected';
    order.rejectedAt = new Date().toISOString();
    order.reason = reason || 'Order rejected by admin';

    // Notify hospital
    const hospUser = users.find(u => u.hospitalId === order.hospitalId);
    if (hospUser) {
        notifications.push({
            id: `N${String(notifications.length + 1).padStart(3, '0')}`,
            userId: hospUser.id,
            message: `Your order ${order.id} has been REJECTED — Reason: ${order.reason}`,
            type: 'order',
            read: false,
            createdAt: new Date().toISOString(),
        });
    }

    res.json(order);
});

export default router;

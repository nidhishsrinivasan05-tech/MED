const BASE = '/api';

class Api {
    constructor() {
        this.token = localStorage.getItem('mr_token');
        this.user = JSON.parse(localStorage.getItem('mr_user') || 'null');
    }

    get isAuth() { return !!this.token; }
    get role() { return this.user?.role; }
    get isAdmin() { return this.role === 'admin'; }
    get isDriver() { return this.role === 'driver'; }
    get isHospital() { return this.role === 'hospital'; }

    async req(path, opts = {}) {
        const headers = { 'Content-Type': 'application/json', ...opts.headers };
        if (this.token) headers.Authorization = `Bearer ${this.token}`;
        const res = await fetch(`${BASE}${path}`, { ...opts, headers });
        if (res.status === 401) { this.logout(); window.location.href = '/'; throw new Error('Unauthorized'); }
        if (!res.ok) { const e = await res.json().catch(() => ({})); throw new Error(e.error || 'Error'); }
        return res.json();
    }

    async login(username, password) {
        const data = await this.req('/auth/login', { method: 'POST', body: JSON.stringify({ username, password }) });
        this.token = data.token; this.user = data.user;
        localStorage.setItem('mr_token', data.token);
        localStorage.setItem('mr_user', JSON.stringify(data.user));
        return data;
    }

    logout() { this.token = null; this.user = null; localStorage.removeItem('mr_token'); localStorage.removeItem('mr_user'); }

    dashboard() { return this.req('/dashboard'); }
    drivers() { return this.req('/drivers'); }
    driver(id) { return this.req(`/drivers/${id}`); }
    vehicles() { return this.req('/vehicles'); }
    hospitals() { return this.req('/hospitals'); }
    deliveries() { return this.req('/deliveries'); }
    updateDeliveryStatus(id, status) { return this.req(`/deliveries/${id}/status`, { method: 'PATCH', body: JSON.stringify({ status }) }); }
    assignDelivery(id, driverId) { return this.req(`/deliveries/${id}/assign`, { method: 'POST', body: JSON.stringify({ driverId }) }); }
    inventory() { return this.req('/inventory'); }
    criticalInventory() { return this.req('/inventory/critical'); }
    requests() { return this.req('/requests'); }
    createRequest(type, message) { return this.req('/requests', { method: 'POST', body: JSON.stringify({ type, message }) }); }
    resolveRequest(id, status) { return this.req(`/requests/${id}`, { method: 'PATCH', body: JSON.stringify({ status }) }); }
    notifications() { return this.req('/notifications'); }
    markRead(id) { return this.req(`/notifications/${id}/read`, { method: 'PATCH' }); }
    logs() { return this.req('/logs'); }
    tracking() { return this.req('/tracking'); }
    backup() { return this.req('/backup', { method: 'POST' }); }

    // Orders
    orders() { return this.req('/orders'); }
    placeOrder(items) { return this.req('/orders', { method: 'POST', body: JSON.stringify({ items }) }); }
    approveOrder(id, driverId) { return this.req(`/orders/${id}/approve`, { method: 'PATCH', body: JSON.stringify({ driverId }) }); }
    rejectOrder(id, reason) { return this.req(`/orders/${id}/reject`, { method: 'PATCH', body: JSON.stringify({ reason }) }); }
}

export const api = new Api();

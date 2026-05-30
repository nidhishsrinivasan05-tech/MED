/**
 * API client with multi-role auth token management.
 */

const BASE_URL = '/api'

class ApiClient {
    constructor() {
        this.token = localStorage.getItem('mediroute_token') || null
        this.role = localStorage.getItem('mediroute_role') || null
        this.username = localStorage.getItem('mediroute_username') || null
        this.displayName = localStorage.getItem('mediroute_display') || null
    }

    setAuth(token, role, username, displayName) {
        this.token = token
        this.role = role
        this.username = username
        this.displayName = displayName
        localStorage.setItem('mediroute_token', token)
        localStorage.setItem('mediroute_role', role)
        localStorage.setItem('mediroute_username', username)
        localStorage.setItem('mediroute_display', displayName)
    }

    clearAuth() {
        this.token = null
        this.role = null
        this.username = null
        this.displayName = null
        localStorage.removeItem('mediroute_token')
        localStorage.removeItem('mediroute_role')
        localStorage.removeItem('mediroute_username')
        localStorage.removeItem('mediroute_display')
    }

    get isAuthenticated() { return !!this.token }
    get isAdmin() { return this.role === 'admin' }
    get isDriver() { return this.role === 'driver' }
    get isCustomer() { return this.role === 'customer' }

    async request(endpoint, options = {}) {
        const headers = { 'Content-Type': 'application/json', ...options.headers }
        if (this.token) headers['Authorization'] = `Bearer ${this.token}`

        const response = await fetch(`${BASE_URL}${endpoint}`, { ...options, headers })

        if (response.status === 401) {
            this.clearAuth()
            window.location.href = '/login'
            throw new Error('Unauthorized')
        }
        if (response.status === 403) {
            throw new Error('Access denied for your role')
        }
        if (!response.ok) {
            const error = await response.json().catch(() => ({ detail: 'Network error' }))
            throw new Error(error.detail || `HTTP ${response.status}`)
        }
        return response.json()
    }

    // Auth
    async login(username, password) {
        const data = await this.request('/auth/login', {
            method: 'POST',
            body: JSON.stringify({ username, password }),
        })
        this.setAuth(data.access_token, data.role, data.username, data.display_name)
        return data
    }

    logout() { this.clearAuth() }

    // Core data
    async getDashboard() { return this.request('/dashboard') }
    async getDeliveries() { return this.request('/deliveries') }
    async getVehicles() { return this.request('/vehicles') }
    async getDrivers() { return this.request('/drivers') }
    async optimize(mode = 'both') {
        return this.request('/optimize', { method: 'POST', body: JSON.stringify({ mode }) })
    }

    // Tracking
    async assignDelivery(deliveryId, driverId) {
        return this.request(`/tracking/assign?delivery_id=${deliveryId}&driver_id=${driverId}`, { method: 'POST' })
    }
    async dispatchDelivery(deliveryId) {
        return this.request(`/tracking/dispatch/${deliveryId}`, { method: 'POST' })
    }
    async completeDelivery(deliveryId) {
        return this.request(`/tracking/complete/${deliveryId}`, { method: 'POST' })
    }
    async getTracking(deliveryId) {
        const q = deliveryId ? `?delivery_id=${deliveryId}` : ''
        return this.request(`/tracking${q}`)
    }

    // Notifications
    async getNotifications(recipient) {
        const q = recipient ? `?recipient=${recipient}` : ''
        return this.request(`/notifications${q}`)
    }

    // Logs
    async getLogs(driverId) {
        const q = driverId ? `?driver_id=${driverId}` : ''
        return this.request(`/logs${q}`)
    }
    async getDriverSummary(driverId) {
        return this.request(`/logs/summary/${driverId}`)
    }

    // Inventory
    async getInventory() { return this.request('/inventory') }
    async getCriticalInventory() { return this.request('/inventory/critical') }

    // Backup
    async createBackup() { return this.request('/backup', { method: 'POST' }) }
    async getBackup() { return this.request('/backup') }
}

export const api = new ApiClient()

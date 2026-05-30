import { useState, useEffect } from 'react'
import { MapContainer, TileLayer, Marker, Popup, Polyline, Circle } from 'react-leaflet'
import { motion } from 'framer-motion'
import { Map, Play } from 'lucide-react'
import { api } from '../api'
import L from 'leaflet'

// Custom marker icons
const createIcon = (color) => new L.DivIcon({
    className: 'custom-marker',
    html: `<div style="width:24px;height:24px;border-radius:50%;background:${color};border:3px solid white;box-shadow:0 2px 8px rgba(0,0,0,0.3)"></div>`,
    iconSize: [24, 24],
    iconAnchor: [12, 12],
})

const depotIcon = createIcon('#6366f1')
const urgentIcon = createIcon('#ef4444')
const mediumIcon = createIcon('#f59e0b')
const lowIcon = createIcon('#10b981')

const ROUTE_COLORS = ['#6366f1', '#10b981', '#f59e0b', '#ec4899', '#8b5cf6']

const DEPOT = [48.8747, 2.6452]

export default function MapView() {
    const [deliveries, setDeliveries] = useState([])
    const [result, setResult] = useState(null)
    const [loading, setLoading] = useState(false)
    const [showRoutes, setShowRoutes] = useState(false)

    useEffect(() => {
        api.getDeliveries().then(setDeliveries).catch(() => { })
    }, [])

    const runAndShow = async () => {
        setLoading(true)
        try {
            const data = await api.optimize('advanced')
            setResult(data)
            setShowRoutes(true)
        } catch (err) {
            console.error(err)
        } finally {
            setLoading(false)
        }
    }

    const getIcon = (priority) => {
        if (priority === 'URGENT') return urgentIcon
        if (priority === 'MEDIUM') return mediumIcon
        return lowIcon
    }

    // Build polyline coordinates from routes
    const routeLines = result?.advanced?.routes?.map((route, idx) => {
        const coords = [DEPOT]
        route.stops.forEach(stop => {
            coords.push([stop.location.lat, stop.location.lon])
        })
        coords.push(DEPOT)
        return { coords, color: ROUTE_COLORS[idx % ROUTE_COLORS.length], route }
    }) || []

    return (
        <div className="space-y-6">
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-3xl font-bold text-white">Route Map</h1>
                    <p className="text-white/50 mt-1">Visualize delivery points and optimized routes</p>
                </div>
                <button
                    onClick={runAndShow}
                    disabled={loading}
                    className="btn-primary flex items-center gap-2"
                >
                    {loading ? (
                        <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                    ) : (
                        <Play className="w-5 h-5" />
                    )}
                    {showRoutes ? 'Re-optimize' : 'Show Routes'}
                </button>
            </div>

            {/* Legend */}
            <div className="glass-card p-4 flex flex-wrap gap-4 text-sm">
                <div className="flex items-center gap-2">
                    <div className="w-4 h-4 rounded-full bg-primary-500 border-2 border-white" />
                    <span className="text-white/70">Depot</span>
                </div>
                <div className="flex items-center gap-2">
                    <div className="w-4 h-4 rounded-full bg-red-500 border-2 border-white" />
                    <span className="text-white/70">Urgent</span>
                </div>
                <div className="flex items-center gap-2">
                    <div className="w-4 h-4 rounded-full bg-amber-500 border-2 border-white" />
                    <span className="text-white/70">Medium</span>
                </div>
                <div className="flex items-center gap-2">
                    <div className="w-4 h-4 rounded-full bg-emerald-500 border-2 border-white" />
                    <span className="text-white/70">Low</span>
                </div>
                {routeLines.map((rl, i) => (
                    <div key={i} className="flex items-center gap-2">
                        <div className="w-6 h-1 rounded" style={{ background: rl.color }} />
                        <span className="text-white/70">Route {i + 1}</span>
                    </div>
                ))}
            </div>

            {/* Map */}
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="glass-card overflow-hidden rounded-2xl"
                style={{ height: '550px' }}
            >
                <MapContainer
                    center={DEPOT}
                    zoom={11}
                    style={{ height: '100%', width: '100%' }}
                    className="rounded-2xl"
                >
                    <TileLayer
                        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
                        url="https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png"
                    />

                    {/* Depot */}
                    <Marker position={DEPOT} icon={depotIcon}>
                        <Popup>
                            <strong>Depot — MediRoute77</strong><br />
                            ZA Les Bordes, Brou-sur-Chantereine
                        </Popup>
                    </Marker>
                    <Circle center={DEPOT} radius={300} pathOptions={{ color: '#6366f1', fillOpacity: 0.1 }} />

                    {/* Delivery Points */}
                    {deliveries.map(dp => (
                        <Marker
                            key={dp.id}
                            position={[dp.location.lat, dp.location.lon]}
                            icon={getIcon(dp.priority)}
                        >
                            <Popup>
                                <strong>{dp.name}</strong><br />
                                Priority: {dp.priority}<br />
                                Window: {dp.time_window_open} — {dp.time_window_close}<br />
                                Demand: {dp.demand_kg} kg / {dp.demand_liters} L
                            </Popup>
                        </Marker>
                    ))}

                    {/* Route Lines */}
                    {showRoutes && routeLines.map((rl, idx) => (
                        <Polyline
                            key={idx}
                            positions={rl.coords}
                            pathOptions={{
                                color: rl.color,
                                weight: 4,
                                opacity: 0.8,
                                dashArray: idx === 0 ? null : '8 4',
                            }}
                        />
                    ))}
                </MapContainer>
            </motion.div>

            {/* Route Summary below map */}
            {showRoutes && result?.advanced && (
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    {result.advanced.routes.map((route, idx) => (
                        <div key={idx} className="glass-card p-4" style={{ borderLeft: `4px solid ${ROUTE_COLORS[idx % ROUTE_COLORS.length]}` }}>
                            <h4 className="font-semibold text-white text-sm">Route {idx + 1}</h4>
                            <p className="text-xs text-white/50">{route.vehicle_name} • {route.driver_name}</p>
                            <div className="mt-2 text-xs text-white/60 space-y-1">
                                <p>{route.stops.length} stops • {route.total_distance} km</p>
                                <p>€{route.total_cost} • {(route.total_co2 / 1000).toFixed(1)} kg CO₂</p>
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    )
}

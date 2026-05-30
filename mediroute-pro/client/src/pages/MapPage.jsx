import { useState, useEffect } from 'react'
import { MapContainer, TileLayer, Marker, Popup, Polyline, Circle } from 'react-leaflet'
import { motion } from 'framer-motion'
import { Map as MapIcon, RefreshCw } from 'lucide-react'
import L from 'leaflet'
import { api } from '../services/api'

// Custom marker icons
const makeIcon = (color) => new L.DivIcon({
    className: '',
    html: `<div style="width:20px;height:20px;border-radius:50%;background:${color};border:3px solid white;box-shadow:0 2px 10px rgba(0,0,0,0.4)"></div>`,
    iconSize: [20, 20],
    iconAnchor: [10, 10],
})

const depotIcon = makeIcon('#8b5cf6')
const driverIcon = makeIcon('#10b981')
const hospitalIcon = makeIcon('#ef4444')

const DEPOT = [48.8747, 2.6452]
const ROUTE_COLORS = ['#8b5cf6', '#10b981', '#f59e0b', '#ec4899', '#06b6d4', '#f97316', '#84cc16', '#e879f9', '#14b8a6']

export default function MapPage() {
    const [tracking, setTracking] = useState([])
    const [hospitals, setHospitals] = useState([])
    const [deliveries, setDeliveries] = useState([])
    const [loading, setLoading] = useState(true)

    const refresh = async () => {
        const [t, h, d] = await Promise.all([api.tracking(), api.hospitals(), api.deliveries()])
        setTracking(t)
        setHospitals(h)
        setDeliveries(d)
        setLoading(false)
    }

    useEffect(() => {
        refresh()
        const interval = setInterval(refresh, 5000)
        return () => clearInterval(interval)
    }, [])

    // Build route lines from active deliveries
    const routeLines = deliveries
        .filter(d => d.status === 'in_transit' && d.driverId)
        .map((del, idx) => {
            const driver = tracking.find(t => t.driverId === del.driverId)
            const hospital = hospitals.find(h => h.id === del.hospitalId)
            if (!driver || !hospital) return null
            return {
                coords: [DEPOT, [driver.lat, driver.lon], [hospital.lat, hospital.lon]],
                color: ROUTE_COLORS[idx % ROUTE_COLORS.length],
                label: `${del.driverName} → ${del.hospitalName}`,
            }
        })
        .filter(Boolean)

    return (
        <div className="space-y-6">
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="heading text-xl text-white">Live Route Map</h1>
                    <p className="text-white/30 text-sm mt-1">Real-time driver positions and delivery routes</p>
                </div>
                <div className="flex items-center gap-3">
                    <div className="flex items-center gap-2 text-xs text-emerald-400">
                        <div className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                        Auto-refresh 5s
                    </div>
                    <button onClick={refresh} className="btn-ghost text-xs px-3 py-2 flex items-center gap-1.5">
                        <RefreshCw className="w-3.5 h-3.5" /> Refresh
                    </button>
                </div>
            </div>

            {/* Legend */}
            <div className="glass p-4 flex flex-wrap gap-5 text-xs text-white/50">
                <div className="flex items-center gap-2"><div className="w-3.5 h-3.5 rounded-full bg-violet-500 border-2 border-white" />Depot</div>
                <div className="flex items-center gap-2"><div className="w-3.5 h-3.5 rounded-full bg-emerald-500 border-2 border-white" />Drivers</div>
                <div className="flex items-center gap-2"><div className="w-3.5 h-3.5 rounded-full bg-red-500 border-2 border-white" />Hospitals</div>
                {routeLines.map((rl, i) => (
                    <div key={i} className="flex items-center gap-2">
                        <div className="w-5 h-1 rounded" style={{ background: rl.color }} />
                        <span>{rl.label}</span>
                    </div>
                ))}
            </div>

            {/* Map */}
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="glass overflow-hidden"
                style={{ height: '560px' }}
            >
                {!loading && (
                    <MapContainer center={DEPOT} zoom={11} style={{ height: '100%', width: '100%' }} className="rounded-2xl">
                        <TileLayer
                            attribution='&copy; OpenStreetMap'
                            url="https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png"
                        />

                        {/* Depot */}
                        <Marker position={DEPOT} icon={depotIcon}>
                            <Popup><strong>MediRoute Depot</strong><br />ZA Les Bordes, Brou-sur-Chantereine</Popup>
                        </Marker>
                        <Circle center={DEPOT} radius={400} pathOptions={{ color: '#8b5cf6', fillOpacity: 0.08, weight: 1 }} />

                        {/* Hospitals */}
                        {hospitals.map(h => (
                            <Marker key={h.id} position={[h.lat, h.lon]} icon={hospitalIcon}>
                                <Popup><strong>{h.name}</strong><br />{h.address}<br />Contact: {h.contact}</Popup>
                            </Marker>
                        ))}

                        {/* Drivers */}
                        {tracking.map(d => (
                            <Marker key={d.driverId} position={[d.lat, d.lon]} icon={driverIcon}>
                                <Popup>
                                    <strong>{d.name}</strong><br />
                                    Status: {d.status}<br />
                                    {d.currentDelivery && `Active: ${d.currentDelivery}`}
                                </Popup>
                            </Marker>
                        ))}

                        {/* Route Lines */}
                        {routeLines.map((rl, idx) => (
                            <Polyline key={idx} positions={rl.coords} pathOptions={{ color: rl.color, weight: 3, opacity: 0.7, dashArray: '8 4' }} />
                        ))}
                    </MapContainer>
                )}
            </motion.div>

            {/* Active Routes Summary */}
            {routeLines.length > 0 && (
                <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                    {routeLines.map((rl, i) => (
                        <div key={i} className="glass p-4" style={{ borderLeft: `3px solid ${rl.color}` }}>
                            <p className="text-xs text-white/70 font-medium">{rl.label}</p>
                            <p className="text-[10px] text-white/30 mt-1">In Transit</p>
                        </div>
                    ))}
                </div>
            )}
        </div>
    )
}

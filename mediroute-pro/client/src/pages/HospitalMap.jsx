import { useState, useEffect } from 'react'
import { MapContainer, TileLayer, Marker, Popup, Polyline, Circle } from 'react-leaflet'
import { motion } from 'framer-motion'
import { MapPin, RefreshCw } from 'lucide-react'
import L from 'leaflet'
import { api } from '../services/api'

const makeIcon = (color) => new L.DivIcon({
    className: '',
    html: `<div style="width:18px;height:18px;border-radius:50%;background:${color};border:3px solid white;box-shadow:0 2px 8px rgba(0,0,0,0.5)"></div>`,
    iconSize: [18, 18], iconAnchor: [9, 9],
})
const warehouseIcon = makeIcon('#22c55e')
const driverIcon = makeIcon('#3b82f6')
const hospitalIcon = makeIcon('#ef4444')

const DEPOT = [48.8747, 2.6452]

export default function HospitalMap() {
    const [deliveries, setDeliveries] = useState([])
    const [tracking, setTracking] = useState([])

    const refresh = async () => {
        const [d, t] = await Promise.all([api.deliveries(), api.tracking()])
        setDeliveries(d)
        setTracking(t)
    }

    useEffect(() => { refresh(); const i = setInterval(refresh, 4000); return () => clearInterval(i) }, [])

    // Only show deliveries for this hospital (API already filters)
    const activeDeliveries = deliveries.filter(d => d.status !== 'delivered' && d.driverId)

    return (
        <div className="space-y-6">
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="heading text-xl text-white">Delivery Map</h1>
                    <p className="text-white/30 text-sm mt-1 font-sans">Track your incoming deliveries in real-time</p>
                </div>
                <div className="flex items-center gap-2 text-xs text-emerald-400">
                    <div className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" /> Live
                </div>
            </div>

            {/* Legend */}
            <div className="card p-4 flex gap-6 text-xs text-white/50">
                <span className="flex items-center gap-2"><div className="w-3 h-3 rounded-full bg-emerald-500 border-2 border-white" />Warehouse</span>
                <span className="flex items-center gap-2"><div className="w-3 h-3 rounded-full bg-blue-500 border-2 border-white" />Driver</span>
                <span className="flex items-center gap-2"><div className="w-3 h-3 rounded-full bg-red-500 border-2 border-white" />Your Hospital</span>
            </div>

            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="card overflow-hidden" style={{ height: '480px' }}>
                <MapContainer center={DEPOT} zoom={11} style={{ height: '100%', width: '100%' }}>
                    <TileLayer url="https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png" />
                    <Marker position={DEPOT} icon={warehouseIcon}><Popup>MediRoute Warehouse</Popup></Marker>
                    <Circle center={DEPOT} radius={300} pathOptions={{ color: '#22c55e', fillOpacity: 0.05, weight: 1 }} />

                    {activeDeliveries.map(del => {
                        const driver = tracking.find(t => t.driverId === del.driverId)
                        const hospCoord = del.routePath?.[del.routePath.length - 1]
                        return (
                            <span key={del.id}>
                                {driver && <Marker position={[driver.lat, driver.lon]} icon={driverIcon}><Popup>{del.driverName} — {del.id}</Popup></Marker>}
                                {hospCoord && <Marker position={hospCoord} icon={hospitalIcon}><Popup>Your facility</Popup></Marker>}
                                {driver && hospCoord && (
                                    <Polyline positions={[DEPOT, [driver.lat, driver.lon], hospCoord]} pathOptions={{ color: '#8b5cf6', weight: 3, opacity: 0.7, dashArray: '6 4' }} />
                                )}
                            </span>
                        )
                    })}
                </MapContainer>
            </motion.div>

            {activeDeliveries.length === 0 && (
                <div className="card p-8 text-center text-white/20">No active deliveries to track right now</div>
            )}
        </div>
    )
}

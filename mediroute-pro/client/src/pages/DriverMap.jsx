import { useState, useEffect } from 'react'
import { MapContainer, TileLayer, Marker, Popup, Polyline, Circle } from 'react-leaflet'
import { motion } from 'framer-motion'
import L from 'leaflet'
import { api } from '../services/api'

const makeIcon = (color) => new L.DivIcon({
    className: '',
    html: `<div style="width:18px;height:18px;border-radius:50%;background:${color};border:3px solid white;box-shadow:0 2px 8px rgba(0,0,0,0.5)"></div>`,
    iconSize: [18, 18], iconAnchor: [9, 9],
})
const depotIcon = makeIcon('#22c55e')
const myIcon = makeIcon('#8b5cf6')
const dropIcon = makeIcon('#ef4444')

const DEPOT = [48.8747, 2.6452]

export default function DriverMap() {
    const [deliveries, setDeliveries] = useState([])
    const [myPos, setMyPos] = useState(null)

    const refresh = async () => {
        const [d, t] = await Promise.all([api.deliveries(), api.tracking()])
        setDeliveries(d.filter(del => del.status !== 'delivered'))
        const me = t.find(tr => tr.driverId === api.user?.driverId)
        if (me) setMyPos([me.lat, me.lon])
    }

    useEffect(() => { refresh(); const i = setInterval(refresh, 4000); return () => clearInterval(i) }, [])

    return (
        <div className="space-y-6">
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="heading text-xl text-white">My Route</h1>
                    <p className="text-white/30 text-sm mt-1 font-sans">Your assigned deliveries and live position</p>
                </div>
                <div className="flex items-center gap-2 text-xs text-emerald-400">
                    <div className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" /> Live
                </div>
            </div>

            <div className="card p-4 flex gap-6 text-xs text-white/50">
                <span className="flex items-center gap-2"><div className="w-3 h-3 rounded-full bg-emerald-500 border-2 border-white" />Depot</span>
                <span className="flex items-center gap-2"><div className="w-3 h-3 rounded-full bg-violet-500 border-2 border-white" />You</span>
                <span className="flex items-center gap-2"><div className="w-3 h-3 rounded-full bg-red-500 border-2 border-white" />Drop-off</span>
            </div>

            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="card overflow-hidden" style={{ height: '480px' }}>
                <MapContainer center={myPos || DEPOT} zoom={12} style={{ height: '100%', width: '100%' }}>
                    <TileLayer url="https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png" />
                    <Marker position={DEPOT} icon={depotIcon}><Popup>Depot — Pickup</Popup></Marker>
                    {myPos && <Marker position={myPos} icon={myIcon}><Popup>You are here</Popup></Marker>}
                    {myPos && <Circle center={myPos} radius={150} pathOptions={{ color: '#8b5cf6', fillOpacity: 0.08, weight: 1 }} />}

                    {deliveries.map(del => {
                        const drop = del.routePath?.[del.routePath.length - 1]
                        if (!drop) return null
                        return (
                            <span key={del.id}>
                                <Marker position={drop} icon={dropIcon}><Popup>{del.hospitalName}<br />{del.id}</Popup></Marker>
                                {myPos && <Polyline positions={[DEPOT, myPos, drop]} pathOptions={{ color: '#8b5cf6', weight: 3, opacity: 0.6, dashArray: '6 4' }} />}
                            </span>
                        )
                    })}
                </MapContainer>
            </motion.div>

            {deliveries.length === 0 && (
                <div className="card p-8 text-center text-white/20">No active deliveries assigned to you</div>
            )}
        </div>
    )
}

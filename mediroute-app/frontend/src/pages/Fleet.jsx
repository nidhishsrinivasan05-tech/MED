import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { Truck, Zap, Fuel, Gauge, Snowflake, Shield, Users, Clock, Award } from 'lucide-react'
import { api } from '../api'

function VehicleCard({ vehicle, delay }) {
    const isElectric = vehicle.co2_per_km === 0
    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay }}
            className="glass-card-hover p-6"
        >
            <div className="flex items-start justify-between mb-4">
                <div className="flex items-center gap-3">
                    <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${isElectric ? 'bg-emerald-500/20' : 'bg-primary-500/20'}`}>
                        {isElectric ? <Zap className="w-6 h-6 text-emerald-400" /> : <Truck className="w-6 h-6 text-primary-400" />}
                    </div>
                    <div>
                        <h3 className="font-semibold text-white">{vehicle.name}</h3>
                        <p className="text-xs text-white/40">{vehicle.id}</p>
                    </div>
                </div>
                {vehicle.zfe_compliant && (
                    <span className="px-2 py-1 bg-emerald-500/10 text-emerald-400 text-xs rounded-lg border border-emerald-500/20">ZFE ✓</span>
                )}
            </div>

            <div className="grid grid-cols-2 gap-3 text-sm">
                <div className="flex items-center gap-2 text-white/60">
                    <Gauge className="w-4 h-4 text-white/30" />
                    <span>{vehicle.max_payload_kg} kg</span>
                </div>
                <div className="flex items-center gap-2 text-white/60">
                    <Fuel className="w-4 h-4 text-white/30" />
                    <span>€{vehicle.fuel_cost_per_km}/km</span>
                </div>
                <div className="flex items-center gap-2 text-white/60">
                    <Snowflake className="w-4 h-4 text-blue-400/60" />
                    <span>{vehicle.cold_chain_capable.join(', ')}</span>
                </div>
                <div className="flex items-center gap-2 text-white/60">
                    <Zap className="w-4 h-4 text-white/30" />
                    <span>{vehicle.avg_speed_kmh} km/h</span>
                </div>
            </div>

            <div className="mt-4 pt-4 border-t border-white/5 flex justify-between text-xs text-white/40">
                <span>Range: {vehicle.range_km} km</span>
                <span>CO₂: {vehicle.co2_per_km} g/km</span>
            </div>
        </motion.div>
    )
}

function DriverCard({ driver, delay }) {
    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay }}
            className="glass-card-hover p-6"
        >
            <div className="flex items-center gap-3 mb-4">
                <div className="w-12 h-12 rounded-xl bg-amber-500/20 flex items-center justify-center">
                    <Users className="w-6 h-6 text-amber-400" />
                </div>
                <div>
                    <h3 className="font-semibold text-white">{driver.name}</h3>
                    <p className="text-xs text-white/40">{driver.id}</p>
                </div>
            </div>

            <div className="space-y-2 text-sm">
                <div className="flex items-center gap-2 text-white/60">
                    <Clock className="w-4 h-4 text-white/30" />
                    <span>Shift: {driver.shift_start} — {driver.shift_end}</span>
                </div>
                <div className="flex items-center gap-2 text-white/60">
                    <Gauge className="w-4 h-4 text-white/30" />
                    <span>Max driving: {driver.max_driving_minutes} min</span>
                </div>
            </div>

            <div className="mt-4 pt-4 border-t border-white/5 flex flex-wrap gap-2">
                {driver.has_cold_chain_cert && (
                    <span className="px-2 py-0.5 bg-blue-500/10 text-blue-300 text-xs rounded-lg border border-blue-500/20">Cold Chain</span>
                )}
                {driver.has_permit_c && (
                    <span className="px-2 py-0.5 bg-purple-500/10 text-purple-300 text-xs rounded-lg border border-purple-500/20">Permit C</span>
                )}
                {driver.has_adr_cert && (
                    <span className="px-2 py-0.5 bg-orange-500/10 text-orange-300 text-xs rounded-lg border border-orange-500/20">ADR</span>
                )}
            </div>
        </motion.div>
    )
}

export default function Fleet() {
    const [vehicles, setVehicles] = useState([])
    const [drivers, setDrivers] = useState([])
    const [tab, setTab] = useState('vehicles')
    const [loading, setLoading] = useState(true)

    useEffect(() => {
        Promise.all([api.getVehicles(), api.getDrivers()])
            .then(([v, d]) => { setVehicles(v); setDrivers(d) })
            .finally(() => setLoading(false))
    }, [])

    if (loading) {
        return (
            <div className="flex items-center justify-center h-96">
                <div className="w-8 h-8 border-2 border-primary-500/30 border-t-primary-500 rounded-full animate-spin" />
            </div>
        )
    }

    return (
        <div className="space-y-8">
            <div>
                <h1 className="text-3xl font-bold text-white">Fleet Management</h1>
                <p className="text-white/50 mt-1">Vehicles and drivers available for today's operations</p>
            </div>

            {/* Tabs */}
            <div className="flex gap-2">
                <button
                    onClick={() => setTab('vehicles')}
                    className={`flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-medium transition-all ${tab === 'vehicles' ? 'bg-primary-500/20 text-primary-300 border border-primary-500/30' : 'text-white/50 hover:text-white bg-white/5 border border-white/10'
                        }`}
                >
                    <Truck className="w-4 h-4" /> Vehicles ({vehicles.length})
                </button>
                <button
                    onClick={() => setTab('drivers')}
                    className={`flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-medium transition-all ${tab === 'drivers' ? 'bg-primary-500/20 text-primary-300 border border-primary-500/30' : 'text-white/50 hover:text-white bg-white/5 border border-white/10'
                        }`}
                >
                    <Users className="w-4 h-4" /> Drivers ({drivers.length})
                </button>
            </div>

            {/* Content */}
            {tab === 'vehicles' && (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                    {vehicles.map((v, i) => <VehicleCard key={v.id} vehicle={v} delay={i * 0.1} />)}
                </div>
            )}
            {tab === 'drivers' && (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                    {drivers.map((d, i) => <DriverCard key={d.id} driver={d} delay={i * 0.1} />)}
                </div>
            )}
        </div>
    )
}

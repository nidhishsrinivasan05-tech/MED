import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { Radio, Truck, CheckCircle, Clock, Send, Package } from 'lucide-react'
import { api } from '../api'

export default function Tracking() {
    const [tracking, setTracking] = useState([])
    const [deliveries, setDeliveries] = useState([])
    const [drivers, setDrivers] = useState([])
    const [selectedDelivery, setSelectedDelivery] = useState('')
    const [selectedDriver, setSelectedDriver] = useState('')
    const [loading, setLoading] = useState(true)

    const refresh = async () => {
        const [t, d, dr] = await Promise.all([api.getTracking(), api.getDeliveries(), api.getDrivers()])
        setTracking(Array.isArray(t) ? t : [])
        setDeliveries(d)
        setDrivers(dr)
        setLoading(false)
    }

    useEffect(() => { refresh() }, [])

    const handleAssign = async () => {
        if (!selectedDelivery || !selectedDriver) return
        await api.assignDelivery(selectedDelivery, selectedDriver)
        refresh()
    }

    const handleDispatch = async (id) => { await api.dispatchDelivery(id); refresh() }
    const handleComplete = async (id) => { await api.completeDelivery(id); refresh() }

    const statusIcon = (status) => {
        if (status === 'assigned') return <Clock className="w-4 h-4 text-blue-400" />
        if (status === 'in_transit') return <Truck className="w-4 h-4 text-violet-400" />
        return <CheckCircle className="w-4 h-4 text-emerald-400" />
    }

    const statusClass = (status) => {
        if (status === 'assigned') return 'status-assigned'
        if (status === 'in_transit') return 'status-transit'
        return 'status-delivered'
    }

    if (loading) return <div className="flex items-center justify-center h-96"><div className="w-10 h-10 border-2 border-violet-500/20 border-t-violet-500 rounded-full animate-spin" /></div>

    return (
        <div className="space-y-8">
            <div>
                <h1 className="heading-premium text-2xl text-white">Live Tracking</h1>
                <p className="text-white/40 mt-2 font-light">Real-time delivery status and driver assignments</p>
            </div>

            {/* Assign Panel */}
            {api.isAdmin && (
                <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="glass-card p-6">
                    <h3 className="text-sm font-semibold text-white/70 uppercase tracking-wider mb-4">Assign Delivery</h3>
                    <div className="flex flex-col sm:flex-row gap-3">
                        <select value={selectedDelivery} onChange={e => setSelectedDelivery(e.target.value)} className="input-field text-sm flex-1">
                            <option value="">Select Delivery</option>
                            {deliveries.map(d => <option key={d.id} value={d.id}>{d.id} — {d.name}</option>)}
                        </select>
                        <select value={selectedDriver} onChange={e => setSelectedDriver(e.target.value)} className="input-field text-sm flex-1">
                            <option value="">Select Driver</option>
                            {drivers.map(d => <option key={d.id} value={d.id}>{d.name}</option>)}
                        </select>
                        <button onClick={handleAssign} className="btn-primary flex items-center gap-2 whitespace-nowrap">
                            <Send className="w-4 h-4" /> Assign
                        </button>
                    </div>
                </motion.div>
            )}

            {/* Tracking List */}
            <div className="space-y-3">
                {tracking.length === 0 && (
                    <div className="glass-card p-12 text-center">
                        <Radio className="w-12 h-12 mx-auto text-white/10 mb-3" />
                        <p className="text-white/30">No active deliveries being tracked</p>
                        <p className="text-white/20 text-sm mt-1">Assign a delivery above to start tracking</p>
                    </div>
                )}
                {tracking.map((t, idx) => (
                    <motion.div
                        key={t.delivery_id}
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: idx * 0.05 }}
                        className="glass-card-hover p-5"
                    >
                        <div className="flex items-center justify-between">
                            <div className="flex items-center gap-4">
                                <div className="w-10 h-10 rounded-xl bg-violet-500/10 flex items-center justify-center">
                                    {statusIcon(t.status)}
                                </div>
                                <div>
                                    <h4 className="font-semibold text-white text-sm">{t.delivery_id}</h4>
                                    <p className="text-xs text-white/40">Driver: {t.driver_name}</p>
                                </div>
                            </div>
                            <div className="flex items-center gap-3">
                                <span className={statusClass(t.status)}>{t.status.replace('_', ' ')}</span>
                                {t.eta_minutes > 0 && <span className="text-xs text-white/40">ETA: {t.eta_minutes}m</span>}
                                {t.status === 'assigned' && (
                                    <button onClick={() => handleDispatch(t.delivery_id)} className="btn-secondary text-xs px-3 py-1.5">Dispatch</button>
                                )}
                                {t.status === 'in_transit' && (
                                    <button onClick={() => handleComplete(t.delivery_id)} className="btn-primary text-xs px-3 py-1.5">Complete</button>
                                )}
                            </div>
                        </div>
                    </motion.div>
                ))}
            </div>
        </div>
    )
}

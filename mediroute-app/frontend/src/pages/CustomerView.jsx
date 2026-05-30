import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { Building2, Package, Truck, Clock, Bell, CheckCircle } from 'lucide-react'
import { api } from '../api'

export default function CustomerView() {
    const [deliveries, setDeliveries] = useState([])
    const [notifications, setNotifications] = useState([])
    const [tracking, setTracking] = useState([])
    const [loading, setLoading] = useState(true)

    useEffect(() => {
        Promise.all([api.getDeliveries(), api.getNotifications(), api.getTracking()])
            .then(([d, n, t]) => {
                setDeliveries(d)
                setNotifications(n)
                setTracking(Array.isArray(t) ? t : [])
            })
            .finally(() => setLoading(false))
    }, [])

    if (loading) return <div className="flex items-center justify-center h-96"><div className="w-10 h-10 border-2 border-violet-500/20 border-t-violet-500 rounded-full animate-spin" /></div>

    return (
        <div className="space-y-8">
            {/* Header */}
            <div className="flex items-center gap-4">
                <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-emerald-600 to-emerald-400 flex items-center justify-center shadow-lg shadow-emerald-500/20">
                    <Building2 className="w-7 h-7 text-white" />
                </div>
                <div>
                    <h1 className="heading-premium text-xl text-white">Hospital Portal</h1>
                    <p className="text-white/40 text-sm font-light">Welcome, {api.displayName}</p>
                </div>
            </div>

            {/* Notifications */}
            {notifications.length > 0 && (
                <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="glass-card p-6">
                    <div className="flex items-center gap-2 mb-4">
                        <Bell className="w-5 h-5 text-violet-400" />
                        <h3 className="text-sm font-semibold text-white/70 uppercase tracking-wider">Notifications</h3>
                    </div>
                    <div className="space-y-2">
                        {notifications.map(n => (
                            <div key={n.id} className="flex items-start gap-3 p-3 bg-white/[0.02] rounded-xl border border-white/[0.04]">
                                <CheckCircle className="w-4 h-4 text-emerald-400 mt-0.5 flex-shrink-0" />
                                <div>
                                    <p className="text-sm text-white/70">{n.message}</p>
                                    <p className="text-xs text-white/30 mt-1">{n.timestamp}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </motion.div>
            )}

            {/* My Deliveries */}
            <div>
                <h2 className="text-lg font-semibold text-white mb-4">Your Deliveries</h2>
                {deliveries.length === 0 ? (
                    <div className="glass-card p-12 text-center">
                        <Package className="w-12 h-12 mx-auto text-white/10 mb-3" />
                        <p className="text-white/30">No deliveries scheduled for your facility</p>
                    </div>
                ) : (
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        {deliveries.map((d, idx) => {
                            const t = tracking.find(tr => tr.delivery_id === d.id)
                            return (
                                <motion.div
                                    key={d.id}
                                    initial={{ opacity: 0, y: 15 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ delay: idx * 0.1 }}
                                    className="glass-card-hover p-6"
                                >
                                    <div className="flex items-start justify-between mb-4">
                                        <div>
                                            <h4 className="font-semibold text-white">{d.name}</h4>
                                            <p className="text-xs text-white/40 mt-1">{d.id}</p>
                                        </div>
                                        <span className={d.priority === 'URGENT' ? 'badge-urgent' : d.priority === 'MEDIUM' ? 'badge-medium' : 'badge-low'}>
                                            {d.priority}
                                        </span>
                                    </div>

                                    <div className="space-y-2 text-sm">
                                        <div className="flex items-center gap-2 text-white/50">
                                            <Clock className="w-4 h-4 text-white/25" />
                                            <span>Window: {d.time_window_open} — {d.time_window_close}</span>
                                        </div>
                                        <div className="flex items-center gap-2 text-white/50">
                                            <Package className="w-4 h-4 text-white/25" />
                                            <span>{d.demand_kg} kg • {d.demand_liters} L</span>
                                        </div>
                                        {t && (
                                            <div className="flex items-center gap-2 mt-3 pt-3 border-t border-white/[0.04]">
                                                <Truck className="w-4 h-4 text-violet-400" />
                                                <span className="text-violet-300 text-xs font-medium">Driver: {t.driver_name}</span>
                                                <span className={`ml-auto ${t.status === 'delivered' ? 'status-delivered' : t.status === 'in_transit' ? 'status-transit' : 'status-assigned'
                                                    }`}>{t.status.replace('_', ' ')}</span>
                                            </div>
                                        )}
                                    </div>
                                </motion.div>
                            )
                        })}
                    </div>
                )}
            </div>
        </div>
    )
}

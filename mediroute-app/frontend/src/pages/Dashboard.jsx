import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { Package, Truck, Users, AlertTriangle, Thermometer, MapPin, TrendingDown, Clock, Boxes, Radio } from 'lucide-react'
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from 'recharts'
import { api } from '../api'

function StatCard({ icon: Icon, label, value, subtitle, gradient, delay }) {
    return (
        <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay, duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="glass-card-hover p-6"
        >
            <div className="flex items-start justify-between">
                <div>
                    <p className="text-xs text-white/40 font-medium uppercase tracking-wider">{label}</p>
                    <p className="text-3xl font-bold mt-2 text-white">{value}</p>
                    {subtitle && <p className="text-xs text-white/30 mt-1">{subtitle}</p>}
                </div>
                <div className={`w-12 h-12 rounded-xl flex items-center justify-center bg-gradient-to-br ${gradient} shadow-lg`}>
                    <Icon className="w-5 h-5 text-white" />
                </div>
            </div>
        </motion.div>
    )
}

export default function Dashboard() {
    const [stats, setStats] = useState(null)
    const [loading, setLoading] = useState(true)

    useEffect(() => {
        api.getDashboard().then(data => { setStats(data); setLoading(false) }).catch(() => setLoading(false))
    }, [])

    if (loading) return <div className="flex items-center justify-center h-96"><div className="w-10 h-10 border-2 border-violet-500/20 border-t-violet-500 rounded-full animate-spin" /></div>
    if (!stats) return null

    const priorityData = [
        { name: 'Urgent', value: stats.urgent_count, color: '#ef4444' },
        { name: 'Medium', value: stats.medium_count, color: '#f59e0b' },
        { name: 'Low', value: stats.low_count, color: '#10b981' },
    ]

    return (
        <div className="space-y-8">
            <div>
                <h1 className="heading-premium text-2xl text-white">Dashboard</h1>
                <p className="text-white/40 mt-2 font-light">Real-time overview of today's medical delivery operations</p>
            </div>

            {/* Stats Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
                <StatCard icon={Package} label="Deliveries" value={stats.total_deliveries} subtitle="Scheduled today" gradient="from-violet-600 to-violet-400" delay={0} />
                <StatCard icon={AlertTriangle} label="Urgent" value={stats.urgent_count} subtitle="Priority items" gradient="from-red-600 to-red-400" delay={0.08} />
                <StatCard icon={Truck} label="Vehicles" value={stats.vehicles_available} subtitle="Fleet ready" gradient="from-emerald-600 to-emerald-400" delay={0.16} />
                <StatCard icon={Users} label="Drivers" value={stats.drivers_available} subtitle="On shift" gradient="from-amber-600 to-amber-400" delay={0.24} />
            </div>

            {/* Second row */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
                <StatCard icon={Radio} label="Active" value={stats.active_deliveries || 0} subtitle="In progress" gradient="from-blue-600 to-blue-400" delay={0.32} />
                <StatCard icon={Boxes} label="Inventory" value={stats.inventory_items || 0} subtitle="Medical items" gradient="from-pink-600 to-pink-400" delay={0.4} />
                <StatCard icon={Thermometer} label="Cold Chain" value={stats.cold_chain_count} subtitle="Temp-sensitive" gradient="from-cyan-600 to-cyan-400" delay={0.48} />
                <StatCard icon={AlertTriangle} label="Critical" value={stats.critical_items || 0} subtitle="Expiring <24h" gradient="from-orange-600 to-orange-400" delay={0.56} />
            </div>

            {/* Charts Row */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {/* Priority Distribution */}
                <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.6 }} className="glass-card p-6">
                    <h3 className="text-xs font-semibold text-white/50 uppercase tracking-wider mb-6">Priority Distribution</h3>
                    <div className="h-48">
                        <ResponsiveContainer width="100%" height="100%">
                            <PieChart>
                                <Pie data={priorityData} cx="50%" cy="50%" innerRadius={55} outerRadius={80} paddingAngle={4} dataKey="value" strokeWidth={0}>
                                    {priorityData.map((entry, index) => <Cell key={index} fill={entry.color} />)}
                                </Pie>
                                <Tooltip contentStyle={{ background: '#13111c', border: '1px solid rgba(255,255,255,0.06)', borderRadius: '12px' }} />
                            </PieChart>
                        </ResponsiveContainer>
                    </div>
                    <div className="flex justify-center gap-5 mt-2">
                        {priorityData.map(item => (
                            <div key={item.name} className="flex items-center gap-2">
                                <div className="w-2.5 h-2.5 rounded-full" style={{ background: item.color }} />
                                <span className="text-xs text-white/40">{item.name} ({item.value})</span>
                            </div>
                        ))}
                    </div>
                </motion.div>

                {/* Demand */}
                <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.7 }} className="glass-card p-6">
                    <h3 className="text-xs font-semibold text-white/50 uppercase tracking-wider mb-6">Total Demand</h3>
                    <div className="space-y-6 mt-4">
                        <div>
                            <div className="flex justify-between text-sm mb-2">
                                <span className="text-white/40">Weight Capacity</span>
                                <span className="text-white font-mono text-xs">{stats.total_demand_kg} kg</span>
                            </div>
                            <div className="h-2.5 bg-white/[0.04] rounded-full overflow-hidden">
                                <motion.div initial={{ width: 0 }} animate={{ width: '72%' }} transition={{ delay: 1, duration: 1 }}
                                    className="h-full bg-gradient-to-r from-violet-600 to-violet-400 rounded-full" />
                            </div>
                        </div>
                        <div>
                            <div className="flex justify-between text-sm mb-2">
                                <span className="text-white/40">Volume Capacity</span>
                                <span className="text-white font-mono text-xs">{stats.total_demand_liters} L</span>
                            </div>
                            <div className="h-2.5 bg-white/[0.04] rounded-full overflow-hidden">
                                <motion.div initial={{ width: 0 }} animate={{ width: '55%' }} transition={{ delay: 1.2, duration: 1 }}
                                    className="h-full bg-gradient-to-r from-emerald-600 to-emerald-400 rounded-full" />
                            </div>
                        </div>
                    </div>
                    <div className="mt-8 pt-4 border-t border-white/[0.04]">
                        <div className="flex items-center gap-2 text-sm text-white/40">
                            <Thermometer className="w-4 h-4 text-blue-400" />
                            <span>{stats.cold_chain_count} items require cold chain transport</span>
                        </div>
                    </div>
                </motion.div>

                {/* Quick Info */}
                <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.8 }} className="glass-card p-6">
                    <h3 className="text-xs font-semibold text-white/50 uppercase tracking-wider mb-6">System Status</h3>
                    <div className="space-y-3">
                        <div className="flex items-center gap-3 p-3 bg-white/[0.02] rounded-xl border border-white/[0.04]">
                            <MapPin className="w-4 h-4 text-violet-400" />
                            <div>
                                <p className="text-sm text-white/70">Depot</p>
                                <p className="text-xs text-white/30 font-mono">{stats.depot_location.lat.toFixed(4)}, {stats.depot_location.lon.toFixed(4)}</p>
                            </div>
                        </div>
                        <div className="flex items-center gap-3 p-3 bg-white/[0.02] rounded-xl border border-white/[0.04]">
                            <TrendingDown className="w-4 h-4 text-emerald-400" />
                            <div>
                                <p className="text-sm text-white/70">Optimization Target</p>
                                <p className="text-xs text-white/30">-20% distance • 100% on-time</p>
                            </div>
                        </div>
                        <div className="flex items-center gap-3 p-3 bg-white/[0.02] rounded-xl border border-white/[0.04]">
                            <Clock className="w-4 h-4 text-amber-400" />
                            <div>
                                <p className="text-sm text-white/70">24h Constraint</p>
                                <p className="text-xs text-white/30">All items delivered within 24 hours</p>
                            </div>
                        </div>
                        <div className="flex items-center gap-3 p-3 bg-emerald-500/[0.03] rounded-xl border border-emerald-500/10">
                            <div className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                            <p className="text-sm text-emerald-300/80">System Online • v3.0</p>
                        </div>
                    </div>
                </motion.div>
            </div>
        </div>
    )
}

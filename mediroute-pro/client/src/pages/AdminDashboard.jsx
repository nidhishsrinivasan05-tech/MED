import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { Package, Truck, Users, AlertTriangle, Boxes, Radio, MessageSquare, Database } from 'lucide-react'
import { PieChart, Pie, Cell, ResponsiveContainer, LineChart, Line, BarChart, Bar, XAxis, YAxis, Tooltip, CartesianGrid } from 'recharts'
import { api } from '../services/api'

const chartTooltipStyle = { background: '#151519', border: '1px solid #222228', borderRadius: '10px', fontSize: '12px', color: '#f0eff4' }

function Stat({ icon: Icon, label, value, delay }) {
    return (
        <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay, duration: 0.5 }} className="card-hover p-6">
            <div className="flex items-start justify-between">
                <div>
                    <p className="text-[11px] uppercase tracking-wider" style={{ color: 'var(--text-muted)' }}>{label}</p>
                    <p className="text-2xl font-bold text-white mt-2">{value}</p>
                </div>
                <div className="w-10 h-10 rounded-xl flex items-center justify-center" style={{ background: 'var(--accent-glow)' }}>
                    <Icon className="w-5 h-5 text-violet-400" />
                </div>
            </div>
        </motion.div>
    )
}

export default function AdminDashboard() {
    const [d, setD] = useState(null)
    useEffect(() => { api.dashboard().then(setD) }, [])
    if (!d) return <div className="flex justify-center py-20"><div className="w-8 h-8 border-2 border-violet-500/20 border-t-violet-500 rounded-full animate-spin" /></div>

    // Chart data
    const deliveryTrend = [
        { day: 'Mon', deliveries: 12 }, { day: 'Tue', deliveries: 18 }, { day: 'Wed', deliveries: 15 },
        { day: 'Thu', deliveries: 22 }, { day: 'Fri', deliveries: 28 }, { day: 'Sat', deliveries: 14 }, { day: 'Sun', deliveries: 8 },
    ]
    const itemUsage = [
        { name: 'Gloves', used: 850 }, { name: 'Masks', used: 620 }, { name: 'Syringes', used: 480 },
        { name: 'PPE', used: 220 }, { name: 'Bandages', used: 380 }, { name: 'Sanitizer', used: 550 },
    ]
    const statusPie = [
        { name: 'Active', value: d.activeDeliveries, color: '#8b5cf6' },
        { name: 'Completed', value: d.completedToday, color: '#10b981' },
        { name: 'Pending', value: d.pendingDeliveries, color: '#f59e0b' },
    ]

    return (
        <div className="space-y-8">
            {/* Header */}
            <div className="page-header">
                <h1 className="page-title">Command Center</h1>
                <p className="page-subtitle">Real-time operations overview</p>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                <Stat icon={Package} label="Total Deliveries" value={d.totalDeliveries} delay={0} />
                <Stat icon={Radio} label="Active Now" value={d.activeDeliveries} delay={0.05} />
                <Stat icon={Truck} label="Drivers Online" value={d.activeDrivers} delay={0.1} />
                <Stat icon={MessageSquare} label="Pending Requests" value={d.pendingRequests} delay={0.15} />
                <Stat icon={Boxes} label="Inventory Items" value={d.inventoryItems} delay={0.2} />
                <Stat icon={AlertTriangle} label="Critical (24h)" value={d.criticalItems} delay={0.25} />
                <Stat icon={Users} label="Hospitals" value={d.totalHospitals} delay={0.3} />
                <Stat icon={Database} label="Backup" value={d.lastBackup?.status} delay={0.35} />
            </div>

            {/* Charts Row */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
                {/* Line Chart — Deliveries per day */}
                <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }} className="card p-6 lg:col-span-2">
                    <p className="text-[11px] uppercase tracking-wider mb-6" style={{ color: 'var(--text-muted)' }}>Deliveries This Week</p>
                    <div className="h-56">
                        <ResponsiveContainer width="100%" height="100%">
                            <LineChart data={deliveryTrend}>
                                <CartesianGrid strokeDasharray="3 3" stroke="#222228" />
                                <XAxis dataKey="day" tick={{ fill: '#55555f', fontSize: 11 }} axisLine={false} tickLine={false} />
                                <YAxis tick={{ fill: '#55555f', fontSize: 11 }} axisLine={false} tickLine={false} />
                                <Tooltip contentStyle={chartTooltipStyle} />
                                <Line type="monotone" dataKey="deliveries" stroke="#8b5cf6" strokeWidth={2.5} dot={{ fill: '#8b5cf6', r: 4 }} activeDot={{ r: 6, fill: '#a78bfa' }} />
                            </LineChart>
                        </ResponsiveContainer>
                    </div>
                </motion.div>

                {/* Pie Chart — Status */}
                <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5 }} className="card p-6">
                    <p className="text-[11px] uppercase tracking-wider mb-6" style={{ color: 'var(--text-muted)' }}>Delivery Status</p>
                    <div className="h-44">
                        <ResponsiveContainer width="100%" height="100%">
                            <PieChart>
                                <Pie data={statusPie} cx="50%" cy="50%" innerRadius={45} outerRadius={70} paddingAngle={4} dataKey="value" strokeWidth={0}>
                                    {statusPie.map((e, i) => <Cell key={i} fill={e.color} />)}
                                </Pie>
                                <Tooltip contentStyle={chartTooltipStyle} />
                            </PieChart>
                        </ResponsiveContainer>
                    </div>
                    <div className="flex justify-center gap-4 mt-3">
                        {statusPie.map(p => <div key={p.name} className="flex items-center gap-1.5"><div className="w-2 h-2 rounded-full" style={{ background: p.color }} /><span className="text-[10px]" style={{ color: 'var(--text-muted)' }}>{p.name}</span></div>)}
                    </div>
                </motion.div>
            </div>

            {/* Bar Chart — Item Usage */}
            <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.6 }} className="card p-6">
                <p className="text-[11px] uppercase tracking-wider mb-6" style={{ color: 'var(--text-muted)' }}>Inventory Usage (This Week)</p>
                <div className="h-52">
                    <ResponsiveContainer width="100%" height="100%">
                        <BarChart data={itemUsage}>
                            <CartesianGrid strokeDasharray="3 3" stroke="#222228" />
                            <XAxis dataKey="name" tick={{ fill: '#55555f', fontSize: 11 }} axisLine={false} tickLine={false} />
                            <YAxis tick={{ fill: '#55555f', fontSize: 11 }} axisLine={false} tickLine={false} />
                            <Tooltip contentStyle={chartTooltipStyle} />
                            <Bar dataKey="used" fill="#8b5cf6" radius={[6, 6, 0, 0]} />
                        </BarChart>
                    </ResponsiveContainer>
                </div>
            </motion.div>

            {/* System Health */}
            <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.7 }} className="card p-6">
                <p className="text-[11px] uppercase tracking-wider mb-6" style={{ color: 'var(--text-muted)' }}>System Health</p>
                <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
                    {[
                        { label: 'Fleet Utilization', pct: 78 },
                        { label: 'On-Time Rate', pct: 94 },
                        { label: 'Driver Capacity', pct: 65 },
                        { label: 'Cold Chain Compliance', pct: 100 },
                    ].map(m => (
                        <div key={m.label}>
                            <div className="flex justify-between text-xs mb-2">
                                <span style={{ color: 'var(--text-secondary)' }}>{m.label}</span>
                                <span className="text-white font-mono">{m.pct}%</span>
                            </div>
                            <div className="h-2 rounded-full" style={{ background: 'var(--bg-base)' }}>
                                <motion.div initial={{ width: 0 }} animate={{ width: `${m.pct}%` }} transition={{ duration: 1, delay: 0.8 }}
                                    className="h-full rounded-full bg-violet-500" />
                            </div>
                        </div>
                    ))}
                </div>
            </motion.div>
        </div>
    )
}

import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { ShoppingBag, Check, X, Truck } from 'lucide-react'
import { api } from '../services/api'

export default function Orders() {
    const [orders, setOrders] = useState([])
    const [drivers, setDrivers] = useState([])
    const [selectedDriver, setSelectedDriver] = useState({})

    const refresh = async () => {
        const [o, d] = await Promise.all([api.orders(), api.drivers()])
        setOrders(o); setDrivers(d)
    }
    useEffect(() => { refresh() }, [])

    const approve = async (id) => {
        const driverId = selectedDriver[id]
        if (!driverId) return alert('Select a driver first')
        await api.approveOrder(id, driverId)
        refresh()
    }

    const reject = async (id) => {
        const reason = prompt('Rejection reason:')
        if (!reason) return
        await api.rejectOrder(id, reason)
        refresh()
    }

    const statusColor = s => s === 'approved' ? 'bg-emerald-500/15 text-emerald-300' : s === 'rejected' ? 'bg-red-500/15 text-red-300' : 'bg-amber-500/15 text-amber-300'

    return (
        <div className="space-y-6">
            <h1 className="heading text-xl text-white">Order Management</h1>
            <p className="text-white/30 text-sm">Hospital product orders — approve or reject</p>

            <div className="space-y-3">
                {orders.length === 0 && <div className="glass p-12 text-center text-white/20">No orders yet</div>}
                {orders.map((o, i) => (
                    <motion.div key={o.id} initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.04 }} className="glass-hover p-5">
                        <div className="flex items-start justify-between">
                            <div className="flex items-start gap-4">
                                <div className="w-10 h-10 rounded-xl bg-violet-500/10 flex items-center justify-center mt-1">
                                    <ShoppingBag className="w-4 h-4 text-violet-400" />
                                </div>
                                <div>
                                    <div className="flex items-center gap-2">
                                        <h4 className="text-sm font-semibold text-white">{o.id}</h4>
                                        <span className={`px-2 py-0.5 rounded-full text-[9px] font-bold uppercase border border-transparent ${statusColor(o.status)}`}>{o.status}</span>
                                    </div>
                                    <p className="text-xs text-white/50 mt-0.5">{o.hospitalName}</p>
                                    <div className="flex flex-wrap gap-1.5 mt-2">
                                        {o.items.map((item, idx) => (
                                            <span key={idx} className="px-2 py-0.5 bg-white/[0.04] rounded text-[10px] text-white/50">
                                                {item.name} ×{item.qty}
                                            </span>
                                        ))}
                                    </div>
                                    <p className="text-[10px] text-white/20 mt-2">{o.createdAt}</p>
                                    {o.driverName && <p className="text-[10px] text-violet-300 mt-1"><Truck className="w-3 h-3 inline mr-1" />Driver: {o.driverName}</p>}
                                    {o.reason && <p className="text-[10px] text-red-300 mt-1">Reason: {o.reason}</p>}
                                </div>
                            </div>

                            {o.status === 'pending' && (
                                <div className="flex items-center gap-2">
                                    <select value={selectedDriver[o.id] || ''} onChange={e => setSelectedDriver(prev => ({ ...prev, [o.id]: e.target.value }))}
                                        className="input text-xs py-1.5 px-2 w-32">
                                        <option value="" disabled>Driver</option>
                                        {drivers.filter(d => d.status === 'active').map(d => <option key={d.id} value={d.id}>{d.name}</option>)}
                                    </select>
                                    <button onClick={() => approve(o.id)} className="w-8 h-8 rounded-lg bg-emerald-500/15 flex items-center justify-center hover:bg-emerald-500/25 transition-all">
                                        <Check className="w-4 h-4 text-emerald-400" />
                                    </button>
                                    <button onClick={() => reject(o.id)} className="w-8 h-8 rounded-lg bg-red-500/15 flex items-center justify-center hover:bg-red-500/25 transition-all">
                                        <X className="w-4 h-4 text-red-400" />
                                    </button>
                                </div>
                            )}
                        </div>
                    </motion.div>
                ))}
            </div>
        </div>
    )
}

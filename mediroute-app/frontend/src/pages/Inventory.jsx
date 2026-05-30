import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { Boxes, AlertTriangle, Thermometer, Clock } from 'lucide-react'
import { api } from '../api'

export default function Inventory() {
    const [inventory, setInventory] = useState([])
    const [critical, setCritical] = useState([])
    const [loading, setLoading] = useState(true)

    useEffect(() => {
        Promise.all([api.getInventory(), api.getCriticalInventory()])
            .then(([inv, crit]) => { setInventory(inv); setCritical(crit) })
            .finally(() => setLoading(false))
    }, [])

    if (loading) return <div className="flex items-center justify-center h-96"><div className="w-10 h-10 border-2 border-violet-500/20 border-t-violet-500 rounded-full animate-spin" /></div>

    return (
        <div className="space-y-8">
            <div>
                <h1 className="heading-premium text-2xl text-white">Medical Inventory</h1>
                <p className="text-white/40 mt-2 font-light">Stock management with expiry tracking (24hr constraint)</p>
            </div>

            {/* Critical Alert */}
            {critical.length > 0 && (
                <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="glass-card p-5 border-red-500/20 bg-red-500/[0.03]">
                    <div className="flex items-center gap-3 mb-3">
                        <AlertTriangle className="w-5 h-5 text-red-400" />
                        <h3 className="text-sm font-bold text-red-300 uppercase tracking-wider">Critical — Expiring Within 24h</h3>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                        {critical.map(item => (
                            <div key={item.id} className="flex items-center justify-between p-3 bg-red-500/5 rounded-xl border border-red-500/10">
                                <div>
                                    <p className="text-sm text-white/80">{item.name}</p>
                                    <p className="text-xs text-red-300/60">{item.expiry_hours_remaining}h remaining</p>
                                </div>
                                <span className="text-sm font-mono text-red-300">{item.quantity} {item.unit}</span>
                            </div>
                        ))}
                    </div>
                </motion.div>
            )}

            {/* Inventory Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {inventory.map((item, idx) => {
                    const isExpiring = item.expiry_hours_remaining <= 24
                    return (
                        <motion.div
                            key={item.id}
                            initial={{ opacity: 0, y: 15 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: idx * 0.03 }}
                            className={`glass-card-hover p-5 ${isExpiring ? 'border-red-500/20' : ''}`}
                        >
                            <div className="flex items-start justify-between mb-3">
                                <div className="flex items-center gap-2">
                                    <Boxes className="w-4 h-4 text-violet-400" />
                                    <span className="text-xs text-white/40 font-mono">{item.id}</span>
                                </div>
                                {item.cold_chain_required && (
                                    <Thermometer className="w-4 h-4 text-blue-400" />
                                )}
                            </div>
                            <h4 className="font-semibold text-white text-sm mb-1">{item.name}</h4>
                            <p className="text-xs text-violet-300/60 mb-3">{item.item_type}</p>
                            <div className="flex items-center justify-between">
                                <span className="text-lg font-bold text-white">{item.quantity} <span className="text-xs text-white/40 font-normal">{item.unit}</span></span>
                                <div className="flex items-center gap-1 text-xs">
                                    <Clock className={`w-3 h-3 ${isExpiring ? 'text-red-400' : 'text-white/30'}`} />
                                    <span className={isExpiring ? 'text-red-300' : 'text-white/40'}>{item.expiry_hours_remaining}h</span>
                                </div>
                            </div>
                            <div className="mt-3 pt-3 border-t border-white/[0.04] text-xs text-white/30">
                                Batch: {item.batch_id}
                            </div>
                        </motion.div>
                    )
                })}
            </div>
        </div>
    )
}

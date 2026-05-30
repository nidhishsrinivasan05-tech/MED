import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { Building2, Package, Truck, Clock } from 'lucide-react'
import { api } from '../services/api'

export default function HospitalView() {
    const [dels, setDels] = useState([])
    useEffect(() => { api.deliveries().then(setDels) }, [])

    const statusSteps = ['pending', 'assigned', 'in_warehouse', 'picked_up', 'in_transit', 'near_delivery', 'delivered']

    return (
        <div className="space-y-6">
            <div className="flex items-center gap-4">
                <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-emerald-600 to-emerald-400 flex items-center justify-center shadow-lg shadow-emerald-600/20">
                    <Building2 className="w-7 h-7 text-white" />
                </div>
                <div>
                    <h1 className="heading text-lg text-white">Hospital Portal</h1>
                    <p className="text-white/30 text-xs">Welcome, {api.user?.name}</p>
                </div>
            </div>

            {dels.length === 0 && <div className="glass p-12 text-center text-white/20">No deliveries for your facility</div>}

            {dels.map((d, i) => {
                const currentStep = statusSteps.indexOf(d.status)
                return (
                    <motion.div key={d.id} initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.1 }} className="glass-hover p-6">
                        <div className="flex items-center justify-between mb-4">
                            <div>
                                <h4 className="text-sm font-semibold text-white">{d.id}</h4>
                                <p className="text-[10px] text-white/30 mt-0.5">{d.items.join(' • ')}</p>
                            </div>
                            <span className={`px-3 py-1 rounded-full text-[9px] font-bold uppercase ${d.priority === 'urgent' ? 'badge-urgent' : d.priority === 'medium' ? 'badge-medium' : 'badge-low'}`}>{d.priority}</span>
                        </div>

                        {/* Progress bar */}
                        <div className="flex items-center gap-1 mb-3">
                            {statusSteps.map((s, idx) => (
                                <div key={s} className={`h-1.5 flex-1 rounded-full transition-all ${idx <= currentStep ? 'bg-violet-500' : 'bg-white/[0.06]'}`} />
                            ))}
                        </div>
                        <p className="text-xs text-violet-300 capitalize">{d.status.replace('_', ' ')}</p>

                        <div className="flex items-center justify-between mt-4 pt-3 border-t border-white/[0.04] text-xs text-white/40">
                            {d.driverName && <span><Truck className="w-3 h-3 inline mr-1" />Driver: {d.driverName}</span>}
                            {d.eta > 0 && <span><Clock className="w-3 h-3 inline mr-1" />ETA: {d.eta} min</span>}
                            {d.status === 'delivered' && <span className="text-emerald-400">✓ Delivered at {d.deliveredAt?.split('T')[1]?.slice(0, 5)}</span>}
                        </div>
                    </motion.div>
                )
            })}
        </div>
    )
}

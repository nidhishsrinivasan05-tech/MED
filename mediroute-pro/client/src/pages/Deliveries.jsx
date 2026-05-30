import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { Package, Truck, Clock } from 'lucide-react'
import { api } from '../services/api'

const statusColors = { delivered: 'bg-emerald-500/15 text-emerald-300 border-emerald-500/20', in_transit: 'bg-violet-500/15 text-violet-300 border-violet-500/20', assigned: 'bg-blue-500/15 text-blue-300 border-blue-500/20', picked_up: 'bg-cyan-500/15 text-cyan-300 border-cyan-500/20', in_warehouse: 'bg-amber-500/15 text-amber-300 border-amber-500/20', pending: 'bg-white/5 text-white/40 border-white/10', near_delivery: 'bg-pink-500/15 text-pink-300 border-pink-500/20' }

export default function Deliveries() {
    const [dels, setDels] = useState([])
    const [drivers, setDrivers] = useState([])
    useEffect(() => { api.deliveries().then(setDels); api.drivers().then(setDrivers) }, [])

    const assign = async (delId, driverId) => {
        await api.assignDelivery(delId, driverId)
        setDels(await api.deliveries())
    }

    return (
        <div className="space-y-6">
            <h1 className="heading text-xl text-white">Deliveries</h1>
            <div className="space-y-3">
                {dels.map((d, i) => (
                    <motion.div key={d.id} initial={{ opacity: 0, x: -15 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.03 }} className="glass-hover p-5">
                        <div className="flex items-center justify-between">
                            <div className="flex items-center gap-4">
                                <div className="w-10 h-10 rounded-xl bg-violet-500/10 flex items-center justify-center"><Package className="w-4 h-4 text-violet-400" /></div>
                                <div>
                                    <div className="flex items-center gap-2">
                                        <h4 className="text-sm font-semibold text-white">{d.id}</h4>
                                        <span className={`px-2 py-0.5 rounded-full text-[9px] font-bold uppercase border ${d.priority === 'urgent' ? 'badge-urgent' : d.priority === 'medium' ? 'badge-medium' : 'badge-low'}`}>{d.priority}</span>
                                    </div>
                                    <p className="text-xs text-white/40 mt-0.5">{d.hospitalName}</p>
                                    <p className="text-[10px] text-white/25 mt-0.5">{d.items.join(' • ')}</p>
                                </div>
                            </div>
                            <div className="flex items-center gap-3 text-right">
                                {d.driverName && <div className="text-xs text-white/50"><Truck className="w-3 h-3 inline mr-1" />{d.driverName}</div>}
                                {d.eta > 0 && <div className="text-xs text-white/30"><Clock className="w-3 h-3 inline mr-1" />{d.eta}m</div>}
                                <span className={`px-2.5 py-1 rounded-full text-[9px] font-bold uppercase border ${statusColors[d.status] || statusColors.pending}`}>{d.status.replace('_', ' ')}</span>
                                {d.status === 'pending' && api.isAdmin && (
                                    <select onChange={e => assign(d.id, e.target.value)} defaultValue="" className="input text-xs py-1.5 px-2 w-32">
                                        <option value="" disabled>Assign</option>
                                        {drivers.map(dr => <option key={dr.id} value={dr.id}>{dr.name}</option>)}
                                    </select>
                                )}
                            </div>
                        </div>
                    </motion.div>
                ))}
            </div>
        </div>
    )
}

import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { Package, Send, Truck } from 'lucide-react'
import { api } from '../services/api'

export default function DriverView() {
    const [dels, setDels] = useState([])
    const [msg, setMsg] = useState('')

    useEffect(() => { api.deliveries().then(setDels) }, [])

    const updateStatus = async (id, status) => { await api.updateDeliveryStatus(id, status); setDels(await api.deliveries()) }
    const sendRequest = async () => {
        if (!msg.trim()) return
        await api.createRequest('general', msg)
        setMsg('')
        alert('Request sent to admin!')
    }

    const nextStatus = { assigned: 'picked_up', in_warehouse: 'picked_up', picked_up: 'in_transit', in_transit: 'near_delivery', near_delivery: 'delivered' }

    return (
        <div className="space-y-6">
            <h1 className="heading text-xl text-white">My Deliveries</h1>
            <div className="space-y-3">
                {dels.length === 0 && <div className="glass p-12 text-center text-white/20">No deliveries assigned to you</div>}
                {dels.map((d, i) => (
                    <motion.div key={d.id} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.05 }} className="glass-hover p-5">
                        <div className="flex items-center justify-between">
                            <div>
                                <h4 className="text-sm font-semibold text-white">{d.id} → {d.hospitalName}</h4>
                                <p className="text-[10px] text-white/30 mt-1">{d.items.join(' • ')}</p>
                            </div>
                            <div className="flex items-center gap-2">
                                <span className="px-2.5 py-1 rounded-full text-[9px] font-bold bg-violet-500/15 text-violet-300 uppercase">{d.status.replace('_', ' ')}</span>
                                {nextStatus[d.status] && (
                                    <button onClick={() => updateStatus(d.id, nextStatus[d.status])} className="btn text-xs px-3 py-1.5">
                                        → {nextStatus[d.status].replace('_', ' ')}
                                    </button>
                                )}
                            </div>
                        </div>
                    </motion.div>
                ))}
            </div>

            {/* Request Panel */}
            <div className="glass p-5">
                <h3 className="text-xs text-white/40 uppercase tracking-wider font-medium mb-3">Send Request to Admin</h3>
                <div className="flex gap-2">
                    <input value={msg} onChange={e => setMsg(e.target.value)} className="input text-sm flex-1" placeholder="Type your request..." />
                    <button onClick={sendRequest} className="btn flex items-center gap-2"><Send className="w-4 h-4" />Send</button>
                </div>
            </div>
        </div>
    )
}

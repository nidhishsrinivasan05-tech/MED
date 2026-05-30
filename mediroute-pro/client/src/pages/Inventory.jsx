import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { Boxes, AlertTriangle, Clock } from 'lucide-react'
import { api } from '../services/api'

export default function Inventory() {
    const [items, setItems] = useState([])
    useEffect(() => { api.inventory().then(setItems) }, [])

    const demandColor = d => d === 'Too Frequent' ? 'text-red-300 bg-red-500/10' : d === 'Moderate' ? 'text-amber-300 bg-amber-500/10' : 'text-emerald-300 bg-emerald-500/10'

    return (
        <div className="space-y-6">
            <h1 className="heading text-xl text-white">Medical Inventory</h1>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3">
                {items.map((item, i) => (
                    <motion.div key={item.id} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.02 }} className={`glass-hover p-4 ${item.expiryHours <= 24 ? 'border-red-500/20' : ''}`}>
                        <div className="flex items-start justify-between mb-2">
                            <span className="text-[10px] text-white/25 font-mono">{item.id}</span>
                            {item.expiryHours <= 24 && <AlertTriangle className="w-3.5 h-3.5 text-red-400" />}
                        </div>
                        <h4 className="text-sm font-semibold text-white mb-1">{item.name}</h4>
                        <div className="flex items-center justify-between mt-2">
                            <span className="text-lg font-bold text-white">{item.quantity.toLocaleString()}<span className="text-[10px] text-white/30 ml-1">{item.unit}</span></span>
                            <span className={`px-2 py-0.5 rounded text-[9px] font-bold ${demandColor(item.demand)}`}>{item.demand}</span>
                        </div>
                        <div className="flex items-center justify-between mt-2 pt-2 border-t border-white/[0.04] text-[10px] text-white/25">
                            <span>{item.location}</span>
                            <span className={item.expiryHours <= 24 ? 'text-red-300' : ''}><Clock className="w-2.5 h-2.5 inline mr-0.5" />{item.expiryHours}h</span>
                        </div>
                    </motion.div>
                ))}
            </div>
        </div>
    )
}

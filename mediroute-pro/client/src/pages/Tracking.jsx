import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { Radio, MapPin } from 'lucide-react'
import { api } from '../services/api'

export default function Tracking() {
    const [data, setData] = useState([])
    const [tick, setTick] = useState(0)

    useEffect(() => {
        api.tracking().then(setData)
        const interval = setInterval(() => { api.tracking().then(setData); setTick(t => t + 1) }, 5000)
        return () => clearInterval(interval)
    }, [])

    return (
        <div className="space-y-6">
            <div className="flex items-center justify-between">
                <h1 className="heading text-xl text-white">Live Tracking</h1>
                <div className="flex items-center gap-2 text-xs text-emerald-400"><div className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />Live • Updates every 5s</div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {data.map((d, i) => (
                    <motion.div key={d.driverId} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: i * 0.03 }} className="glass-hover p-5">
                        <div className="flex items-center justify-between mb-3">
                            <h4 className="text-sm font-semibold text-white">{d.name}</h4>
                            <span className={`px-2 py-0.5 rounded-full text-[9px] font-bold ${d.status === 'active' ? 'bg-emerald-500/15 text-emerald-300' : 'bg-amber-500/15 text-amber-300'}`}>{d.status}</span>
                        </div>
                        <div className="flex items-center gap-2 text-xs text-white/40">
                            <MapPin className="w-3 h-3 text-violet-400" />
                            <span className="font-mono">{d.lat.toFixed(4)}, {d.lon.toFixed(4)}</span>
                        </div>
                        {d.currentDelivery && <p className="text-[10px] text-violet-300 mt-2">📦 Active: {d.currentDelivery}</p>}
                    </motion.div>
                ))}
            </div>
        </div>
    )
}

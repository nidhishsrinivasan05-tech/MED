import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { api } from '../services/api'

export default function Logs() {
    const [logs, setLogs] = useState([])
    useEffect(() => { api.logs().then(setLogs) }, [])

    const actionColor = a => {
        if (a.includes('DELIVERED') || a.includes('COMPLETED')) return 'bg-emerald-500/15 text-emerald-300'
        if (a.includes('DISPATCH')) return 'bg-violet-500/15 text-violet-300'
        if (a.includes('ASSIGNED')) return 'bg-blue-500/15 text-blue-300'
        return 'bg-white/5 text-white/40'
    }

    return (
        <div className="space-y-6">
            <h1 className="heading text-xl text-white">Employee Logs</h1>
            <div className="glass overflow-hidden">
                <table className="w-full text-xs">
                    <thead><tr className="border-b border-white/[0.04]">
                        <th className="text-left p-4 text-[10px] text-white/30 uppercase tracking-wider">Time</th>
                        <th className="text-left p-4 text-[10px] text-white/30 uppercase tracking-wider">Driver</th>
                        <th className="text-left p-4 text-[10px] text-white/30 uppercase tracking-wider">Action</th>
                        <th className="text-left p-4 text-[10px] text-white/30 uppercase tracking-wider">Delivery</th>
                        <th className="text-left p-4 text-[10px] text-white/30 uppercase tracking-wider">Details</th>
                    </tr></thead>
                    <tbody>
                        {logs.map((l, i) => (
                            <motion.tr key={l.id} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: i * 0.02 }} className="border-b border-white/[0.02] hover:bg-white/[0.02]">
                                <td className="p-4 text-white/30 font-mono">{l.timestamp?.split('T')[1]?.slice(0, 5)}</td>
                                <td className="p-4 text-white/60">{l.driverName}</td>
                                <td className="p-4"><span className={`px-2 py-0.5 rounded text-[9px] font-bold ${actionColor(l.action)}`}>{l.action}</span></td>
                                <td className="p-4 text-white/40 font-mono">{l.deliveryId || '—'}</td>
                                <td className="p-4 text-white/30">{l.details}</td>
                            </motion.tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    )
}

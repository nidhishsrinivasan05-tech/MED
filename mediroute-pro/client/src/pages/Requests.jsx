import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { MessageSquare, Check, X } from 'lucide-react'
import { api } from '../services/api'

export default function Requests() {
    const [reqs, setReqs] = useState([])
    useEffect(() => { api.requests().then(setReqs) }, [])

    const resolve = async (id, status) => { await api.resolveRequest(id, status); setReqs(await api.requests()) }

    return (
        <div className="space-y-6">
            <h1 className="heading text-xl text-white">Driver Requests</h1>
            <div className="space-y-3">
                {reqs.map((r, i) => (
                    <motion.div key={r.id} initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.05 }} className="glass-hover p-5">
                        <div className="flex items-center justify-between">
                            <div className="flex items-center gap-4">
                                <div className="w-10 h-10 rounded-xl bg-amber-500/10 flex items-center justify-center"><MessageSquare className="w-4 h-4 text-amber-400" /></div>
                                <div>
                                    <div className="flex items-center gap-2">
                                        <h4 className="text-sm font-semibold text-white">{r.driverName}</h4>
                                        <span className="px-2 py-0.5 bg-white/5 rounded text-[9px] text-white/40 uppercase">{r.type.replace('_', ' ')}</span>
                                    </div>
                                    <p className="text-xs text-white/40 mt-0.5">{r.message}</p>
                                    <p className="text-[10px] text-white/20 mt-1">{r.createdAt}</p>
                                </div>
                            </div>
                            <div className="flex items-center gap-2">
                                {r.status === 'pending' ? (
                                    <>
                                        <button onClick={() => resolve(r.id, 'approved')} className="w-8 h-8 rounded-lg bg-emerald-500/15 flex items-center justify-center hover:bg-emerald-500/25 transition-all"><Check className="w-4 h-4 text-emerald-400" /></button>
                                        <button onClick={() => resolve(r.id, 'rejected')} className="w-8 h-8 rounded-lg bg-red-500/15 flex items-center justify-center hover:bg-red-500/25 transition-all"><X className="w-4 h-4 text-red-400" /></button>
                                    </>
                                ) : (
                                    <span className={`px-2.5 py-1 rounded-full text-[9px] font-bold uppercase ${r.status === 'approved' ? 'bg-emerald-500/15 text-emerald-300' : 'bg-red-500/15 text-red-300'}`}>{r.status}</span>
                                )}
                            </div>
                        </div>
                    </motion.div>
                ))}
            </div>
        </div>
    )
}

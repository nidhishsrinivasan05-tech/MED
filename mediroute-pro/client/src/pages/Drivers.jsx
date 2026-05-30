import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { api } from '../services/api'
import { getDriverImage } from '../driverImages'
import Avatar from '../components/Avatar'

export default function Drivers() {
    const [drivers, setDrivers] = useState([])
    useEffect(() => { api.drivers().then(setDrivers) }, [])

    return (
        <div className="space-y-6">
            <h1 className="heading text-xl text-white">Driver Fleet</h1>
            <p className="text-white/30 text-sm font-sans mt-1">9 active drivers across the fleet</p>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {drivers.map((d, i) => {
                    const img = getDriverImage(d.id)
                    return (
                        <motion.div key={d.id} initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.05 }} className="card-hover p-5">
                            <div className="flex items-center gap-4 mb-4">
                                {img ? (
                                    <img src={img} alt={d.name} className="w-14 h-14 rounded-full object-cover border-2 border-[#2a2545]" style={{ boxShadow: '0 4px 12px rgba(0,0,0,0.5)' }} />
                                ) : (
                                    <Avatar name={d.name} size={56} />
                                )}
                                <div>
                                    <h4 className="font-semibold text-white text-sm font-sans">{d.name}</h4>
                                    <p className="text-[10px] text-white/30 font-mono">{d.id} • {d.vehicleId}</p>
                                </div>
                                <span className={`ml-auto px-2.5 py-0.5 rounded-md text-[9px] font-bold uppercase ${d.status === 'active' ? 'pill-active' : d.status === 'delivering' ? 'pill-transit' : 'pill-pending'}`}>{d.status}</span>
                            </div>
                            <div className="grid grid-cols-2 gap-2 text-xs text-white/40 font-sans">
                                <div>Shift: {d.shiftStart}–{d.shiftEnd}</div>
                                <div>Completed: <span className="text-white/60">{d.totalDeliveries}</span></div>
                                <div>Rating: <span className="text-violet-300">{'★'.repeat(Math.round(d.rating))}</span></div>
                                <div>Today: <span className="text-white/60">{d.todayDeliveries}</span></div>
                            </div>
                        </motion.div>
                    )
                })}
            </div>
        </div>
    )
}

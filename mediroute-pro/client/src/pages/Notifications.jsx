import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { Bell, Check } from 'lucide-react'
import { api } from '../services/api'

export default function Notifications() {
    const [notifs, setNotifs] = useState([])
    useEffect(() => { api.notifications().then(setNotifs) }, [])

    const markRead = async (id) => { await api.markRead(id); setNotifs(await api.notifications()) }

    return (
        <div className="space-y-6">
            <div className="flex items-center justify-between">
                <h1 className="heading text-xl text-white">Notifications</h1>
                <span className="text-xs text-white/30">{notifs.filter(n => !n.read).length} unread</span>
            </div>
            <div className="space-y-2">
                {notifs.length === 0 && <div className="glass p-12 text-center text-white/20">No notifications</div>}
                {notifs.map((n, i) => (
                    <motion.div key={n.id} initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.03 }}
                        className={`glass-hover p-4 flex items-center justify-between ${!n.read ? 'border-violet-500/15' : 'opacity-60'}`}>
                        <div className="flex items-center gap-3">
                            <Bell className={`w-4 h-4 ${!n.read ? 'text-violet-400' : 'text-white/20'}`} />
                            <div>
                                <p className="text-sm text-white/70">{n.message}</p>
                                <p className="text-[10px] text-white/25 mt-0.5">{n.createdAt}</p>
                            </div>
                        </div>
                        {!n.read && <button onClick={() => markRead(n.id)} className="w-7 h-7 rounded-lg bg-violet-500/10 flex items-center justify-center hover:bg-violet-500/20"><Check className="w-3.5 h-3.5 text-violet-400" /></button>}
                    </motion.div>
                ))}
            </div>
        </div>
    )
}

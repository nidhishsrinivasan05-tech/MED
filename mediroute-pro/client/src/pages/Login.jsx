import { useState } from 'react'
import { motion } from 'framer-motion'
import { Activity, Lock, User, AlertCircle } from 'lucide-react'
import { api } from '../services/api'

export default function Login({ onLogin }) {
    const [username, setUsername] = useState('')
    const [password, setPassword] = useState('')
    const [error, setError] = useState('')
    const [loading, setLoading] = useState(false)

    const submit = async (e) => {
        e.preventDefault(); setError(''); setLoading(true)
        try { await api.login(username, password); onLogin() }
        catch (err) { setError(err.message) }
        finally { setLoading(false) }
    }

    return (
        <div className="min-h-screen flex items-center justify-center relative overflow-hidden">
            <div className="absolute -top-40 -right-40 w-[500px] h-[500px] bg-violet-600/5 rounded-full blur-[150px]" />
            <div className="absolute -bottom-40 -left-40 w-[500px] h-[500px] bg-violet-500/3 rounded-full blur-[150px]" />
            <motion.div initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }} className="w-full max-w-sm">
                <div className="glass p-10">
                    <div className="text-center mb-10">
                        <div className="w-20 h-20 mx-auto rounded-2xl overflow-hidden mb-5" style={{ boxShadow: '0 8px 32px rgba(124,58,237,0.3)' }}>
                            <img src="/images/logo.jpeg" alt="MediRoute" className="w-full h-full object-cover" />
                        </div>
                        <h1 className="heading text-xl text-white">MediRoute</h1>
                        <p className="text-white/30 text-xs mt-2 font-sans">Delivering Care, Delivering Trust</p>
                    </div>
                    <form onSubmit={submit} className="space-y-5">
                        <div className="relative">
                            <User className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-white/20" />
                            <input value={username} onChange={e => setUsername(e.target.value)} className="input pl-11" placeholder="Username" required autoFocus />
                        </div>
                        <div className="relative">
                            <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-white/20" />
                            <input type="password" value={password} onChange={e => setPassword(e.target.value)} className="input pl-11" placeholder="Password" required />
                        </div>
                        {error && <div className="flex items-center gap-2 p-3 bg-red-500/10 border border-red-500/15 rounded-xl text-red-300 text-xs"><AlertCircle className="w-3.5 h-3.5" />{error}</div>}
                        <button type="submit" disabled={loading} className="btn w-full">{loading ? '...' : 'Sign In'}</button>
                    </form>
                    <div className="mt-8 space-y-2 text-[10px] text-white/25">
                        <p className="text-center uppercase tracking-wider mb-2">All passwords: password123</p>
                        <p>👑 Admin: <span className="text-white/40">admin</span></p>
                        <p>🚗 Driver: <span className="text-white/40">anirudh, homelander, superman, songoku, vegeta...</span></p>
                        <p>🏥 Hospital: <span className="text-white/40">citycare, medicoplus, apollo, greenlife, sunrise</span></p>
                    </div>
                </div>
            </motion.div>
        </div>
    )
}

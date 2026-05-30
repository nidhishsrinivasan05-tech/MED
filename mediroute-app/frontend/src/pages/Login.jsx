import { useState } from 'react'
import { motion } from 'framer-motion'
import { Activity, Lock, User, AlertCircle, Shield, Truck, Building2 } from 'lucide-react'
import { api } from '../api'

export default function Login({ onLogin }) {
    const [username, setUsername] = useState('')
    const [password, setPassword] = useState('')
    const [error, setError] = useState('')
    const [loading, setLoading] = useState(false)

    const handleSubmit = async (e) => {
        e.preventDefault()
        setError('')
        setLoading(true)
        try {
            await api.login(username, password)
            onLogin()
        } catch (err) {
            setError(err.message || 'Login failed')
        } finally {
            setLoading(false)
        }
    }

    return (
        <div className="min-h-screen flex items-center justify-center bg-surface-900 relative overflow-hidden">
            {/* Ambient glow effects */}
            <div className="absolute inset-0 overflow-hidden pointer-events-none">
                <div className="absolute -top-60 -right-60 w-[500px] h-[500px] bg-violet-600/8 rounded-full blur-[120px]" />
                <div className="absolute -bottom-60 -left-60 w-[500px] h-[500px] bg-violet-500/5 rounded-full blur-[120px]" />
                <div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-[300px] h-[300px] bg-violet-500/3 rounded-full blur-[80px]" />
            </div>

            <motion.div
                initial={{ opacity: 0, y: 40, scale: 0.96 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
                className="relative z-10 w-full max-w-md"
            >
                <div className="glass-card p-10">
                    {/* Header */}
                    <div className="text-center mb-10">
                        <div className="w-20 h-20 mx-auto rounded-2xl bg-gradient-to-br from-violet-600 to-violet-400 flex items-center justify-center shadow-2xl shadow-violet-500/30 mb-5 glow-violet">
                            <Activity className="w-10 h-10 text-white" />
                        </div>
                        <h1 className="heading-premium text-2xl text-white tracking-wider">MediRoute</h1>
                        <p className="text-white/40 text-sm mt-2 font-light">Premium Medical Delivery Platform</p>
                    </div>

                    {/* Form */}
                    <form onSubmit={handleSubmit} className="space-y-6">
                        <div>
                            <label className="block text-xs font-medium text-white/50 mb-2 uppercase tracking-wider">Username</label>
                            <div className="relative">
                                <User className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-white/25" />
                                <input
                                    type="text"
                                    value={username}
                                    onChange={(e) => setUsername(e.target.value)}
                                    className="input-field pl-12"
                                    placeholder="Enter username"
                                    required
                                    autoFocus
                                />
                            </div>
                        </div>

                        <div>
                            <label className="block text-xs font-medium text-white/50 mb-2 uppercase tracking-wider">Password</label>
                            <div className="relative">
                                <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-white/25" />
                                <input
                                    type="password"
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                    className="input-field pl-12"
                                    placeholder="Enter password"
                                    required
                                />
                            </div>
                        </div>

                        {error && (
                            <motion.div
                                initial={{ opacity: 0, y: -5 }}
                                animate={{ opacity: 1, y: 0 }}
                                className="flex items-center gap-2 p-3 bg-red-500/10 border border-red-500/15 rounded-xl text-red-300 text-sm"
                            >
                                <AlertCircle className="w-4 h-4 flex-shrink-0" />
                                {error}
                            </motion.div>
                        )}

                        <button
                            type="submit"
                            disabled={loading}
                            className="btn-primary w-full flex items-center justify-center gap-2 disabled:opacity-50"
                        >
                            {loading ? (
                                <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                            ) : (
                                'Sign In'
                            )}
                        </button>
                    </form>

                    {/* Role credentials */}
                    <div className="mt-8 space-y-3">
                        <p className="text-xs text-white/30 text-center uppercase tracking-wider">Demo Accounts</p>
                        <div className="grid grid-cols-1 gap-2">
                            <div className="flex items-center gap-3 p-3 bg-white/[0.02] rounded-xl border border-white/[0.04]">
                                <Shield className="w-4 h-4 text-violet-400" />
                                <div className="text-xs">
                                    <span className="text-white/50">Admin:</span>
                                    <span className="text-white/70 ml-1">admin / mediroute2024</span>
                                </div>
                            </div>
                            <div className="flex items-center gap-3 p-3 bg-white/[0.02] rounded-xl border border-white/[0.04]">
                                <Truck className="w-4 h-4 text-amber-400" />
                                <div className="text-xs">
                                    <span className="text-white/50">Driver:</span>
                                    <span className="text-white/70 ml-1">anirudh / driver123</span>
                                </div>
                            </div>
                            <div className="flex items-center gap-3 p-3 bg-white/[0.02] rounded-xl border border-white/[0.04]">
                                <Building2 className="w-4 h-4 text-emerald-400" />
                                <div className="text-xs">
                                    <span className="text-white/50">Hospital:</span>
                                    <span className="text-white/70 ml-1">chmeaux / hospital123</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </motion.div>
        </div>
    )
}

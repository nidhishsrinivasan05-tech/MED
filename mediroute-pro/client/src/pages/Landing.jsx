import { motion } from 'framer-motion'
import { useNavigate } from 'react-router-dom'
import { ArrowRight, Shield, Truck, Clock, Package } from 'lucide-react'
import { api } from '../services/api'

export default function Landing() {
    const navigate = useNavigate()
    const go = (path) => navigate(path)
    const loggedIn = api.isAuth

    const handleAuth = () => {
        if (loggedIn) { api.logout(); window.location.reload() }
        else go('/dashboard')
    }

    return (
        <div className="min-h-screen bg-[#111] overflow-x-hidden">

            {/* NAVBAR — fixed top */}
            <nav className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-10 py-5" style={{ background: 'linear-gradient(to bottom, rgba(0,0,0,0.85), transparent)' }}>
                <div className="flex items-center gap-3 cursor-pointer" onClick={() => go('/')}>
                    <img src="/images/logo.jpeg" alt="MediRoute" className="w-9 h-9 rounded-lg" />
                    <span className="font-heading text-xs text-white tracking-[0.12em]">MediRoute</span>
                </div>
                <div className="flex items-center gap-10 text-[13px] text-white/50 font-sans">
                    <button onClick={() => go('/')} className="hover:text-white transition-colors duration-300">Home</button>
                    <button onClick={() => go('/dashboard')} className="hover:text-white transition-colors duration-300">Dashboard</button>
                    <button onClick={() => go('/deliveries')} className="hover:text-white transition-colors duration-300">Services</button>
                    <button onClick={() => go('/drivers')} className="hover:text-white transition-colors duration-300">Fleet</button>
                    <button onClick={() => go('/tracking')} className="hover:text-white transition-colors duration-300">Tracking</button>
                </div>
                <button onClick={handleAuth} className="text-[13px] text-white/70 font-sans border-b border-transparent hover:text-violet-300 hover:border-violet-400 transition-all duration-300 pb-0.5">
                    {loggedIn ? 'Sign Out' : 'Sign In'}
                </button>
            </nav>

            {/* HERO */}
            <section className="relative h-screen flex items-center">
                <div className="absolute inset-0 bg-cover bg-center" style={{ backgroundImage: "url('https://images.unsplash.com/photo-1586773860418-d37222d8fce3?w=1920&q=80')" }} />
                <div className="absolute inset-0" style={{ background: 'linear-gradient(to right, rgba(0,0,0,0.75) 0%, rgba(0,0,0,0.4) 60%, rgba(0,0,0,0.15) 100%)' }} />
                <div className="absolute bottom-0 left-0 right-0 h-40" style={{ background: 'linear-gradient(to top, #111, transparent)' }} />

                <div className="relative z-10 w-full max-w-[1200px] mx-auto px-10">
                    <motion.h1 initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
                        className="font-heading text-[clamp(48px,7vw,80px)] leading-[1.0] text-white max-w-[700px]">
                        Medical<br />Delivery
                    </motion.h1>

                    <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.3 }}
                        className="font-sub text-[17px] text-white/50 mt-8 max-w-[480px] leading-[1.7]">
                        Precision logistics for healthcare. We deliver critical medical supplies
                        to hospitals across Île-de-France with real-time tracking and cold-chain compliance.
                    </motion.p>

                    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.5 }} className="mt-12 flex items-center gap-5">
                        <button onClick={() => go('/dashboard')} className="flex items-center gap-3 px-8 py-4 bg-white text-black font-semibold text-sm rounded-xl hover:bg-white/90 hover:-translate-y-0.5 active:scale-[0.97] transition-all duration-300 group">
                            Enter Platform <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-200" />
                        </button>
                        <button onClick={() => go('/tracking')} className="px-8 py-4 border border-white/20 text-white/70 font-medium text-sm rounded-xl hover:border-white/40 hover:text-white hover:-translate-y-0.5 active:scale-[0.97] transition-all duration-300">
                            Live Tracking
                        </button>
                    </motion.div>
                </div>
            </section>

            {/* STATS */}
            <section className="bg-[#0d0d0d] py-28 px-10">
                <div className="max-w-[1200px] mx-auto">
                    <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} className="grid grid-cols-2 md:grid-cols-4 gap-0 border-t border-b border-white/[0.06]">
                        {[
                            { value: '2,847', label: 'Deliveries Completed', sub: 'This year' },
                            { value: '99.2%', label: 'On-Time Rate', sub: 'Industry leading' },
                            { value: '9', label: 'Active Drivers', sub: '24/7 coverage' },
                            { value: '<24h', label: 'Max Transit Time', sub: 'Regulatory compliant' },
                        ].map((stat, i) => (
                            <motion.div key={stat.label} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.12 }}
                                className="py-14 px-8 border-r border-white/[0.06] last:border-r-0">
                                <p className="font-heading text-3xl text-white">{stat.value}</p>
                                <p className="text-white/50 text-sm font-sans mt-3">{stat.label}</p>
                                <p className="text-white/20 text-xs font-sans mt-1">{stat.sub}</p>
                            </motion.div>
                        ))}
                    </motion.div>
                </div>
            </section>

            {/* SERVICES */}
            <section className="bg-[#111] py-28 px-10">
                <div className="max-w-[1200px] mx-auto">
                    <p className="text-white/30 text-xs font-sans uppercase tracking-[0.2em] mb-4">What We Do</p>
                    <h2 className="font-heading text-4xl text-white mb-14">Our Services</h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        {[
                            { icon: Shield, title: 'Cold Chain Logistics', desc: 'Temperature-controlled transport for vaccines, plasma, and biologics. Full GDP compliance.' },
                            { icon: Truck, title: 'Fleet Management', desc: '12 vehicles from electric vans to heavy carriers. Real-time GPS tracking and route optimization.' },
                            { icon: Clock, title: 'Time-Critical Delivery', desc: 'Urgent medical supplies delivered within 90 minutes. Priority routing for emergencies.' },
                            { icon: Package, title: 'Inventory Management', desc: '20+ medical product categories with expiry tracking and automated restock alerts.' },
                        ].map((s, i) => (
                            <motion.div key={s.title} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }}
                                onClick={() => go('/dashboard')} className="bg-[#161616] border border-[#222] rounded-2xl p-10 cursor-pointer hover:border-[#3a3a3a] hover:-translate-y-1 transition-all duration-500 group"
                                style={{ boxShadow: '0 4px 24px rgba(0,0,0,0.4)' }}>
                                <s.icon className="w-6 h-6 text-violet-400 mb-6 group-hover:text-violet-300 transition-colors" />
                                <h3 className="font-sub text-xl text-white mb-3">{s.title}</h3>
                                <p className="text-white/40 text-sm font-sans leading-relaxed">{s.desc}</p>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* CTA */}
            <section className="bg-[#0d0d0d] py-28 px-10 text-center">
                <div className="max-w-[1200px] mx-auto">
                    <h2 className="font-heading text-3xl text-white mb-4">Ready to Optimize?</h2>
                    <p className="text-white/40 font-sans text-sm max-w-md mx-auto mb-10">Access the full platform — manage deliveries, track drivers, and optimize routes.</p>
                    <button onClick={() => go('/dashboard')} className="px-10 py-4 bg-violet-600 text-white font-semibold text-sm rounded-xl hover:bg-violet-500 hover:-translate-y-0.5 active:scale-[0.97] transition-all duration-300" style={{ boxShadow: '0 8px 24px rgba(124,58,237,0.3)' }}>
                        Go to Dashboard
                    </button>
                </div>
            </section>

            {/* FOOTER */}
            <footer className="bg-[#0a0a0a] border-t border-white/[0.04] py-10 px-10">
                <div className="max-w-[1200px] mx-auto flex items-center justify-between">
                    <div className="flex items-center gap-3">
                        <img src="/images/logo.jpeg" alt="" className="w-7 h-7 rounded-md" />
                        <span className="font-heading text-[10px] text-white/40">MediRoute Pro</span>
                    </div>
                    <p className="text-white/20 text-xs font-sans">© 2026 MediRoute — Delivering Care, Delivering Trust</p>
                </div>
            </footer>
        </div>
    )
}

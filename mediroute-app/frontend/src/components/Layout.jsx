import { NavLink } from 'react-router-dom'
import { LayoutDashboard, Route, Truck, Package, LogOut, Activity, Map, Radio, Boxes, ClipboardList, Shield } from 'lucide-react'
import { motion } from 'framer-motion'
import clsx from 'clsx'
import { api } from '../api'

function getNavItems() {
    if (api.isCustomer) {
        return [{ to: '/', icon: Package, label: 'My Deliveries' }]
    }

    const items = [
        { to: '/', icon: LayoutDashboard, label: 'Dashboard' },
        { to: '/optimizer', icon: Route, label: 'Optimizer' },
        { to: '/map', icon: Map, label: 'Route Map' },
        { to: '/tracking', icon: Radio, label: 'Live Tracking' },
        { to: '/fleet', icon: Truck, label: 'Fleet' },
        { to: '/deliveries', icon: Package, label: 'Deliveries' },
        { to: '/inventory', icon: Boxes, label: 'Inventory' },
    ]

    if (api.isAdmin) {
        items.push({ to: '/logs', icon: ClipboardList, label: 'Employee Logs' })
    }

    return items
}

export default function Layout({ children, onLogout }) {
    const navItems = getNavItems()
    const roleBadge = api.isAdmin ? 'Admin' : api.isDriver ? 'Driver' : 'Hospital'
    const roleColor = api.isAdmin ? 'text-violet-400' : api.isDriver ? 'text-amber-400' : 'text-emerald-400'

    return (
        <div className="flex h-screen overflow-hidden">
            {/* Sidebar */}
            <aside className="w-72 bg-surface-800/30 backdrop-blur-2xl border-r border-white/[0.04] flex flex-col">
                {/* Logo */}
                <div className="p-7 border-b border-white/[0.04]">
                    <div className="flex items-center gap-3">
                        <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-violet-600 to-violet-400 flex items-center justify-center shadow-lg shadow-violet-500/20 glow-violet">
                            <Activity className="w-5 h-5 text-white" />
                        </div>
                        <div>
                            <h1 className="heading-premium text-sm text-white tracking-widest">MediRoute</h1>
                            <p className="text-[10px] text-white/30 mt-0.5 tracking-wide">v3.0 • Premium</p>
                        </div>
                    </div>
                </div>

                {/* User info */}
                <div className="px-6 py-4 border-b border-white/[0.04]">
                    <div className="flex items-center gap-3">
                        <div className="w-9 h-9 rounded-lg bg-white/[0.05] flex items-center justify-center">
                            <Shield className={`w-4 h-4 ${roleColor}`} />
                        </div>
                        <div>
                            <p className="text-sm text-white/80 font-medium">{api.displayName || api.username}</p>
                            <p className={`text-[10px] uppercase tracking-wider font-bold ${roleColor}`}>{roleBadge}</p>
                        </div>
                    </div>
                </div>

                {/* Navigation */}
                <nav className="flex-1 p-4 space-y-1 overflow-y-auto">
                    {navItems.map(({ to, icon: Icon, label }) => (
                        <NavLink
                            key={to}
                            to={to}
                            end={to === '/'}
                            className={({ isActive }) => clsx(
                                'flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all duration-300',
                                isActive
                                    ? 'bg-violet-500/10 text-violet-300 border border-violet-500/15 shadow-lg shadow-violet-500/5'
                                    : 'text-white/40 hover:text-white/80 hover:bg-white/[0.03]'
                            )}
                        >
                            <Icon className="w-[18px] h-[18px]" />
                            {label}
                        </NavLink>
                    ))}
                </nav>

                {/* Logout */}
                <div className="p-4 border-t border-white/[0.04]">
                    <button
                        onClick={onLogout}
                        className="flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium text-white/30 hover:text-red-400 hover:bg-red-500/5 transition-all duration-300 w-full"
                    >
                        <LogOut className="w-[18px] h-[18px]" />
                        Sign Out
                    </button>
                </div>
            </aside>

            {/* Main Content */}
            <main className="flex-1 overflow-y-auto bg-surface-900">
                <motion.div
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                    className="p-8 max-w-[1600px]"
                >
                    {children}
                </motion.div>
            </main>
        </div>
    )
}

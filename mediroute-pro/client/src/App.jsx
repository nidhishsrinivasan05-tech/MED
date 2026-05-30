import { Routes, Route, Navigate, NavLink, useNavigate, useLocation } from 'react-router-dom'
import { useState, lazy, Suspense } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { LayoutDashboard, Package, Truck, Radio, Boxes, ClipboardList, Bell, LogOut, MessageSquare, Map, ShoppingBag, MapPin, Home } from 'lucide-react'
import { api } from './services/api'
import Avatar from './components/Avatar'

const Login = lazy(() => import('./pages/Login'))
const Landing = lazy(() => import('./pages/Landing'))
const AdminDashboard = lazy(() => import('./pages/AdminDashboard'))
const Deliveries = lazy(() => import('./pages/Deliveries'))
const Drivers = lazy(() => import('./pages/Drivers'))
const Tracking = lazy(() => import('./pages/Tracking'))
const MapPage = lazy(() => import('./pages/MapPage'))
const Inventory = lazy(() => import('./pages/Inventory'))
const Logs = lazy(() => import('./pages/Logs'))
const Notifications = lazy(() => import('./pages/Notifications'))
const Requests = lazy(() => import('./pages/Requests'))
const HospitalView = lazy(() => import('./pages/HospitalView'))
const OrderProducts = lazy(() => import('./pages/OrderProducts'))
const Orders = lazy(() => import('./pages/Orders'))
const DriverView = lazy(() => import('./pages/DriverView'))
const DriverMap = lazy(() => import('./pages/DriverMap'))
const HospitalMap = lazy(() => import('./pages/HospitalMap'))

function Loader() {
    return <div className="flex items-center justify-center h-screen bg-[#08070d]"><div className="w-10 h-10 border-2 border-violet-500/20 border-t-violet-500 rounded-full animate-spin" /></div>
}

function Sidebar({ onLogout }) {
    const nav = api.isAdmin ? [
        { to: '/', icon: Home, label: 'Home' },
        { to: '/dashboard', icon: LayoutDashboard, label: 'Dashboard' },
        { to: '/deliveries', icon: Package, label: 'Deliveries' },
        { to: '/drivers', icon: Truck, label: 'Drivers' },
        { to: '/tracking', icon: Radio, label: 'Live Tracking' },
        { to: '/map', icon: Map, label: 'Route Map' },
        { to: '/inventory', icon: Boxes, label: 'Inventory' },
        { to: '/requests', icon: MessageSquare, label: 'Requests' },
        { to: '/orders', icon: ShoppingBag, label: 'Orders' },
        { to: '/logs', icon: ClipboardList, label: 'Logs' },
        { to: '/notifications', icon: Bell, label: 'Notifications' },
    ] : api.isDriver ? [
        { to: '/', icon: Home, label: 'Home' },
        { to: '/dashboard', icon: LayoutDashboard, label: 'My Tasks' },
        { to: '/mymap', icon: MapPin, label: 'My Route Map' },
        { to: '/notifications', icon: Bell, label: 'Notifications' },
    ] : [
        { to: '/', icon: Home, label: 'Home' },
        { to: '/dashboard', icon: Package, label: 'My Deliveries' },
        { to: '/order', icon: ShoppingBag, label: 'Order Products' },
        { to: '/hospmap', icon: MapPin, label: 'Delivery Map' },
        { to: '/notifications', icon: Bell, label: 'Notifications' },
    ]

    return (
        <aside className="w-64 flex flex-col h-screen sticky top-0" style={{ background: 'var(--bg-card)', borderRight: '1px solid var(--border)' }}>
            <div className="p-6" style={{ borderBottom: '1px solid var(--border)' }}>
                <div className="flex items-center gap-3">
                    <img src="/images/logo.jpeg" alt="MediRoute" className="w-9 h-9 rounded-lg" />
                    <div>
                        <h1 className="heading text-xs text-white">MediRoute</h1>
                        <p className="text-[9px] mt-0.5" style={{ color: 'var(--text-muted)' }}>PRO v3.0</p>
                    </div>
                </div>
            </div>
            <div className="px-5 py-3 flex items-center gap-3" style={{ borderBottom: '1px solid var(--border)' }}>
                <Avatar name={api.user?.name} size={36} />
                <div>
                    <p className="text-xs font-medium" style={{ color: 'var(--text-secondary)' }}>{api.user?.name}</p>
                    <p className="text-[9px] text-violet-400 uppercase font-bold tracking-wider">{api.user?.role}</p>
                </div>
            </div>
            <nav className="flex-1 p-3 space-y-0.5 overflow-y-auto">
                {nav.map(({ to, icon: Icon, label }) => (
                    <NavLink key={to} to={to} end={to === '/'} className={({ isActive }) =>
                        `flex items-center gap-3 px-4 py-2.5 rounded-xl text-sm transition-all duration-300 ${isActive ? 'text-violet-300' : 'hover:text-white/70'}`
                    } style={({ isActive }) => isActive ? { background: 'var(--bg-elevated)', border: '1px solid var(--border)' } : { color: 'var(--text-muted)' }}>
                        <Icon className="w-4 h-4 text-violet-400/70" />{label}
                    </NavLink>
                ))}
            </nav>
            <div className="p-3" style={{ borderTop: '1px solid var(--border)' }}>
                <button onClick={onLogout} className="flex items-center gap-3 px-4 py-2.5 rounded-xl text-sm transition-all duration-300 w-full hover:text-red-400" style={{ color: 'var(--text-muted)' }}>
                    <LogOut className="w-4 h-4" />Sign Out
                </button>
            </div>
        </aside>
    )
}

export default function App() {
    const [auth, setAuth] = useState(api.isAuth)
    const location = useLocation()
    const handleLogin = () => setAuth(true)
    const handleLogout = () => { api.logout(); setAuth(false) }

    // Not logged in → Login page
    if (!auth) return <Suspense fallback={<Loader />}><Login onLogin={handleLogin} /></Suspense>

    // Landing page → NO sidebar, full-screen layout
    if (location.pathname === '/') {
        return <Suspense fallback={<Loader />}><Landing /></Suspense>
    }

    // All other pages → Sidebar + content
    return (
        <div className="flex min-h-screen" style={{ background: 'var(--bg-base)' }}>
            <Sidebar onLogout={handleLogout} />
            <main className="flex-1 p-8 overflow-y-auto">
                <Suspense fallback={<Loader />}>
                    <motion.div
                        key={location.pathname}
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ duration: 0.2, ease: 'easeOut' }}
                    >
                        <Routes location={location}>
                            {api.isAdmin && <>
                                <Route path="/dashboard" element={<AdminDashboard />} />
                                <Route path="/deliveries" element={<Deliveries />} />
                                <Route path="/drivers" element={<Drivers />} />
                                <Route path="/tracking" element={<Tracking />} />
                                <Route path="/map" element={<MapPage />} />
                                <Route path="/inventory" element={<Inventory />} />
                                <Route path="/requests" element={<Requests />} />
                                <Route path="/orders" element={<Orders />} />
                                <Route path="/logs" element={<Logs />} />
                            </>}
                            {api.isDriver && <Route path="/dashboard" element={<DriverView />} />}
                            {api.isDriver && <Route path="/mymap" element={<DriverMap />} />}
                            {api.isHospital && <Route path="/dashboard" element={<HospitalView />} />}
                            {api.isHospital && <Route path="/order" element={<OrderProducts />} />}
                            {api.isHospital && <Route path="/hospmap" element={<HospitalMap />} />}
                            <Route path="/notifications" element={<Notifications />} />
                            <Route path="*" element={<Navigate to="/dashboard" replace />} />
                        </Routes>
                    </motion.div>
                </Suspense>
            </main>
        </div>
    )
}

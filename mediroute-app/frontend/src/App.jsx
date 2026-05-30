import { Routes, Route, Navigate } from 'react-router-dom'
import { useState, lazy, Suspense } from 'react'
import { api } from './api'
import Login from './pages/Login'
import Layout from './components/Layout'

// Lazy-loaded pages
const Dashboard = lazy(() => import('./pages/Dashboard'))
const Optimizer = lazy(() => import('./pages/Optimizer'))
const Fleet = lazy(() => import('./pages/Fleet'))
const Deliveries = lazy(() => import('./pages/Deliveries'))
const MapView = lazy(() => import('./pages/MapView'))
const Tracking = lazy(() => import('./pages/Tracking'))
const Inventory = lazy(() => import('./pages/Inventory'))
const EmployeeLogs = lazy(() => import('./pages/EmployeeLogs'))
const CustomerView = lazy(() => import('./pages/CustomerView'))

function PageLoader() {
    return (
        <div className="flex items-center justify-center h-96">
            <div className="flex flex-col items-center gap-4">
                <div className="w-12 h-12 border-2 border-violet-500/20 border-t-violet-500 rounded-full animate-spin" />
                <p className="text-white/30 text-sm font-light tracking-wide">Loading...</p>
            </div>
        </div>
    )
}

export default function App() {
    const [isAuth, setIsAuth] = useState(api.isAuthenticated)

    const handleLogin = () => setIsAuth(true)
    const handleLogout = () => {
        api.logout()
        setIsAuth(false)
    }

    if (!isAuth) {
        return <Login onLogin={handleLogin} />
    }

    // Customer gets a simplified view
    if (api.isCustomer) {
        return (
            <Layout onLogout={handleLogout}>
                <Suspense fallback={<PageLoader />}>
                    <Routes>
                        <Route path="/" element={<CustomerView />} />
                        <Route path="*" element={<Navigate to="/" replace />} />
                    </Routes>
                </Suspense>
            </Layout>
        )
    }

    return (
        <Layout onLogout={handleLogout}>
            <Suspense fallback={<PageLoader />}>
                <Routes>
                    <Route path="/" element={<Dashboard />} />
                    <Route path="/optimizer" element={<Optimizer />} />
                    <Route path="/map" element={<MapView />} />
                    <Route path="/tracking" element={<Tracking />} />
                    <Route path="/fleet" element={<Fleet />} />
                    <Route path="/deliveries" element={<Deliveries />} />
                    <Route path="/inventory" element={<Inventory />} />
                    {api.isAdmin && <Route path="/logs" element={<EmployeeLogs />} />}
                    <Route path="/login" element={<Navigate to="/" replace />} />
                    <Route path="*" element={<Navigate to="/" replace />} />
                </Routes>
            </Suspense>
        </Layout>
    )
}

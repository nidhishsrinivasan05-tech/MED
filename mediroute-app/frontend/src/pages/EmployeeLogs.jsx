import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { ClipboardList, User, Download, Database } from 'lucide-react'
import { api } from '../api'

export default function EmployeeLogs() {
    const [logs, setLogs] = useState([])
    const [drivers, setDrivers] = useState([])
    const [selectedDriver, setSelectedDriver] = useState('')
    const [backupStatus, setBackupStatus] = useState(null)
    const [loading, setLoading] = useState(true)

    useEffect(() => {
        Promise.all([api.getLogs(), api.getDrivers()])
            .then(([l, d]) => { setLogs(l); setDrivers(d) })
            .finally(() => setLoading(false))
    }, [])

    const filterLogs = async (driverId) => {
        setSelectedDriver(driverId)
        const l = await api.getLogs(driverId || undefined)
        setLogs(l)
    }

    const handleBackup = async () => {
        const result = await api.createBackup()
        setBackupStatus(result)
    }

    if (loading) return <div className="flex items-center justify-center h-96"><div className="w-10 h-10 border-2 border-violet-500/20 border-t-violet-500 rounded-full animate-spin" /></div>

    return (
        <div className="space-y-8">
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="heading-premium text-2xl text-white">Employee Logs</h1>
                    <p className="text-white/40 mt-2 font-light">Driver activity history and performance tracking</p>
                </div>
                <button onClick={handleBackup} className="btn-secondary flex items-center gap-2">
                    <Database className="w-4 h-4" /> Cloud Backup
                </button>
            </div>

            {/* Backup Status */}
            {backupStatus && backupStatus.status === 'success' && (
                <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="glass-card p-4 border-emerald-500/20 bg-emerald-500/[0.03]">
                    <div className="flex items-center gap-3">
                        <Download className="w-5 h-5 text-emerald-400" />
                        <div>
                            <p className="text-sm text-emerald-300 font-medium">Backup Created Successfully</p>
                            <p className="text-xs text-white/40">ID: {backupStatus.backup_id} • {backupStatus.size_kb} KB • {backupStatus.timestamp}</p>
                        </div>
                    </div>
                </motion.div>
            )}

            {/* Filter */}
            <div className="glass-card p-4">
                <select value={selectedDriver} onChange={e => filterLogs(e.target.value)} className="input-field text-sm">
                    <option value="">All Drivers</option>
                    {drivers.map(d => <option key={d.id} value={d.id}>{d.name} ({d.id})</option>)}
                </select>
            </div>

            {/* Logs Table */}
            <div className="glass-card overflow-hidden">
                <div className="overflow-x-auto">
                    <table className="w-full text-sm">
                        <thead>
                            <tr className="border-b border-white/[0.04]">
                                <th className="text-left p-4 text-xs text-white/40 uppercase tracking-wider font-medium">Timestamp</th>
                                <th className="text-left p-4 text-xs text-white/40 uppercase tracking-wider font-medium">Driver</th>
                                <th className="text-left p-4 text-xs text-white/40 uppercase tracking-wider font-medium">Action</th>
                                <th className="text-left p-4 text-xs text-white/40 uppercase tracking-wider font-medium">Delivery</th>
                                <th className="text-left p-4 text-xs text-white/40 uppercase tracking-wider font-medium">Details</th>
                            </tr>
                        </thead>
                        <tbody>
                            {logs.length === 0 && (
                                <tr><td colSpan={5} className="p-8 text-center text-white/20">No logs recorded yet. Assign and dispatch deliveries to generate logs.</td></tr>
                            )}
                            {logs.map((log, idx) => (
                                <motion.tr
                                    key={idx}
                                    initial={{ opacity: 0 }}
                                    animate={{ opacity: 1 }}
                                    transition={{ delay: idx * 0.02 }}
                                    className="border-b border-white/[0.03] hover:bg-white/[0.02] transition-colors"
                                >
                                    <td className="p-4 text-white/50 font-mono text-xs">{log.timestamp}</td>
                                    <td className="p-4">
                                        <div className="flex items-center gap-2">
                                            <User className="w-3.5 h-3.5 text-violet-400" />
                                            <span className="text-white/70">{log.driver_name}</span>
                                        </div>
                                    </td>
                                    <td className="p-4">
                                        <span className={`px-2 py-0.5 rounded text-xs font-bold ${log.action === 'DELIVERED' ? 'bg-emerald-500/15 text-emerald-300' :
                                                log.action === 'DISPATCHED' ? 'bg-violet-500/15 text-violet-300' :
                                                    'bg-blue-500/15 text-blue-300'
                                            }`}>{log.action}</span>
                                    </td>
                                    <td className="p-4 text-white/60 font-mono">{log.delivery_id}</td>
                                    <td className="p-4 text-white/40">{log.details}</td>
                                </motion.tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    )
}

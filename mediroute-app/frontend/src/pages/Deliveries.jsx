import { useState, useEffect, useMemo } from 'react'
import { motion } from 'framer-motion'
import { Package, Search, Filter, MapPin, Clock, Thermometer, ArrowUpDown } from 'lucide-react'
import { api } from '../api'

export default function Deliveries() {
    const [deliveries, setDeliveries] = useState([])
    const [loading, setLoading] = useState(true)
    const [search, setSearch] = useState('')
    const [filterPriority, setFilterPriority] = useState('ALL')
    const [filterColdChain, setFilterColdChain] = useState('ALL')
    const [sortBy, setSortBy] = useState('priority')
    const [sortDir, setSortDir] = useState('desc')

    useEffect(() => {
        api.getDeliveries().then(data => {
            setDeliveries(data)
            setLoading(false)
        }).catch(() => setLoading(false))
    }, [])

    const filtered = useMemo(() => {
        let result = [...deliveries]

        // Search
        if (search) {
            const q = search.toLowerCase()
            result = result.filter(d => d.name.toLowerCase().includes(q) || d.id.toLowerCase().includes(q))
        }

        // Priority filter
        if (filterPriority !== 'ALL') {
            result = result.filter(d => d.priority === filterPriority)
        }

        // Cold chain filter
        if (filterColdChain !== 'ALL') {
            result = result.filter(d => d.cold_chain === filterColdChain)
        }

        // Sort
        result.sort((a, b) => {
            let cmp = 0
            if (sortBy === 'priority') {
                const order = { URGENT: 3, MEDIUM: 2, LOW: 1 }
                cmp = (order[a.priority] || 0) - (order[b.priority] || 0)
            } else if (sortBy === 'name') {
                cmp = a.name.localeCompare(b.name)
            } else if (sortBy === 'weight') {
                cmp = a.demand_kg - b.demand_kg
            } else if (sortBy === 'time') {
                cmp = a.time_window_open.localeCompare(b.time_window_open)
            }
            return sortDir === 'desc' ? -cmp : cmp
        })

        return result
    }, [deliveries, search, filterPriority, filterColdChain, sortBy, sortDir])

    const toggleSort = (field) => {
        if (sortBy === field) {
            setSortDir(d => d === 'asc' ? 'desc' : 'asc')
        } else {
            setSortBy(field)
            setSortDir('desc')
        }
    }

    if (loading) {
        return (
            <div className="flex items-center justify-center h-96">
                <div className="w-8 h-8 border-2 border-primary-500/30 border-t-primary-500 rounded-full animate-spin" />
            </div>
        )
    }

    return (
        <div className="space-y-6">
            <div>
                <h1 className="text-3xl font-bold text-white">Deliveries</h1>
                <p className="text-white/50 mt-1">{deliveries.length} delivery points scheduled for today</p>
            </div>

            {/* Filters */}
            <div className="glass-card p-4">
                <div className="flex flex-col md:flex-row gap-3">
                    {/* Search */}
                    <div className="relative flex-1">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-white/30" />
                        <input
                            type="text"
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                            placeholder="Search deliveries..."
                            className="input-field pl-10 py-2.5 text-sm"
                        />
                    </div>

                    {/* Priority Filter */}
                    <select
                        value={filterPriority}
                        onChange={(e) => setFilterPriority(e.target.value)}
                        className="input-field py-2.5 text-sm w-auto"
                    >
                        <option value="ALL">All Priorities</option>
                        <option value="URGENT">Urgent</option>
                        <option value="MEDIUM">Medium</option>
                        <option value="LOW">Low</option>
                    </select>

                    {/* Cold Chain Filter */}
                    <select
                        value={filterColdChain}
                        onChange={(e) => setFilterColdChain(e.target.value)}
                        className="input-field py-2.5 text-sm w-auto"
                    >
                        <option value="ALL">All Cold Chain</option>
                        <option value="COOL">Refrigerated</option>
                        <option value="FROZEN">Frozen</option>
                        <option value="NONE">Ambient</option>
                    </select>
                </div>
            </div>

            {/* Sort Controls */}
            <div className="flex gap-2 text-xs">
                <span className="text-white/40 py-1.5">Sort by:</span>
                {[
                    { key: 'priority', label: 'Priority' },
                    { key: 'name', label: 'Name' },
                    { key: 'weight', label: 'Weight' },
                    { key: 'time', label: 'Time Window' },
                ].map(({ key, label }) => (
                    <button
                        key={key}
                        onClick={() => toggleSort(key)}
                        className={`flex items-center gap-1 px-3 py-1.5 rounded-lg transition-all ${sortBy === key ? 'bg-primary-500/20 text-primary-300' : 'text-white/50 hover:text-white/80 bg-white/5'
                            }`}
                    >
                        {label}
                        {sortBy === key && <ArrowUpDown className="w-3 h-3" />}
                    </button>
                ))}
            </div>

            {/* Delivery Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {filtered.map((delivery, idx) => (
                    <motion.div
                        key={delivery.id}
                        initial={{ opacity: 0, y: 15 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: idx * 0.03 }}
                        className="glass-card-hover p-5"
                    >
                        <div className="flex items-start justify-between mb-3">
                            <div className="flex items-center gap-2">
                                <div className="w-9 h-9 rounded-lg bg-primary-500/20 flex items-center justify-center">
                                    <Package className="w-4 h-4 text-primary-400" />
                                </div>
                                <div>
                                    <h4 className="font-semibold text-white text-sm">{delivery.name}</h4>
                                    <p className="text-xs text-white/40">{delivery.id}</p>
                                </div>
                            </div>
                            <span className={
                                delivery.priority === 'URGENT' ? 'badge-urgent' :
                                    delivery.priority === 'MEDIUM' ? 'badge-medium' : 'badge-low'
                            }>
                                {delivery.priority}
                            </span>
                        </div>

                        <div className="space-y-2 text-sm">
                            <div className="flex items-center gap-2 text-white/60">
                                <Clock className="w-3.5 h-3.5 text-white/30" />
                                <span>{delivery.time_window_open} — {delivery.time_window_close}</span>
                            </div>
                            <div className="flex items-center gap-2 text-white/60">
                                <MapPin className="w-3.5 h-3.5 text-white/30" />
                                <span className="font-mono text-xs">{delivery.location.lat.toFixed(4)}, {delivery.location.lon.toFixed(4)}</span>
                            </div>
                            {delivery.cold_chain !== 'NONE' && (
                                <div className="flex items-center gap-2 text-blue-300">
                                    <Thermometer className="w-3.5 h-3.5" />
                                    <span className="text-xs">{delivery.cold_chain === 'COOL' ? 'Refrigerated (+2°C to +8°C)' : 'Frozen (-18°C to -25°C)'}</span>
                                </div>
                            )}
                        </div>

                        <div className="mt-3 pt-3 border-t border-white/5 flex justify-between text-xs text-white/40">
                            <span>{delivery.demand_kg} kg • {delivery.demand_liters} L</span>
                            <span>Service: {delivery.service_time} min</span>
                        </div>
                    </motion.div>
                ))}
            </div>

            {filtered.length === 0 && (
                <div className="text-center py-16 text-white/40">
                    <Package className="w-12 h-12 mx-auto mb-3 opacity-30" />
                    <p>No deliveries match your filters</p>
                </div>
            )}
        </div>
    )
}

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Play, Zap, Clock, TrendingDown, Leaf, CheckCircle, AlertTriangle, Route as RouteIcon } from 'lucide-react'
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, RadarChart, PolarGrid, PolarAngleAxis, Radar } from 'recharts'
import { api } from '../api'

export default function Optimizer() {
    const [result, setResult] = useState(null)
    const [loading, setLoading] = useState(false)
    const [mode, setMode] = useState('both')
    const [activeTab, setActiveTab] = useState('comparison')

    const runOptimization = async () => {
        setLoading(true)
        try {
            const data = await api.optimize(mode)
            setResult(data)
        } catch (err) {
            console.error(err)
        } finally {
            setLoading(false)
        }
    }

    const comparisonData = result?.naive && result?.advanced ? [
        { metric: 'Distance (km)', Naive: result.naive.total_distance, Advanced: result.advanced.total_distance },
        { metric: 'Cost (€)', Naive: result.naive.total_cost, Advanced: result.advanced.total_cost },
        { metric: 'CO₂ (kg)', Naive: result.naive.total_co2 / 1000, Advanced: result.advanced.total_co2 / 1000 },
    ] : []

    const radarData = result?.advanced ? [
        { subject: 'On-Time', value: result.advanced.on_time_rate * 100 },
        { subject: 'Cost Efficiency', value: Math.max(0, 100 - result.advanced.total_cost) },
        { subject: 'Eco Score', value: result.improvement_co2_pct ? Math.min(100, result.improvement_co2_pct * 3) : 50 },
        { subject: 'Route Balance', value: 85 },
        { subject: 'Fleet Usage', value: (result.advanced.num_vehicles_used / 4) * 100 },
    ] : []

    return (
        <div className="space-y-8">
            {/* Header */}
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-3xl font-bold text-white">Route Optimizer</h1>
                    <p className="text-white/50 mt-1">Run the optimization engine to find optimal delivery routes</p>
                </div>
            </div>

            {/* Controls */}
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="glass-card p-6">
                <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4">
                    <div className="flex-1">
                        <label className="block text-sm font-medium text-white/70 mb-2">Solver Mode</label>
                        <div className="flex gap-2">
                            {[
                                { value: 'naive', label: 'Naive Only', icon: Clock },
                                { value: 'advanced', label: 'Advanced Only', icon: Zap },
                                { value: 'both', label: 'Compare Both', icon: TrendingDown },
                            ].map(({ value, label, icon: Icon }) => (
                                <button
                                    key={value}
                                    onClick={() => setMode(value)}
                                    className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-medium transition-all duration-200 ${mode === value
                                            ? 'bg-primary-500/20 text-primary-300 border border-primary-500/30'
                                            : 'bg-white/5 text-white/60 border border-white/10 hover:bg-white/10'
                                        }`}
                                >
                                    <Icon className="w-4 h-4" />
                                    {label}
                                </button>
                            ))}
                        </div>
                    </div>
                    <button
                        onClick={runOptimization}
                        disabled={loading}
                        className="btn-primary flex items-center gap-2 mt-4 sm:mt-6"
                    >
                        {loading ? (
                            <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                        ) : (
                            <Play className="w-5 h-5" />
                        )}
                        {loading ? 'Optimizing...' : 'Run Optimization'}
                    </button>
                </div>
            </motion.div>

            {/* Results */}
            <AnimatePresence>
                {result && (
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0 }}
                        className="space-y-6"
                    >
                        {/* Improvement Banner */}
                        {result.improvement_distance_pct && (
                            <div className="glass-card p-6 border-accent-500/20 bg-accent-500/5">
                                <div className="flex items-center gap-4">
                                    <div className="w-12 h-12 rounded-xl bg-accent-500/20 flex items-center justify-center">
                                        <TrendingDown className="w-6 h-6 text-accent-400" />
                                    </div>
                                    <div className="flex-1">
                                        <h3 className="text-lg font-semibold text-white">Optimization Results</h3>
                                        <p className="text-white/60 text-sm">Advanced solver outperforms naive baseline</p>
                                    </div>
                                    <div className="flex gap-6">
                                        <div className="text-center">
                                            <p className="text-2xl font-bold text-accent-400">-{result.improvement_distance_pct}%</p>
                                            <p className="text-xs text-white/40">Distance</p>
                                        </div>
                                        <div className="text-center">
                                            <p className="text-2xl font-bold text-primary-400">-{result.improvement_cost_pct}%</p>
                                            <p className="text-xs text-white/40">Cost</p>
                                        </div>
                                        <div className="text-center">
                                            <p className="text-2xl font-bold text-emerald-400">-{result.improvement_co2_pct}%</p>
                                            <p className="text-xs text-white/40">CO₂</p>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        )}

                        {/* Solve Times */}
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            {result.solve_time_naive_ms != null && (
                                <div className="glass-card p-4 flex items-center gap-3">
                                    <Clock className="w-5 h-5 text-amber-400" />
                                    <span className="text-white/70 text-sm">Naive solve time:</span>
                                    <span className="text-white font-mono font-semibold">{result.solve_time_naive_ms} ms</span>
                                </div>
                            )}
                            {result.solve_time_advanced_ms != null && (
                                <div className="glass-card p-4 flex items-center gap-3">
                                    <Zap className="w-5 h-5 text-primary-400" />
                                    <span className="text-white/70 text-sm">Advanced solve time:</span>
                                    <span className="text-white font-mono font-semibold">{result.solve_time_advanced_ms} ms</span>
                                </div>
                            )}
                        </div>

                        {/* Tabs */}
                        <div className="flex gap-2 border-b border-white/10 pb-0">
                            {['comparison', 'routes', 'details'].map(tab => (
                                <button
                                    key={tab}
                                    onClick={() => setActiveTab(tab)}
                                    className={`px-4 py-2.5 text-sm font-medium rounded-t-xl transition-all ${activeTab === tab
                                            ? 'bg-white/10 text-white border-b-2 border-primary-500'
                                            : 'text-white/50 hover:text-white/80'
                                        }`}
                                >
                                    {tab.charAt(0).toUpperCase() + tab.slice(1)}
                                </button>
                            ))}
                        </div>

                        {/* Tab Content */}
                        {activeTab === 'comparison' && comparisonData.length > 0 && (
                            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                                <div className="glass-card p-6">
                                    <h3 className="text-lg font-semibold text-white mb-4">Performance Comparison</h3>
                                    <div className="h-64">
                                        <ResponsiveContainer width="100%" height="100%">
                                            <BarChart data={comparisonData} barGap={8}>
                                                <XAxis dataKey="metric" tick={{ fill: '#94a3b8', fontSize: 12 }} />
                                                <YAxis tick={{ fill: '#94a3b8', fontSize: 12 }} />
                                                <Tooltip
                                                    contentStyle={{ background: '#1e293b', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '12px' }}
                                                    labelStyle={{ color: '#fff' }}
                                                />
                                                <Bar dataKey="Naive" fill="#f59e0b" radius={[6, 6, 0, 0]} />
                                                <Bar dataKey="Advanced" fill="#6366f1" radius={[6, 6, 0, 0]} />
                                            </BarChart>
                                        </ResponsiveContainer>
                                    </div>
                                </div>
                                <div className="glass-card p-6">
                                    <h3 className="text-lg font-semibold text-white mb-4">Solution Quality Radar</h3>
                                    <div className="h-64">
                                        <ResponsiveContainer width="100%" height="100%">
                                            <RadarChart data={radarData}>
                                                <PolarGrid stroke="rgba(255,255,255,0.1)" />
                                                <PolarAngleAxis dataKey="subject" tick={{ fill: '#94a3b8', fontSize: 11 }} />
                                                <Radar dataKey="value" stroke="#6366f1" fill="#6366f1" fillOpacity={0.3} />
                                            </RadarChart>
                                        </ResponsiveContainer>
                                    </div>
                                </div>
                            </div>
                        )}

                        {activeTab === 'routes' && (
                            <div className="space-y-4">
                                {(result.advanced || result.naive)?.routes.map((route, idx) => (
                                    <motion.div
                                        key={idx}
                                        initial={{ opacity: 0, x: -20 }}
                                        animate={{ opacity: 1, x: 0 }}
                                        transition={{ delay: idx * 0.1 }}
                                        className="glass-card p-5"
                                    >
                                        <div className="flex items-center justify-between mb-4">
                                            <div className="flex items-center gap-3">
                                                <div className="w-10 h-10 rounded-xl bg-primary-500/20 flex items-center justify-center">
                                                    <RouteIcon className="w-5 h-5 text-primary-400" />
                                                </div>
                                                <div>
                                                    <h4 className="font-semibold text-white">Route {idx + 1}</h4>
                                                    <p className="text-xs text-white/50">{route.vehicle_name} • {route.driver_name}</p>
                                                </div>
                                            </div>
                                            <div className="flex items-center gap-4 text-sm">
                                                <span className="text-white/60">{route.total_distance} km</span>
                                                <span className="text-white/60">€{route.total_cost}</span>
                                                {route.feasible ? (
                                                    <span className="badge-low flex items-center gap-1"><CheckCircle className="w-3 h-3" /> Feasible</span>
                                                ) : (
                                                    <span className="badge-urgent flex items-center gap-1"><AlertTriangle className="w-3 h-3" /> Violations</span>
                                                )}
                                            </div>
                                        </div>
                                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-2">
                                            {route.stops.map((stop, sIdx) => (
                                                <div key={sIdx} className="flex items-center gap-2 p-2 bg-white/5 rounded-lg">
                                                    <span className="w-6 h-6 rounded-full bg-primary-500/20 text-primary-300 text-xs flex items-center justify-center font-mono">
                                                        {sIdx + 1}
                                                    </span>
                                                    <div className="flex-1 min-w-0">
                                                        <p className="text-sm text-white/80 truncate">{stop.delivery_name}</p>
                                                        <p className="text-xs text-white/40">{stop.arrival_time} → {stop.departure_time}</p>
                                                    </div>
                                                    <span className={`text-xs ${stop.lateness > 0 ? 'text-red-400' : 'text-accent-400'}`}>
                                                        {stop.lateness > 0 ? `+${stop.lateness}m` : '✓'}
                                                    </span>
                                                </div>
                                            ))}
                                        </div>
                                    </motion.div>
                                ))}
                            </div>
                        )}

                        {activeTab === 'details' && (
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                {result.naive && (
                                    <div className="glass-card p-6">
                                        <h3 className="text-lg font-semibold text-amber-400 mb-4">Naive Solution</h3>
                                        <div className="space-y-3 text-sm">
                                            <div className="flex justify-between"><span className="text-white/60">Distance</span><span className="text-white font-mono">{result.naive.total_distance} km</span></div>
                                            <div className="flex justify-between"><span className="text-white/60">Cost</span><span className="text-white font-mono">€{result.naive.total_cost}</span></div>
                                            <div className="flex justify-between"><span className="text-white/60">CO₂</span><span className="text-white font-mono">{(result.naive.total_co2 / 1000).toFixed(1)} kg</span></div>
                                            <div className="flex justify-between"><span className="text-white/60">On-time rate</span><span className="text-white font-mono">{(result.naive.on_time_rate * 100).toFixed(0)}%</span></div>
                                            <div className="flex justify-between"><span className="text-white/60">Late deliveries</span><span className="text-red-400 font-mono">{result.naive.late_count}</span></div>
                                            <div className="flex justify-between"><span className="text-white/60">Vehicles used</span><span className="text-white font-mono">{result.naive.num_vehicles_used}</span></div>
                                        </div>
                                    </div>
                                )}
                                {result.advanced && (
                                    <div className="glass-card p-6 border-primary-500/20">
                                        <h3 className="text-lg font-semibold text-primary-400 mb-4">Advanced Solution (GA + 2-opt)</h3>
                                        <div className="space-y-3 text-sm">
                                            <div className="flex justify-between"><span className="text-white/60">Distance</span><span className="text-white font-mono">{result.advanced.total_distance} km</span></div>
                                            <div className="flex justify-between"><span className="text-white/60">Cost</span><span className="text-white font-mono">€{result.advanced.total_cost}</span></div>
                                            <div className="flex justify-between"><span className="text-white/60">CO₂</span><span className="text-white font-mono">{(result.advanced.total_co2 / 1000).toFixed(1)} kg</span></div>
                                            <div className="flex justify-between"><span className="text-white/60">On-time rate</span><span className="text-accent-400 font-mono">{(result.advanced.on_time_rate * 100).toFixed(0)}%</span></div>
                                            <div className="flex justify-between"><span className="text-white/60">Late deliveries</span><span className="text-accent-400 font-mono">{result.advanced.late_count}</span></div>
                                            <div className="flex justify-between"><span className="text-white/60">Vehicles used</span><span className="text-white font-mono">{result.advanced.num_vehicles_used}</span></div>
                                        </div>
                                    </div>
                                )}
                            </div>
                        )}
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    )
}

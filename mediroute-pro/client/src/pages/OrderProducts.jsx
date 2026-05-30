import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { ShoppingCart, Plus, Minus, Send, Package, Check } from 'lucide-react'
import { api } from '../services/api'

export default function OrderProducts() {
    const [inventory, setInventory] = useState([])
    const [cart, setCart] = useState({})
    const [submitted, setSubmitted] = useState(false)
    const [loading, setLoading] = useState(true)

    useEffect(() => { api.inventory().then(i => { setInventory(i); setLoading(false) }) }, [])

    const addToCart = (item) => {
        setCart(prev => ({ ...prev, [item.id]: { name: item.name, qty: (prev[item.id]?.qty || 0) + 1 } }))
    }

    const removeFromCart = (id) => {
        setCart(prev => {
            const updated = { ...prev }
            if (updated[id]?.qty > 1) updated[id].qty -= 1
            else delete updated[id]
            return updated
        })
    }

    const setQty = (id, name, qty) => {
        if (qty <= 0) { setCart(prev => { const u = { ...prev }; delete u[id]; return u }); return }
        setCart(prev => ({ ...prev, [id]: { name, qty } }))
    }

    const cartItems = Object.entries(cart)
    const totalItems = cartItems.reduce((sum, [, v]) => sum + v.qty, 0)

    const submitOrder = async () => {
        if (cartItems.length === 0) return
        const items = cartItems.map(([, v]) => ({ name: v.name, qty: v.qty }))
        await api.placeOrder(items)
        setCart({})
        setSubmitted(true)
        setTimeout(() => setSubmitted(false), 4000)
    }

    if (loading) return <div className="flex justify-center py-20"><div className="w-8 h-8 border-2 border-violet-500/20 border-t-violet-500 rounded-full animate-spin" /></div>

    return (
        <div className="space-y-6">
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="heading text-xl text-white">Order Products</h1>
                    <p className="text-white/30 text-sm mt-1">Select medical supplies to request delivery</p>
                </div>
                {totalItems > 0 && (
                    <div className="flex items-center gap-3">
                        <span className="text-xs text-white/40">{totalItems} items in cart</span>
                        <button onClick={submitOrder} className="btn flex items-center gap-2">
                            <Send className="w-4 h-4" /> Submit Order
                        </button>
                    </div>
                )}
            </div>

            {/* Success message */}
            {submitted && (
                <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} className="glass p-4 border-emerald-500/20 bg-emerald-500/[0.03] flex items-center gap-3">
                    <Check className="w-5 h-5 text-emerald-400" />
                    <p className="text-sm text-emerald-300">Order submitted successfully! Awaiting admin approval.</p>
                </motion.div>
            )}

            {/* Cart Summary */}
            {cartItems.length > 0 && (
                <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="glass p-5">
                    <h3 className="text-xs text-white/40 uppercase tracking-wider font-medium mb-3 flex items-center gap-2">
                        <ShoppingCart className="w-4 h-4 text-violet-400" /> Your Cart
                    </h3>
                    <div className="space-y-2">
                        {cartItems.map(([id, item]) => (
                            <div key={id} className="flex items-center justify-between p-2 bg-white/[0.02] rounded-lg">
                                <span className="text-sm text-white/70">{item.name}</span>
                                <div className="flex items-center gap-2">
                                    <button onClick={() => removeFromCart(id)} className="w-6 h-6 rounded bg-white/5 flex items-center justify-center hover:bg-red-500/20 transition-all">
                                        <Minus className="w-3 h-3 text-white/50" />
                                    </button>
                                    <input type="number" value={item.qty} onChange={e => setQty(id, item.name, parseInt(e.target.value) || 0)}
                                        className="w-14 text-center bg-white/[0.03] border border-white/[0.08] rounded text-sm text-white py-1" />
                                    <button onClick={() => addToCart({ id, name: item.name })} className="w-6 h-6 rounded bg-white/5 flex items-center justify-center hover:bg-violet-500/20 transition-all">
                                        <Plus className="w-3 h-3 text-white/50" />
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>
                </motion.div>
            )}

            {/* Product Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3">
                {inventory.map((item, i) => {
                    const inCart = cart[item.id]?.qty || 0
                    return (
                        <motion.div key={item.id} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.02 }}
                            className={`glass-hover p-4 ${inCart > 0 ? 'border-violet-500/20' : ''}`}>
                            <div className="flex items-start justify-between mb-2">
                                <span className="text-[10px] text-white/20 font-mono">{item.id}</span>
                                <span className={`px-2 py-0.5 rounded text-[9px] font-bold ${item.demand === 'Too Frequent' ? 'bg-red-500/10 text-red-300' :
                                        item.demand === 'Moderate' ? 'bg-amber-500/10 text-amber-300' :
                                            'bg-emerald-500/10 text-emerald-300'
                                    }`}>{item.demand}</span>
                            </div>
                            <h4 className="text-sm font-semibold text-white mb-1">{item.name}</h4>
                            <p className="text-[10px] text-white/30 mb-3">Available: {item.quantity.toLocaleString()} {item.unit}</p>
                            <div className="flex items-center justify-between">
                                {inCart > 0 ? (
                                    <span className="text-xs text-violet-300 font-medium">{inCart} in cart</span>
                                ) : (
                                    <span className="text-xs text-white/20">Not in cart</span>
                                )}
                                <button onClick={() => addToCart(item)} className="flex items-center gap-1.5 px-3 py-1.5 bg-violet-500/10 border border-violet-500/20 rounded-lg text-xs text-violet-300 hover:bg-violet-500/20 transition-all">
                                    <Plus className="w-3 h-3" /> Add
                                </button>
                            </div>
                        </motion.div>
                    )
                })}
            </div>
        </div>
    )
}

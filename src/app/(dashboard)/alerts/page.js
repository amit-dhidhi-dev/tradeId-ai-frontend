'use client'
import React from 'react'
import { motion } from 'framer-motion'
import {
    Bell,
    Plus,
    Trash2,
    Search,
    ToggleRight,
    ToggleLeft,
    ChevronRight,
    ShieldAlert,
    Settings2,
    Filter,
    Zap,
    Activity,
    Target,
    Cpu
} from 'lucide-react'
import { cn } from '@/lib/utils'

const ALERTS = [
    { id: '1', symbol: 'RELIANCE', type: 'Price Crossing', threshold: '2860.00', active: true, market: 'NSE' },
    { id: '2', symbol: 'TCS', type: 'TICS Score Spike', threshold: 'Above 85', active: true, market: 'NSE' },
    { id: '3', symbol: 'BTC-USD', type: 'Price Drop', threshold: 'Below 52000', active: false, market: 'Binance' },
]

export default function AlertsPage() {
    return (
        <div className="space-y-10 pb-12 font-display">
            {/* Header Section */}
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8">
                <div>
                    <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-tradeiq-primary/10 border border-tradeiq-primary/20 mb-4">
                        <Bell size={14} className="text-tradeiq-primary" />
                        <span className="text-[10px] font-black text-tradeiq-primary uppercase tracking-widest">Real-time Triggers</span>
                    </div>
                    <h1 className="text-4xl md:text-5xl font-black text-white tracking-tight">
                        Tactical <span className="text-tradeiq-primary">Alert Matrix</span>
                    </h1>
                    <p className="text-tradeiq-text-dim text-sm mt-3 max-w-xl">
                        Design and manage cognitive intelligence hooks for price action and neural sentiment spikes.
                    </p>
                </div>

                <div className="flex items-center gap-3">
                    <button className="flex items-center gap-2 px-6 py-3 bg-tradeiq-primary text-tradeiq-base rounded-xl font-black uppercase tracking-widest text-[11px] shadow-glow-primary hover:scale-105 active:scale-95 transition-all italic">
                        <Plus size={18} /> Initialize New Hook
                    </button>
                </div>
            </div>

            {/* Matrix Status & Filters */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
                <div className="lg:col-span-8 p-4 glass rounded-[24px] border border-white/5 flex flex-col md:flex-row items-center gap-4">
                    <div className="relative flex-1 w-full group">
                        <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-tradeiq-text-dim group-focus-within:text-tradeiq-primary transition-colors" size={16} />
                        <input 
                            type="text" 
                            placeholder="SEARCH ACTIVE HOOKS..."
                            className="w-full bg-white/5 border border-white/10 rounded-xl py-3 pl-12 pr-4 text-[10px] font-black tracking-widest text-white focus:outline-none focus:border-tradeiq-primary/40 transition-all placeholder:text-tradeiq-text-dim/40 uppercase"
                        />
                    </div>
                    <div className="flex items-center gap-3 px-4 h-12 glass bg-white/5 rounded-xl border border-white/5 cursor-pointer hover:border-tradeiq-primary/30 transition-all">
                        <Filter size={16} className="text-tradeiq-text-dim" />
                        <span className="text-[10px] font-black text-tradeiq-text-dim uppercase tracking-widest">Toggle Filters</span>
                    </div>
                </div>

                <div className="lg:col-span-4 p-6 glass rounded-[24px] border border-white/5 flex items-center justify-between">
                    <div className="flex items-center gap-4">
                        <div className="w-10 h-10 glass bg-white/5 rounded-xl flex items-center justify-center border-white/10">
                            <Activity size={20} className="text-tradeiq-primary shadow-glow-primary" />
                        </div>
                        <div>
                            <p className="text-[10px] font-black text-tradeiq-text-dim uppercase tracking-widest">Active Threads</p>
                            <p className="text-xl font-black text-white italic">12 / 20 <span className="text-[9px] font-black text-tradeiq-bull">SECURE</span></p>
                        </div>
                    </div>
                    <button className="p-3 glass bg-white/5 rounded-xl border border-white/10 text-tradeiq-text-dim hover:text-tradeiq-primary transition-all">
                        <Settings2 size={18} />
                    </button>
                </div>
            </div>

            {/* Neural Alert Matrix (Grid) */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {ALERTS.map((alert, i) => (
                    <motion.div
                        key={alert.id}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: i * 0.1 }}
                        className={cn(
                            "glass p-8 rounded-[32px] border group relative overflow-hidden transition-all duration-500",
                            alert.active ? "border-white/10 shadow-glow-primary/5 hover:border-tradeiq-primary/40" : "border-white/5 opacity-40grayscale pointer-events-none"
                        )}
                    >
                        {/* Status Ornament */}
                        <div className={cn(
                            "absolute top-0 right-0 w-32 h-32 blur-[60px] opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none",
                            alert.active ? "bg-tradeiq-primary/10" : "bg-white/5"
                        )} />

                        <div className="flex justify-between items-start mb-8 relative z-10">
                            <div className="flex items-center gap-4">
                                <div className={cn(
                                    "w-12 h-12 glass rounded-2xl flex items-center justify-center border shadow-2xl transition-all duration-500",
                                    alert.active ? "bg-tradeiq-primary/10 border-tradeiq-primary/20 text-tradeiq-primary shadow-glow-primary" : "bg-white/5 border-white/5 text-tradeiq-text-dim"
                                )}>
                                    <Zap size={22} className={alert.active ? "animate-pulse" : ""} />
                                </div>
                                <div className="flex flex-col">
                                    <h3 className="text-xl font-black text-white italic tracking-tighter uppercase leading-none">{alert.symbol}</h3>
                                    <span className="text-[9px] font-black text-tradeiq-text-dim uppercase tracking-[3px] mt-1">{alert.market} CORE</span>
                                </div>
                            </div>
                            <button className={cn(
                                "transition-all duration-500 hover:scale-110 active:scale-95",
                                alert.active ? "text-tradeiq-primary" : "text-white/5"
                            )}>
                                {alert.active ? <ToggleRight size={32} /> : <ToggleLeft size={32} />}
                            </button>
                        </div>

                        <div className="glass bg-white/[0.02] border border-white/5 rounded-2xl p-6 mb-8 relative z-10">
                            <p className="text-[9px] font-black text-tradeiq-text-dim uppercase tracking-[3px] mb-2 italic">{alert.type}</p>
                            <div className="flex items-center justify-between">
                                <span className="text-lg font-black text-white italic font-display tracking-tight">{alert.threshold}</span>
                                <div className="flex gap-2">
                                    {['PUSH', 'TERMINAL'].map(c => (
                                        <span key={c} className="text-[8px] font-black border border-white/10 px-2 py-1 rounded-lg text-tradeiq-text-dim uppercase tracking-widest group-hover:border-tradeiq-primary/30 group-hover:text-tradeiq-primary transition-colors">{c}</span>
                                    ))}
                                </div>
                            </div>
                        </div>

                        <div className="flex justify-between items-center relative z-10 opacity-0 group-hover:opacity-100 transition-all duration-500 translate-y-2 group-hover:translate-y-0">
                            <button className="flex items-center gap-2 text-[9px] font-black text-tradeiq-primary uppercase tracking-[2px] italic hover:text-white transition-colors">
                                <ShieldAlert size={14} /> Intelligence Log
                            </button>
                            <div className="flex gap-2">
                                <button className="p-2.5 glass bg-white/5 rounded-xl border border-white/5 text-tradeiq-text-dim hover:text-tradeiq-primary transition-all">
                                    <Settings2 size={16} />
                                </button>
                                <button className="p-2.5 glass bg-white/5 rounded-xl border border-white/5 text-tradeiq-text-dim hover:text-tradeiq-bear transition-all">
                                    <Trash2 size={16} />
                                </button>
                            </div>
                        </div>
                    </motion.div>
                ))}

                {/* Create Intelligence Hook Card */}
                <motion.div 
                    whileHover={{ scale: 1.02 }}
                    className="glass border border-dashed border-white/10 rounded-[32px] p-8 flex flex-col items-center justify-center gap-6 group cursor-pointer hover:border-tradeiq-primary/50 transition-all min-h-[300px] relative overflow-hidden"
                >
                    <div className="absolute inset-0 bg-mesh opacity-0 group-hover:opacity-5 transition-opacity pointer-events-none" />
                    <div className="w-16 h-16 glass bg-white/5 rounded-[22px] flex items-center justify-center border border-white/5 text-tradeiq-text-dim group-hover:shadow-glow-primary group-hover:border-tradeiq-primary/50 group-hover:text-tradeiq-primary transition-all duration-500">
                        <Plus size={32} />
                    </div>
                    <div className="text-center">
                        <p className="text-[11px] font-black text-tradeiq-text-dim group-hover:text-tradeiq-primary uppercase tracking-[4px] italic transition-colors">Initialize Neural Hook</p>
                        <p className="text-[9px] font-bold text-white/20 uppercase tracking-[2px] mt-1">Ready for connection</p>
                    </div>
                </motion.div>
            </div>
            
            {/* Background HUD Decals */}
            <div className="flex justify-center gap-24 opacity-5 pointer-events-none pt-12">
                <Target size={40} />
                <Cpu size={40} />
                <Activity size={40} />
            </div>
        </div>
    )
}

'use client'
import React from 'react'
import { motion } from 'framer-motion'
import { 
    Star, 
    TrendingUp, 
    TrendingDown, 
    Search, 
    Filter, 
    Plus, 
    ArrowUpRight, 
    ArrowDownRight,
    BarChart2,
    Activity,
    Eye,
    Zap,
    Cpu,
    Target
} from 'lucide-react'
import { cn } from '@/lib/utils'

const WATCHLIST_STOCKS = [
    { symbol: 'RELIANCE', name: 'Reliance Industries', price: '2,854.20', change: '+1.4%', isUp: true, market: 'NSE', volume: '4.2M' },
    { symbol: 'TCS', name: 'Tata Consultancy Services', price: '3,912.45', change: '-0.3%', isUp: false, market: 'NSE', volume: '1.8M' },
    { symbol: 'HDFCBANK', name: 'HDFC Bank Ltd.', price: '1,452.10', change: '+0.8%', isUp: true, market: 'NSE', volume: '8.4M' },
    { symbol: 'INFY', name: 'Infosys Limited', price: '1,624.90', change: '+2.1%', isUp: true, market: 'NSE', volume: '3.1M' },
    { symbol: 'BTC-USD', name: 'Bitcoin / US Dollar', price: '64,231.50', change: '-1.2%', isUp: false, market: 'Crypto', volume: '24B' },
    { symbol: 'NVDA', name: 'NVIDIA Corporation', price: '875.20', change: '+4.5%', isUp: true, market: 'Nasdaq', volume: '42M' },
]

export default function WatchlistPage() {
    return (
        <div className="space-y-10 pb-12 font-display">
            {/* HUD Header Section */}
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8">
                <div className="relative">
                    <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-tradeiq-primary/10 border border-tradeiq-primary/20 mb-4">
                        <Star size={14} className="text-tradeiq-primary" />
                        <span className="text-[10px] font-black text-tradeiq-primary uppercase tracking-widest">Neural Monitoring Grid</span>
                    </div>
                    <h1 className="text-4xl md:text-5xl font-black text-white tracking-tight uppercase italic">
                        ASSET <span className="text-tradeiq-primary hud-text-glow">WATCHLIST</span>
                    </h1>
                    <p className="text-tradeiq-text-dim text-sm mt-3 max-w-xl font-medium tracking-wide">
                        Real-time telemetry for curated assets with integrated alpha indicators and neural score-sync.
                    </p>
                </div>

                <div className="flex items-center gap-3">
                    <button className="flex items-center gap-2 px-6 py-3 glass bg-white/5 border border-white/10 rounded-xl text-[11px] font-black text-tradeiq-text-dim hover:text-tradeiq-primary transition-all uppercase tracking-widest italic group">
                        <Filter size={16} className="group-hover:rotate-12 transition-transform" /> Tactical Filters
                    </button>
                    <button className="flex items-center gap-2 px-7 py-3 bg-tradeiq-primary text-tradeiq-base rounded-xl font-black uppercase tracking-[2px] text-[11px] shadow-glow-primary hover:scale-[1.02] active:scale-95 transition-all italic">
                        <Plus size={18} /> Initialize Hook
                    </button>
                </div>
            </div>

            {/* Matrix Status HUD Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {[
                    { label: 'Watchlist Alpha', value: '+12.4%', icon: TrendingUp, color: 'text-tradeiq-bull', glow: 'shadow-glow-bull/10' },
                    { label: 'Signals Active', value: '18', icon: Activity, color: 'text-tradeiq-primary', glow: 'shadow-glow-primary/10' },
                    { label: 'Integrated Intel', value: '64.2', icon: Eye, color: 'text-tradeiq-secondary', glow: 'shadow-glow-primary/10' },
                    { label: 'Neural Precision', value: '78.4%', icon: Cpu, color: 'text-tradeiq-accent', glow: 'shadow-glow-primary/10' }
                ].map((stat, i) => (
                    <div key={i} className={cn("glass p-7 rounded-[28px] border border-white/5 relative overflow-hidden group hover:border-white/20 transition-all", stat.glow)}>
                        <div className="absolute top-0 right-0 w-24 h-24 bg-white/5 rounded-full blur-[40px] opacity-0 group-hover:opacity-100 transition-opacity" />
                        <div className="relative z-10">
                            <div className="flex items-center justify-between mb-4">
                                <p className="text-[10px] font-black text-tradeiq-text-dim uppercase tracking-[3px] italic">{stat.label}</p>
                                <stat.icon size={18} className={stat.color} />
                            </div>
                            <p className={cn("text-3xl font-black font-display italic tracking-tighter", stat.color)}>{stat.value}</p>
                        </div>
                    </div>
                ))}
            </div>

            {/* Operational Scan Bar */}
            <div className="p-4 glass rounded-[24px] border border-white/5 flex flex-col md:flex-row items-center gap-4 bg-white/[0.01]">
                <div className="relative flex-1 w-full group">
                    <Search className="absolute left-5 top-1/2 -translate-y-1/2 text-tradeiq-text-dim group-focus-within:text-tradeiq-primary transition-colors" size={18} />
                    <input 
                        type="text" 
                        placeholder="SCAN_SYMBOLS_FOR_DATA_SYNC..."
                        className="w-full bg-white/5 border border-white/10 rounded-2xl py-4 pl-14 pr-6 text-[11px] font-black tracking-[3px] text-white focus:outline-none focus:border-tradeiq-primary/40 focus:bg-white/[0.08] transition-all placeholder:text-tradeiq-text-dim/30 uppercase"
                    />
                </div>
                <div className="flex items-center gap-2 p-1.5 glass bg-white/5 rounded-[18px] border border-white/10">
                    <button className="px-6 py-2.5 text-[10px] font-black text-tradeiq-base bg-tradeiq-primary rounded-xl uppercase tracking-[2px] shadow-glow-primary italic">Matrix_View</button>
                    <button className="px-6 py-2.5 text-[10px] font-black text-tradeiq-text-dim hover:text-white uppercase tracking-[2px] transition-colors italic">Heat_Grid</button>
                </div>
            </div>

            {/* Neural Tracking Matrix (Table) */}
            <div className="glass rounded-[32px] border border-white/5 overflow-hidden shadow-2xl relative">
                <div className="absolute inset-0 scan-line opacity-5" />
                <div className="overflow-x-auto relative z-10">
                    <table className="w-full text-left">
                        <thead>
                            <tr className="border-b border-white/5 bg-white/[0.03]">
                                <th className="px-8 py-6 text-[10px] font-black text-tradeiq-text-dim uppercase tracking-[3px] italic">Instrument_Node</th>
                                <th className="px-8 py-6 text-[10px] font-black text-tradeiq-text-dim uppercase tracking-[3px] italic">Market_Core</th>
                                <th className="px-8 py-6 text-[10px] font-black text-tradeiq-text-dim uppercase tracking-[3px] italic">Quote_Value</th>
                                <th className="px-8 py-6 text-[10px] font-black text-tradeiq-text-dim uppercase tracking-[3px] italic">Delta_24H</th>
                                <th className="px-8 py-6 text-[10px] font-black text-tradeiq-text-dim uppercase tracking-[3px] italic">Volume_Flow</th>
                                <th className="px-8 py-6 text-[10px] font-black text-tradeiq-text-dim uppercase tracking-[3px] italic text-right">Intel_Hook</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-white/5">
                            {WATCHLIST_STOCKS.map((stock, i) => (
                                <tr key={i} className="group hover:bg-white/[0.03] transition-all duration-300 cursor-pointer">
                                    <td className="px-8 py-6">
                                        <div className="flex items-center gap-4">
                                            <div className="w-12 h-12 glass rounded-2xl flex items-center justify-center font-black text-xs text-tradeiq-primary border border-tradeiq-primary/20 shadow-glow-primary/10 group-hover:scale-110 transition-transform">
                                                {stock.symbol.substring(0, 2)}
                                            </div>
                                            <div>
                                                <p className="text-base font-black text-white italic tracking-tight group-hover:hud-text-glow transition-all">{stock.symbol}</p>
                                                <p className="text-[9px] text-tradeiq-text-dim font-black uppercase tracking-widest mt-0.5 opacity-60">{stock.name}</p>
                                            </div>
                                        </div>
                                    </td>
                                    <td className="px-8 py-6">
                                        <div className="flex items-center gap-2">
                                            <div className="w-1.5 h-1.5 rounded-full bg-tradeiq-primary/40" />
                                            <span className="px-3 py-1 rounded-lg bg-white/5 border border-white/10 text-[9px] font-black text-tradeiq-text-dim uppercase tracking-widest group-hover:border-tradeiq-primary/30 group-hover:text-tradeiq-primary transition-colors">
                                                {stock.market}
                                            </span>
                                        </div>
                                    </td>
                                    <td className="px-8 py-6">
                                        <p className="text-base font-black text-white font-display italic tracking-tight">₹{stock.price}</p>
                                    </td>
                                    <td className="px-8 py-6">
                                        <div className={cn("inline-flex items-center gap-2 px-3 py-1.5 rounded-xl font-black italic border", 
                                            stock.isUp ? "bg-tradeiq-bull/10 text-tradeiq-bull border-tradeiq-bull/20 shadow-glow-bull/5" : "bg-tradeiq-bear/10 text-tradeiq-bear border-tradeiq-bear/20 shadow-glow-bear/5")}>
                                            {stock.isUp ? <ArrowUpRight size={14} /> : <ArrowDownRight size={14} />}
                                            <span className="text-xs">{stock.change}</span>
                                        </div>
                                    </td>
                                    <td className="px-8 py-6 text-sm font-black text-tradeiq-text-main italic opacity-60 font-display">
                                        {stock.volume}
                                    </td>
                                    <td className="px-8 py-6 text-right">
                                        <div className="flex items-center justify-end gap-3">
                                            <button className="p-2.5 glass bg-white/5 rounded-xl border border-white/5 text-tradeiq-text-dim hover:text-tradeiq-primary hover:border-tradeiq-primary/30 transition-all active:scale-90">
                                                <Activity size={16} />
                                            </button>
                                            <button className="p-2.5 glass bg-white/5 rounded-xl border border-white/5 text-tradeiq-text-dim hover:text-tradeiq-primary hover:border-tradeiq-primary/30 transition-all active:scale-90">
                                                <Target size={16} />
                                            </button>
                                        </div>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    )
}

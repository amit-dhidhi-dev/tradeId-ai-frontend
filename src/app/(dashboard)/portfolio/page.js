'use client'
import React from 'react'
import { motion } from 'framer-motion'
import { 
    Briefcase, 
    TrendingUp, 
    PieChart, 
    ArrowUpRight, 
    ArrowDownRight,
    Wallet,
    Layers,
    History,
    ExternalLink,
    Zap,
    Download,
    Cpu,
    Activity,
    Target
} from 'lucide-react'
import { cn } from '@/lib/utils'

const PORTFOLIO_ASSETS = [
    { symbol: 'RELIANCE', allocation: '25%', value: '₹1,42,850', pnl: '+₹12,450', isUp: true, type: 'Equity' },
    { symbol: 'BTC-USD', allocation: '18%', value: '₹1,02,400', pnl: '+₹18,200', isUp: true, type: 'Crypto' },
    { symbol: 'TCS', allocation: '15%', value: '₹85,600', pnl: '-₹2,100', isUp: false, type: 'Equity' },
    { symbol: 'GOLD', allocation: '12%', value: '₹68,400', pnl: '+₹1,200', isUp: true, type: 'Commodity' },
    { symbol: 'NVDA', allocation: '10%', value: '₹57,100', pnl: '+₹8,900', isUp: true, type: 'Equity' },
]

export default function PortfolioPage() {
    return (
        <div className="space-y-12 pb-12 font-display">
            {/* HUD Header Section */}
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8">
                <div className="relative group">
                    <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-tradeiq-primary/10 border border-tradeiq-primary/20 mb-4">
                        <Briefcase size={14} className="text-tradeiq-primary" />
                        <span className="text-[10px] font-black text-tradeiq-primary uppercase tracking-widest">Active Neural Inventory</span>
                    </div>
                    <div className="flex items-center gap-4">
                        <div className="w-2 h-16 bg-gradient-to-b from-tradeiq-secondary to-transparent rounded-full opacity-50" />
                        <div>
                            <h1 className="text-4xl md:text-5xl font-black text-white tracking-tight uppercase italic leading-none">
                                TACTICAL <span className="text-tradeiq-secondary hud-text-glow">PORTFOLIO</span>
                            </h1>
                            <p className="text-tradeiq-text-dim text-[11px] font-black uppercase tracking-[4px] mt-2 opacity-60">Neural Allocation Architecture v4.1</p>
                        </div>
                    </div>
                </div>

                <div className="flex items-center gap-4">
                    <button className="flex items-center gap-2 px-6 py-3.5 glass bg-white/5 border border-white/5 rounded-2xl text-[10px] font-black text-tradeiq-text-dim hover:text-white transition-all uppercase tracking-widest italic hover:border-white/20">
                        <Download size={16} /> EXPORT_INTEL
                    </button>
                    <button className="flex items-center gap-2 px-8 py-3.5 bg-tradeiq-secondary text-tradeiq-base rounded-2xl font-black uppercase tracking-[2px] text-[10px] shadow-[0_0_25px_rgba(129,140,248,0.3)] hover:scale-[1.02] active:scale-95 transition-all italic">
                        <Wallet size={18} /> SYNC_FUNDS
                    </button>
                </div>
            </div>

            {/* Matrix Performance HUD */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {[
                    { label: 'Total Net Equity', value: '₹4,56,350', trend: '+12.4%', icon: Wallet, color: 'text-white', glow: 'shadow-glow-primary/5' },
                    { label: 'Unrealized Alpha', value: '+₹74,820', trend: '+5.2%', icon: TrendingUp, color: 'text-tradeiq-bull', glow: 'shadow-glow-bull/10' },
                    { label: 'Asset Nodes', value: '6', trend: 'OPTIMIZED', icon: Layers, color: 'text-tradeiq-primary', glow: 'shadow-glow-primary/10' },
                    { label: 'Neural Alpha Score', value: '+8.4%', trend: 'ALPHA+', icon: Zap, color: 'text-tradeiq-secondary', glow: 'shadow-[0_0_20px_rgba(129,140,248,0.1)]' }
                ].map((stat, i) => (
                    <div key={i} className={cn("glass p-8 rounded-[32px] border border-white/5 relative group hover:border-white/20 transition-all", stat.glow)}>
                        <div className="absolute top-0 right-0 w-32 h-32 bg-white/5 rounded-full blur-[60px] opacity-0 group-hover:opacity-100 transition-opacity" />
                        <div className="flex items-center justify-between mb-5">
                            <p className="text-[10px] font-black text-tradeiq-text-dim uppercase tracking-[3px] italic">{stat.label}</p>
                            <stat.icon size={20} className={stat.color} />
                        </div>
                        <p className={cn("text-3xl font-black italic tracking-tighter", stat.color)}>{stat.value}</p>
                        <div className="flex items-center gap-3 mt-4">
                            <span className={cn("text-[10px] font-black italic uppercase tracking-widest px-2 py-0.5 rounded bg-white/5", stat.trend.includes('+') ? "text-tradeiq-bull" : "text-tradeiq-primary")}>{stat.trend}</span>
                            <div className="w-1.5 h-px bg-white/10" />
                            <span className="text-[9px] font-black text-tradeiq-text-dim/60 uppercase tracking-widest italic">REAL_TIME_SYNC</span>
                        </div>
                    </div>
                ))}
            </div>

            {/* Operational Matrix Grid */}
            <div className="grid grid-cols-1 xl:grid-cols-12 gap-10">
                {/* Sector Allocation HUB */}
                <div className="xl:col-span-4 glass rounded-[44px] border border-white/5 p-10 flex flex-col relative overflow-hidden group">
                    <div className="absolute inset-0 bg-mesh opacity-5 pointer-events-none" />
                    <h3 className="text-xl font-black text-white italic uppercase tracking-tight flex items-center gap-4 mb-10">
                        <PieChart size={24} className="text-tradeiq-secondary" /> ALLOCATION_SPEC
                    </h3>
                    <div className="flex-1 flex flex-col items-center justify-center relative">
                        <div className="w-56 h-56 rounded-full border-[1.5px] border-white/10 flex items-center justify-center relative">
                            {/* Decorative HUD Rings */}
                            <div className="absolute inset-[-15px] border border-dashed border-white/5 rounded-full animate-spin-slow" />
                            <div className="absolute inset-[-30px] border border-dotted border-white/5 rounded-full animate-spin-slow-reverse" />
                            
                            <div className="text-center group-hover:scale-110 transition-transform duration-700">
                                <p className="text-4xl font-black text-white italic tracking-tighter hud-text-glow">42%</p>
                                <p className="text-[9px] font-black text-tradeiq-secondary uppercase tracking-[3px] mt-1">Tech_Sector</p>
                            </div>
                        </div>
                        
                        {/* Legend Matrix */}
                        <div className="grid grid-cols-2 gap-6 mt-16 w-full">
                            {[
                                { type: 'Equity', color: 'bg-tradeiq-primary', val: '65%' },
                                { type: 'Crypto', color: 'bg-tradeiq-secondary', val: '18%' },
                                { type: 'Commodity', color: 'bg-tradeiq-bull', val: '12%' },
                                { type: 'Forex', color: 'bg-tradeiq-accent', val: '5%' }
                            ].map((item, i) => (
                                <div key={i} className="flex items-center justify-between p-3 glass bg-white/5 rounded-2xl border-white/5 hover:border-white/20 transition-colors">
                                    <div className="flex items-center gap-3">
                                        <div className={cn("w-2 h-2 rounded-full shadow-glow-primary", item.color)} />
                                        <span className="text-[10px] font-black text-white uppercase tracking-widest italic">{item.type}</span>
                                    </div>
                                    <span className="text-[10px] font-black text-tradeiq-text-dim italic">{item.val}</span>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>

                {/* Inventory Matrix HUB (Table) */}
                <div className="xl:col-span-8 glass rounded-[44px] border border-white/5 overflow-hidden shadow-2xl relative">
                    <div className="absolute inset-0 scan-line opacity-5" />
                    <div className="p-10 border-b border-white/5 bg-white/[0.03] flex items-center justify-between relative z-10">
                        <h3 className="text-xl font-black text-white italic uppercase tracking-tight flex items-center gap-4">
                            <Target size={24} className="text-tradeiq-primary" /> ACTIVE_HOLDINGS
                        </h3>
                        <button className="text-[10px] font-black text-tradeiq-primary uppercase tracking-[4px] hover:text-white transition-all italic hover:hud-text-glow">REBALANCE_MATRIX</button>
                    </div>
                    <div className="overflow-x-auto relative z-10">
                        <table className="w-full text-left">
                            <thead className="bg-white/[0.01]">
                                <tr className="border-b border-white/5">
                                    <th className="px-10 py-6 text-[10px] font-black text-tradeiq-text-dim uppercase tracking-[3px] italic">Instrument_Node</th>
                                    <th className="px-10 py-6 text-[10px] font-black text-tradeiq-text-dim uppercase tracking-[3px] italic">Allocation</th>
                                    <th className="px-10 py-6 text-[10px] font-black text-tradeiq-text-dim uppercase tracking-[3px] italic">Net_Value</th>
                                    <th className="px-10 py-6 text-[10px] font-black text-tradeiq-text-dim uppercase tracking-[3px] italic">Realized_Delta</th>
                                    <th className="px-10 py-6 text-[10px] font-black text-tradeiq-text-dim uppercase tracking-[3px] italic text-right">Operational</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-white/5">
                                {PORTFOLIO_ASSETS.map((asset, i) => (
                                    <tr key={i} className="group hover:bg-white/[0.03] transition-all duration-300 cursor-pointer">
                                        <td className="px-10 py-6">
                                            <div className="flex items-center gap-5">
                                                <div className="w-12 h-12 glass rounded-2xl flex items-center justify-center font-black text-xs text-tradeiq-secondary border border-tradeiq-secondary/20 group-hover:scale-110 transition-transform">
                                                    {asset.symbol.substring(0, 2)}
                                                </div>
                                                <div>
                                                    <p className="text-base font-black text-white italic tracking-tight group-hover:text-tradeiq-secondary transition-colors">{asset.symbol}</p>
                                                    <p className="text-[9px] text-tradeiq-text-dim font-black uppercase tracking-widest mt-0.5 opacity-60">{asset.type}</p>
                                                </div>
                                            </div>
                                        </td>
                                        <td className="px-10 py-6">
                                            <div className="flex items-center gap-4">
                                                <div className="flex-1 h-2 bg-white/5 rounded-full overflow-hidden max-w-[100px] border border-white/10 p-[0.5px]">
                                                    <div className="h-full bg-tradeiq-secondary rounded-full shadow-glow-primary" style={{ width: asset.allocation }} />
                                                </div>
                                                <span className="text-xs font-black text-white italic">{asset.allocation}</span>
                                            </div>
                                        </td>
                                        <td className="px-10 py-6">
                                            <p className="text-base font-black text-white font-display italic">{asset.value}</p>
                                        </td>
                                        <td className="px-10 py-6">
                                            <div className={cn("inline-flex items-center gap-2 px-3 py-1.5 rounded-xl font-black italic border", 
                                                asset.isUp ? "bg-tradeiq-bull/10 text-tradeiq-bull border-tradeiq-bull/20" : "bg-tradeiq-bear/10 text-tradeiq-bear border-tradeiq-bear/20")}>
                                                {asset.isUp ? <ArrowUpRight size={14} /> : <ArrowDownRight size={14} />}
                                                <span className="text-xs">{asset.pnl}</span>
                                            </div>
                                        </td>
                                        <td className="px-10 py-6 text-right">
                                            <button className="p-3 glass bg-white/5 rounded-xl border border-white/5 text-tradeiq-text-dim hover:text-tradeiq-secondary hover:border-tradeiq-secondary/40 transition-all active:scale-90">
                                                <ExternalLink size={18} />
                                            </button>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>

            {/* Tactical Activity Log HUD */}
            <div className="glass rounded-[44px] border border-white/5 p-10 relative overflow-hidden group shadow-2xl">
                <div className="absolute top-0 right-0 w-4 h-full bg-tradeiq-secondary/10" />
                <div className="flex items-center justify-between mb-10 relative z-10">
                    <h3 className="text-xl font-black text-white italic uppercase tracking-tight flex items-center gap-4">
                        <History size={24} className="text-tradeiq-secondary" /> TEMPORAL_LOG_STREAM
                    </h3>
                    <div className="flex gap-2">
                        {['All_Events', 'Sector_Acq', 'Liq_Flow', 'Neural_Transfer'].map(t => (
                            <button key={t} className="px-5 py-2 rounded-xl border border-white/10 text-[9px] font-black text-tradeiq-text-dim uppercase tracking-widest hover:border-tradeiq-secondary hover:text-white transition-all italic">{t}</button>
                        ))}
                    </div>
                </div>

                <div className="space-y-4 relative z-10">
                    {[
                        { action: 'STAKING_ACQUISITION', asset: 'BTC-USD', amount: '0.042 BTC', time: '2 hours ago', status: 'CONFIRMED', icon: Cpu },
                        { action: 'EQUITY_LIQUIDATION', asset: 'HDFCBANK', amount: '45 Units', time: 'Yesterday, 14:20', status: 'EXECUTED', icon: Activity },
                        { action: 'NEURAL_ALLOCATION', asset: 'INFY', amount: '120 Units', time: 'Mar 08, 2026', status: 'ACTIVE', icon: Target },
                    ].map((log, i) => (
                        <div key={i} className="flex items-center justify-between p-6 rounded-[28px] border border-white/5 bg-white/[0.01] hover:bg-white/[0.04] transition-all duration-500 cursor-pointer group hover:border-tradeiq-secondary/20">
                            <div className="flex items-center gap-6">
                                <div className="p-4 rounded-2xl bg-white/5 text-tradeiq-text-dim group-hover:bg-tradeiq-secondary group-hover:text-tradeiq-base group-hover:rotate-12 transition-all duration-500">
                                    <log.icon size={22} />
                                </div>
                                <div>
                                    <p className="text-[15px] font-black text-white italic group-hover:text-tradeiq-secondary transition-colors tracking-tight">{log.action}</p>
                                    <p className="text-[10px] text-tradeiq-text-dim font-black uppercase mt-1 tracking-[3px] opacity-60">{log.asset} — {log.amount}</p>
                                </div>
                            </div>
                            <div className="text-right">
                                <p className="text-[11px] font-black font-display text-tradeiq-secondary uppercase italic mb-1 tracking-[4px] hud-text-glow">{log.status}</p>
                                <p className="text-[10px] font-bold text-tradeiq-text-dim/40 uppercase tracking-widest">{log.time}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    )
}

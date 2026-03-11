'use client'
import React from 'react'
import { motion } from 'framer-motion'
import { 
    Activity, 
    TrendingUp, 
    Calendar as CalendarIcon, 
    ArrowUpRight, 
    ArrowDownRight,
    Target,
    Zap,
    History,
    FileText,
    Download,
    Share2,
    ShieldAlert,
    Cpu,
    Crosshair,
    Terminal
} from 'lucide-react'
import { cn } from '@/lib/utils'

export default function ReportPage() {
    return (
        <div className="space-y-12 pb-12 font-display">
            {/* HUD Header Section */}
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8">
                <div className="relative group">
                    <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-tradeiq-accent/10 border border-tradeiq-accent/20 mb-4">
                        <Activity size={14} className="text-tradeiq-accent shadow-glow-bull" />
                        <span className="text-[10px] font-black text-tradeiq-accent uppercase tracking-widest">Global Performance Matrix</span>
                    </div>
                    <div className="flex items-center gap-4">
                        <div className="w-2 h-16 bg-gradient-to-b from-tradeiq-accent via-tradeiq-secondary to-transparent rounded-full opacity-50" />
                        <div>
                            <h1 className="text-4xl md:text-5xl font-black text-white tracking-tight uppercase italic leading-none">
                                TACTICAL <span className="text-tradeiq-accent hud-text-glow">ALPHA_REPORT</span>
                            </h1>
                            <p className="text-tradeiq-text-dim text-[11px] font-black uppercase tracking-[4px] mt-2 opacity-60">Neural Accuracy Audit v4.1</p>
                        </div>
                    </div>
                </div>

                <div className="flex items-center gap-4">
                    <button className="flex items-center gap-2 px-6 py-3.5 glass bg-white/5 border border-white/5 rounded-2xl text-[10px] font-black text-tradeiq-text-dim hover:text-white transition-all uppercase tracking-widest italic group">
                        <CalendarIcon size={16} className="group-hover:rotate-12 transition-transform" /> Epoch_30_Days
                    </button>
                    <button className="flex items-center gap-2 px-8 py-3.5 bg-tradeiq-accent text-tradeiq-base rounded-2xl font-black uppercase tracking-[2px] text-[10px] shadow-[0_0_25px_rgba(244,114,182,0.3)] hover:scale-[1.02] active:scale-95 transition-all italic">
                        <Download size={18} /> EXTRACT_KPI
                    </button>
                </div>
            </div>

            {/* Matrix Core Metrics */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {[
                    { label: 'Cumulative_Alpha', value: '+42.8%', trend: '+5.2%', isUp: true, icon: TrendingUp, color: 'text-tradeiq-bull' },
                    { label: 'Neural_Accuracy', value: '78.4%', trend: '+1.4%', isUp: true, icon: Cpu, color: 'text-tradeiq-primary' },
                    { label: 'Profit_Velocity', value: '2.45x', trend: 'STABLE', isUp: true, icon: Zap, color: 'text-tradeiq-accent' },
                    { label: 'Risk_Deviation', value: '3.1%', trend: '-0.5%', isUp: true, icon: ShieldAlert, color: 'text-tradeiq-secondary' },
                ].map((stat, i) => (
                    <div key={i} className="glass p-8 rounded-[32px] border border-white/5 relative group hover:border-white/20 transition-all overflow-hidden">
                        <div className="absolute top-0 right-0 w-32 h-32 bg-white/5 rounded-full blur-[60px] opacity-0 group-hover:opacity-100 transition-opacity" />
                        <div className="flex items-center justify-between mb-5">
                            <p className="text-[10px] font-black text-tradeiq-text-dim uppercase tracking-[3px] italic">{stat.label}</p>
                            <stat.icon size={20} className={stat.color} />
                        </div>
                        <p className={cn("text-3xl font-black italic tracking-tighter", stat.color)}>{stat.value}</p>
                        <div className="flex items-center justify-between mt-4">
                            <span className={cn("text-[9px] font-black px-2 py-0.5 rounded uppercase tracking-widest italic", stat.isUp ? "bg-tradeiq-bull/10 text-tradeiq-bull" : "bg-tradeiq-bear/10 text-tradeiq-bear")}>
                                {stat.trend}
                            </span>
                            <div className="w-1.5 h-1.5 rounded-full bg-white/10" />
                        </div>
                    </div>
                ))}
            </div>

            {/* Primary Visualization Matrix */}
            <div className="grid grid-cols-1 xl:grid-cols-12 gap-10">
                {/* Neural Equity Projection Hub */}
                <div className="xl:col-span-8 glass rounded-[44px] border border-white/5 p-10 flex flex-col relative overflow-hidden group shadow-2xl">
                    <div className="absolute inset-0 bg-mesh opacity-5 pointer-events-none" />
                    <div className="flex items-center justify-between mb-10 relative z-10">
                        <div>
                            <h3 className="text-xl font-black text-white italic uppercase tracking-tight flex items-center gap-4">
                                <Terminal size={24} className="text-tradeiq-primary" /> EQUITY_CURVE_SYNC
                            </h3>
                            <p className="text-[10px] text-tradeiq-text-dim font-black uppercase tracking-[4px] mt-2 opacity-60 italic">Real-Time Neural Execution Map</p>
                        </div>
                        <div className="flex flex-col md:flex-row items-end md:items-center gap-4 md:gap-8">
                            <div className="flex items-center gap-3">
                                <div className="w-2 h-2 rounded-full bg-tradeiq-primary shadow-glow-primary animate-pulse" />
                                <span className="text-[9px] font-black text-white uppercase tracking-widest italic opacity-60">Neural_Project</span>
                            </div>
                            <div className="flex items-center gap-3">
                                <div className="w-2 h-2 rounded-full bg-white/20" />
                                <span className="text-[9px] font-black text-tradeiq-text-dim uppercase tracking-widest italic opacity-60">Execution_Live</span>
                            </div>
                        </div>
                    </div>

                    <div className="flex-1 flex flex-col items-center justify-center border border-dashed border-white/5 rounded-[32px] bg-white/[0.01] relative overflow-hidden min-h-[350px]">
                        <div className="absolute inset-0 scan-line opacity-10" />
                        <Activity size={48} className="text-tradeiq-primary opacity-20 mb-6 animate-pulse" />
                        <div className="text-center group-hover:scale-105 transition-transform duration-1000">
                            <p className="text-sm font-black text-white italic uppercase tracking-[4px]">Initializing Strategic Mapping...</p>
                            <div className="h-1 w-48 bg-white/5 rounded-full mt-4 mx-auto overflow-hidden">
                                <motion.div 
                                    initial={{ x: '-100%' }}
                                    animate={{ x: '100%' }}
                                    transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
                                    className="h-full w-1/2 bg-tradeiq-primary shadow-glow-primary"
                                />
                            </div>
                        </div>
                    </div>

                    <div className="mt-10 flex items-center justify-between pt-8 border-t border-white/5 relative z-10">
                        <div className="flex items-center gap-12">
                            <div>
                                <p className="text-[10px] font-black text-tradeiq-text-dim uppercase tracking-widest italic mb-1">Sharp_Ratio</p>
                                <p className="text-xl font-black text-white italic tracking-tighter">1.84x</p>
                            </div>
                            <div className="w-px h-10 bg-white/10 hidden md:block" />
                            <div>
                                <p className="text-[10px] font-black text-tradeiq-text-dim uppercase tracking-widest italic mb-1">Max_Velocity</p>
                                <p className="text-xl font-black text-tradeiq-bull italic tracking-tighter">+52.4%</p>
                            </div>
                        </div>
                        <button className="px-6 py-2.5 glass bg-white/5 border border-white/10 text-[10px] font-black text-tradeiq-primary hover:text-white uppercase tracking-[3px] italic transition-all rounded-xl">EXPAND_STRATEGIC_VIEW</button>
                    </div>
                </div>

                {/* Tactical Efficacy Distributed HUB */}
                <div className="xl:col-span-4 space-y-8">
                    <div className="glass rounded-[40px] border border-white/5 p-8 relative group">
                        <h4 className="text-[11px] font-black text-white uppercase tracking-[3px] mb-10 flex items-center gap-3 italic">
                            <Crosshair size={18} className="text-tradeiq-accent" /> Strategy_Efficacy
                        </h4>
                        <div className="space-y-6">
                            {[
                                { label: 'Mean Reversion', progress: 74, color: 'bg-tradeiq-primary' },
                                { label: 'Cluster Momentum', progress: 42, color: 'bg-tradeiq-accent' },
                                { label: 'High Prob Scalp', progress: 88, color: 'bg-tradeiq-bull' },
                                { label: 'Volatility Hook', progress: 56, color: 'bg-tradeiq-secondary' }
                            ].map((strategy, i) => (
                                <div key={i} className="space-y-2">
                                    <div className="flex justify-between items-center px-1">
                                        <span className="text-[9px] font-black text-tradeiq-text-dim uppercase tracking-widest">{strategy.label}</span>
                                        <span className="text-xs font-black text-white italic tracking-tighter">{strategy.progress}%</span>
                                    </div>
                                    <div className="h-1.5 bg-white/5 rounded-full overflow-hidden border border-white/10 p-[0.5px]">
                                        <motion.div 
                                            initial={{ width: 0 }}
                                            whileInView={{ width: `${strategy.progress}%` }}
                                            transition={{ duration: 1.5, ease: "circOut" }}
                                            className={cn("h-full rounded-full relative overflow-hidden", strategy.color.replace('bg-', 'bg-'))}
                                        >
                                            <div className="absolute inset-0 bg-shimmer opacity-30" />
                                        </motion.div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                    <div className="glass rounded-[40px] border border-white/5 p-8 text-center group">
                        <h4 className="text-[11px] font-black text-white uppercase tracking-[3px] mb-8 flex items-center justify-center gap-3 italic text-left">
                            <Target size={18} className="text-tradeiq-bull" /> Strategic_Win_Ratio
                        </h4>
                        <div className="relative flex items-center justify-center py-6">
                            <div className="w-36 h-36 rounded-full border-[1.5px] border-white/5 flex items-center justify-center relative">
                                <div className="absolute inset-0 rounded-full border-[4px] border-tradeiq-bull border-t-transparent border-l-transparent -rotate-12 shadow-glow-bull/20" />
                                <div className="group-hover:scale-110 transition-transform duration-500">
                                    <p className="text-4xl font-black text-white italic tracking-tighter hud-text-glow">78%</p>
                                    <p className="text-[8px] font-black text-tradeiq-bull uppercase tracking-[3px] mt-1 italic">ALPHA_YIELD</p>
                                </div>
                                <div className="absolute -bottom-2 -right-2 w-10 h-10 glass bg-tradeiq-bull text-tradeiq-base rounded-xl flex items-center justify-center border-none shadow-glow-bull">
                                    <Zap size={18} />
                                </div>
                            </div>
                        </div>
                        <div className="grid grid-cols-2 gap-4 mt-8">
                            <div className="p-4 rounded-2xl bg-white/5 border border-white/5 hover:border-tradeiq-bull/30 transition-colors">
                                <p className="text-[9px] font-black text-tradeiq-bull uppercase tracking-widest mb-1 italic">Win_Streak</p>
                                <p className="text-lg font-black text-white italic">12_NODES</p>
                            </div>
                            <div className="p-4 rounded-2xl bg-white/5 border border-white/5 hover:border-tradeiq-bear/30 transition-colors">
                                <p className="text-[9px] font-black text-tradeiq-bear uppercase tracking-widest mb-1 italic">Avg_Loss</p>
                                <p className="text-lg font-black text-white italic">-1.20%</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Historical Extraction LOG HUD */}
            <div className="glass rounded-[44px] border border-white/5 p-10 relative overflow-hidden group shadow-2xl">
                <div className="absolute top-0 left-0 w-2 h-full bg-tradeiq-accent/20" />
                <div className="flex items-center justify-between mb-10 relative z-10">
                    <h3 className="text-xl font-black text-white italic uppercase tracking-tight flex items-center gap-4">
                        <History size={24} className="text-tradeiq-accent" /> HISTORICAL_KPI_ARCHIVE
                    </h3>
                    <div className="flex gap-3">
                        <button className="p-3 glass bg-white/5 rounded-xl border border-white/10 text-tradeiq-text-dim hover:text-tradeiq-accent transition-all group/btn">
                            <Share2 size={18} className="group-hover/btn:scale-110 transition-transform" />
                        </button>
                    </div>
                </div>

                <div className="space-y-4 relative z-10">
                    {[
                        { title: 'Weekly Alpha Matrix - W12', date: '2026-03-10', type: 'RETROSPECTIVE', score: 'A_PLUS', icon: ShieldAlert, color: 'text-tradeiq-bull' },
                        { title: 'Quarterly Risk Exposure Audit', date: '2026-03-01', type: 'COMPLIANCE', score: '94_PTS', icon: Target, color: 'text-tradeiq-primary' },
                        { title: 'Neural Signal Validation Log', date: '2026-02-28', type: 'TECHNICAL', score: 'STABLE', icon: Cpu, color: 'text-tradeiq-accent' },
                    ].map((log, i) => (
                        <div key={i} className="flex items-center justify-between p-6 rounded-[28px] border border-white/5 bg-white/[0.01] hover:bg-white/[0.04] transition-all duration-500 cursor-pointer group hover:border-tradeiq-accent/20">
                            <div className="flex items-center gap-6">
                                <div className="p-4 rounded-2xl bg-white/5 text-tradeiq-text-dim group-hover:bg-tradeiq-accent group-hover:text-tradeiq-base transition-all duration-500">
                                    <log.icon size={22} />
                                </div>
                                <div>
                                    <p className="text-[15px] font-black text-white italic group-hover:text-tradeiq-accent transition-colors tracking-tight uppercase">{log.title}</p>
                                    <div className="flex items-center gap-4 mt-1.5 opacity-60">
                                        <span className="text-[10px] font-black text-tradeiq-text-dim uppercase tracking-[3px] italic">{log.date}</span>
                                        <div className="w-1.5 h-1.5 rounded-full bg-white/10" />
                                        <span className="text-[9px] font-black text-tradeiq-accent uppercase tracking-[4px] italic">{log.type}</span>
                                    </div>
                                </div>
                            </div>
                            <div className="text-right">
                                <p className={cn("text-[13px] font-black font-display uppercase italic tracking-[4px] hud-text-glow shadow-glow-primary", log.color)}>{log.score}</p>
                                <button className="text-[9px] font-black text-tradeiq-text-dim hover:text-white uppercase tracking-[2px] mt-2 opacity-0 group-hover:opacity-100 transition-opacity">FETCH_DEEP_LINK</button>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    )
}

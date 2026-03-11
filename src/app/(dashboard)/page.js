'use client'
import React from 'react'
import { useMarketStore } from '@/store/marketStore'
import MarketSelector from '@/components/market/MarketSelector'
import SignalCard from '@/components/signals/SignalCard'
import NewsFeed from '@/components/news/NewsFeed'
import {
    Filter,
    Zap,
    Search,
    Newspaper,
    Clock,
    Target,
    Radar,
    Gauge,
    ArrowUpRight,
    Activity,
    Cpu,
    Target as TargetIcon,
    Bell
} from 'lucide-react'
import { useQuery } from '@tanstack/react-query'
import axios from 'axios'
import { cn } from '@/lib/utils'

export default function SignalFeed() {
    const { selectedMarket } = useMarketStore()
    const [selectedType, setSelectedType] = React.useState('All')
    const [showFilters, setShowFilters] = React.useState(false)

    const { data: signals = [], isLoading } = useQuery({
        queryKey: ['signals', selectedMarket],
        queryFn: async () => {
            const res = await axios.get(`${process.env.NEXT_PUBLIC_API_URL}/api/v1/signals?market=${selectedMarket}`)
            return res.data
        }
    })

    const stats = {
        successRate: 78.4,
        avgReturn: 4.2,
        totalSignals: 156,
        winRate: 68,
        volume24h: '2.4M',
        marketCap: '$124B'
    }

    return (
        <div className="space-y-10 pb-12 font-display">
            {/* HUD Header Section */}
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8">
                <div className="relative group">
                    <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-tradeiq-primary/10 border border-tradeiq-primary/20 mb-4">
                        <Zap size={14} className="text-tradeiq-primary" />
                        <span className="text-[10px] font-black text-tradeiq-primary uppercase tracking-widest">Live Intelligence Stream</span>
                    </div>

                    <div className="flex items-center gap-4">
                        <div className="w-2 h-16 bg-gradient-to-b from-tradeiq-primary via-tradeiq-secondary to-transparent rounded-full opacity-50" />
                        <div>
                            <h1 className="text-5xl md:text-6xl font-black tracking-tighter italic uppercase text-white leading-none">
                                SIGNAL <span className="text-tradeiq-primary hud-text-glow">FORGE</span>
                            </h1>
                            <p className="text-tradeiq-text-dim text-xs font-black uppercase tracking-[4px] mt-2 opacity-60">Neural Decision Architecture v4.1</p>
                        </div>
                    </div>
                </div>

                {/* Network Status HUD */}
                <div className="flex items-center gap-6 glass bg-white/5 p-4 rounded-2xl border-white/5">
                    <div className="text-right">
                        <p className="text-[9px] font-black text-tradeiq-text-dim uppercase tracking-widest mb-1">Global Volume</p>
                        <p className="text-lg font-black text-white italic">{stats.volume24h}</p>
                    </div>
                    <div className="w-px h-10 bg-white/10" />
                    <div className="text-right">
                        <p className="text-[9px] font-black text-tradeiq-text-dim uppercase tracking-widest mb-1">Market Velocity</p>
                        <p className="text-lg font-black text-tradeiq-primary italic shadow-glow-primary">{stats.marketCap}</p>
                    </div>
                </div>
            </div>

            {/* Tactical Control Bar */}
            <div className="flex flex-wrap items-center gap-4 p-2 glass bg-white/5 rounded-2xl border-white/5">
                <div className="flex p-1 bg-white/5 rounded-xl border border-white/5">
                    {['All', 'Long', 'Short'].map((t) => (
                        <button
                            key={t}
                            onClick={() => setSelectedType(t)}
                            className={cn(
                                "px-6 py-2 text-[10px] font-black uppercase tracking-[2px] rounded-lg transition-all italic",
                                selectedType === t
                                    ? "bg-tradeiq-primary text-tradeiq-base shadow-glow-primary"
                                    : "text-tradeiq-text-dim hover:text-white"
                            )}
                        >
                            {t}
                        </button>
                    ))}
                </div>

                <div className="flex items-center gap-2">
                    <button
                        onClick={() => setShowFilters(!showFilters)}
                        className={cn(
                            "p-2.5 rounded-xl border transition-all",
                            showFilters
                                ? "bg-tradeiq-primary/20 border-tradeiq-primary text-tradeiq-primary"
                                : "bg-white/5 border-white/5 text-tradeiq-text-dim hover:text-white hover:border-white/20"
                        )}
                    >
                        <Filter size={18} />
                    </button>
                    <button className="p-2.5 glass bg-white/5 border border-white/5 text-tradeiq-text-dim hover:text-tradeiq-primary transition-all">
                        <Bell size={18} />
                    </button>
                </div>

                <div className="flex-1 min-w-[200px] relative group">
                    <Search size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-tradeiq-text-dim group-focus-within:text-tradeiq-primary transition-colors" />
                    <input 
                        type="text" 
                        placeholder="SCAN_SYMBOLS..."
                        className="w-full bg-white/5 border border-white/5 rounded-xl py-2.5 pl-12 pr-4 text-[10px] font-black text-white placeholder:text-tradeiq-text-dim/40 focus:outline-none focus:border-tradeiq-primary/40 uppercase tracking-widest"
                    />
                </div>
            </div>

            {/* Market Selection Matrix */}
            <MarketSelector />

            {/* Main Operational Grid */}
            <div className="grid grid-cols-1 xl:grid-cols-12 gap-8">
                {/* Signal Stream Hub */}
                <div className="xl:col-span-8 space-y-6">
                    <div className="flex items-center justify-between px-2">
                        <div className="flex items-center gap-4 italic">
                            <div className="flex items-center gap-2">
                                <div className="w-2 h-2 bg-tradeiq-primary rounded-full animate-pulse shadow-glow-primary" />
                                <span className="text-[10px] font-black text-white uppercase tracking-[3px]">
                                    Live Signal Matrix
                                </span>
                            </div>
                            <span className="text-[8px] px-3 py-1 rounded-full bg-tradeiq-bull/10 text-tradeiq-bull border border-tradeiq-bull/30 font-black uppercase tracking-widest">
                                {signals.length} ACTIVE_THREADS
                            </span>
                        </div>
                        <div className="flex items-center gap-2 text-[9px] font-black text-tradeiq-text-dim uppercase tracking-widest opacity-60">
                            <Clock size={12} /> Sync: ACTIVE
                        </div>
                    </div>

                    <div className="space-y-6">
                        {isLoading ? (
                            [...Array(3)].map((_, i) => (
                                <div key={i} className="p-8 glass rounded-[32px] border border-white/5 animate-pulse">
                                    <div className="flex justify-between mb-8">
                                        <div className="flex items-center gap-4">
                                            <div className="w-14 h-14 glass rounded-2xl bg-white/5" />
                                            <div className="space-y-2">
                                                <div className="w-32 h-4 glass bg-white/10 rounded" />
                                                <div className="w-48 h-2 glass bg-white/5 rounded" />
                                            </div>
                                        </div>
                                        <div className="w-24 h-10 glass bg-white/10 rounded-xl" />
                                    </div>
                                    <div className="grid grid-cols-4 gap-4">
                                        {[...Array(4)].map((_, j) => (
                                            <div key={j} className="h-16 glass bg-white/5 rounded-2xl" />
                                        ))}
                                    </div>
                                </div>
                            ))
                        ) : signals.length > 0 ? (
                            signals.map((signal) => (
                                <SignalCard key={signal.id} signal={signal} />
                            ))
                        ) : (
                            <div className="p-20 glass rounded-[44px] border border-dashed border-white/5 flex flex-col items-center justify-center text-center group">
                                <div className="w-20 h-20 glass bg-white/5 rounded-[28px] flex items-center justify-center mb-8 border-white/5 group-hover:border-tradeiq-primary/30 transition-all duration-700">
                                    <Radar size={40} className="text-tradeiq-text-dim group-hover:text-tradeiq-primary group-hover:animate-spin-slow" />
                                </div>
                                <h3 className="text-xl font-black text-white italic uppercase tracking-widest mb-3">Null Spectrum Detected</h3>
                                <p className="text-xs text-tradeiq-text-dim font-black uppercase tracking-[3px] max-w-xs">No neural triggers recorded for this sector. Expanding scan radius...</p>
                            </div>
                        )}
                    </div>

                    <button className="w-full py-5 glass bg-white/[0.02] border border-dashed border-white/10 rounded-[28px] text-[10px] font-black text-tradeiq-text-dim hover:text-tradeiq-primary hover:border-tradeiq-primary/40 transition-all uppercase tracking-[4px] italic">
                        Expand Strategic Records
                    </button>
                </div>

                {/* Tactical Analytics Sidebar */}
                <aside className="xl:col-span-4 space-y-8">
                    {/* Operational Alpha Matrix */}
                    <div className="glass rounded-[32px] border border-white/5 p-8 relative overflow-hidden group">
                        <div className="absolute top-0 right-0 w-32 h-32 bg-tradeiq-bull/5 blur-[60px] pointer-events-none" />
                        
                        <div className="flex items-center justify-between mb-8">
                            <h3 className="text-xs font-black text-white uppercase tracking-[3px] italic flex items-center gap-3">
                                <TargetIcon size={18} className="text-tradeiq-bull" /> Strategic Alpha
                            </h3>
                            <Gauge size={18} className="text-tradeiq-text-dim opacity-30" />
                        </div>

                        <div className="grid grid-cols-2 gap-4">
                            {[
                                { label: 'Win Ratio', val: `${stats.winRate}%`, change: '+5.2%', up: true },
                                { label: 'Avg Alpha', val: `${stats.avgReturn}%`, change: '+2.1%', up: true },
                                { label: 'Active Signals', val: stats.totalSignals, change: '100%', up: true },
                                { label: 'Precision', val: `${stats.successRate}%`, change: 'Locked', up: true }
                            ].map((s, i) => (
                                <div key={i} className="p-5 glass bg-white/5 border border-white/5 rounded-[22px] hover:bg-white/[0.08] transition-all">
                                    <p className="text-[9px] font-black text-tradeiq-text-dim uppercase tracking-widest mb-1">{s.label}</p>
                                    <p className="text-2xl font-black text-white italic tracking-tighter">{s.val}</p>
                                    <p className={cn("text-[9px] font-black flex items-center gap-1 mt-1", s.up ? "text-tradeiq-bull" : "text-tradeiq-bear")}>
                                        <ArrowUpRight size={10} /> {s.change}
                                    </p>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Neural Sentiment Cluster */}
                    <div className="glass rounded-[32px] border border-white/5 p-8">
                        <h3 className="text-xs font-black text-white uppercase tracking-[3px] italic flex items-center gap-3 mb-8">
                            <Activity size={18} className="text-tradeiq-secondary" /> Neural Sentiment
                        </h3>

                        <div className="space-y-6">
                            <div>
                                <div className="flex justify-between items-center mb-3">
                                    <span className="text-[10px] font-black text-tradeiq-text-dim uppercase tracking-widest">Bullish Breadth</span>
                                    <span className="text-sm font-black text-tradeiq-bull italic">64%</span>
                                </div>
                                <div className="h-2 bg-white/5 rounded-full overflow-hidden border border-white/10 p-[0.5px]">
                                    <div className="h-full w-[64%] bg-tradeiq-bull shadow-glow-bull" />
                                </div>
                            </div>

                            <div>
                                <div className="flex justify-between items-center mb-3">
                                    <span className="text-[10px] font-black text-tradeiq-text-dim uppercase tracking-widest">Bearish Depth</span>
                                    <span className="text-sm font-black text-tradeiq-bear italic">36%</span>
                                </div>
                                <div className="h-2 bg-white/5 rounded-full overflow-hidden border border-white/10 p-[0.5px]">
                                    <div className="h-full w-[36%] bg-tradeiq-bear shadow-glow-bear" />
                                </div>
                            </div>

                            <div className="pt-6 border-t border-white/5">
                                <p className="text-[9px] font-black text-tradeiq-text-dim uppercase tracking-[3px] mb-4 italic">High Velocity Clusters</p>
                                <div className="flex flex-wrap gap-2">
                                    {['DeFi-X', 'Neural-AI', 'Bio-Synth', 'L2-Protocol'].map((sector) => (
                                        <span key={sector} className="px-4 py-2 glass bg-white/5 rounded-xl text-[9px] font-black text-white tracking-widest hover:text-tradeiq-primary hover:border-tradeiq-primary/30 transition-all cursor-crosshair">
                                            {sector}
                                        </span>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Intelligence Brief Feed */}
                    <div className="glass rounded-[32px] border border-white/5 p-8 relative overflow-hidden">
                        <div className="absolute top-0 right-0 w-2 h-full bg-tradeiq-primary/20" />
                        <div className="flex items-center justify-between mb-8">
                            <h3 className="text-xs font-black text-white uppercase tracking-[3px] italic flex items-center gap-3">
                                <Newspaper size={18} className="text-tradeiq-primary" /> Intelligence Brief
                            </h3>
                            <div className="w-2 h-2 rounded-full bg-tradeiq-primary animate-pulse shadow-glow-primary" />
                        </div>

                        <div className="space-y-4 max-h-[450px] overflow-y-auto pr-3 custom-scrollbar">
                            <NewsFeed />
                        </div>

                        <button className="w-full mt-8 py-4 glass bg-white/5 border border-white/5 text-[10px] font-black text-tradeiq-text-dim hover:text-white transition-all uppercase tracking-[3px] italic">
                            Full Terminal Feed
                        </button>
                    </div>
                </aside>
            </div>
        </div>
    )
}

'use client'
import React from 'react'
import { motion } from 'framer-motion'
import TradingViewChart from '@/components/charts/TradingViewChart'
import TICSBadge from '@/components/signals/TICSBadge'
import LayerScoreBreakdown from '@/components/signals/LayerScoreBreakdown'
import TradeReasoning from '@/components/signals/TradeReasoning'
import { 
    ArrowLeft, 
    Star, 
    Bell, 
    Share2, 
    ExternalLink, 
    Zap, 
    TrendingUp, 
    Target, 
    ShieldCheck,
    Cpu,
    Activity,
    LineChart as ChartIcon
} from 'lucide-react'
import Link from 'next/link'
import { cn } from '@/lib/utils'

// Dummy Data for Preview
const SAMPLE_DATA = {
    symbol: 'RELIANCE',
    company_name: 'Reliance Industries Ltd.',
    market: { flag: '🇮🇳', name: 'India' },
    price: 2845.50,
    change: +24.8,
    change_pct: +0.88,
    signal_type: 'BUY',
    tics_score: 88.4,
    confidence_pct: 92,
    entry_price: 2845.50,
    target_1: 3120.00,
    target_2: 3280.00,
    stop_loss: 2760.00,
    predicted_move_pct: 9.6,
    risk_reward: 3.2,
    time_horizon: '3-5 Trading Days',
    layer_scores: {
        technical: 85,
        candlestick: 72,
        volume: 91,
        fundamental: 68,
        news: 84,
        social: 55,
        options: 78,
        institutional: 82,
        ai_ensemble: 89,
    },
    reasoning: {
        technical_summary: "Price has broken out of a multi-month consolidation pattern on high volume. EMA crossover (20/50) confirms bullish momentum shift.",
        fundamental_context: "Strong Q3 earnings beat and positive forward guidance. Debt-to-equity ratio improving with strategic refinery expansions.",
        news_catalyst: "Reports of upcoming strategic partnership in the green energy sector expected to drive long-term value appreciation.",
        risk_factors: "Volatility in global crude prices remains a potential headwind. Regulatory changes in local retail policy may affect sentiment."
    },
    chart_data: Array.from({ length: 60 }).map((_, i) => ({
        time: new Date(Date.now() - (60 - i) * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
        open: 2700 + Math.random() * 100,
        high: 2850 + Math.random() * 100,
        low: 2650 + Math.random() * 100,
        close: 2800 + Math.random() * 100,
    }))
}

export default function StockDetailPage() {
    return (
        <div className="space-y-8 pb-12">
            {/* Navigation / HUD Header */}
            <div className="flex items-center justify-between">
                <Link href="/" className="flex items-center gap-3 text-tradeiq-text-dim hover:text-tradeiq-primary transition-all group px-4 py-2 glass bg-white/5 rounded-xl border-white/5">
                    <ArrowLeft size={16} className="group-hover:-translate-x-1 transition-transform" />
                    <span className="text-[10px] font-black uppercase tracking-[2px]">Terminal Grid</span>
                </Link>

                <div className="flex gap-3">
                    {/* Action Buttons */}
                    {[
                        { icon: Star, label: 'Watch' },
                        { icon: Bell, label: 'Alert' },
                        { icon: Share2, label: 'Share' }
                    ].map((btn, i) => (
                        <button key={i} className="p-3 glass bg-white/5 border border-white/5 rounded-xl text-tradeiq-text-dim hover:text-tradeiq-primary transition-all hover:scale-105 active:scale-95 group">
                            <btn.icon size={18} className="transition-transform group-hover:rotate-12" />
                        </button>
                    ))}
                </div>
            </div>

            {/* Hero Intelligence Section */}
            <div className="grid grid-cols-1 xl:grid-cols-4 gap-8 glass rounded-[32px] border border-white/5 p-8 relative overflow-hidden group">
                {/* Visual Flair */}
                <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-tradeiq-primary/5 rounded-full blur-[120px] -mr-64 -mt-64 pointer-events-none group-hover:bg-tradeiq-primary/10 transition-colors duration-1000" />
                <div className="absolute inset-0 scan-line opacity-5 pointer-events-none" />

                <div className="xl:col-span-3 space-y-8 relative z-10">
                    <div className="flex flex-col md:flex-row md:items-center gap-6">
                        <div className="w-20 h-20 glass rounded-3xl flex items-center justify-center border-tradeiq-primary/20 text-4xl shadow-glow-primary bg-tradeiq-primary/10">
                            {SAMPLE_DATA.market.flag}
                        </div>
                        <div>
                            <div className="flex items-center gap-3 mb-2">
                                <h1 className="text-5xl md:text-6xl font-black text-white tracking-tighter italic uppercase drop-shadow-2xl">
                                    {SAMPLE_DATA.symbol}
                                </h1>
                                <div className="px-3 py-1 rounded-lg bg-tradeiq-primary/10 border border-tradeiq-primary/30 flex items-center gap-2">
                                    <ShieldCheck size={12} className="text-tradeiq-primary" />
                                    <span className="text-[10px] font-black text-tradeiq-primary uppercase tracking-widest">Neural Verified</span>
                                </div>
                            </div>
                            <p className="text-tradeiq-text-dim font-black text-xs tracking-[4px] uppercase opacity-60">
                                {SAMPLE_DATA.company_name} <span className="mx-2 text-white/10">|</span> {SAMPLE_DATA.market.name} MARKET
                            </p>
                        </div>
                    </div>

                    <div className="flex flex-wrap items-end gap-12">
                        <div>
                            <p className="text-[10px] font-black text-tradeiq-text-dim uppercase tracking-[3px] mb-3 flex items-center gap-2">
                                <Activity size={14} className="text-tradeiq-primary" /> Real-time Quote
                            </p>
                            <div className="flex items-baseline gap-4">
                                <span className="text-5xl font-black font-display text-white tracking-tighter italic">₹{SAMPLE_DATA.price.toLocaleString()}</span>
                                <div className={cn(
                                    "flex items-center gap-1.5 px-3 py-1 rounded-lg font-black italic text-sm",
                                    SAMPLE_DATA.change > 0 ? "bg-tradeiq-bull/10 text-tradeiq-bull border border-tradeiq-bull/20" : "bg-tradeiq-bear/10 text-tradeiq-bear border border-tradeiq-bear/20"
                                )}>
                                    {SAMPLE_DATA.change > 0 ? <TrendingUp size={14} /> : <Zap size={14} />}
                                    {SAMPLE_DATA.change > 0 ? '+' : ''}{SAMPLE_DATA.change.toFixed(2)} ({SAMPLE_DATA.change_pct}%)
                                </div>
                            </div>
                        </div>

                        <div className="h-16 w-px bg-white/5 hidden md:block" />

                        <div className="flex items-center gap-10">
                            <div>
                                <p className="text-[10px] font-black text-tradeiq-text-dim uppercase tracking-[3px] mb-3">Signal Matrix</p>
                                <span className={cn(
                                    "px-5 py-2 rounded-xl text-[11px] font-black uppercase tracking-[3px] border italic",
                                    SAMPLE_DATA.signal_type === 'BUY' ? "bg-tradeiq-bull/10 text-tradeiq-bull border-tradeiq-bull/30" : "bg-tradeiq-bear/10 text-tradeiq-bear border-tradeiq-bear/30"
                                )}>
                                    {SAMPLE_DATA.signal_type} SETUP
                                </span>
                            </div>
                            <div>
                                <p className="text-[10px] font-black text-tradeiq-text-dim uppercase tracking-[3px] mb-3">Neural Horizon</p>
                                <div className="flex items-center gap-2">
                                    <Target size={16} className="text-tradeiq-primary" />
                                    <span className="text-sm font-black text-white italic">{SAMPLE_DATA.time_horizon}</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="flex flex-col items-center justify-center relative z-10 xl:border-l xl:border-white/5 pl-0 xl:pl-8">
                    <TICSBadge score={SAMPLE_DATA.tics_score} className="scale-110 md:scale-125 mb-4" />
                    <p className="text-[9px] font-black text-tradeiq-text-dim uppercase tracking-[4px] mt-2 italic">Composite Score</p>
                </div>
            </div>

            {/* Main Operational Layout */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
                {/* Left Column: Visual Analytics */}
                <div className="lg:col-span-8 space-y-8">
                    <div className="glass rounded-[32px] border border-white/5 p-4 overflow-hidden shadow-2xl relative">
                        <div className="p-6 pb-4 flex justify-between items-center border-b border-white/5 mb-4">
                            <h4 className="text-xs font-black text-white uppercase tracking-[3px] italic flex items-center gap-3">
                                <ChartIcon size={18} className="text-tradeiq-primary" /> Multi-Layer Neural Forecast
                            </h4>
                            <div className="flex bg-white/5 p-1 rounded-xl border border-white/5">
                                {['1H', '1D', '1W', '1M'].map(tf => (
                                    <button key={tf} className={cn(
                                        "px-4 py-1.5 text-[10px] font-black rounded-lg uppercase tracking-widest transition-all",
                                        tf === '1D' ? "bg-tradeiq-primary text-tradeiq-base shadow-glow-primary" : "text-tradeiq-text-dim hover:text-white"
                                    )}>{tf}</button>
                                ))}
                            </div>
                        </div>
                        <div className="h-[500px]">
                            <TradingViewChart
                                data={SAMPLE_DATA.chart_data}
                                entry={SAMPLE_DATA.entry_price}
                                target={SAMPLE_DATA.target_1}
                                stop={SAMPLE_DATA.stop_loss}
                            />
                        </div>
                    </div>

                    <div className="glass rounded-[32px] border border-white/5 p-8">
                        <h4 className="text-xs font-black text-white uppercase tracking-[3px] italic flex items-center gap-3 mb-8">
                            <Cpu size={18} className="text-tradeiq-secondary" /> Cognitive Logic Stream
                        </h4>
                        <TradeReasoning reasoning={SAMPLE_DATA.reasoning} />
                    </div>
                </div>

                {/* Right Column: Execution & Layer Audit */}
                <div className="lg:col-span-4 space-y-8">
                    <div className="glass rounded-[32px] border border-white/5 p-8 space-y-8 shadow-glow-primary/5">
                        <h4 className="text-xs font-black text-white uppercase tracking-[3px] italic border-b border-white/5 pb-6">Executive Setup Summary</h4>

                        <div className="space-y-6">
                            {[
                                { label: 'ROI Potential', value: `+${SAMPLE_DATA.predicted_move_pct}%`, color: 'text-tradeiq-bull' },
                                { label: 'Risk/Reward Ratio', value: `1:${SAMPLE_DATA.risk_reward}`, color: 'text-white' },
                                { label: 'Neural Confidence', value: `${SAMPLE_DATA.confidence_pct}%`, color: 'text-tradeiq-primary' },
                                { label: 'Matrix Target', value: `₹${SAMPLE_DATA.target_1}`, color: 'text-tradeiq-primary' },
                                { label: 'Operational Stop', value: `₹${SAMPLE_DATA.stop_loss}`, color: 'text-tradeiq-bear' }
                            ].map((item, i) => (
                                <div key={i} className="flex justify-between items-center py-2 border-b border-white/5 last:border-0">
                                    <span className="text-[10px] font-bold text-tradeiq-text-dim uppercase tracking-widest">{item.label}</span>
                                    <span className={cn("text-sm font-black font-display italic", item.color)}>{item.value}</span>
                                </div>
                            ))}
                        </div>

                        <div className="pt-6 space-y-4">
                            <button className="w-full bg-tradeiq-primary text-tradeiq-base font-black py-4 rounded-2xl hover:scale-[1.02] shadow-glow-primary transition-all uppercase tracking-[3px] text-[11px] italic flex items-center justify-center gap-3 group">
                                <Zap size={16} /> Connect Exchange Hook
                            </button>
                            <button className="w-full glass bg-white/5 border border-white/10 text-tradeiq-text-vibrant font-black py-4 rounded-2xl hover:bg-white/10 transition-all uppercase tracking-[3px] text-[11px] italic flex items-center justify-center gap-3">
                                <ChartIcon size={16} /> Run Signal Validation
                            </button>
                        </div>
                    </div>

                    <div className="glass rounded-[32px] border border-white/5 p-8 relative overflow-hidden">
                        <div className="absolute top-0 left-0 w-2 h-full bg-tradeiq-secondary/20" />
                        <h4 className="text-xs font-black text-white uppercase tracking-[3px] italic mb-8 flex items-center gap-3">
                            <Activity size={18} className="text-tradeiq-accent" /> Layered Confidence Audit
                        </h4>
                        <LayerScoreBreakdown scores={SAMPLE_DATA.layer_scores} />
                    </div>
                </div>
            </div>
        </div>
    )
}

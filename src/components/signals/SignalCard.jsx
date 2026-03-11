'use client'
import React from 'react'
import { motion } from 'framer-motion'
import { TrendingUp, Star, Bell, Share2, ChevronRight } from 'lucide-react'
import TICSBadge from './TICSBadge'
import { cn } from '@/lib/utils'

export default function SignalCard({ signal }) {
    const isBuy = signal.signal_type === 'BUY'

    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className={cn(
                "glass glass-hover p-6 mb-5 relative group transition-all duration-500 hud-notch",
                isBuy ? "tile-glow-bull" : "tile-glow-bear"
            )}
        >
            {/* HUD Corner Decorations */}
            <div className="hud-corner hud-corner-tl opacity-20 group-hover:opacity-100 transition-opacity" />
            <div className="hud-corner hud-corner-tr opacity-20 group-hover:opacity-100 transition-opacity" />
            <div className="hud-corner hud-corner-bl opacity-20 group-hover:opacity-100 transition-opacity" />
            <div className="hud-corner hud-corner-br opacity-20 group-hover:opacity-100 transition-opacity" />

            {/* Tactical Overlays */}
            <div className="absolute inset-0 scan-line opacity-10 pointer-events-none" />
            <div className={cn(
                "absolute -right-20 -top-20 w-64 h-64 blur-[120px] opacity-10 pointer-events-none rounded-full transition-opacity duration-700",
                isBuy ? "bg-tradeiq-bull group-hover:opacity-20" : "bg-tradeiq-bear group-hover:opacity-20"
            )} />

            {/* Header Section */}
            <div className="flex justify-between items-start mb-6 relative z-10">
                <div className="flex items-center gap-5">
                    <div className="w-14 h-14 glass rounded-xl flex items-center justify-center text-3xl shadow-2xl border-white/10 group-hover:border-tradeiq-primary/40 transition-colors">
                        {signal.instrument?.market?.flag || signal.market?.flag}
                    </div>
                    <div>
                        <div className="flex items-center gap-3">
                            <h3 className="text-2xl md:text-3xl font-black font-display text-tradeiq-text-vibrant tracking-tighter hud-text-glow">
                                {signal.instrument?.symbol || signal.symbol}
                            </h3>
                            <div className="flex gap-1.5">
                                <span className="text-[9px] font-black text-tradeiq-primary border border-tradeiq-primary/30 bg-tradeiq-primary/5 rounded px-2 py-0.5 uppercase tracking-widest">
                                    {signal.instrument?.exchange || 'NSE'}
                                </span>
                                <span className="text-[9px] font-black text-tradeiq-text-dim border border-tradeiq-border rounded px-2 py-0.5 uppercase tracking-widest">
                                    TECH: ALPHA v2
                                </span>
                            </div>
                        </div>
                        <p className="text-[11px] font-bold text-tradeiq-text-dim uppercase tracking-[3px] mt-1 opacity-60">
                            {signal.instrument?.name || signal.company_name}
                        </p>
                    </div>
                </div>

                <div className="flex flex-col items-end gap-3">
                    <div className={cn(
                        "px-6 py-2 rounded-lg text-xs font-black uppercase tracking-[4px] shadow-2xl",
                        isBuy ? "bg-tradeiq-bull text-tradeiq-base" : "bg-tradeiq-bear text-tradeiq-base"
                    )}>
                        {signal.signal_type}
                    </div>
                    <div className="flex items-center gap-2 px-3 py-1 glass bg-white/5 rounded-full">
                        <span className="text-[9px] font-black text-tradeiq-text-dim uppercase tracking-wider">TICS™ STRENGTH</span>
                        <TICSBadge score={signal.tics_score} className="scale-75 origin-right" />
                    </div>
                </div>
            </div>

            {/* Price HUD Grid */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 py-8 mb-4 border-y border-white/5 relative z-10">
                {[
                    { label: 'Entry Sector', val: signal.entry_price, color: 'text-tradeiq-text-vibrant', sub: 'OPTIMIZED' },
                    { label: 'Primary Target', val: signal.target_1, color: isBuy ? 'text-tradeiq-bull' : 'text-tradeiq-bear', sub: `+${signal.predicted_move_pct}%` },
                    { label: 'Risk Barrier', val: signal.stop_loss, color: isBuy ? 'text-tradeiq-bear' : 'text-tradeiq-bull', sub: 'STRICT' },
                    { label: 'Yield Ratio', val: `1:${signal.risk_reward.toFixed(1)}`, color: 'text-tradeiq-primary', sub: 'RISK:STAT' }
                ].map((tile, i) => (
                    <div key={i} className="glass bg-white/[0.02] p-4 rounded-xl border-white/5 group-hover:border-white/10 transition-all">
                        <p className="text-[9px] text-tradeiq-text-dim uppercase font-black tracking-[2px] mb-3">{tile.label}</p>
                        <p className={cn("text-2xl font-black font-mono tracking-tighter", tile.color)}>
                            {typeof tile.val === 'number' ? tile.val.toLocaleString() : tile.val}
                        </p>
                        <div className="mt-2 flex items-center gap-2">
                            <span className="w-1 h-1 rounded-full bg-current opacity-40" />
                            <span className="text-[8px] font-black uppercase tracking-widest opacity-40">{tile.sub}</span>
                        </div>
                    </div>
                ))}
            </div>

            {/* Neural Integrity Meter */}
            <div className="pt-2 relative z-10">
                <div className="flex justify-between items-center mb-3">
                    <div className="flex items-center gap-3">
                        <TrendingUp size={16} className="text-tradeiq-primary animate-pulse" />
                        <span className="text-[10px] text-tradeiq-text-vibrant font-black uppercase tracking-[3px]">Neural Confidence Matrix</span>
                    </div>
                    <div className="flex items-center gap-4">
                        <span className="text-[10px] text-tradeiq-text-dim font-bold uppercase tracking-widest opacity-40">System Lock: 100%</span>
                        <span className="text-lg font-black font-mono text-tradeiq-primary hud-text-glow">{signal.confidence_pct}%</span>
                    </div>
                </div>
                <div className="h-2 bg-tradeiq-base/50 rounded-full overflow-hidden border border-white/10 p-[1px] shadow-inner">
                    <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: `${signal.confidence_pct}%` }}
                        transition={{ duration: 1.5, ease: "circOut" }}
                        className={cn(
                            "h-full rounded-full relative overflow-hidden shadow-glow-primary",
                            isBuy ? "bg-gradient-to-r from-tradeiq-primary to-tradeiq-bull" : "bg-gradient-to-r from-tradeiq-primary to-tradeiq-bear"
                        )}
                    >
                        <div className="absolute inset-0 bg-shimmer opacity-30" />
                    </motion.div>
                </div>
            </div>

            {/* Footer Interaction HUD */}
            <div className="mt-6 flex justify-between items-center opacity-40 group-hover:opacity-100 transition-opacity">
                <div className="flex gap-4">
                    <button className="p-2 glass rounded-lg hover:text-tradeiq-primary transition-colors"><Star size={16} /></button>
                    <button className="p-2 glass rounded-lg hover:text-tradeiq-primary transition-colors"><Bell size={16} /></button>
                    <button className="p-2 glass rounded-lg hover:text-tradeiq-primary transition-colors"><Share2 size={16} /></button>
                </div>
                <button className="flex items-center gap-2 text-[10px] font-black uppercase tracking-[3px] text-tradeiq-text-vibrant group/btn">
                    Access Deep Logic
                    <ChevronRight size={14} className="group-hover/btn:translate-x-1 transition-transform" />
                </button>
            </div>
        </motion.div>
    )
}

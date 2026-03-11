'use client'
import React from 'react'
import { motion } from 'framer-motion'
import { 
    BarChart3, 
    CandlestickChart, 
    Database, 
    Globe, 
    Newspaper, 
    Users, 
    Target, 
    TrendingUp, 
    Cpu,
    LucideIcon
} from 'lucide-react'
import { cn } from '@/lib/utils'

const LAYERS = [
    { key: 'technical', label: 'Technical_Vector', icon: BarChart3, weight: '20%' },
    { key: 'candlestick', label: 'Pattern_Matrix', icon: CandlestickChart, weight: '10%' },
    { key: 'volume', label: 'Liquidity_Flow', icon: TrendingUp, weight: '12%' },
    { key: 'fundamental', label: 'Structural_Intel', icon: Database, weight: '10%' },
    { key: 'news', label: 'Neural_Sentiment', icon: Newspaper, weight: '14%' },
    { key: 'social', label: 'Social_Breadth', icon: Users, weight: '6%' },
    { key: 'options', label: 'Derivative_Skew', icon: Target, weight: '8%' },
    { key: 'institutional', label: 'S_Money_Hook', icon: Target, weight: '8%' },
    { key: 'ai_ensemble', label: 'Ensemble_Core', icon: Cpu, weight: '12%' },
]

export default function LayerScoreBreakdown({ scores }) {
    return (
        <div className="space-y-5 font-display">
            {LAYERS.map((layer, index) => {
                const score = scores[layer.key] || 50
                const isBullish = score > 65
                const isBearish = score < 35
                const Icon = layer.icon

                return (
                    <div key={layer.key} className="space-y-2 group">
                        <div className="flex justify-between items-center">
                            <div className="flex items-center gap-3">
                                <div className={cn(
                                    "w-8 h-8 rounded-lg glass bg-white/5 flex items-center justify-center border border-white/5 transition-all duration-500",
                                    isBullish ? "text-tradeiq-bull border-tradeiq-bull/30" : isBearish ? "text-tradeiq-bear border-tradeiq-bear/30" : "text-tradeiq-text-dim"
                                )}>
                                    <Icon size={14} className={cn("transition-transform duration-500", isBullish && "scale-110", isBearish && "rotate-12")} />
                                </div>
                                <div className="flex flex-col">
                                    <span className="text-[9px] font-black text-white italic uppercase tracking-[2px]">{layer.label}</span>
                                    <span className="text-[7px] font-bold text-tradeiq-text-dim uppercase tracking-widest opacity-60">Weight: {layer.weight}</span>
                                </div>
                            </div>
                            
                            <div className="flex items-center gap-3">
                                <span className={cn(
                                    "text-sm font-black italic font-num tracking-tight transition-all duration-500",
                                    isBullish ? "text-tradeiq-bull hud-text-glow" : isBearish ? "text-tradeiq-bear hud-text-glow" : "text-white/60"
                                )}>
                                    {score.toFixed(1)}
                                </span>
                                <div className={cn(
                                    "w-1 h-1 rounded-full",
                                    isBullish ? "bg-tradeiq-bull shadow-glow-bull animate-pulse" : isBearish ? "bg-tradeiq-bear shadow-glow-bear" : "bg-white/10"
                                )} />
                            </div>
                        </div>

                        <div className="h-1.5 bg-white/5 rounded-full overflow-hidden border border-white/5 p-[0.5px] relative">
                            <motion.div
                                initial={{ width: 0 }}
                                animate={{ width: `${score}%` }}
                                transition={{ duration: 1.5, delay: index * 0.05, ease: "circOut" }}
                                className={cn(
                                    "h-full rounded-full relative overflow-hidden",
                                    isBullish 
                                        ? "bg-gradient-to-r from-tradeiq-bull/40 to-tradeiq-bull shadow-glow-bull" 
                                        : isBearish 
                                            ? "bg-gradient-to-r from-tradeiq-bear/40 to-tradeiq-bear shadow-glow-bear" 
                                            : "bg-gradient-to-r from-white/10 to-tradeiq-text-dim"
                                )}
                            >
                                <div className="absolute inset-0 bg-shimmer opacity-20" />
                            </motion.div>
                        </div>
                    </div>
                )
            })}
        </div>
    )
}

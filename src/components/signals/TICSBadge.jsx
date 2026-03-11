'use client'
import React from 'react'
import { motion } from 'framer-motion'
import { cn } from '@/lib/utils'

const getTICSConfig = (score) => {
    if (score >= 85) return { label: 'ELITE_ALPHA', bg: 'bg-tradeiq-bull/10 border-tradeiq-bull/40', shadow: 'shadow-glow-bull', text: 'text-tradeiq-bull' }
    if (score >= 72) return { label: 'SECURE_LONG', bg: 'bg-tradeiq-bull/5 border-tradeiq-bull/20', shadow: '', text: 'text-tradeiq-bull/80' }
    if (score >= 45) return { label: 'NEUTRAL_CORE', bg: 'bg-white/5 border-white/10', shadow: '', text: 'text-tradeiq-text-dim' }
    if (score >= 25) return { label: 'TACTICAL_SHORT', bg: 'bg-tradeiq-bear/5 border-tradeiq-bear/20', shadow: '', text: 'text-tradeiq-bear/80' }
    return { label: 'HIGH_RISK_SHORT', bg: 'bg-tradeiq-bear/10 border-tradeiq-bear/40', shadow: 'shadow-glow-bear', text: 'text-tradeiq-bear' }
}

export default function TICSBadge({ score, className }) {
    const config = getTICSConfig(score)

    return (
        <div className={cn(
            "relative flex flex-col items-center justify-center p-4 min-w-[100px] border transition-all duration-700 font-display",
            config.bg,
            config.shadow,
            "hud-notch",
            className
        )}>
            {/* Corner Indicators */}
            <div className="absolute top-1 left-1 w-1.5 h-1.5 border-t border-l border-current opacity-40" />
            <div className="absolute bottom-1 right-1 w-1.5 h-1.5 border-b border-r border-current opacity-40" />

            <div className="relative z-10 flex flex-col items-center">
                <motion.span
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className={cn("text-3xl font-black italic tracking-tighter leading-none hud-text-glow", config.text)}
                >
                    {score.toFixed(1)}
                </motion.span>
                <div className="h-px w-full bg-current opacity-20 my-2" />
                <span className={cn("text-[8px] font-black uppercase tracking-[3px] opacity-60 leading-tight text-center max-w-[80px]", config.text)}>
                    {config.label}
                </span>
            </div>

            {/* Background Flair */}
            <div className="absolute inset-0 scan-line opacity-5" />
        </div>
    )
}

'use client'
import React from 'react'
import { motion } from 'framer-motion'
import { useMarketStore } from '@/store/marketStore'
import { cn } from '@/lib/utils'

export default function MarketSelector() {
    const { selectedMarket, setSelectedMarket, markets } = useMarketStore()

    return (
        <div className="flex gap-5 overflow-x-auto pb-6 custom-scrollbar-hide -mx-2 px-2 relative z-10">
            {markets.map((market) => {
                const isActive = selectedMarket === market.slug

                return (
                    <motion.button
                        key={market.slug}
                        whileHover={{ y: -2, scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                        onClick={() => setSelectedMarket(market.slug)}
                        className={cn(
                            "flex items-center gap-4 px-6 py-4 rounded-xl transition-all duration-500 relative shrink-0 overflow-hidden group",
                            isActive
                                ? "glass border-tradeiq-primary/40 bg-tradeiq-primary/5 shadow-[0_0_20px_rgba(34,211,238,0.15)]"
                                : "bg-white/5 border border-white/5 text-tradeiq-text-dim hover:border-white/10 hover:bg-white/10"
                        )}
                    >
                        {/* HUD Indicators */}
                        {isActive && (
                            <>
                                <motion.div
                                    layoutId="market-focus-bar"
                                    className="absolute bottom-0 left-0 right-0 h-[3px] bg-tradeiq-primary shadow-[0_0_15px_rgba(34,211,238,0.8)]"
                                />
                                <div className="absolute top-0 right-5 w-4 h-[1px] bg-tradeiq-primary/40" />
                            </>
                        )}

                        <div className={cn(
                            "w-12 h-12 glass rounded-xl flex items-center justify-center text-3xl shadow-2xl transition-all duration-500",
                            isActive ? "border-tradeiq-primary/20 scale-110 shadow-glow-primary" : "border-white/5 grayscale group-hover:grayscale-0"
                        )}>
                            {market.flag}
                        </div>

                        <div className="text-left">
                            <p className={cn(
                                "text-[11px] font-black uppercase tracking-[3px] transition-colors",
                                isActive ? "text-tradeiq-text-vibrant hud-text-glow" : "text-tradeiq-text-dim"
                            )}>
                                {market.name}
                            </p>
                            <div className="flex items-center gap-2 mt-1">
                                <span className={cn(
                                    "w-1 h-1 rounded-full",
                                    isActive ? "bg-tradeiq-primary animate-pulse" : "bg-white/20"
                                )} />
                                <p className="text-[8px] font-black text-tradeiq-text-dim/60 uppercase tracking-[2px] truncate max-w-[120px]">
                                    {market.exchanges}
                                </p>
                            </div>
                        </div>
                    </motion.button>
                )
            })}
        </div>
    )
}

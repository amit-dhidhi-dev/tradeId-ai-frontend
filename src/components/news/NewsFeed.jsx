'use client'
import React from 'react'
import { motion } from 'framer-motion'
import { Newspaper, TrendingUp, TrendingDown, Clock, ExternalLink, Flame } from 'lucide-react'
import { cn } from '@/lib/utils'

import { useQuery } from '@tanstack/react-query'
import axios from 'axios'
import { useMarketStore } from '@/store/marketStore'
import { formatDistanceToNow } from 'date-fns'

export default function NewsFeed() {
    const { selectedMarket } = useMarketStore()

    const { data: news = [], isLoading } = useQuery({
        queryKey: ['news', selectedMarket],
        queryFn: async () => {
            const res = await axios.get(`${process.env.NEXT_PUBLIC_API_URL}/api/v1/news?market=${selectedMarket}`)
            return res.data
        }
    })

    if (isLoading) {
        return (
            <div className="space-y-4">
                {[1, 2, 3].map(i => (
                    <div key={i} className="h-32 glass animate-pulse rounded-2xl bg-white/5 border-white/5" />
                ))}
            </div>
        )
    }

    if (news.length === 0) {
        return (
            <div className="py-16 text-center glass rounded-[28px] border-dashed border-white/10 bg-white/[0.01]">
                <Newspaper className="mx-auto text-tradeiq-text-dim mb-4 opacity-10" size={48} />
                <p className="text-tradeiq-text-dim text-[10px] font-black uppercase tracking-[3px] italic">No Neural Intel Recorded for this Sector.</p>
            </div>
        )
    }

    return (
        <div className="space-y-5 font-display">
            {news.map((item) => {
                const isBullish = item.sentiment_score > 0.3
                const isBearish = item.sentiment_score < -0.3

                return (
                    <motion.div
                        key={item.id}
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        className={cn(
                            "glass glass-hover rounded-[24px] p-6 relative overflow-hidden group border-white/5 bg-white/[0.02] shadow-xl",
                            isBullish ? "tile-glow-bull" : isBearish ? "tile-glow-bear" : ""
                        )}
                    >
                        <div className="absolute inset-0 scan-line opacity-5" />
                        
                        <div className="flex justify-between items-start mb-4 relative z-10">
                            <div className="flex items-center gap-3">
                                <span className="text-[9px] font-black text-tradeiq-primary uppercase tracking-[2px] italic border-b border-tradeiq-primary/30">{item.source}</span>
                                <div className="w-1 h-1 rounded-full bg-white/10" />
                                <div className="flex items-center gap-2 text-[9px] text-tradeiq-text-dim font-black uppercase tracking-widest">
                                    <Clock size={12} className="opacity-40" />
                                    {formatDistanceToNow(new Date(item.published_at), { addSuffix: true })}
                                </div>
                            </div>
                            <div className="flex gap-1">
                                {Array.from({ length: item.impact_score }).map((_, i) => (
                                    <Flame key={i} size={14} className="text-tradeiq-accent shadow-glow-primary animate-pulse" />
                                ))}
                            </div>
                        </div>

                        <h4 className="text-sm font-black text-white mb-3 group-hover:text-tradeiq-primary transition-all duration-300 leading-tight italic tracking-tight relative z-10">
                            {item.headline}
                        </h4>

                        <p className="text-[11px] text-tradeiq-text-dim font-medium line-clamp-2 mb-5 leading-relaxed relative z-10">
                            {item.summary}
                        </p>

                        <div className="flex justify-between items-center relative z-10">
                            <div className={cn(
                                "flex items-center gap-2 px-3 py-1.5 rounded-xl text-[9px] font-black uppercase tracking-widest italic border",
                                isBullish ? "text-tradeiq-bull bg-tradeiq-bull/10 border-tradeiq-bull/20" : isBearish ? "text-tradeiq-bear bg-tradeiq-bear/10 border-tradeiq-bear/20" : "text-tradeiq-text-dim bg-white/5 border-white/10"
                            )}>
                                {isBullish ? <TrendingUp size={12} /> : isBearish ? <TrendingDown size={12} /> : null}
                                {item.sentiment_label || 'Neutral_Intel'}
                            </div>

                            <button className="p-2.5 glass bg-white/5 rounded-xl border border-white/5 text-tradeiq-text-dim hover:text-white hover:border-tradeiq-primary/30 transition-all active:scale-90">
                                <ExternalLink size={16} />
                            </button>
                        </div>
                    </motion.div>
                )
            })}
        </div>
    )
}

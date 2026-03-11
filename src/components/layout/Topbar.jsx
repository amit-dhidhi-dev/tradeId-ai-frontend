'use client'
import React from 'react'
import { motion } from 'framer-motion'
import { Search, Bell, Menu, User, Flame } from 'lucide-react'
import { cn } from '@/lib/utils'

export default function Topbar() {
    return (
        <header className="h-20 border-b border-white/5 flex items-center justify-between px-10 sticky top-0 z-[45] shadow-2xl glass rounded-none border-x-0 border-t-0 bg-tradeiq-base/80">
            {/* HUD Scanline Overlay */}
            <div className="absolute inset-0 scan-line opacity-10 pointer-events-none" />
            <div className="absolute bottom-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-tradeiq-primary/20 to-transparent" />

            <div className="flex items-center gap-10 relative z-10">
                <button className="md:hidden text-tradeiq-text-dim hover:text-tradeiq-primary transition-colors">
                    <Menu size={24} />
                </button>

                {/* Tactical Status Badge */}
                <div className="flex items-center gap-3 px-5 py-2 glass bg-white/5 border border-white/10 rounded-xl">
                    <div className="relative">
                        <div className="w-2.5 h-2.5 rounded-full bg-tradeiq-bull shadow-[0_0_10px_rgba(16,185,129,0.5)] animate-pulse" />
                        <div className="absolute inset-0 w-2.5 h-2.5 rounded-full bg-tradeiq-bull animate-ping opacity-20" />
                    </div>
                    <span className="text-[10px] font-black text-tradeiq-text-vibrant uppercase tracking-[3px] font-display hud-text-glow">NETWORK: NSE LIVE</span>
                </div>

                {/* Cyber Index Ticker */}
                <div className="hidden xl:flex items-center gap-12 ml-4">
                    {[
                        { label: 'NIFTY 50', val: '22,493.50', chg: '+1.24%', up: true },
                        { label: 'BANK NIFTY', val: '47,820.15', chg: '+0.85%', up: true }
                    ].map((idx, i) => (
                        <div key={i} className="flex flex-col group cursor-pointer">
                            <span className="text-[8px] font-black text-tradeiq-text-dim uppercase tracking-[3px] mb-1 group-hover:text-tradeiq-primary transition-colors">{idx.label}</span>
                            <div className="flex items-center gap-3">
                                <span className="font-mono font-black text-[15px] text-tradeiq-text-vibrant tracking-tighter group-hover:hud-text-glow transition-all">{idx.val}</span>
                                <div className={cn(
                                    "text-[9px] font-black font-mono border rounded px-1.5 py-0.5",
                                    idx.up
                                        ? "text-tradeiq-bull border-tradeiq-bull/20 bg-tradeiq-bull/5 shadow-[0_0_8px_rgba(16,185,129,0.1)]"
                                        : "text-tradeiq-bear border-tradeiq-bear/20 bg-tradeiq-bear/5"
                                )}>
                                    {idx.chg}
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            <div className="flex items-center gap-8 flex-1 justify-end max-w-4xl relative z-10">
                {/* Search Bar HUD */}
                <div className="relative group flex-1 hidden lg:block max-w-[400px]">
                    <Search size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-tradeiq-text-dim group-focus-within:text-tradeiq-primary transition-all opacity-50" />
                    <input
                        type="text"
                        placeholder="SCAN PROTOCOL [SYMBOL / SECTOR]..."
                        className="w-full bg-white/5 border border-white/5 rounded-xl py-3 pl-12 pr-4 text-[10px] font-black tracking-widest text-tradeiq-text-vibrant focus:outline-none focus:border-tradeiq-primary/40 focus:bg-white/[0.08] focus:shadow-[0_0_20px_rgba(34,211,238,0.1)] transition-all placeholder:text-tradeiq-text-dim/40 uppercase"
                    />
                </div>

                <div className="flex items-center gap-6">
                    <button className="relative p-3 text-tradeiq-text-dim hover:text-tradeiq-primary transition-all glass bg-white/5 rounded-xl active:scale-95 group border-white/10">
                        <Bell size={18} className="group-hover:rotate-12 transition-transform" />
                        <span className="absolute top-2.5 right-2.5 w-2 h-2 bg-tradeiq-primary rounded-full shadow-[0_0_10px_rgba(34,211,238,0.8)]" />
                    </button>

                    <div className="flex items-center gap-4 glass bg-white/5 p-1.5 pr-5 rounded-xl cursor-pointer hover:border-tradeiq-primary/30 transition-all active:scale-95 group border-white/10">
                        <div className="w-10 h-10 rounded-[10px] bg-gradient-to-br from-tradeiq-primary via-tradeiq-secondary to-tradeiq-accent p-[1px] shadow-[0_0_15px_rgba(34,211,238,0.2)] group-hover:shadow-[0_0_25px_rgba(34,211,238,0.3)] transition-all">
                            <div className="w-full h-full bg-tradeiq-base rounded-[9px] flex items-center justify-center text-tradeiq-text-vibrant">
                                <User size={20} className="fill-current opacity-70 group-hover:opacity-100 transition-opacity" />
                            </div>
                        </div>
                        <div className="hidden sm:block">
                            <p className="text-[11px] font-black text-tradeiq-text-vibrant font-display tracking-widest uppercase">Investor_99</p>
                            <div className="flex items-center gap-1.5 mt-0.5">
                                <div className="w-1 h-1 rounded-full bg-tradeiq-primary" />
                                <p className="text-[8px] font-black text-tradeiq-primary uppercase tracking-[2px]">SECURE TIER</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </header>
    )
}

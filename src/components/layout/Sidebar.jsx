'use client'
import React from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { motion } from 'framer-motion'
import {
    BarChart3,
    LayoutDashboard,
    Star,
    Bell,
    Briefcase,
    Settings,
    ShieldCheck,
    ChevronLeft,
    ChevronRight
} from 'lucide-react'
import { cn } from '@/lib/utils'

const navItems = [
    { icon: LayoutDashboard, label: 'Signal Feed', href: '/' },
    { icon: Star, label: 'My Watchlist', href: '/watchlist' },
    { icon: Bell, label: 'Alerts', href: '/alerts', badge: 3 },
    { icon: BarChart3, label: 'Performance', href: '/report' },
    { icon: Briefcase, label: 'Portfolio', href: '/portfolio' },
    { icon: Settings, label: 'Settings', href: '/settings' },
]

export default function Sidebar() {
    const pathname = usePathname()
    const [collapsed, setCollapsed] = React.useState(false)

    return (
        <motion.div
            animate={{ width: collapsed ? 80 : 280 }}
            className="h-screen bg-tradeiq-base/95 border-r border-white/5 flex flex-col sticky top-0 transition-all duration-500 z-50 shrink-0 shadow-[20px_0_40px_rgba(0,0,0,0.4)] overflow-hidden"
        >
            {/* Mesh Background for Sidebar */}
            <div className="absolute inset-0 bg-mesh opacity-20 pointer-events-none" />

            {/* Logo Section */}
            <div className="p-8 flex items-center gap-4 relative z-10">
                <div className="w-12 h-12 glass rounded-2xl flex items-center justify-center shrink-0 shadow-[0_0_30px_rgba(34,211,238,0.2)] border-tradeiq-primary/20 group">
                    <ShieldCheck size={26} className="text-tradeiq-primary drop-shadow-[0_0_8px_rgba(34,211,238,0.5)] transition-transform group-hover:rotate-12" />
                </div>
                {!collapsed && (
                    <motion.div
                        initial={{ opacity: 0, x: -10 }}
                        animate={{ opacity: 1, x: 0 }}
                        className="flex flex-col"
                    >
                        <span className="text-2xl font-black font-display tracking-tighter text-tradeiq-text-vibrant leading-none">
                            TRADE<span className="text-tradeiq-primary hud-text-glow">IQ</span>
                        </span>
                        <span className="text-[9px] font-black text-tradeiq-text-dim tracking-[3px] mt-1 opacity-50 uppercase">Neural OS v4.1</span>
                    </motion.div>
                )}
            </div>

            {/* Nav Items */}
            <nav className="flex-1 px-4 py-8 space-y-2 overflow-y-auto custom-scrollbar relative z-10">
                {navItems.map((item) => {
                    const isActive = pathname === item.href
                    return (
                        <Link key={item.href} href={item.href}>
                            <motion.div
                                whileHover={{ x: 4 }}
                                className={cn(
                                    "flex items-center gap-4 px-5 py-4 rounded-xl transition-all duration-300 group relative overflow-hidden",
                                    isActive
                                        ? "bg-tradeiq-primary/10 text-tradeiq-primary border border-tradeiq-primary/20"
                                        : "text-tradeiq-text-dim hover:bg-white/5 hover:text-tradeiq-text-main"
                                )}
                            >
                                {isActive && (
                                    <motion.div
                                        layoutId="sidebar-active"
                                        className="absolute left-0 w-1 h-8 bg-tradeiq-primary rounded-r-full shadow-[0_0_15px_rgba(34,211,238,0.8)]"
                                    />
                                )}

                                <item.icon
                                    size={20}
                                    className={cn(
                                        "shrink-0 transition-all duration-300",
                                        isActive ? "text-tradeiq-primary hud-text-glow scale-110" : "text-tradeiq-text-dim group-hover:text-tradeiq-primary"
                                    )}
                                />

                                {!collapsed && (
                                    <motion.span
                                        initial={{ opacity: 0 }}
                                        animate={{ opacity: 1 }}
                                        className={cn(
                                            "text-sm font-black tracking-[1px] uppercase transition-colors",
                                            isActive ? "text-tradeiq-text-vibrant" : "text-tradeiq-text-dim"
                                        )}
                                    >
                                        {item.label}
                                    </motion.span>
                                )}

                                {item.badge && !collapsed && (
                                    <span className="ml-auto bg-tradeiq-primary text-tradeiq-base text-[9px] font-black px-2 py-0.5 rounded-sm shadow-[0_0_10px_rgba(34,211,238,0.4)]">
                                        {item.badge}
                                    </span>
                                )}
                            </motion.div>
                        </Link>
                    )
                })}
            </nav>

            {/* Tactical Upgrade Module */}
            {!collapsed && (
                <div className="px-5 py-6 mt-auto">
                    <div className="glass bg-tradeiq-primary/5 rounded-[20px] p-6 relative group border-tradeiq-primary/20 hud-notch">
                        <div className="absolute inset-0 scan-line opacity-20 pointer-events-none" />
                        <div className="relative z-10">
                            <div className="flex items-center gap-2 mb-3">
                                <div className="w-2 h-2 rounded-full bg-tradeiq-primary animate-pulse" />
                                <span className="text-[9px] font-black text-tradeiq-primary uppercase tracking-[3px]">Tier: Standard</span>
                            </div>
                            <h5 className="text-[15px] font-black text-tradeiq-text-vibrant mb-2 tracking-tight">Access Pro Signals</h5>
                            <p className="text-[11px] font-bold text-tradeiq-text-dim mb-5 leading-relaxed opacity-70">
                                Unlock institutional neural matrices and high-velocity alerts.
                            </p>
                            <button className="w-full bg-tradeiq-primary/10 hover:bg-tradeiq-primary text-tradeiq-primary hover:text-tradeiq-base text-[10px] font-black py-3.5 rounded-xl transition-all border border-tradeiq-primary/30 uppercase tracking-[2px] active:scale-95">
                                Initialize Pro Upgrade
                            </button>
                        </div>
                    </div>
                </div>
            )}

            {/* Footer Control */}
            <div className="p-4 border-t border-white/5 relative z-10">
                <button
                    onClick={() => setCollapsed(!collapsed)}
                    className="w-full flex items-center justify-center p-3 rounded-xl text-tradeiq-text-dim hover:bg-white/5 hover:text-tradeiq-primary transition-all group"
                >
                    {collapsed ? <ChevronRight size={20} /> : <div className="flex items-center gap-3 w-full px-2 opacity-50 group-hover:opacity-100 transition-opacity">
                        <ChevronLeft size={18} />
                        <span className="text-[10px] font-black uppercase tracking-[2px]">Core Interface Lock</span>
                    </div>}
                </button>
            </div>
        </motion.div>
    )
}

'use client'
import React from 'react'
import { motion } from 'framer-motion'
import { 
    Settings, 
    User, 
    Shield, 
    Bell, 
    Globe, 
    Zap, 
    Key, 
    LogOut,
    Smartphone,
    CreditCard,
    ChevronRight,
    Terminal,
    Database,
    Moon
} from 'lucide-react'
import { cn } from '@/lib/utils'

export default function SettingsPage() {
    return (
        <div className="space-y-10 pb-12">
            {/* Header Section */}
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8">
                <div>
                    <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 mb-4">
                        <Settings size={14} className="text-tradeiq-text-muted" />
                        <span className="text-[10px] font-black text-tradeiq-text-dim uppercase tracking-widest">System Configuration</span>
                    </div>
                    <h1 className="text-4xl md:text-5xl font-black text-white tracking-tight">
                        Neural <span className="text-tradeiq-primary">Settings</span>
                    </h1>
                    <p className="text-tradeiq-text-dim text-sm mt-3 max-w-xl">
                        Customize your terminal experience, security protocols, and integration pathways.
                    </p>
                </div>

                <div className="flex items-center gap-3">
                    <button className="flex items-center gap-2 px-6 py-3 bg-tradeiq-primary text-tradeiq-base rounded-xl font-black uppercase tracking-widest text-[11px] shadow-lg shadow-tradeiq-primary/20 hover:scale-105 transition-all">
                        <Database size={18} /> Backup Matrix
                    </button>
                </div>
            </div>

            {/* Settings Layout */}
            <div className="grid grid-cols-1 xl:grid-cols-12 gap-8">
                {/* Navigation Sidebar */}
                <div className="xl:col-span-3 space-y-2">
                    {[
                        { icon: User, label: 'Account Identity', active: true },
                        { icon: Shield, label: 'Security & Auth', active: false },
                        { icon: Bell, label: 'Neural Alerts', active: false },
                        { icon: Terminal, label: 'API Integrations', active: false },
                        { icon: CreditCard, label: 'Billing & Tiers', active: false },
                        { icon: Globe, label: 'Locale & Region', active: false },
                        { icon: Smartphone, label: 'Connected Devices', active: false },
                    ].map((item, i) => (
                        <button 
                            key={i} 
                            className={cn(
                                "w-full flex items-center gap-4 px-5 py-4 rounded-xl transition-all duration-300 group",
                                item.active 
                                    ? "bg-tradeiq-primary/10 text-tradeiq-primary border border-tradeiq-primary/20 shadow-glow-primary" 
                                    : "text-tradeiq-text-dim hover:bg-white/5 hover:text-white"
                            )}
                        >
                            <item.icon size={18} className={item.active ? "text-tradeiq-primary" : "text-tradeiq-text-dim group-hover:text-tradeiq-primary"} />
                            <span className="text-[11px] font-black uppercase tracking-[1px]">{item.label}</span>
                            {item.active && <ChevronRight size={14} className="ml-auto" />}
                        </button>
                    ))}

                    <div className="pt-8 space-y-2">
                        <button className="w-full flex items-center gap-4 px-5 py-4 rounded-xl text-tradeiq-bear hover:bg-tradeiq-bear/5 transition-all group">
                            <LogOut size={18} className="text-tradeiq-bear" />
                            <span className="text-[11px] font-black uppercase tracking-[1px]">Terminate Session</span>
                        </button>
                    </div>
                </div>

                {/* Main Content Area */}
                <div className="xl:col-span-9 space-y-8">
                    {/* User Profile Card */}
                    <div className="glass rounded-3xl border border-white/5 p-8 relative overflow-hidden group">
                        <div className="absolute top-0 right-0 w-64 h-64 bg-tradeiq-primary/5 rounded-full blur-[80px] pointer-events-none" />
                        <div className="flex flex-col md:flex-row items-center gap-8 relative z-10">
                            <div className="w-24 h-24 rounded-3xl border-2 border-tradeiq-primary/30 p-1 group-hover:border-tradeiq-primary transition-colors">
                                <div className="w-full h-full glass rounded-2xl flex items-center justify-center font-black text-3xl text-tradeiq-primary hover:scale-105 transition-transform cursor-pointer">
                                    I99
                                </div>
                            </div>
                            <div className="flex-1 text-center md:text-left">
                                <h3 className="text-2xl font-black text-white italic tracking-tight mb-1">INVESTOR_99</h3>
                                <div className="flex flex-wrap justify-center md:justify-start items-center gap-4 mb-4">
                                    <span className="px-3 py-1 rounded-full bg-tradeiq-primary/10 text-tradeiq-primary text-[9px] font-black uppercase border border-tradeiq-primary/20 tracking-widest shadow-glow-primary">Secure Tier</span>
                                    <span className="text-[10px] text-tradeiq-text-dim font-bold uppercase tracking-widest">investor.prime@tradeiq.ai</span>
                                    <div className="w-1 h-1 rounded-full bg-white/10 hidden md:block" />
                                    <span className="text-[10px] text-tradeiq-text-dim font-bold uppercase tracking-widest">Active Since 2024</span>
                                </div>
                                <button className="px-6 py-2.5 glass-hover bg-white/5 border border-white/10 text-[10px] font-black text-tradeiq-text-vibrant uppercase tracking-widest transition-all">
                                    Edit Neural Identity
                                </button>
                            </div>
                        </div>
                    </div>

                    {/* Preferences Grid */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        {/* System Preferences */}
                        <div className="glass rounded-3xl border border-white/5 p-8">
                            <h4 className="text-[11px] font-black text-white uppercase tracking-[2px] mb-8 flex items-center gap-3 italic">
                                <Zap size={16} className="text-tradeiq-primary" /> Core Operational Prefs
                            </h4>
                            <div className="space-y-6">
                                {[
                                    { label: 'Neural OS Mode', value: 'Cyber-Modern', icon: Moon },
                                    { label: 'Latency Protocol', value: 'Matrix-Edge (42ms)', icon: Zap },
                                    { label: 'Security Handshake', value: 'Biometric-MFA', icon: Shield },
                                ].map((pref, i) => (
                                    <div key={i} className="flex items-center justify-between group cursor-pointer hover:bg-white/[0.01] p-2 rounded-xl transition-all">
                                        <div className="flex items-center gap-3">
                                            <div className="p-2 rounded-lg bg-white/5 text-tradeiq-text-dim group-hover:text-tradeiq-primary transition-colors">
                                                <pref.icon size={16} />
                                            </div>
                                            <span className="text-xs font-bold text-tradeiq-text-main opacity-80">{pref.label}</span>
                                        </div>
                                        <div className="flex items-center gap-2">
                                            <span className="text-[10px] font-black text-tradeiq-primary uppercase italic">{pref.value}</span>
                                            <ChevronRight size={14} className="text-tradeiq-text-dim opacity-0 group-hover:opacity-100 transition-opacity" />
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* Security Matrix */}
                        <div className="glass rounded-3xl border border-white/5 p-8">
                            <h4 className="text-[11px] font-black text-white uppercase tracking-[2px] mb-8 flex items-center gap-3 italic">
                                <Key size={16} className="text-tradeiq-secondary" /> Authentication Matrix
                            </h4>
                            <div className="space-y-6">
                                <div>
                                    <div className="flex justify-between items-center mb-3">
                                        <p className="text-[10px] font-black text-tradeiq-text-dim uppercase tracking-widest">Biometric Integrity</p>
                                        <span className="text-[9px] font-black text-tradeiq-bull uppercase italic">Optimal</span>
                                    </div>
                                    <div className="h-1.5 bg-white/5 rounded-full overflow-hidden">
                                        <div className="h-full bg-tradeiq-bull rounded-full" style={{ width: '92%' }} />
                                    </div>
                                </div>
                                <div className="pt-2">
                                    <p className="text-[10px] font-black text-tradeiq-text-dim uppercase tracking-widest mb-4">Integrations Pipeline</p>
                                    <div className="flex flex-wrap gap-2">
                                        {['Binance', 'MetaMask', 'NSE-API', 'TradingView'].map(app => (
                                            <span key={app} className="px-3 py-1.5 rounded-lg bg-white/5 border border-white/10 text-[9px] font-black text-tradeiq-text-main hover:border-tradeiq-primary transition-all cursor-default">{app}</span>
                                        ))}
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Subscription Module */}
                    <div className="glass bg-tradeiq-primary/5 rounded-[32px] p-8 border border-tradeiq-primary/20 relative overflow-hidden group">
                        <div className="absolute top-0 right-0 w-full h-[2px] bg-gradient-to-r from-transparent via-tradeiq-primary/30 to-transparent scale-x-0 group-hover:scale-x-100 transition-transform duration-700" />
                        <div className="flex flex-col md:flex-row items-center justify-between gap-8">
                            <div>
                                <h4 className="text-xl font-black text-white italic tracking-tight mb-2 uppercase">Neural Access <span className="text-tradeiq-primary">Pro Matrix</span></h4>
                                <p className="text-[13px] text-tradeiq-text-dim font-bold leading-relaxed max-w-lg mb-6 opacity-70">
                                    Unlock ultra-low latency signals, institutional dark-pool intelligence, and priority neural compute clusters.
                                </p>
                                <div className="flex gap-4">
                                    <button className="px-8 py-3 bg-tradeiq-primary text-tradeiq-base rounded-xl font-black uppercase tracking-widest text-[11px] shadow-glow-primary hover:scale-105 transition-all">
                                        Activate Cluster
                                    </button>
                                    <button className="px-8 py-3 glass bg-white/5 border border-white/10 text-white rounded-xl font-black uppercase tracking-widest text-[11px] hover:bg-white/10 transition-all">
                                        Compare Tiers
                                    </button>
                                </div>
                            </div>
                            <div className="text-center md:text-right">
                                <p className="text-[10px] font-black text-tradeiq-text-dim uppercase mb-1">Standard Cost</p>
                                <p className="text-4xl font-black text-white italic font-display">$129<span className="text-sm opacity-50 ml-1">/mo</span></p>
                                <p className="text-[9px] font-black text-tradeiq-bull uppercase tracking-[2px] mt-2">Billed Quarterly</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}

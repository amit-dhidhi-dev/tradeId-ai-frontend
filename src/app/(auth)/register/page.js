'use client'
import React from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ShieldCheck, Target, Zap, Waves, CreditCard, ChevronRight, ArrowLeft, Globe, Cpu, Activity, LayoutDashboard, Database, Lock } from 'lucide-react'
import Link from 'next/link'
import { cn } from '@/lib/utils'

const PLANS = [
    {
        name: 'Basic Matrix',
        price: '999',
        icon: Waves,
        color: 'text-tradeiq-text-dim',
        features: ['15 Neural signals / day', 'India + USA markets', '15 min Latency', 'Terminal support']
    },
    {
        name: 'Pro Neural',
        price: '2,999',
        icon: Zap,
        color: 'text-tradeiq-primary shadow-glow-primary',
        featured: true,
        features: ['Unlimited Tactical signals', 'All Global markets', 'Real-time TICS Score', 'Full neural logic']
    },
    {
        name: 'Elite Institutional',
        price: '7,499',
        icon: Target,
        color: 'text-tradeiq-secondary',
        features: ['Institutional API Hook', 'Backtest Neural Portal', 'Custom alert engine', 'Priority analyst desk']
    }
]

export default function RegisterPage() {
    const [step, setStep] = React.useState(1)
    const [selectedMarkets, setSelectedMarkets] = React.useState(['India'])
    const [riskProfile, setRiskProfile] = React.useState('Moderate')

    const toggleMarket = (m) => {
        if (selectedMarkets.includes(m)) setSelectedMarkets(selectedMarkets.filter(x => x !== m))
        else setSelectedMarkets([...selectedMarkets, m])
    }

    return (
        <div className="min-h-screen bg-tradeiq-base flex items-center justify-center p-6 relative overflow-hidden font-display">
            {/* Background Layering */}
            <div className="absolute inset-0 bg-mesh opacity-30 pointer-events-none" />
            <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-tradeiq-primary/50 to-transparent" />
            <div className="absolute inset-0 scan-line opacity-10 pointer-events-none" />

            <motion.div
                layout
                className="w-full max-w-[1000px] glass rounded-[44px] overflow-hidden flex flex-col md:flex-row relative z-10 border border-white/10 shadow-[0_40px_100px_rgba(0,0,0,0.6)]"
            >
                {/* Onboarding Control Panel (Sidebar) */}
                <div className="w-full md:w-80 bg-tradeiq-base/50 p-10 border-b md:border-b-0 md:border-r border-white/5 relative">
                    <div className="absolute inset-0 bg-dot-grid opacity-10 pointer-events-none" />
                    
                    <div className="flex items-center gap-4 mb-16 relative z-10">
                        <div className="w-10 h-10 glass bg-tradeiq-primary/10 rounded-xl flex items-center justify-center shadow-glow-primary border-tradeiq-primary/20">
                            <ShieldCheck size={22} className="text-tradeiq-primary" />
                        </div>
                        <div className="flex flex-col">
                            <span className="text-lg font-black text-white tracking-widest uppercase italic leading-none">ONBOARDING</span>
                            <span className="text-[9px] font-black text-tradeiq-text-dim uppercase tracking-[3px] mt-1">PROTOCOL v4.1</span>
                        </div>
                    </div>

                    <div className="space-y-12 relative z-10">
                        {[
                            { num: 1, label: 'Market Matrix', icon: Globe },
                            { num: 2, label: 'Risk Architecture', icon: Activity },
                            { num: 3, label: 'Intelligence Tier', icon: Database },
                        ].map((s) => (
                            <div key={s.num} className="flex items-center gap-5 group cursor-pointer" onClick={() => step > s.num && setStep(s.num)}>
                                <div className={cn(
                                    "w-10 h-10 rounded-2xl flex items-center justify-center text-xs font-black transition-all border",
                                    step === s.num ? "bg-tradeiq-primary/10 border-tradeiq-primary text-tradeiq-primary shadow-glow-primary" : step > s.num ? "bg-tradeiq-bull/10 border-tradeiq-bull text-tradeiq-bull" : "border-white/5 text-tradeiq-text-dim"
                                )}>
                                    <s.icon size={18} className={step === s.num ? "animate-pulse" : ""} />
                                </div>
                                <div className="flex flex-col">
                                    <span className={cn(
                                        "text-[10px] font-black tracking-widest uppercase italic",
                                        step === s.num ? "text-tradeiq-primary" : step > s.num ? "text-tradeiq-bull" : "text-tradeiq-text-dim/60"
                                    )}>{s.label}</span>
                                    {step === s.num && <span className="text-[8px] font-bold text-white uppercase tracking-tighter opacity-50">INITIALIZING...</span>}
                                    {step > s.num && <span className="text-[8px] font-bold text-tradeiq-bull uppercase tracking-tighter opacity-70">VALIDATED</span>}
                                </div>
                            </div>
                        ))}
                    </div>

                    <div className="mt-24 relative z-10">
                        <Link href="/login" className="flex items-center gap-3 text-[10px] font-black text-tradeiq-text-dim hover:text-white uppercase tracking-widest transition-all">
                            <ArrowLeft size={14} /> Back to Terminal Login
                        </Link>
                    </div>
                </div>

                {/* Content Stream */}
                <div className="flex-1 p-10 md:p-14 relative flex flex-col bg-white/[0.01]">
                    <div className="absolute top-10 right-10">
                        <LayoutDashboard size={24} className="text-white/5" />
                    </div>

                    <AnimatePresence mode="wait">
                        {step === 1 && (
                            <motion.div
                                key="step1"
                                initial={{ opacity: 0, x: 20 }}
                                animate={{ opacity: 1, x: 0 }}
                                exit={{ opacity: 0, x: -20 }}
                                className="space-y-10 flex-1"
                            >
                                <div>
                                    <h2 className="text-3xl font-black text-white italic tracking-tight uppercase mb-3">Target <span className="text-tradeiq-primary">Market Matrix</span></h2>
                                    <p className="text-tradeiq-text-dim text-xs font-medium max-w-md uppercase tracking-widest">Select the neural clusters you wish to intercept signals from.</p>
                                </div>

                                <div className="grid grid-cols-2 gap-4">
                                    {['India', 'USA', 'Crypto', 'Forex'].map(m => (
                                        <button 
                                            key={m} 
                                            onClick={() => toggleMarket(m)}
                                            className={cn(
                                                "p-8 glass rounded-3xl text-left transition-all group relative overflow-hidden border",
                                                selectedMarkets.includes(m) ? "bg-tradeiq-primary/10 border-tradeiq-primary/50 shadow-glow-primary/10" : "bg-white/5 border-white/5 hover:border-white/20"
                                            )}
                                        >
                                            {selectedMarkets.includes(m) && <Zap className="absolute top-4 right-4 text-tradeiq-primary" size={14} />}
                                            <p className={cn("text-xl font-black italic mb-2 transition-colors", selectedMarkets.includes(m) ? "text-tradeiq-primary" : "text-white")}>{m}</p>
                                            <p className="text-[9px] text-tradeiq-text-dim uppercase font-black tracking-[2px] transition-colors group-hover:text-tradeiq-primary/80">ACCESSING {m.toUpperCase()}_NET</p>
                                        </button>
                                    ))}
                                </div>

                                <button
                                    onClick={() => setStep(2)}
                                    className="w-full mt-auto bg-tradeiq-primary text-tradeiq-base font-black py-5 rounded-2xl flex items-center justify-center gap-3 hover:scale-[1.01] shadow-glow-primary transition-all uppercase tracking-[3px] text-xs italic group"
                                >
                                    Proceed to Operational Risk <ChevronRight size={18} className="group-hover:translate-x-1 transition-transform" />
                                </button>
                            </motion.div>
                        )}

                        {step === 2 && (
                            <motion.div
                                key="step2"
                                initial={{ opacity: 0, x: 20 }}
                                animate={{ opacity: 1, x: 0 }}
                                exit={{ opacity: 0, x: -20 }}
                                className="space-y-10 flex-1"
                            >
                                <div>
                                    <h2 className="text-3xl font-black text-white italic tracking-tight uppercase mb-3">Risk <span className="text-tradeiq-secondary">Architecture</span></h2>
                                    <p className="text-tradeiq-text-dim text-xs font-medium max-w-md uppercase tracking-widest">Configure your capital allocation and drawdown tolerance protocols.</p>
                                </div>

                                <div className="space-y-4">
                                    {[
                                        { l: 'Conservative', d: 'Focus on wealth preservation and neural stability over velocity.', icon: ShieldCheck },
                                        { l: 'Moderate', d: 'Balanced approach with optimized risk-to-reward parameters.', icon: Target },
                                        { l: 'Aggressive', d: 'Maximum capital efficiency focusing on volatile high-alpha setups.', icon: Zap }
                                    ].map(r => (
                                        <button 
                                            key={r.l} 
                                            onClick={() => setRiskProfile(r.l)}
                                            className={cn(
                                                "w-full p-8 glass rounded-3xl text-left transition-all border flex items-center gap-8 relative overflow-hidden group",
                                                riskProfile === r.l ? "bg-tradeiq-secondary/10 border-tradeiq-secondary/50 shadow-[0_0_30px_rgba(168,85,247,0.1)]" : "bg-white/5 border-white/5 hover:border-white/20"
                                            )}
                                        >
                                            <div className={cn("shrink-0 p-4 rounded-2xl transition-colors", riskProfile === r.l ? "bg-tradeiq-secondary/20 text-tradeiq-secondary" : "bg-white/5 text-tradeiq-text-dim group-hover:text-white")}>
                                                <r.icon size={24} />
                                            </div>
                                            <div>
                                                <p className={cn("text-xl font-black italic mb-1 uppercase tracking-tighter transition-colors", riskProfile === r.l ? "text-tradeiq-secondary" : "text-white")}>{r.l} PROTOCOL</p>
                                                <p className="text-xs text-tradeiq-text-dim uppercase tracking-widest font-bold opacity-60 leading-relaxed">{r.d}</p>
                                            </div>
                                        </button>
                                    ))}
                                </div>

                                <button
                                    onClick={() => setStep(3)}
                                    className="w-full bg-tradeiq-secondary text-tradeiq-base font-black py-5 rounded-2xl flex items-center justify-center gap-3 hover:scale-[1.01] shadow-[0_10px_40px_rgba(168,85,247,0.3)] transition-all uppercase tracking-[3px] text-xs italic group"
                                >
                                    Initialize Pricing Matrix <ChevronRight size={18} className="group-hover:translate-x-1 transition-transform" />
                                </button>
                            </motion.div>
                        )}

                        {step === 3 && (
                            <motion.div
                                key="step3"
                                initial={{ opacity: 0, x: 20 }}
                                animate={{ opacity: 1, x: 0 }}
                                exit={{ opacity: 0, x: -20 }}
                                className="space-y-10 flex-1"
                            >
                                <div>
                                    <h2 className="text-3xl font-black text-white italic tracking-tight uppercase mb-3">Intelligence <span className="text-tradeiq-accent">Tiering</span></h2>
                                    <p className="text-tradeiq-text-dim text-xs font-medium max-w-md uppercase tracking-widest">Unlock institutional-grade neural processing and technical alpha.</p>
                                </div>

                                <div className="grid grid-cols-1 gap-6">
                                    {PLANS.map(plan => (
                                        <div key={plan.name} className={cn(
                                            "p-8 glass rounded-[32px] border transition-all flex flex-col md:flex-row items-center gap-8 relative overflow-hidden group",
                                            plan.featured ? "bg-tradeiq-primary/5 border-tradeiq-primary/50 shadow-glow-primary/10" : "bg-white/5 border-white/5"
                                        )}>
                                            <div className={cn("p-5 rounded-2xl bg-white/5 transition-transform group-hover:scale-110", plan.color)}>
                                                <plan.icon size={32} />
                                            </div>
                                            <div className="flex-1 text-center md:text-left">
                                                <h3 className="text-xl font-black text-white italic uppercase tracking-tighter mb-2">{plan.name}</h3>
                                                <div className="flex flex-wrap justify-center md:justify-start gap-4">
                                                    {plan.features.slice(0, 3).map(f => (
                                                        <span key={f} className="text-[9px] font-black text-tradeiq-text-dim uppercase tracking-widest flex items-center gap-1.5 opacity-60">
                                                            <div className="w-1 h-1 rounded-full bg-tradeiq-primary" /> {f}
                                                        </span>
                                                    ))}
                                                </div>
                                            </div>
                                            <div className="flex flex-col items-center md:items-end shrink-0 gap-3">
                                                <div className="flex items-baseline gap-1">
                                                    <span className="text-2xl font-black text-white italic font-display">₹{plan.price}</span>
                                                    <span className="text-[9px] text-tradeiq-text-dim font-black uppercase tracking-widest">/mo</span>
                                                </div>
                                                <button className={cn(
                                                    "px-8 py-3 rounded-xl font-black text-[10px] uppercase tracking-[3px] italic mb-0 transition-all",
                                                    plan.featured ? "bg-tradeiq-primary text-tradeiq-base hover:bg-cyan-300" : "glass bg-white/5 text-white hover:bg-white/10"
                                                )}>
                                                    Commit Tier
                                                </button>
                                            </div>
                                        </div>
                                    ))}
                                </div>

                                <button
                                    onClick={() => (window.location.href = '/login')}
                                    className="w-full bg-tradeiq-primary text-tradeiq-base font-black py-5 rounded-2xl flex items-center justify-center gap-3 hover:scale-[1.01] shadow-glow-primary transition-all uppercase tracking-[3px] text-xs italic group"
                                >
                                    Activate Terminal Hub Access <LayoutDashboard size={18} className="group-hover:rotate-12 transition-transform" />
                                </button>
                            </motion.div>
                        )}
                    </AnimatePresence>

                    {/* Progress HUD Elements */}
                    <div className="mt-12 pt-8 border-t border-white/5 flex items-center justify-between opacity-30">
                        <div className="flex gap-1 text-tradeiq-primary">
                            {[1, 2, 3, 4, 5, 6].map(i => <div key={i} className="w-4 h-1 bg-current rounded-full" />)}
                        </div>
                        <span className="text-[9px] font-black text-tradeiq-text-dim uppercase tracking-[3px]">Encryption Level: Institutional_G3</span>
                    </div>
                </div>
            </motion.div>
        </div>
    )
}

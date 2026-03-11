'use client'
import React from 'react'
import { motion } from 'framer-motion'
import { ShieldCheck, Mail, Lock, Chrome, ArrowRight, Loader2, Zap, Cpu } from 'lucide-react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'

export default function LoginPage() {
    const [loading, setLoading] = React.useState(false)
    const router = useRouter()

    const handleSubmit = (e) => {
        e.preventDefault()
        setLoading(true)
        // Simulate auth
        setTimeout(() => {
            setLoading(false)
            router.push('/')
        }, 1500)
    }

    return (
        <div className="min-h-screen bg-tradeiq-base flex items-center justify-center p-6 relative overflow-hidden font-display">
            {/* HUD Scanline & Dynamic Gradients */}
            <div className="absolute inset-0 scan-line opacity-10 pointer-events-none" />
            <div className="absolute inset-0 bg-mesh opacity-40 pointer-events-none" />
            <div className="absolute inset-0 bg-dot-grid opacity-20 pointer-events-none" />

            {/* Neural Orbs */}
            <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] bg-tradeiq-primary/10 rounded-full blur-[150px] pointer-events-none" />
            <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] bg-tradeiq-secondary/10 rounded-full blur-[150px] pointer-events-none" />

            <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="w-full max-w-[480px] glass rounded-[44px] p-10 md:p-14 relative z-10 border border-white/10 shadow-[0_40px_100px_rgba(0,0,0,0.6)]"
            >
                {/* HUD Elements */}
                <div className="absolute top-8 right-8 flex items-center gap-2">
                    <div className="w-1.5 h-1.5 rounded-full bg-tradeiq-primary animate-pulse" />
                    <span className="text-[9px] font-black text-tradeiq-text-dim uppercase tracking-[3px]">Secure Protocol</span>
                </div>

                <div className="flex flex-col items-center text-center mb-12">
                    <div className="w-20 h-20 glass bg-tradeiq-primary/10 rounded-3xl flex items-center justify-center mb-8 shadow-glow-primary border-tradeiq-primary/20 relative group">
                        <ShieldCheck size={40} className="text-tradeiq-primary group-hover:scale-110 transition-transform" />
                        <div className="absolute inset-0 bg-tradeiq-primary/20 blur-2xl opacity-0 group-hover:opacity-100 transition-opacity" />
                    </div>
                    
                    <h1 className="text-4xl md:text-5xl font-black text-tradeiq-text-vibrant tracking-tighter italic uppercase leading-none mb-3">
                        TRADE<span className="text-tradeiq-primary hud-text-glow">IQ</span> AI
                    </h1>
                    <p className="text-tradeiq-text-dim text-xs font-black uppercase tracking-[3px] opacity-60">Neural Interface v4.1 Login</p>
                </div>

                <form onSubmit={handleSubmit} className="space-y-8">
                    <div className="space-y-3">
                        <label className="text-[10px] font-black text-tradeiq-text-dim uppercase tracking-[4px] ml-4 flex items-center gap-2 italic">
                            <Mail size={12} className="text-tradeiq-primary" /> Identity Hub
                        </label>
                        <div className="relative group">
                            <input
                                type="email"
                                required
                                className="w-full bg-white/5 border border-white/5 rounded-2xl py-5 px-6 text-sm text-white font-bold focus:outline-none focus:border-tradeiq-primary/50 focus:bg-white/[0.08] transition-all placeholder:text-tradeiq-text-dim/30 placeholder:uppercase"
                                placeholder="ACCESS_ID@TRADEIQ.AI"
                            />
                            <div className="absolute inset-0 rounded-2xl border border-tradeiq-primary/10 pointer-events-none group-focus-within:border-tradeiq-primary/40 transition-colors" />
                        </div>
                    </div>

                    <div className="space-y-3">
                        <label className="text-[10px] font-black text-tradeiq-text-dim uppercase tracking-[4px] ml-4 flex items-center gap-2 italic">
                            <Lock size={12} className="text-tradeiq-secondary" /> Neural Key
                        </label>
                        <div className="relative group">
                            <input
                                type="password"
                                required
                                className="w-full bg-white/5 border border-white/5 rounded-2xl py-5 px-6 text-sm text-white font-extrabold tracking-widest focus:outline-none focus:border-tradeiq-secondary/50 focus:bg-white/[0.08] transition-all placeholder:text-tradeiq-text-dim/30 placeholder:uppercase"
                                placeholder="••••••••••••"
                            />
                            <div className="absolute inset-0 rounded-2xl border border-tradeiq-secondary/10 pointer-events-none group-focus-within:border-tradeiq-secondary/40 transition-colors" />
                        </div>
                        <div className="flex justify-end pr-4">
                            <Link href="#" className="text-[9px] font-black text-tradeiq-text-dim uppercase tracking-widest hover:text-tradeiq-primary transition-colors">Forgot Keyphrase?</Link>
                        </div>
                    </div>

                    <button
                        type="submit"
                        disabled={loading}
                        className="w-full bg-tradeiq-primary/90 text-tradeiq-base font-black py-5 rounded-[22px] flex items-center justify-center gap-4 hover:bg-tradeiq-primary transition-all shadow-glow-primary active:scale-95 group relative overflow-hidden"
                    >
                        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-1000" />
                        {loading ? <Loader2 className="animate-spin" size={20} /> : (
                            <>
                                <span className="text-[11px] font-black uppercase tracking-[4px] italic">Initialize Terminal Session</span>
                                <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
                            </>
                        )}
                    </button>
                </form>

                <div className="mt-12 relative flex items-center gap-4">
                    <div className="flex-1 h-px bg-white/5" />
                    <span className="text-[9px] font-black text-tradeiq-text-dim uppercase tracking-[4px] italic">Auth Options</span>
                    <div className="flex-1 h-px bg-white/5" />
                </div>

                <div className="mt-8 grid grid-cols-1 gap-4">
                    <button
                        className="w-full glass bg-white/5 border border-white/5 text-tradeiq-text-vibrant font-black py-4 rounded-2xl flex items-center justify-center gap-4 hover:bg-white/10 transition-all text-[10px] uppercase tracking-[3px] italic group"
                    >
                        <Chrome size={20} className="text-tradeiq-primary group-hover:rotate-12 transition-transform" />
                        Google Terminal Access
                    </button>
                </div>

                <div className="mt-12 text-center">
                    <p className="text-[10px] font-bold text-tradeiq-text-dim uppercase tracking-[3px]">
                        Unauthorized? <Link href="/register" className="text-tradeiq-primary hover:text-white font-black italic transition-colors">Create Neural Identity</Link>
                    </p>
                </div>

                {/* Tactical Decorations */}
                <div className="absolute bottom-6 left-10 right-10 flex justify-between opacity-10">
                    <Zap size={12} className="text-tradeiq-primary" />
                    <Cpu size={12} className="text-tradeiq-secondary" />
                    <Zap size={12} className="text-tradeiq-primary" />
                </div>
            </motion.div>
        </div>
    )
}

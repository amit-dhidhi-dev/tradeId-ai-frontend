'use client'
import React from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Shield, Zap, Info, AlertTriangle, Cpu, Crosshair, Terminal } from 'lucide-react'
import { cn } from '@/lib/utils'

export default function TradeReasoning({ reasoning }) {
    const [activeTab, setActiveTab] = React.useState('technical')

    const tabs = [
        { id: 'technical', label: 'Tech_Cluster', icon: Shield, content: reasoning.technical_summary, color: 'text-tradeiq-primary' },
        { id: 'fundamental', label: 'Base_Intel', icon: Info, content: reasoning.fundamental_context, color: 'text-tradeiq-secondary' },
        { id: 'catalyst', label: 'Signal_Hook', icon: Zap, content: reasoning.news_catalyst, color: 'text-tradeiq-accent' },
        { id: 'risk', label: 'Risk_Barrier', icon: AlertTriangle, content: reasoning.risk_factors, color: 'text-tradeiq-bear' },
    ]

    return (
        <div className="glass bg-white/[0.01] border border-white/5 rounded-[28px] overflow-hidden group shadow-2xl relative">
            <div className="absolute inset-0 bg-mesh opacity-5 pointer-events-none" />
            
            <div className="flex border-b border-white/5 p-2 bg-tradeiq-base/40 backdrop-blur-md">
                {tabs.map((tab) => (
                    <button
                        key={tab.id}
                        onClick={() => setActiveTab(tab.id)}
                        className={cn(
                            "flex-1 flex flex-col items-center justify-center gap-1.5 py-4 transition-all duration-500 relative",
                            activeTab === tab.id
                                ? cn(tab.color, "bg-white/[0.02]")
                                : "text-tradeiq-text-dim hover:text-white"
                        )}
                    >
                        <tab.icon size={16} className={cn("transition-transform duration-500", activeTab === tab.id && "scale-110 shadow-glow-primary")} />
                        <span className="text-[9px] font-black uppercase tracking-[2px] italic">{tab.label}</span>
                        
                        {activeTab === tab.id && (
                            <motion.div 
                                layoutId="reasoning-tab-indicator"
                                className={cn("absolute bottom-0 left-0 right-0 h-[2px] shadow-glow-primary", tab.color.replace('text-', 'bg-'))}
                            />
                        )}
                    </button>
                ))}
            </div>

            <div className="p-8 relative z-10 min-h-[220px]">
                <AnimatePresence mode="wait">
                    <motion.div
                        key={activeTab}
                        initial={{ opacity: 0, x: 10 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -10 }}
                        transition={{ duration: 0.3 }}
                        className="space-y-6"
                    >
                        <div className="flex gap-4">
                            <div className="shrink-0 pt-1">
                                <Terminal size={18} className="text-tradeiq-primary opacity-40" />
                            </div>
                            <p className="text-sm font-medium text-tradeiq-text-main leading-relaxed tracking-wide italic selection:bg-tradeiq-primary/20">
                                {tabs.find(t => t.id === activeTab).content}
                            </p>
                        </div>
                        
                        <div className="pt-6 border-t border-white/5 flex flex-col md:flex-row md:items-center justify-between gap-4">
                            <div className="flex items-center gap-3">
                                <div className="w-8 h-8 rounded-lg bg-white/5 flex items-center justify-center border border-white/10 group-hover:border-tradeiq-primary/30 transition-colors">
                                    <Cpu size={16} className="text-tradeiq-primary" />
                                </div>
                                <div>
                                    <h5 className="text-[9px] font-black text-tradeiq-text-dim uppercase tracking-[3px]">Neural Synthesis</h5>
                                    <p className="text-[10px] font-black text-white uppercase italic tracking-widest mt-0.5">VERIFIED_LOGIC_STREAM</p>
                                </div>
                            </div>
                            
                            <div className="flex items-center gap-2 px-4 py-2 glass bg-white/5 rounded-xl border-white/5">
                                <Crosshair size={14} className="text-tradeiq-bull" />
                                <span className="text-[10px] font-black text-tradeiq-bull uppercase tracking-[2px] italic">Confidence: HIGH</span>
                            </div>
                        </div>
                    </motion.div>
                </AnimatePresence>
            </div>
            
            {/* Background HUD Flair */}
            <div className="absolute bottom-4 right-6 opacity-5 pointer-events-none">
                <Terminal size={40} />
            </div>
        </div>
    )
}

"use client";

import { Download, X, ShieldCheck, Zap, Activity, Target, Cpu } from 'lucide-react';

export default function NeuralReportModal({ isOpen, onClose, stats, projects }: { 
    isOpen: boolean, 
    onClose: () => void,
    stats: { name: string, level: string, topSkill: string, score: number, totalHours: number },
    projects: { name: string, value: number }[]
}) {
    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 z-[200] flex items-center justify-center p-6 bg-[#0F100F]/95 backdrop-blur-2xl animate-fade-in">
            <button 
                onClick={onClose}
                className="absolute top-8 right-8 text-textSecondary hover:text-white transition-colors"
            >
                <X className="w-8 h-8" />
            </button>

            <div className="max-w-4xl w-full bg-[#151615] border border-primary/20 p-12 relative overflow-hidden shadow-[0_0_100px_rgba(212,255,0,0.1)]">
                {/* Branding Grid */}
                <div className="absolute inset-0 bg-[linear-gradient(rgba(212,255,0,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(212,255,0,0.03)_1px,transparent_1px)] bg-[size:40px_40px] pointer-events-none opacity-20"></div>
                
                <header className="flex justify-between items-start relative z-10 mb-16">
                    <div className="flex flex-col gap-2">
                        <div className="flex items-center gap-2 text-primary">
                            <Cpu className="w-5 h-5" />
                            <span className="text-[10px] font-black uppercase tracking-[0.5em]">Neural Core Protocol</span>
                        </div>
                        <h1 className="text-5xl font-black uppercase tracking-tighter">Developer DNA <span className="text-primary italic">Signature</span></h1>
                        <p className="text-textSecondary text-xs uppercase tracking-widest opacity-60">Authentication ID: {Math.random().toString(36).substr(2, 9).toUpperCase()}</p>
                    </div>
                </header>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-20 relative z-10">
                    <div className="space-y-12">
                        <div className="flex flex-col gap-2">
                            <span className="text-[10px] font-black uppercase tracking-[0.4em] text-textSecondary">Subject_Identity</span>
                            <span className="text-3xl font-black uppercase tracking-tight text-white">{stats.name}</span>
                        </div>

                        <div className="grid grid-cols-2 gap-8">
                            <div className="flex flex-col gap-2">
                                <span className="text-[10px] font-black uppercase tracking-[0.4em] text-primary">DNA_Score</span>
                                <span className="text-4xl font-black text-white">{stats.score}</span>
                            </div>
                            <div className="flex flex-col gap-2">
                                <span className="text-[10px] font-black uppercase tracking-[0.4em] text-textSecondary">Rank</span>
                                <span className="text-2xl font-black uppercase text-white">{stats.level}</span>
                            </div>
                        </div>

                        <div className="p-8 border-l border-primary/40 bg-primary/5 flex flex-col gap-4">
                            <div className="flex items-center gap-2 text-primary">
                                <ShieldCheck className="w-4 h-4" />
                                <span className="text-[10px] font-black uppercase tracking-widest">Mastery Cluster</span>
                            </div>
                            <p className="text-sm font-bold text-textPrimary uppercase leading-relaxed">
                                Exceptional affinity detected in <span className="text-primary">{stats.topSkill} Synthesis</span>. Architectural patterns indicate high velocity adaptation across project clusters.
                            </p>
                        </div>
                    </div>

                    <div className="flex flex-col justify-center gap-8 border-l border-border/20 pl-20">
                         <div className="space-y-6 mb-8">
                            <span className="text-[10px] font-black uppercase tracking-[0.4em] text-textSecondary">Active_Clusters</span>
                            <div className="space-y-4">
                                {projects.slice(0, 3).map((p, i) => (
                                    <div key={i} className="flex flex-col gap-1">
                                        <div className="flex justify-between items-end">
                                            <span className="text-xs font-black text-white uppercase tracking-tighter">{p.name}</span>
                                            <span className="text-[10px] font-mono text-primary">{p.value.toFixed(1)}H</span>
                                        </div>
                                        <div className="w-full h-[1px] bg-white/10 relative">
                                            <div className="absolute top-0 left-0 h-full bg-primary" style={{ width: `${(p.value / (projects[0]?.value || 1)) * 100}%` }}></div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                         </div>
                         <div className="flex items-center gap-6">
                            <div className="w-12 h-12 bg-surface border border-border flex items-center justify-center text-primary">
                                <Activity className="w-6 h-6" />
                            </div>
                            <div className="flex flex-col">
                                <span className="text-[10px] font-black uppercase tracking-[0.2em] text-textSecondary">Investment</span>
                                <span className="text-xl font-black text-white">{stats.totalHours.toFixed(1)} Neural Hours</span>
                            </div>
                         </div>
                         <div className="flex items-center gap-6">
                            <div className="w-12 h-12 bg-surface border border-border flex items-center justify-center text-primary">
                                <Target className="w-6 h-6" />
                            </div>
                            <div className="flex flex-col">
                                <span className="text-[10px] font-black uppercase tracking-[0.2em] text-textSecondary">Parity Index</span>
                                <span className="text-xl font-black text-white">94.2% Synced</span>
                            </div>
                         </div>
                    </div>
                </div>

                <footer className="mt-20 flex justify-between items-center relative z-10 pt-10 border-t border-border/20">
                    <div className="flex flex-col">
                         <span className="text-[8px] font-mono text-textSecondary uppercase tracking-widest">Protocol Date: {new Date().toLocaleDateString()}</span>
                         <span className="text-[8px] font-mono text-textSecondary uppercase tracking-widest">Verification Server: Code_DNA_Mainframe</span>
                    </div>
                    <button 
                        onClick={() => window.print()}
                        className="flex items-center gap-3 px-8 py-3 bg-primary text-background font-black uppercase tracking-[0.2em] text-xs hover:scale-105 transition-all shadow-glow"
                    >
                        <Download className="w-4 h-4" /> Download Certificate
                    </button>
                </footer>
            </div>
        </div>
    );
}

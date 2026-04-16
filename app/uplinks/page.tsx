import connectDB from '@/lib/mongodb';
import Activity from '@/models/Activity';
import { getCategoryStats } from '@/lib/transform';
import { Briefcase, Zap, Target, Globe, ArrowUpRight, ShieldCheck } from 'lucide-react';
import Link from 'next/link';
import { getServerSession } from "next-auth/next";
import { authOptions } from "@/lib/auth";

export default async function CareerUplinks() {
    const session: any = await getServerSession(authOptions);
    const userId = session?.user?.id || 'public';

    await connectDB();
    const activities = await Activity.find({ userId });
    const { topSkillLabel, skillCount } = getCategoryStats(activities);

    const totalHours = Object.values(skillCount).reduce((a, b) => a + b, 0);

    const MOCK_UPLINKS = [
        {
            company: 'NEURAL_LINK_CORP',
            role: 'Lead Systems Architect',
            fit: Math.min(99, Math.round(((skillCount['logic'] || 1) / (totalHours || 1)) * 100)),
            tags: ['Rust', 'WASM', 'Kernel'],
            location: 'Remote // Orbital',
            tier: 'Omega'
        },
        {
            company: 'VOID_PROTOCOL',
            role: 'Full-Stack Engineer',
            fit: Math.min(99, Math.round((Math.max(skillCount['ui'] || 0, skillCount['backend'] || 0) / (totalHours || 1)) * 100)),
            tags: ['Next.js', 'MongoDB', 'AI'],
            location: 'San Francisco // Synced',
            tier: 'Alpha'
        },
        {
            company: 'ETHER_DATA',
            role: 'Senior UI/UX Synth',
            fit: Math.min(99, Math.round(((skillCount['ui'] || 1) / (totalHours || 1)) * 100)),
            tags: ['Tailwind', 'Framer', 'Three.js'],
            location: 'London // Hybrid',
            tier: 'Beta'
        }
    ];

    return (
        <main className="min-h-screen bg-background p-8">
            <div className="container mx-auto max-w-5xl py-12 animate-fade-in relative z-10">
                <header className="mb-16">
                    <div className="flex items-center gap-4 mb-4">
                        <div className="text-[10px] font-black uppercase tracking-[0.4em] text-primary bg-primary/5 px-4 py-1 border border-primary/20">
                            Neural Career Matching // ACTIVE
                        </div>
                        <div className="h-[1px] flex-1 bg-border/20"></div>
                    </div>
                    <h1 className="text-5xl md:text-7xl font-black uppercase tracking-tighter">
                        Career <span className="text-primary italic">Uplinks</span>
                    </h1>
                    <p className="text-textSecondary text-xs uppercase tracking-widest mt-4 opacity-60">
                        Topological mapping of your neural DNA against global engineering vacancies.
                    </p>
                </header>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
                    <div className="glass-panel p-8 bg-surface/50 border-primary/20">
                        <span className="text-[10px] font-black text-textSecondary uppercase tracking-widest block mb-1">Primary Vector</span>
                        <span className="text-2xl font-black text-primary uppercase tracking-tighter">{topSkillLabel}</span>
                    </div>
                    <div className="glass-panel p-8 bg-surface/50">
                        <span className="text-[10px] font-black text-textSecondary uppercase tracking-widest block mb-1">Market Velocity</span>
                        <span className="text-2xl font-black text-textPrimary uppercase tracking-tighter">HIGH_DEMAND</span>
                    </div>
                    <div className="glass-panel p-8 bg-surface/50">
                        <span className="text-[10px] font-black text-textSecondary uppercase tracking-widest block mb-1">Global Affinity</span>
                        <span className="text-2xl font-black text-success uppercase tracking-tighter">88.4%</span>
                    </div>
                </div>

                <div className="space-y-6">
                    {MOCK_UPLINKS.map((job, idx) => (
                        <div key={idx} className="glass-panel p-1 border-border/40 group hover:border-primary/40 transition-all">
                            <div className="p-8 bg-surface flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
                                <div className="flex items-center gap-6">
                                    <div className="w-16 h-16 rounded bg-background border border-border flex items-center justify-center group-hover:bg-primary/5 transition-all">
                                        <Briefcase className="w-8 h-8 text-textSecondary group-hover:text-primary" />
                                    </div>
                                    <div className="flex flex-col gap-2">
                                        <div className="flex items-center gap-3">
                                            <span className="text-xl font-black text-textPrimary uppercase tracking-tighter">{job.role}</span>
                                            <span className="px-2 py-0.5 bg-background border border-border text-[8px] font-black text-textSecondary uppercase tracking-widest rounded">{job.tier} TIER</span>
                                        </div>
                                        <div className="flex items-center gap-4 text-[9px] font-black text-textSecondary uppercase tracking-widest opacity-60">
                                            <span className="flex items-center gap-1"><Globe className="w-3 h-3" /> {job.location}</span>
                                            <span className="flex items-center gap-1"><ShieldCheck className="w-3 h-3" /> {job.company}</span>
                                        </div>
                                    </div>
                                </div>

                                <div className="flex items-center gap-12 w-full md:w-auto">
                                    <div className="flex flex-col items-end gap-1">
                                        <span className="text-[9px] font-black text-textSecondary uppercase tracking-widest opacity-40">Neural Fit</span>
                                        <div className="flex items-center gap-3">
                                            <div className="h-1.5 w-32 bg-border relative overflow-hidden hidden md:block">
                                                <div className="absolute top-0 left-0 h-full bg-primary" style={{ width: `${job.fit}%` }}></div>
                                            </div>
                                            <span className="text-xl font-black text-primary">{job.fit}%</span>
                                        </div>
                                    </div>
                                    <button className="h-12 px-8 bg-primary text-background text-[10px] font-black uppercase tracking-widest hover:scale-105 transition-all shadow-glow flex items-center gap-2">
                                        ESTABLISH_LINK <ArrowUpRight className="w-3 h-3" />
                                    </button>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>

                <div className="mt-16 text-center">
                    <p className="text-[10px] text-textSecondary uppercase tracking-widest opacity-40 mb-8">
                        Neural algorithms continuously scanning 40,000+ data points for affinity matching.
                    </p>
                    <div className="inline-flex items-center gap-4 bg-surface px-6 py-3 border border-border">
                        <div className="w-2 h-2 rounded-full bg-primary animate-pulse"></div>
                        <span className="text-[9px] font-black text-textPrimary uppercase tracking-widest">Scanning Global Neural Stream...</span>
                    </div>
                </div>
            </div>
            
            {/* Background scanline */}
            <div className="fixed top-0 left-0 w-full h-[1px] bg-primary/20 animate-scan pointer-events-none"></div>
        </main>
    );
}

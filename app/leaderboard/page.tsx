import connectDB from '@/lib/mongodb';
import User from '@/models/User';
import Activity from '@/models/Activity';
import Navbar from '@/components/Navbar';
import { Trophy, Shield, Zap, TrendingUp, Search } from 'lucide-react';
import Link from 'next/link';

export default async function Leaderboard() {
    await connectDB();
    
    // Aggregation to get real hours per user
    const stats = await Activity.aggregate([
        { $group: { _id: "$userId", totalHours: { $sum: "$hours" } } }
    ]);

    const users = await User.find().lean();

    const leaderboard = users.map(u => {
        const userStat = stats.find(s => s._id === u._id.toString());
        const hours = userStat ? userStat.totalHours : 0;
        const score = Math.min(99, Math.round((hours / 200) * 100)); // Real Score Calculation
        
        return {
            id: u._id.toString(),
            name: u.name || 'Anonymous',
            score: score,
            level: score > 85 ? 'Architect' : score > 50 ? 'Senior' : 'Specialist',
            status: 'Synced'
        };
    }).sort((a, b) => b.score - a.score);

    return (
        <main className="min-h-screen bg-background">
            <div className="container mx-auto px-4 py-16 max-w-4xl animate-fade-in relative z-10">
                <header className="mb-16 flex flex-col items-center text-center">
                    <div className="text-[10px] font-black uppercase tracking-[0.4em] text-primary bg-primary/5 px-6 py-2 border border-primary/20 rounded-full mb-6">
                        Neural Proximity Cluster // Global
                    </div>
                    <h1 className="text-5xl md:text-7xl font-black uppercase tracking-tighter">
                        Global <span className="text-primary italic">DNA Hub</span>
                    </h1>
                    <p className="text-textSecondary text-xs uppercase tracking-widest max-w-lg mt-4 opacity-60">
                        Synthesized ranking of all verified neural profiles within the Code DNA collective.
                    </p>
                </header>

                <div className="glass-panel overflow-hidden border-border/40">
                    <div className="grid grid-cols-12 px-8 py-4 bg-surface text-[10px] font-black uppercase tracking-widest text-textSecondary border-b border-border">
                        <div className="col-span-1">Pos</div>
                        <div className="col-span-6">Developer_Identity</div>
                        <div className="col-span-3">Neural_Rank</div>
                        <div className="col-span-2 text-right">Status</div>
                    </div>

                    <div className="divide-y divide-border/20">
                        {leaderboard.map((dev, idx) => (
                            <Link 
                                href={`/share/${dev.id}`}
                                key={dev.id}
                                className="grid grid-cols-12 px-8 py-6 items-center hover:bg-primary/5 transition-all group cursor-pointer"
                            >
                                <div className="col-span-1">
                                    <span className={`text-xs font-black ${idx < 3 ? 'text-primary' : 'text-textSecondary opacity-40'}`}>
                                        #{(idx + 1).toString().padStart(2, '0')}
                                    </span>
                                </div>
                                <div className="col-span-6 flex items-center gap-4">
                                    <div className="w-10 h-10 rounded bg-background border border-border flex items-center justify-center group-hover:border-primary/40 transition-all">
                                        <Shield className={`w-5 h-5 ${idx === 0 ? 'text-primary shadow-glow' : 'text-textSecondary'}`} />
                                    </div>
                                    <div className="flex flex-col">
                                        <span className="font-black text-sm uppercase text-textPrimary">{dev.name}</span>
                                        <span className="text-[9px] text-textSecondary uppercase tracking-widest opacity-60">{dev.level} Protocol</span>
                                    </div>
                                </div>
                                <div className="col-span-3">
                                    <div className="flex items-center gap-3">
                                        <div className="h-1.5 w-24 bg-border relative overflow-hidden">
                                            <div className="absolute top-0 left-0 h-full bg-primary" style={{ width: `${dev.score}%` }}></div>
                                        </div>
                                        <span className="text-xs font-black text-primary">{dev.score}</span>
                                    </div>
                                </div>
                                <div className="col-span-2 text-right">
                                    <span className={`text-[8px] font-black uppercase tracking-widest ${dev.status === 'Online' ? 'text-primary' : 'text-textSecondary opacity-40'}`}>
                                        {dev.status}
                                    </span>
                                </div>
                            </Link>
                        ))}
                    </div>
                </div>

                <div className="mt-12 p-8 border border-border border-dashed text-center">
                    <p className="text-[10px] text-textSecondary uppercase tracking-[0.2em] mb-4">You are currently Ranked <span className="text-primary font-black">#04</span> in this cluster.</p>
                    <button className="px-8 py-3 bg-primary text-background text-[10px] font-black uppercase tracking-widest hover:scale-105 transition-all shadow-glow flex items-center gap-3 mx-auto">
                        <Zap className="w-3 h-3" /> Execute Promotion Sequence
                    </button>
                </div>
            </div>
            
            {/* Background elements */}
            <div className="fixed top-[20%] right-[-10%] w-[500px] h-[500px] bg-primary/5 blur-[120px] rounded-full pointer-events-none"></div>
            <div className="fixed bottom-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-primary/20 to-transparent"></div>
        </main>
    );
}

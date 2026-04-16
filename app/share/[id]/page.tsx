import connectDB from '@/lib/mongodb';
import User from '@/models/User';
import Activity from '@/models/Activity';
import NeuralProfileCard from '@/components/NeuralProfileCard';
import { getCategoryStats, getStreakStats } from '@/lib/transform';
import Link from 'next/link';
import { Sparkles, ArrowRight } from 'lucide-react';

export default async function PublicProfile({ params }: { params: { id: string } }) {
  await connectDB();
  
  // Find user by ID
  let user;
  try {
    user = await User.findById(params.id);
  } catch(e) {
    return (
        <div className="min-h-screen bg-background flex items-center justify-center text-textSecondary uppercase font-black tracking-widest">
            Invalid Neural ID // Trace Terminated
        </div>
    );
  }

  if (!user) {
    return (
        <div className="min-h-screen bg-background flex items-center justify-center text-textSecondary uppercase font-black tracking-widest">
            User Not Found // Link Broken
        </div>
    );
  }

  const activities = await Activity.find({}).sort({ date: -1 }).lean(); 
  // In a real multi-user app, we would filter by user ID. 
  // For this prototype, we assume the activities belong to the owner of the system.

  const totalHours = activities.reduce((sum: number, act: any) => sum + act.hours, 0);
  const { topSkillLabel } = getCategoryStats(activities);
  const { currentStreak } = getStreakStats(activities);
  
  const dnaLevel = totalHours > 500 ? 'Architect' : totalHours > 200 ? 'Senior' : totalHours > 50 ? 'Specialist' : 'Initiate';
  const scoreBadge = Math.min(99, Math.round((totalHours / 200) * 100));

  return (
    <main className="min-h-screen bg-background flex flex-col items-center justify-center p-6 relative overflow-hidden">
      
      {/* Ambient Visuals */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(212,255,0,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(212,255,0,0.02)_1px,transparent_1px)] bg-[size:40px_40px] pointer-events-none"></div>
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-primary/5 blur-[120px] rounded-full pointer-events-none"></div>

      <div className="relative z-10 flex flex-col items-center gap-12 animate-fade-in">
         
         <div className="text-center space-y-2">
            <h1 className="text-[10px] font-black uppercase tracking-[0.5em] text-primary bg-primary/5 px-6 py-2 border border-primary/20 rounded-full inline-flex items-center gap-2 mb-4">
               <Sparkles className="w-3 h-3" /> Public Neural Uplink
            </h1>
            <p className="text-textSecondary text-[11px] uppercase tracking-widest opacity-60">Verified Identity Authenticated via Code DNA v1.4</p>
         </div>

         <NeuralProfileCard 
            userName={user.name}
            level={dnaLevel}
            score={scoreBadge}
            topSkill={topSkillLabel}
            totalHours={totalHours}
            streak={currentStreak}
         />

         <Link href="/" className="group flex flex-col items-center gap-4">
            <span className="text-[10px] font-black uppercase tracking-[0.2em] text-textSecondary group-hover:text-primary transition-colors">Analyze Your Own DNA</span>
            <div className="w-12 h-12 rounded-full border border-border flex items-center justify-center group-hover:border-primary/40 group-hover:scale-110 transition-all">
               <ArrowRight className="w-4 h-4 text-textSecondary group-hover:text-primary" />
            </div>
         </Link>

      </div>
    </main>
  );
}

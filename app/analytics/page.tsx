import SkillRadarChart from '@/components/SkillRadarChart';
import CumulativeGrowthChart from '@/components/CumulativeGrowthChart';
import Achievements from '@/components/Achievements';
import { Target, TrendingUp, TrendingDown } from 'lucide-react';
import connectDB from '@/lib/mongodb';
import Activity, { IActivity } from '@/models/Activity';
import { getServerSession } from "next-auth/next";
import { authOptions } from "@/lib/auth";

export const revalidate = 0; // Disable cache for live DB data

export default async function Analytics() {
  const session: any = await getServerSession(authOptions);
  const userId = session?.user?.id || 'public';

  await connectDB();
  const activities = await Activity.find({ userId }).sort({ date: 1 }).lean() as unknown as IActivity[];

  // Data processing containers
  const skillCount: Record<string, number> = { ui: 0, logic: 0, backend: 0, perf: 0, infra: 0 };
  
  // To chart growth, we'll track cumulative hours across chunks (weeks/months)
  // Let's do simple continuous progression array: every 5 activities forms a "milestone" 
  // or we can just group by day/week. Let's group by sequential entry for smooth growth line over time.
  const progressData: { name: string; ui: number; logic: number; backend: number }[] = [];
  
  let cumUI = 0, cumLogic = 0, cumBackend = 0;
  
  // Push an initial 0 state
  progressData.push({ name: 'Start', ui: 0, logic: 0, backend: 0 });

  activities.forEach((act, idx) => {
    // Tally up totals
    skillCount[act.type] += act.hours;
    
    // Tally cumulations for line chart
    if (act.type === 'ui') cumUI += act.hours;
    if (act.type === 'logic') cumLogic += act.hours;
    if (act.type === 'backend') cumBackend += act.hours;

    // Sample data points periodically or map every single day. Let's create a point every ~3 activities for small data.
    if (idx % 2 === 0 || idx === activities.length - 1) {
       progressData.push({
         name: act.date ? new Date(act.date).toLocaleDateString(undefined, {month: 'short', day: 'numeric'}) : 'Entry',
         ui: cumUI,
         logic: cumLogic,
         backend: cumBackend
       });
    }
  });

  // Calculate top skills
  const sortedSkills = Object.entries(skillCount).sort((a,b) => b[1] - a[1]);
  const topSkillLabel = sortedSkills[0] && sortedSkills[0][1] > 0 ? sortedSkills[0][0].toUpperCase() : 'N/A';
  const lowestSkillLabel = sortedSkills[4] && sortedSkills[4][1] === 0 ? sortedSkills[4][0].toUpperCase() : 'N/A';

  const maxHoursBase = sortedSkills[0] ? sortedSkills[0][1] : 50; 
  const radarData = Object.keys(skillCount).map(key => ({
    subject: key.toUpperCase(),
    score: skillCount[key] === 0 ? 0 : Math.min(100, Math.max(10, Math.round((skillCount[key] / maxHoursBase) * 100))),
    fullMark: 100
  }));

  // Calculate Tag Frequencies for Tech Stack
  const tagCounts: Record<string, number> = {};
  activities.forEach(act => {
    if (act.tags) {
      act.tags.split(',').forEach(tag => {
        const cleanTag = tag.trim().toLowerCase();
        if (cleanTag.length > 0) {
          tagCounts[cleanTag] = (tagCounts[cleanTag] || 0) + 1;
        }
      });
    }
  });

  const topTags = Object.entries(tagCounts)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 15); // Top 15 technologies

  return (
    <main className="flex-1 container mx-auto px-4 py-8 max-w-7xl animate-fade-in relative z-10">
      
      <header className="mb-14 text-center mt-6">
        <div className="flex flex-col items-center gap-4">
           <div className="text-[10px] font-black uppercase tracking-[0.4em] text-primary bg-primary/5 px-4 py-1.5 rounded border border-primary/20">
              Diagnostic Mode // Active
           </div>
           <h1 className="text-5xl md:text-7xl font-black uppercase tracking-tighter">
              Deep <span className="text-primary italic">Analytics</span>
           </h1>
           <p className="text-textSecondary text-xs uppercase tracking-widest max-w-lg opacity-60">
              Real-time neural trajectory & developmental vector mapping.
           </p>
        </div>
      </header>

      {/* Highlights Hub */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-1 mb-12 bg-border/20 border border-border/40 p-1">
        <div className="bg-surface p-8 flex flex-col gap-1 relative overflow-hidden group">
           <div className="absolute top-0 right-0 w-24 h-24 bg-primary/5 blur-[40px] group-hover:bg-primary/10 transition-colors"></div>
           <span className="text-[10px] font-black uppercase tracking-[0.2em] text-textSecondary">Peak Affinity</span>
           <span className="text-3xl font-black text-textPrimary uppercase tracking-tighter">{topSkillLabel === 'UI' ? 'UI Synthesis' : topSkillLabel}</span>
           <span className="text-[10px] uppercase font-bold text-primary mt-2 flex items-center gap-2">
              <TrendingUp className="w-3 h-3" /> Dominant Vector
           </span>
        </div>

        <div className="bg-surface p-8 flex flex-col gap-1 border-x border-border/20 relative group">
           <span className="text-[10px] font-black uppercase tracking-[0.2em] text-textSecondary">Neural Volume</span>
           <span className="text-3xl font-black text-textPrimary uppercase tracking-tighter">{activities.length} Sequences</span>
           <span className="text-[10px] uppercase font-bold text-textSecondary mt-2 flex items-center gap-2">
              <Target className="w-3 h-3" /> Total Logged fragments
           </span>
        </div>

        <div className="bg-surface p-8 flex flex-col gap-1 relative group">
           <span className="text-[10px] font-black uppercase tracking-[0.2em] text-textSecondary">Optimization Required</span>
           <span className="text-3xl font-black text-textPrimary uppercase tracking-tighter">{lowestSkillLabel}</span>
           <span className="text-[10px] uppercase font-bold text-warning mt-2 flex items-center gap-2">
              <TrendingDown className="w-3 h-3" /> Sparse coverage found
           </span>
        </div>
      </div>

      {/* Primary Trajectory Grid */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-8 mb-12">
        
        {/* Cumulative Growth Chart */}
        <div className="glass-panel p-8 flex flex-col h-[480px] xl:col-span-2 bg-surface relative">
          <div className="flex items-center justify-between mb-8">
            <h2 className="font-black text-xs uppercase tracking-[0.3em] text-textSecondary">Trajectory</h2>
            <div className="h-[1px] flex-1 mx-6 bg-border/20"></div>
            <span className="text-[10px] font-mono text-primary font-bold">CUMULATIVE_GROWTH.EXE</span>
          </div>
          <div className="flex-1 w-full min-h-0">
             <CumulativeGrowthChart data={progressData} />
          </div>
        </div>

        {/* Detailed DNA Radar */}
        <div className="glass-panel p-8 flex flex-col h-[480px] bg-surface relative">
            <div className="flex items-center justify-between mb-8">
              <h2 className="font-black text-xs uppercase tracking-[0.3em] text-textSecondary">DNA Bias</h2>
            </div>
            <div className="flex-1 w-full min-h-0 flex items-center justify-center">
              <SkillRadarChart data={radarData} />
            </div>
            <div className="mt-6 pt-6 border-t border-border/30 grid grid-cols-2 gap-4">
               <div className="flex flex-col">
                  <span className="text-[8px] font-black uppercase tracking-widest text-textSecondary">Polar Variance</span>
                  <span className="text-xs font-bold text-textPrimary">High Precision</span>
               </div>
               <div className="flex flex-col text-right">
                  <span className="text-[8px] font-black uppercase tracking-widest text-textSecondary">Integrity</span>
                  <span className="text-xs font-bold text-primary">98.4%</span>
               </div>
            </div>
        </div>
      </div>

      {/* Tech Stack Distribution */}
      {topTags.length > 0 && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
            <div className="glass-panel p-10 bg-surface relative overflow-hidden flex flex-col justify-center">
              <div className="flex items-center gap-4 mb-10">
                 <h2 className="font-black text-xs uppercase tracking-[0.4em] text-textSecondary text-glow">Stack Affinity</h2>
              </div>
              <div className="flex flex-wrap gap-x-12 gap-y-10 items-center justify-center">
                {topTags.slice(0, 10).map(([tag, count], i) => {
                  const importance = count / (topTags[0]?.[1] || 1);
                  return (
                    <div key={tag} className="flex flex-col items-center group cursor-default">
                      <span className={`text-[10px] font-black uppercase tracking-[0.2em] transition-all mb-2 ${importance > 0.6 ? 'text-primary' : 'text-textSecondary opacity-50'}`}>
                        {tag}
                      </span>
                      <div className={`h-1.5 transition-all rounded-none ${importance > 0.6 ? 'w-16 bg-primary shadow-glow' : importance > 0.3 ? 'w-8 bg-textPrimary/40' : 'w-4 bg-border'}`}></div>
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="glass-panel p-10 bg-surface/50 relative overflow-hidden">
               <div className="flex items-center justify-between mb-10">
                  <h2 className="font-black text-[10px] uppercase tracking-[0.4em] text-textSecondary">Cluster Telemetry</h2>
                  <span className="text-[9px] font-mono text-textSecondary">SEQ_ID_ANALYSIS_V4</span>
               </div>
               <div className="space-y-4">
                  {topTags.slice(0, 5).map(([tag, count], i) => (
                    <div key={tag} className="flex flex-col gap-2">
                        <div className="flex justify-between items-end">
                            <span className="text-xs font-black uppercase text-textPrimary tracking-tighter">{tag}</span>
                            <span className="text-[10px] font-mono text-textSecondary opacity-50">{count} Fragments</span>
                        </div>
                        <div className="w-full h-1 bg-border/20 rounded-full overflow-hidden">
                           <div 
                              className="h-full bg-primary" 
                              style={{ width: `${(count / topTags[0][1]) * 100}%` }}
                           ></div>
                        </div>
                    </div>
                  ))}
               </div>
               <div className="mt-10 pt-6 border-t border-border/20">
                  <p className="text-[9px] text-textSecondary uppercase tracking-widest leading-relaxed opacity-50">
                    Clustering detected based on ${topTags[0]?.[0]} dominance. System suggests horizontal exploration into adjacent vectors.
                  </p>
               </div>
            </div>
        </div>
      )}

      {/* Gamification Achievements Layer */}
      <div className="mt-8">
        <Achievements activities={activities} />
      </div>

    </main>
  );
}

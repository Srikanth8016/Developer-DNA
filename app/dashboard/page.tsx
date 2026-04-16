import SkillRadarChart from '@/components/SkillRadarChart';
import SmartInsights, { Insight } from '@/components/SmartInsights';
import ActivityHeatmap from '@/components/ActivityHeatmap';
import WeeklyBarChart from '@/components/WeeklyBarChart';
import AIAssistant from '@/components/AIAssistant';
import NeuralProfileCard from '@/components/NeuralProfileCard';
import GenerateReportButton from '@/components/GenerateReportButton';
import RecentFragments from '@/components/RecentFragments';
import ProjectBreakdown from '@/components/ProjectBreakdown';
import PeerDiscovery from '@/components/PeerDiscovery';
import ShareButton from '@/components/ShareButton';
import { getCategoryStats, getWeeklyActivity, getHeatmapData, getStreakStats } from '@/lib/transform';
import { generateInsights } from '@/lib/analyticsEngine';
import { Code2, GitCommit, Clock, Target, Flame, Search, Share2, Download } from 'lucide-react';
import connectDB from '@/lib/mongodb';
import Activity, { IActivity } from '@/models/Activity';
import User from '@/models/User';
import { getServerSession } from "next-auth/next";
import { authOptions } from "@/lib/auth";

export const revalidate = 0; // Disable page caching to always show latest MongoDB data

export default async function Dashboard() {
  const session: any = await getServerSession(authOptions);
  const userId = session?.user?.id || 'public';

  await connectDB();
  const activities = await Activity.find({ userId }).sort({ date: -1 }).lean() as unknown as IActivity[];
  
  let user;
  if (userId && userId !== 'public') {
      user = await User.findById(userId);
  }
  if (!user) {
      user = await User.findOne() || { name: 'Developer', _id: 'dev' };
  }

  // 1. Process Stats
  const totalHours = activities.reduce((sum, act) => sum + act.hours, 0);
  const totalActivities = activities.length;
  const estimatedLoc = totalHours * 120; // Rough estimate: 120 lines per hour
  
  // Extrapolate Charts from pure Transformation Layer
  const { radarData, skillCount, topSkillLabel } = getCategoryStats(activities);
  const weeklyData = getWeeklyActivity(activities);
  const heatmapData = getHeatmapData(activities);
  const { currentStreak } = getStreakStats(activities);

  // 4. Analytics Engine (Rules) → Insights Output
  const rawEngineInsights = generateInsights(activities);
  const dynamicInsights: Insight[] = rawEngineInsights.map(ei => ({
    id: ei.id,
    type: ei.type,
    title: ei.title,
    message: ei.description,
    colorClass: ei.type === 'success' ? 'bg-success/10 border-success/20' : 
                ei.type === 'warning' ? 'bg-warning/10 border-warning/20' : 
                'bg-primary/10 border-primary/20'
  }));

  // Calculate DNA label depending on hours
  const dnaLevel = totalHours > 500 ? 'Architect' : totalHours > 200 ? 'Senior' : totalHours > 50 ? 'Specialist' : 'Initiate';
  const scoreBadge = Math.min(99, Math.round((totalHours / 200) * 100));

  const shareText = `🧬 My Code DNA: ${dnaLevel} (Score ${scoreBadge})\n⏱️ ${totalHours.toFixed(1)} Hours Tracked \n⭐ Top Skill: ${topSkillLabel}\n🚀 Checked via Code DNA!`;

  // Calculate Project Stats
  const projectStats: Record<string, number> = {};
  activities.forEach(act => {
    if (act.project) {
        projectStats[act.project] = (projectStats[act.project] || 0) + act.hours;
    }
  });

  const topProjects = Object.entries(projectStats)
    .sort((a,b) => b[1] - a[1])
    .slice(0, 5)
    .map(([name, value]) => ({ name, value }));

  return (
    <main className="flex-1 container mx-auto px-4 py-8 max-w-6xl animate-fade-in relative z-10">
      
      {/* Premium Dashboard Header Tabs */}
      <header className="mb-12 flex flex-col xl:flex-row xl:items-center justify-between gap-6 pb-8 border-b border-border/40">
        <div className="flex flex-col gap-6">
           <div className="flex items-center gap-2 overflow-x-auto scrollbar-hide pb-2">
              <button className="px-5 py-2 rounded-lg bg-primary text-background font-bold text-xs uppercase tracking-widest shadow-[0_0_20px_rgba(212,255,0,0.3)]">Overview</button>
              <button className="px-5 py-2 rounded-lg bg-surface border border-border text-textSecondary font-bold text-xs uppercase tracking-widest hover:text-textPrimary transition-colors">Analytics</button>
              <button className="px-5 py-2 rounded-lg text-textSecondary font-bold text-xs uppercase tracking-widest hover:text-textPrimary transition-colors">Archives</button>
              <button className="px-5 py-2 rounded-lg text-textSecondary font-bold text-xs uppercase tracking-widest hover:text-textPrimary transition-colors">Neural</button>
              
              <div className="ml-4 h-8 w-[1px] bg-border hidden md:block"></div>
              
              <div className="relative group hidden md:block ml-4">
                 <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-textSecondary opacity-50 group-hover:text-primary transition-colors" />
                 <input 
                    type="text" 
                    placeholder="Search Fragment ID..." 
                    className="bg-surface/50 border border-border rounded-lg pl-10 pr-4 py-2 text-xs text-textPrimary focus:outline-none focus:border-primary/40 w-64 transition-all"
                 />
              </div>
           </div>
           
           <div>
              <h1 className="text-4xl font-black tracking-tighter uppercase">{user.name}'s Neural Log</h1>
              <p className="text-textSecondary text-sm mt-1 flex items-center gap-2"><span className="w-2 h-2 rounded-full bg-primary animate-pulse"></span> Analyzing real-time DNA telemetry via MongoDB.</p>
           </div>
        </div>

        <div className="flex items-center gap-4 self-end xl:self-center">
          <ShareButton textToShare={shareText} userId={user?._id?.toString() || 'dev'} />
          
          <div className="h-10 w-[1px] bg-border mx-2 hidden md:block"></div>

          <div className="flex items-center gap-3 glass-panel px-4 py-2 border-primary/20 shadow-glow">
            <div className="w-8 h-8 rounded-sm bg-primary/20 flex items-center justify-center text-primary font-black text-xs skew-x-[-12deg] border border-primary/10">
              {scoreBadge}
            </div>
            <div className="flex flex-col">
              <span className="text-[9px] text-textSecondary uppercase font-bold tracking-[0.2em] leading-none mb-1">SCORE</span>
              <span className="font-black text-xs uppercase leading-none text-textPrimary">{dnaLevel}</span>
            </div>
          </div>
        </div>
      </header>

      {/* Stats row */}
      <div className="grid grid-cols-2 md:grid-cols-6 gap-4 mb-8">
        {[
          { label: 'Active Streak', value: `${currentStreak} Days`, icon: <Flame className="w-4 h-4" />, color: 'text-orange-500' },
          { label: 'Total Hours', value: totalHours.toFixed(1), icon: <Clock className="w-4 h-4" />, color: 'text-primary' },
          { label: 'Commit Density', value: activities.filter(a => a.externalId).length.toString(), icon: <GitCommit className="w-4 h-4" />, color: 'text-secondary' },
          { label: 'Top Skill', value: topSkillLabel, icon: <Target className="w-4 h-4" />, color: 'text-accent' },
          { label: 'Est. Lines', value: '~' + (estimatedLoc > 1000 ? (estimatedLoc/1000).toFixed(1)+'k' : estimatedLoc), icon: <Code2 className="w-4 h-4" />, color: 'text-success' },
          { label: 'Active Repos', value: topProjects.length.toString(), icon: <Search className="w-4 h-4" />, color: 'text-primary' },
        ].map((stat, i) => (
          <div key={i} className={`glass-panel p-4 flex flex-col gap-2 relative overflow-hidden ${stat.label === 'Active Streak' && currentStreak > 0 ? 'border-orange-500/30 bg-orange-500/5' : ''}`}>
            <div className={`flex items-center gap-2 text-textSecondary text-[9px] font-black uppercase tracking-widest`}>
              {stat.icon} <span className={stat.label === 'Active Streak' && currentStreak > 0 ? 'text-orange-500' : ''}>{stat.label}</span>
            </div>
            <div className={`text-xl font-black ${stat.color} tracking-tighter`}>{stat.value}</div>
            <div className="absolute -bottom-2 -right-2 opacity-5 scale-150 rotate-[15deg]">
                {stat.icon}
            </div>
          </div>
        ))}
      </div>

      {/* Main Grid Floor 1 */}
      <div className="grid grid-cols-1 xl:grid-cols-4 gap-8 mb-8">
        <div className="xl:col-span-3 space-y-8">
           <div className="grid grid-cols-1 md:grid-cols-2 gap-8 h-full">
              <div className="glass-panel p-8 bg-surface/50 h-[480px] flex flex-col relative overflow-hidden">
                <div className="flex items-center justify-between mb-2">
                   <h2 className="font-black text-[10px] uppercase tracking-[0.4em] text-textSecondary text-glow">DNA Architecture</h2>
                   <div className="h-4 w-4 rounded-full border border-primary/20 flex items-center justify-center">
                      <div className="w-1 h-1 bg-primary rounded-full animate-pulse"></div>
                   </div>
                </div>
                
                <div className="grid grid-rows-2 gap-4 flex-1 min-h-0 pt-4">
                    <div className="flex items-center justify-center border-b border-border/20 px-4">
                        <SkillRadarChart data={radarData} />
                    </div>
                    <div className="flex flex-col pt-4">
                       <h3 className="text-[10px] font-black uppercase tracking-widest text-textSecondary mb-4">Project Clusters</h3>
                       <div className="flex-1">
                          <ProjectBreakdown data={topProjects} />
                       </div>
                    </div>
                </div>
              </div>

              <div className="h-[480px]">
                <AIAssistant skillStats={skillCount} userName={user.name || 'Dev'} />
              </div>
           </div>
        </div>

        <div className="xl:col-span-1 h-[480px]">
           <PeerDiscovery topSkill={topSkillLabel} />
        </div>
      </div>

      {/* Main Grid Floor 2 */}
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 mb-8">
        <div className="lg:col-span-3 flex flex-col gap-6">
           <div className="glass-panel p-6 flex flex-col flex-1 h-[400px]">
              <h2 className="font-bold text-lg mb-4 text-glow italic uppercase tracking-tighter">Activity Heatmap // 12 Weeks</h2>
              <div className="flex-1 w-full flex items-center min-h-0">
                 <ActivityHeatmap weeksData={heatmapData} />
              </div>
           </div>
        </div>

        <div className="lg:col-span-1 h-[400px]">
           <NeuralProfileCard 
              userName={user.name || 'Developer'}
              level={dnaLevel}
              score={scoreBadge}
              topSkill={topSkillLabel}
              totalHours={totalHours}
              streak={currentStreak}
           />
           <GenerateReportButton 
              stats={{
                name: user.name || 'Developer',
                level: dnaLevel,
                topSkill: topSkillLabel,
                score: scoreBadge,
                totalHours: totalHours
              }}
              projects={topProjects}
           />
        </div>
      </div>

      {/* Main Grid Floor 3 */}
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 mb-8">
         <div className="lg:col-span-3">
             <RecentFragments initialData={activities.map(a => ({
                _id: a._id?.toString() || '',
                title: a.title,
                type: a.type,
                hours: a.hours,
                date: a.date.toISOString()
             }))} />
         </div>
         <div className="lg:col-span-1 h-[400px] mt-6">
            <SmartInsights insights={dynamicInsights} />
         </div>
      </div>
    </main>
  );
}

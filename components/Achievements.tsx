import { Trophy, Code2, Zap, Layout, Database, Award, Star, Target, Binary, Cpu } from 'lucide-react';
import { IActivity } from '@/models/Activity';

export default function Achievements({ activities }: { activities: IActivity[] }) {
  const totalActivities = activities.length;
  const totalHours = activities.reduce((sum, a) => sum + a.hours, 0);
  
  const typeHours: Record<string, number> = {};
  activities.forEach(a => {
    typeHours[a.type] = (typeHours[a.type] || 0) + a.hours;
  });

  const getDistinctDays = () => {
    const dates = activities.map(a => new Date(a.date).toDateString());
    return new Set(dates).size;
  };
  const distinctDays = getDistinctDays();

  const allAchievements = [
    {
      id: 'first_blood',
      title: 'Initiation',
      description: 'First neural sequence logged.',
      icon: <Target className="w-4 h-4" />,
      isUnlocked: totalActivities > 0
    },
    {
      id: 'ui_wizard',
      title: 'Pixel Synthesis',
      description: '10H+ UI/UX integration.',
      icon: <Layout className="w-4 h-4" />,
      isUnlocked: (typeHours['ui'] || 0) >= 10
    },
    {
      id: 'back_end_boss',
      title: 'Data Lord',
      description: '10H+ Backend architecture.',
      icon: <Database className="w-4 h-4" />,
      isUnlocked: (typeHours['backend'] || 0) >= 10
    },
    {
      id: 'algo_master',
      title: 'Neural Logic',
      description: '10H+ Core problem solving.',
      icon: <Cpu className="w-4 h-4" />,
      isUnlocked: (typeHours['logic'] || 0) >= 10
    },
    {
      id: 'grindset',
      title: 'Sequence Sync',
      description: 'Logged across 5 distinct days.',
      icon: <Zap className="w-4 h-4" />,
      isUnlocked: distinctDays >= 5
    },
    {
      id: 'centurion',
      title: 'Century Flow',
      description: '100H+ Development mastery.',
      icon: <Award className="w-4 h-4" />,
      isUnlocked: totalHours >= 100
    }
  ];

  const unlockedCount = allAchievements.filter(a => a.isUnlocked).length;

  return (
    <div className="glass-panel p-10 bg-surface relative overflow-hidden">
      {/* Aesthetic grid line matching dashboard */}
      <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-primary/30 to-transparent"></div>
      
      <div className="flex items-center justify-between mb-10">
        <div className="flex flex-col">
           <h2 className="font-black text-[10px] uppercase tracking-[0.4em] text-textSecondary">Gamification Protocol</h2>
           <span className="text-2xl font-black tracking-tighter text-textPrimary uppercase">Milestone Badges</span>
        </div>
        <div className="flex flex-col items-end">
           <span className="text-[10px] font-black uppercase text-textSecondary mb-1">Neural Unlocks</span>
           <span className="text-xs font-mono font-bold text-primary bg-primary/10 px-3 py-1 rounded border border-primary/20">
             {unlockedCount} / {allAchievements.length} COMPLETE
           </span>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-2 bg-border/20 p-[1px] border border-border/40">
        {allAchievements.map((badge) => (
           <div 
             key={badge.id} 
             className={`p-6 bg-surface relative overflow-hidden flex flex-col items-center text-center transition-all duration-500 group ${
               badge.isUnlocked 
                 ? 'cursor-default' 
                 : 'opacity-40 grayscale-0 pointer-events-none'
             }`}
           >
             {badge.isUnlocked && (
               <div className="absolute top-3 right-3 text-primary/20 group-hover:text-primary transition-colors">
                 <Star className="w-3 h-3 fill-current" />
               </div>
             )}

             <div className={`w-14 h-14 rounded-full border flex items-center justify-center mb-4 transition-all duration-700 ${badge.isUnlocked ? 'border-primary/50 bg-primary/5 text-primary shadow-glow group-hover:scale-110' : 'border-border bg-background text-textSecondary opacity-30'}`}>
                {badge.icon}
             </div>

             <div className="z-10 flex flex-col items-center">
               <h4 className={`font-black uppercase tracking-widest text-[11px] mb-1 ${badge.isUnlocked ? 'text-textPrimary' : 'text-textSecondary'}`}>{badge.title}</h4>
               <p className="text-[10px] text-textSecondary uppercase tracking-tight opacity-60 leading-tight max-w-[150px]">
                 {badge.description}
               </p>
             </div>
             
             {badge.isUnlocked && (
                <div className="mt-4 w-8 h-[2px] bg-primary group-hover:w-16 transition-all duration-500"></div>
             )}
           </div>
        ))}
      </div>
    </div>
  );
}

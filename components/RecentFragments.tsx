"use client";

import { useState } from 'react';
import { Trash2, Clock, Code, Layout, Database, Zap, HardDrive, Binary } from 'lucide-react';
import { useRouter } from 'next/navigation';

type PropActivity = {
  _id: string;
  title: string;
  type: string;
  hours: number;
  date: string;
};

export default function RecentFragments({ initialData }: { initialData: PropActivity[] }) {
  const [activities, setActivities] = useState<PropActivity[]>(initialData);
  const [isDeleting, setIsDeleting] = useState<string | null>(null);
  const router = useRouter();

  const handleDelete = async (id: string) => {
    setIsDeleting(id);
    try {
      const res = await fetch(`/api/activities?id=${id}`, { method: 'DELETE' });
      if (res.ok) {
        setActivities(prev => prev.filter(a => a._id !== id));
        router.refresh(); 
      }
    } catch (err) {
      console.error(err);
    } finally {
      setIsDeleting(null);
    }
  };

  const getIcon = (type: string) => {
    switch(type) {
      case 'ui': return <Layout className="w-3.5 h-3.5" />;
      case 'backend': return <Database className="w-3.5 h-3.5" />;
      case 'logic': return <Binary className="w-3.5 h-3.5" />;
      case 'perf': return <Zap className="w-3.5 h-3.5" />;
      case 'infra': return <HardDrive className="w-3.5 h-3.5" />;
      default: return <Code className="w-3.5 h-3.5" />;
    }
  };

  if(!activities || activities.length === 0) return null;

  return (
    <div className="glass-panel p-8 overflow-hidden flex flex-col mt-6 bg-surface relative">
      <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-primary/30 to-transparent"></div>
      
      <div className="flex items-center justify-between mb-8">
         <div className="flex flex-col">
            <h2 className="font-black text-xs uppercase tracking-[0.3em] text-textSecondary">Neural History</h2>
            <span className="text-xl font-bold tracking-tighter text-textPrimary">Recent Data Fragments</span>
         </div>
         <div className="text-[10px] font-mono text-primary flex items-center gap-2 bg-primary/5 px-2 py-1 rounded border border-primary/10">
            <div className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse"></div> SYNC: LIVE
         </div>
      </div>

      <div className="overflow-x-auto w-full">
        <table className="w-full text-left text-sm whitespace-nowrap">
          <thead>
            <tr className="border-b border-border text-textSecondary overflow-hidden">
              <th className="pb-4 px-4 font-bold uppercase tracking-[0.15em] text-[10px]">Sequence Date</th>
              <th className="pb-4 px-4 font-bold uppercase tracking-[0.15em] text-[10px]">Neural Entry</th>
              <th className="pb-4 px-4 font-bold uppercase tracking-[0.15em] text-[10px]">Vector Affinity</th>
              <th className="pb-4 px-4 font-bold uppercase tracking-[0.15em] text-[10px] text-right">Investment</th>
              <th className="pb-4 px-4 font-bold uppercase tracking-[0.15em] text-[10px] text-right">Ops</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border/30">
            {activities.slice(0, 10).map((act) => (
              <tr key={act._id} className="hover:bg-background/40 transition-colors group">
                <td className="py-4 px-4 text-[11px] text-textSecondary font-mono">{new Date(act.date).toLocaleDateString(undefined, { month: 'short', day: '2-digit', year: 'numeric' })}</td>
                <td className="py-4 px-4 font-bold text-xs max-w-[350px] truncate text-textPrimary uppercase tracking-tight">{act.title}</td>
                <td className="py-4 px-4">
                  <div className="flex items-center gap-3">
                    <div className="w-7 h-7 rounded bg-background border border-border flex items-center justify-center text-primary group-hover:border-primary/50 transition-colors">
                      {getIcon(act.type)}
                    </div>
                    <span className="uppercase text-[10px] font-black tracking-widest text-textSecondary group-hover:text-textPrimary transition-colors">{act.type}</span>
                  </div>
                </td>
                <td className="py-4 px-4 text-right">
                  <div className="inline-flex flex-col items-end">
                     <span className="font-black text-xs text-textPrimary">+{act.hours.toFixed(1)}H</span>
                     <span className="text-[8px] uppercase tracking-widest text-textSecondary">Telemetry</span>
                  </div>
                </td>
                <td className="py-4 px-4 text-right">
                  <button 
                    onClick={() => handleDelete(act._id)}
                    disabled={isDeleting === act._id}
                    className="opacity-0 group-hover:opacity-100 transition-all p-2 hover:bg-error/10 hover:text-error rounded border border-transparent hover:border-error/20 text-textSecondary disabled:opacity-50 inline-flex"
                  >
                    <Trash2 className="w-3 h-3" />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

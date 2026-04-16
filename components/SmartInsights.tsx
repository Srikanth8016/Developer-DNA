"use client";

import { Brain, AlertTriangle, Lightbulb, TrendingUp } from 'lucide-react';

export type Insight = {
  id: string | number;
  type: string;
  title: string;
  message: string;
  colorClass: string;
};

export default function SmartInsights({ insights }: { insights: Insight[] }) {

  return (
    <div className="glass-panel p-6 w-full h-full flex flex-col bg-surface overflow-hidden relative group">
      {/* Decorative pulse matching AI widget */}
      <div className="absolute bottom-[-40px] left-[-40px] w-24 h-24 bg-primary/5 blur-[40px] pointer-events-none group-hover:bg-primary/10 transition-colors duration-700"></div>

      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-2">
          <Brain className="w-5 h-5 text-primary" />
          <h3 className="text-sm font-bold uppercase tracking-wider text-textSecondary">DNA Insights</h3>
        </div>
        <div className="flex gap-1">
           <span className="w-1 h-1 rounded-full bg-primary/50"></span>
           <span className="w-1 h-1 rounded-full bg-primary/30"></span>
           <span className="w-1 h-1 rounded-full bg-primary/10"></span>
        </div>
      </div>
      
      <div className="space-y-3 flex-1 overflow-y-auto pr-1 scrollbar-hide">
        {insights.map(insight => {
          let icon;
          if (insight.type === 'warning') icon = <AlertTriangle className="w-4 h-4 text-warning" />;
          else if (insight.type === 'success') icon = <TrendingUp className="w-4 h-4 text-primary" />;
          else icon = <Lightbulb className="w-4 h-4 text-textSecondary" />;

          return (
            <div key={insight.id} className="p-4 rounded-xl border border-border bg-background/40 flex gap-4 items-start transition-all hover:bg-surfaceHover/50 hover:border-border/80 duration-300">
              <div className="mt-0.5 shrink-0">
                {icon}
              </div>
              <div className="space-y-1">
                <h4 className="font-bold text-textPrimary text-xs leading-none uppercase tracking-tight">{insight.title}</h4>
                <p className="text-textSecondary text-[11px] leading-relaxed opacity-85">{insight.message}</p>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

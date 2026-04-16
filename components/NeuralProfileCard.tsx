"use client";

import { Share2, Download, Zap, Sparkles, Binary, Award } from 'lucide-react';

type CardProps = {
    userName: string;
    level: string;
    score: number;
    topSkill: string;
    totalHours: number;
    streak: number;
};

export default function NeuralProfileCard({ userName, level, score, topSkill, totalHours, streak }: CardProps) {
  return (
    <div className="glass-panel p-1 rounded-none border-primary/20 bg-background overflow-hidden relative group max-w-sm mx-auto shadow-[0_30px_60px_-15px_rgba(0,0,0,0.5)]">
      {/* Background patterns */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(212,255,0,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(212,255,0,0.03)_1px,transparent_1px)] bg-[size:20px_20px]"></div>
      <div className="absolute top-0 right-0 w-32 h-32 bg-primary/10 blur-[60px] rounded-full"></div>
      
      <div className="relative z-10 p-8 border border-border/40 m-px flex flex-col items-center text-center">
         
         {/* Identity Section */}
         <div className="mb-6 space-y-2">
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-primary/10 border border-primary/20 text-primary text-[8px] font-black uppercase tracking-[0.4em] rounded">
               <Zap className="w-3 h-3" /> Digital Identity
            </div>
            <h2 className="text-3xl font-black text-white uppercase tracking-tighter">{userName}</h2>
         </div>

         {/* Visual Core */}
         <div className="w-full aspect-square relative mb-8 flex items-center justify-center">
            <div className="absolute inset-0 rounded-full border border-dashed border-primary/20 animate-spin-slow"></div>
            <div className="absolute inset-4 rounded-full border border-primary/40 animate-pulse-slow"></div>
            
            <div className="flex flex-col items-center">
                <span className="text-[10px] items-center gap-2 font-black text-textSecondary uppercase tracking-widest mb-1 opacity-50">Neural Rank</span>
                <span className="text-5xl font-black text-primary drop-shadow-[0_0_15px_rgba(212,255,0,0.4)]">{score}</span>
                <span className="text-xs font-black text-white uppercase tracking-[0.2em] mt-2">{level}</span>
            </div>
         </div>

         {/* Telemetry Stats */}
         <div className="w-full grid grid-cols-2 gap-4 mb-8">
            <div className="flex flex-col items-center p-3 border border-border/20 bg-surface/30">
               <span className="text-[8px] font-black text-textSecondary uppercase tracking-widest mb-1">Total Throughput</span>
               <span className="text-sm font-bold text-textPrimary">{totalHours.toFixed(1)}H</span>
            </div>
            <div className="flex flex-col items-center p-3 border border-border/20 bg-surface/30">
               <span className="text-[8px] font-black text-textSecondary uppercase tracking-widest mb-1">Active Streak</span>
               <span className="text-sm font-bold text-primary">{streak} DAYS</span>
            </div>
         </div>

         {/* Skill Signature */}
         <div className="w-full p-4 border-t border-border/20">
            <span className="text-[8px] font-black text-textSecondary uppercase tracking-[0.3em] block mb-3 opacity-50 font-mono">PRIMARY_ENGINE_SKILL</span>
            <div className="flex items-center justify-center gap-3">
               <Binary className="w-4 h-4 text-primary" />
               <span className="text-lg font-black text-textPrimary uppercase tracking-tighter">{topSkill}</span>
            </div>
         </div>

         <div className="mt-8 pt-6 border-t border-border/10 w-full flex justify-between items-center opacity-40">
            <div className="flex flex-col items-start gap-1">
                <span className="text-[6px] font-black text-textSecondary uppercase tracking-widest">Protocol v1.4</span>
                <span className="text-[6px] font-mono text-textPrimary">C://CODE_DNA/SECURE_LINK</span>
            </div>
            <Sparkles className="w-3 h-3 text-primary" />
         </div>

      </div>
    </div>
  );
}

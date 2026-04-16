"use client";

import { Sparkles, Maximize2, User, Send, Zap, BrainCircuit, ShieldCheck, ShieldAlert, Lightbulb } from 'lucide-react';
import { useState } from 'react';

type AISkills = Record<string, number>;

export default function AIAssistant({ skillStats, userName }: { skillStats: AISkills, userName: string }) {
  const [query, setQuery] = useState('');
  const [deepAnalysis, setDeepAnalysis] = useState<any>(null);
  const [isScanning, setIsScanning] = useState(false);

  const runDeepScan = async () => {
    setIsScanning(true);
    setDeepAnalysis(null);
    try {
        const res = await fetch('/api/ai/analyze', { method: 'POST' });
        const data = await res.json();
        if (data.success) {
            setDeepAnalysis(data.analysis);
        } else {
            alert(data.error || "Neural Link Failed");
        }
    } catch (e) {
        console.error(e);
    } finally {
        setIsScanning(false);
    }
  };

  const backend = skillStats['backend'] || 0;
  const ui = skillStats['ui'] || 0;
  const total = Object.values(skillStats).reduce((a, b) => a + b, 0);

  return (
    <div className="glass-panel p-6 flex flex-col h-full bg-surface shadow-glass relative overflow-hidden group border-primary/10">
      <div className="absolute top-[-50px] right-[-50px] w-32 h-32 bg-primary/20 blur-[50px] pointer-events-none transition-opacity duration-700 opacity-50 group-hover:opacity-100"></div>

      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-2 text-textSecondary font-semibold text-sm">
          <Sparkles className="w-4 h-4 text-primary" />
          <span className="uppercase tracking-[0.2em] font-black text-[9px]">Neural Assist v2</span>
        </div>
        <button 
            onClick={runDeepScan}
            disabled={isScanning}
            className={`flex items-center gap-2 px-3 py-1.5 border border-primary/30 rounded text-[9px] font-black uppercase tracking-widest transition-all ${isScanning ? 'opacity-50' : 'hover:bg-primary/10 hover:border-primary'}`}
        >
            <BrainCircuit className={`w-3 h-3 ${isScanning ? 'animate-spin' : ''}`} />
            {isScanning ? 'Scanning...' : 'Deep Scan'}
        </button>
      </div>

      <div className="flex-1 overflow-y-auto space-y-6 pr-2 mb-4 scrollbar-hide">
        
        {/* Real AI Result Display */}
        {deepAnalysis ? (
           <div className="space-y-6 animate-fade-in">
              <div className="p-4 border border-primary/20 bg-primary/5 rounded-sm">
                 <div className="flex items-center gap-2 mb-2 text-primary">
                    <ShieldCheck className="w-4 h-4" />
                    <span className="font-black text-[10px] uppercase tracking-widest">Strengths Detected</span>
                 </div>
                 <div className="space-y-1">
                    {deepAnalysis.strengths.map((s: string, i: number) => (
                        <div key={i} className="text-[10px] text-textPrimary lowercase font-bold border-l border-primary/40 pl-3">
                            {s}
                        </div>
                    ))}
                 </div>
              </div>

              <div className="p-4 border border-error/20 bg-error/5 rounded-sm">
                 <div className="flex items-center gap-2 mb-2 text-error">
                    <ShieldAlert className="w-4 h-4" />
                    <span className="font-black text-[10px] uppercase tracking-widest">Growth Constraints</span>
                 </div>
                 <div className="space-y-1">
                    {deepAnalysis.weaknesses.map((w: string, i: number) => (
                        <div key={i} className="text-[10px] text-textPrimary lowercase font-bold border-l border-error/40 pl-3">
                            {w}
                        </div>
                    ))}
                 </div>
              </div>

              <div className="p-4 border border-border bg-background/50 rounded-sm">
                 <div className="flex items-center gap-2 mb-4 text-textPrimary">
                    <Lightbulb className="w-4 h-4 text-primary" />
                    <span className="font-black text-[10px] uppercase tracking-widest">Career Architecture</span>
                 </div>
                 
                 <div className="space-y-4">
                    <div className="flex flex-col gap-1 border-l border-primary/20 pl-3">
                       <span className="text-[8px] font-black uppercase text-textSecondary opacity-50">Current Trajectory</span>
                       <span className="text-xs font-black text-textPrimary uppercase tracking-tighter">{deepAnalysis.trajectory?.current_role || "Synthesizing..."}</span>
                    </div>
                    <div className="flex flex-col gap-1 border-l border-primary/20 pl-3">
                       <span className="text-[8px] font-black uppercase text-textSecondary opacity-50">Target Evolution</span>
                       <span className="text-xs font-black text-primary uppercase tracking-tighter">{deepAnalysis.trajectory?.next_target || "Analyzing..."}</span>
                    </div>
                    <p className="text-[9px] text-textSecondary italic leading-relaxed opacity-60">
                       {deepAnalysis.trajectory?.missing_fragments}
                    </p>
                 </div>
              </div>
           </div>
        ) : (
           <div className="space-y-6">
              {/* Fallback Static Report */}
              <div className="flex flex-col space-y-3 pt-2">
                 <div className="flex justify-between items-center mb-1">
                   <div className="font-bold text-primary tracking-[0.2em] text-[10px] flex items-center gap-2">
                      <Zap className="w-3 h-3 animate-pulse" />
                      DNA SYNTH // v2.0
                   </div>
                   <span className="text-[9px] text-textSecondary font-mono uppercase">Passive Mode</span>
                 </div>

                 <p className="text-[11px] font-black text-textPrimary leading-tight uppercase tracking-tight">Analytical topography parsed. Initiate "Deep Scan" for generative LLM insights.</p>
                 
                 <div className="space-y-3 mt-1 uppercase">
                    <div className="flex flex-col gap-1 border-l-2 border-primary/40 pl-3">
                       <span className="text-[9px] font-black text-textPrimary tracking-widest">Neural Balance:</span>
                       <p className="text-[10px] text-textSecondary leading-relaxed tracking-tight lowercase font-medium">
                         {ui > backend * 2 ? "high visualization skew. backend vectors needed." : backend > ui * 2 ? "core architecture skew. ui sync needed." : "nominal parity achieved."}
                       </p>
                    </div>
                    
                    <div className="w-full h-2 bg-background rounded-sm border border-border/50 mt-4 overflow-hidden">
                       <div className="h-full bg-primary" style={{ width: `${Math.min(100, (total / 50) * 100)}%` }}></div>
                    </div>
                    <p className="text-[8px] text-textSecondary italic mt-1 text-right tracking-[0.2em] font-black">Capacity: {( (total/50)*100 ).toFixed(1)}%</p>
                 </div>
              </div>
           </div>
        )}

      </div>

      {/* Input Box */}
      <div className="mt-auto pt-3 relative">
        <input 
          type="text" 
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Initiate terminal link..." 
          className="w-full bg-background border border-border/50 rounded-none px-3 py-3 text-[11px] text-textPrimary placeholder:text-textSecondary/30 focus:border-primary/40 transition-colors focus:outline-none uppercase tracking-widest font-bold"
        />
        <Send className="absolute right-3 top-[28px] w-3 h-3 text-textSecondary opacity-50" />
      </div>

    </div>
  );
}

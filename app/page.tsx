import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import Link from 'next/link';
import { Activity, Brain, PieChart, ArrowRight, Zap, Target, TrendingUp, Sparkles, Binary } from 'lucide-react';

export default async function Home() {
  const session = await getServerSession(authOptions);

  return (
    <main className="flex-1 flex flex-col items-center justify-center p-8 min-h-screen relative overflow-hidden bg-background">
      
      {/* Brutalist Ambient Grid */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(212,255,0,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(212,255,0,0.02)_1px,transparent_1px)] bg-[size:60px_60px] pointer-events-none"></div>
      
      {/* Dynamic Pulse Overlay */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(212,255,0,0.03)_0%,transparent_100%)] animate-pulse-slow pointer-events-none"></div>
      
      <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-primary/20 to-transparent animate-scan"></div>
      
      <div className="max-w-4xl w-full text-center space-y-16 animate-fade-in relative z-10">
        <div className="space-y-8">
          <div className="inline-flex items-center justify-center p-2 px-6 rounded-full bg-primary/5 border border-primary/20 text-primary uppercase tracking-[0.4em] text-[10px] font-black mb-4">
            <Sparkles className="w-3 h-3 mr-2" /> Neural Engine Active
          </div>
          
          <h1 className="text-7xl md:text-9xl font-black tracking-tighter uppercase leading-[0.8] select-none">
            CODE<br />
            <span className="text-primary text-glow drop-shadow-[0_0_20px_rgba(212,255,0,0.3)] hover:animate-glitch cursor-default transition-all duration-300">DNA</span>
          </h1>
          
          <p className="text-base md:text-lg text-textSecondary max-w-lg mx-auto leading-relaxed border-l border-primary/30 pl-6 text-left font-medium opacity-80">
            Automated neural mapping for your engineering career. We synthesize your commits, algorithmic reps, and session telemetry into a high-fidelity development topography.
          </p>
        </div>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
          {session ? (
            <Link href="/dashboard" className="w-full sm:w-auto px-10 h-16 bg-primary text-background font-black uppercase tracking-[0.2em] text-sm hover:scale-[1.05] transition-all flex items-center justify-center gap-3 shadow-[0_10px_30px_rgba(212,255,0,0.25)]">
               Enter Neural Suite <ArrowRight className="w-4 h-4" />
            </Link>
          ) : (
            <Link href="/api/auth/signin" className="w-full sm:w-auto px-10 h-16 bg-primary text-background font-black uppercase tracking-[0.2em] text-sm hover:scale-[1.05] transition-all flex items-center justify-center gap-3 shadow-[0_10px_30px_rgba(212,255,0,0.25)]">
               Initiate Link <Zap className="w-4 h-4" />
            </Link>
          )}
          
          <Link href="/add-activity" className="w-full sm:w-auto px-10 h-16 bg-surface border border-border text-textPrimary font-black uppercase tracking-[0.2em] text-sm hover:bg-surfaceHover transition-all flex items-center justify-center gap-3">
            <Binary className="w-4 h-4 text-primary" /> Log Entry
          </Link>
        </div>

        {/* Feature Matrix */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-1 pt-20 border-t border-border/40">
          {[
            { 
              icon: <PieChart className="w-5 h-5" />, 
              title: "Vector Map", 
              desc: "Dynamic radar matrices visualizing your UI, Backend, and Logic skews in real-time." 
            },
            { 
              icon: <Brain className="w-5 h-5" />, 
              title: "AI Synthesis", 
              desc: "A neural assistant providing raw actionable intel on your developmental bottlenecking." 
            },
            { 
              icon: <TrendingUp className="w-5 h-5" />, 
              title: "Velocity", 
              desc: "Absolute tracking of your engineering momentum via WakaTime and GitHub telemetry." 
            }
          ].map((feature, i) => (
            <div key={i} className="p-8 space-y-4 hover:bg-surface/30 transition-colors text-left border-r border-border/20 last:border-0">
              <div className="text-primary">{feature.icon}</div>
              <h3 className="text-xs font-black uppercase tracking-widest text-textPrimary">{feature.title}</h3>
              <p className="text-[11px] text-textSecondary uppercase tracking-tight leading-relaxed opacity-60 font-bold">{feature.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </main>
  );
}

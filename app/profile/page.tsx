"use client";

import { useState, useEffect } from 'react';
import { User as UserIcon, Mail, Github, Terminal, Save, Download, LogOut } from 'lucide-react';
import { signOut } from 'next-auth/react';

export default function ProfilePage() {
  const [formData, setFormData] = useState({
    name: '', email: '', bio: '', githubHandle: '', leetcodeHandle: '', webhookUrl: ''
  });
  const [isSaving, setIsSaving] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    fetch('/api/user').then(res => res.json()).then(data => {
      if(data.success && data.data) {
        setFormData({
          name: data.data.name || '',
          email: data.data.email || '',
          bio: data.data.bio || '',
          githubHandle: data.data.githubHandle || '',
          leetcodeHandle: data.data.leetcodeHandle || '',
          webhookUrl: data.data.webhookUrl || ''
        });
      }
      setIsLoading(false);
    });
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSaving(true);
    
    try {
      const res = await fetch('/api/user', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });
      
      if (res.ok) alert("Profile completely updated in MongoDB!");
      else alert("Failed to save profile.");
    } catch (error) {
       console.error("Error saving:", error);
    } finally {
      setIsSaving(false);
    }
  };

  if (isLoading) return <div className="flex-1 flex justify-center pt-20"><div className="w-8 h-8 border-4 border-primary border-t-transparent rounded-full animate-spin"></div></div>;

  return (
    <main className="flex-1 container mx-auto px-4 py-16 max-w-2xl animate-fade-in relative z-10">
      
      <header className="text-center mb-16">
        <div className="flex flex-col items-center gap-4">
           <div className="w-16 h-16 rounded-full bg-surface border border-border flex items-center justify-center shadow-glow mb-2">
              <UserIcon className="w-6 h-6 text-primary" />
           </div>
           <h1 className="text-4xl md:text-5xl font-black uppercase tracking-tighter">
              Neural <span className="text-primary italic">Identity</span>
           </h1>
           <p className="text-textSecondary text-[10px] uppercase tracking-[0.3em] max-w-xs opacity-60 font-black">
              Manage your engineering persona and neural uplink protocols.
           </p>
        </div>
      </header>

      <form onSubmit={handleSubmit} className="space-y-12">
        
        {/* Core Biosync */}
        <div className="space-y-6">
           <div className="flex items-center gap-4 mb-4">
              <h2 className="text-[10px] font-black uppercase tracking-[0.4em] text-textSecondary">BIOSYNC_PROFILE</h2>
              <div className="h-[1px] flex-1 bg-border/20"></div>
           </div>

           <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-[10px] font-black uppercase tracking-widest text-textSecondary pl-1">Display Name</label>
                <input 
                  type="text" required value={formData.name} onChange={(e) => setFormData({...formData, name: e.target.value})}
                  className="w-full bg-surface border border-border rounded-none px-4 py-4 text-sm font-bold text-textPrimary focus:border-primary/40 focus:outline-none transition-all placeholder:text-textSecondary/20"
                />
              </div>
              <div className="space-y-2">
                <label className="text-[10px] font-black uppercase tracking-widest text-textSecondary pl-1">Neural Email</label>
                <input 
                  type="email" required value={formData.email} onChange={(e) => setFormData({...formData, email: e.target.value})}
                  className="w-full bg-surface border border-border rounded-none px-4 py-4 text-sm font-bold text-textPrimary focus:border-primary/40 focus:outline-none transition-all placeholder:text-textSecondary/20"
                />
              </div>
           </div>

           <div className="space-y-2">
              <label className="text-[10px] font-black uppercase tracking-widest text-textSecondary pl-1">Professional Abstract</label>
              <textarea 
                rows={3} value={formData.bio} onChange={(e) => setFormData({...formData, bio: e.target.value})}
                placeholder="DEFINE YOUR ARCHITECTURAL FOCUS..."
                className="w-full bg-surface border border-border rounded-none px-4 py-4 text-sm font-bold text-textPrimary focus:border-primary/40 focus:outline-none transition-all placeholder:text-textSecondary/20 resize-none uppercase tracking-tight"
              />
           </div>
        </div>

        {/* Neural Uplinks */}
        <div className="space-y-6">
           <div className="flex items-center gap-4 mb-4">
              <h2 className="text-[10px] font-black uppercase tracking-[0.4em] text-textSecondary">UPLINK_REPOSITORIES</h2>
              <div className="h-[1px] flex-1 bg-border/20"></div>
           </div>

           <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="p-6 bg-surface border border-border flex items-center gap-4 group">
                 <Github className="w-5 h-5 text-textSecondary group-hover:text-white transition-colors" />
                 <input 
                    type="text" value={formData.githubHandle} onChange={(e) => setFormData({...formData, githubHandle: e.target.value})}
                    placeholder="GITHUB_HANDLE"
                    className="flex-1 bg-transparent text-xs font-black uppercase tracking-widest focus:outline-none"
                 />
              </div>
              <div className="p-6 bg-surface border border-border flex items-center gap-4 group">
                 <Terminal className="w-5 h-5 text-textSecondary group-hover:text-warning transition-colors" />
                 <input 
                    type="text" value={formData.leetcodeHandle} onChange={(e) => setFormData({...formData, leetcodeHandle: e.target.value})}
                    placeholder="LEETCODE_ID"
                    className="flex-1 bg-transparent text-xs font-black uppercase tracking-widest focus:outline-none"
                 />
              </div>
           </div>
        </div>

        {/* Telemetry protocols */}
        <div className="space-y-6">
           <div className="flex items-center gap-4 mb-4">
              <h2 className="text-[10px] font-black uppercase tracking-[0.4em] text-textSecondary">TELEMETRY_WEBHOOKS</h2>
              <div className="h-[1px] flex-1 bg-border/20"></div>
           </div>

           <div className="p-8 bg-surface border border-border relative overflow-hidden group">
              <div className="absolute top-0 right-0 w-24 h-24 bg-primary/5 blur-[40px]"></div>
              <div className="space-y-4 relative z-10">
                 <div className="flex items-center justify-between">
                    <label className="text-[10px] font-black uppercase tracking-widest text-textPrimary">Discord Integration</label>
                    <span className="text-[8px] bg-primary/10 text-primary px-2 py-0.5 rounded font-bold border border-primary/20">BETA v.2</span>
                 </div>
                 <input 
                   type="url" value={formData.webhookUrl} onChange={(e) => setFormData({...formData, webhookUrl: e.target.value})}
                   placeholder="https://discord.com/api/webhooks/..."
                   className="w-full bg-background border border-border rounded-none px-4 py-3 text-[10px] font-mono font-bold text-primary focus:border-primary/40 focus:outline-none placeholder:opacity-20"
                 />
                 <p className="text-[10px] text-textSecondary uppercase tracking-tight opacity-50 leading-relaxed font-bold">
                   Redirect raw analytical fragments to a primary communication cluster via Discord rich-embeds.
                 </p>
              </div>
           </div>
        </div>

        {/* External Uplink */}
        <div className="space-y-6">
           <div className="flex items-center gap-4 mb-4">
              <h2 className="text-[10px] font-black uppercase tracking-[0.4em] text-textSecondary">EXTERNAL_UPLINK</h2>
              <div className="h-[1px] flex-1 bg-border/20"></div>
           </div>

           <div className="p-8 bg-surface border border-border flex flex-col gap-6">
              <div className="flex justify-between items-start">
                 <div className="flex flex-col gap-1">
                    <span className="text-[10px] font-black text-textPrimary uppercase tracking-widest">Digital DNA Badge</span>
                    <span className="text-[9px] text-textSecondary uppercase opacity-50 font-bold">Embed your neural telemetry in external environments.</span>
                 </div>
                 <div className="h-10 px-4 bg-background border border-border flex items-center justify-center">
                    <img src="/api/badge/current" alt="DNA Badge" className="h-6" />
                 </div>
              </div>

              <div className="space-y-2">
                 <span className="text-[9px] font-black uppercase text-textSecondary opacity-40">Markdown Uplink</span>
                 <div className="bg-background/50 border border-border p-3 flex items-center justify-between group">
                    <code className="text-[9px] font-mono text-primary truncate mr-4">
                       [![Code DNA](https://codedna.com/api/badge/me)](https://codedna.com)
                    </code>
                    <button 
                      onClick={() => {
                        navigator.clipboard.writeText(`![Code DNA](https://codedna.com/api/badge/me)`);
                        alert("Uplink copied to neuro-link!");
                      }}
                      className="text-[9px] font-black text-textSecondary hover:text-primary transition-colors whitespace-nowrap"
                    >
                       COPY_UPLINK
                    </button>
                 </div>
              </div>
           </div>
        </div>

        <button 
          type="submit" disabled={isSaving}
          className="w-full h-16 bg-primary text-background font-black uppercase tracking-[0.3em] text-sm hover:scale-[1.02] transition-all shadow-glow flex items-center justify-center gap-3 disabled:opacity-50"
        >
          {isSaving ? 'Synchronizing...' : 'Update Identity'} <Save className="w-4 h-4" />
        </button>
      </form>

      {/* Data Sovereignty */}
      <div className="mt-20 pt-10 border-t border-border/40 flex flex-col md:flex-row items-center justify-between gap-8">
         <div className="flex flex-col gap-2">
            <h3 className="text-[10px] font-black uppercase tracking-[0.2em] text-textPrimary">Data Sovereignty</h3>
            <p className="text-[10px] text-textSecondary uppercase tracking-tight opacity-50 max-w-[280px] font-bold">Download your entire neural signature as a raw fragments archive.</p>
         </div>
         <a 
           href="/api/user/export" 
           download
           className="px-6 py-3 border border-border bg-surface hover:border-primary/40 text-[10px] font-black uppercase tracking-[0.2em] text-textSecondary hover:text-primary transition-all flex items-center gap-3"
         >
           <Download className="w-4 h-4" /> Export DNA.json
         </a>
      </div>

      <div className="mt-12 flex flex-col md:flex-row justify-between items-center gap-6 pt-10 border-t border-border/20 border-dashed">
        <div className="flex flex-col">
           <span className="text-[8px] font-black uppercase tracking-widest text-textSecondary mb-2">Neural Link Status: Active</span>
           <button 
             onClick={() => signOut({ callbackUrl: '/' })}
             className="px-6 h-10 border border-error/20 bg-error/5 text-error hover:bg-error hover:text-white transition-all text-[10px] font-black uppercase tracking-widest flex items-center gap-2"
           >
             Terminate Session
           </button>
        </div>
        
        <p className="text-[10px] text-textSecondary uppercase tracking-tighter opacity-30 font-bold">
          Neural Core Protocol v1.4.2 // SHA-256 Verified
        </p>
      </div>
    </main>
  );
}

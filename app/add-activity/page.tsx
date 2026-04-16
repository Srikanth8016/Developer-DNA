"use client";

import { useState } from "react";
import { useSession, signIn } from "next-auth/react";
import {
  Save,
  Plus,
  Target,
  Clock,
  Code,
  Github,
  RefreshCw,
  Terminal,
  Activity as ActivityIcon,
  Send,
  Sparkles,
  ShieldCheck,
  Zap,
} from "lucide-react";

export default function AddActivity() {
  const { data: session } = useSession() as any;
  const [activeTab, setActiveTab] = useState<
    "manual" | "github" | "leetcode" | "wakatime"
  >("manual");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [ghUsername, setGhUsername] = useState("");
  const [lcUsername, setLcUsername] = useState("");
  const [wtApiKey, setWtApiKey] = useState("");
  const [formData, setFormData] = useState({
    title: "",
    type: "ui",
    hours: "",
    tags: "",
  });
  const [successData, setSuccessData] = useState<{
    count: number;
    msg: string;
  } | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      const res = await fetch("/api/activities", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...formData,
          hours: Number(formData.hours),
        }),
      });

      if (res.ok) {
        const data = await res.json();
        setFormData({ title: "", type: "ui", hours: "", tags: "" });
        setSuccessData({
          count: 1,
          msg: "Manual sequence logged to terminal.",
        });
      } else {
        alert("Integrity Fault: Check DNA Logic.");
      }
    } catch (error) {
      console.error("Error saving:", error);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleSync = async (
    endpoint: string,
    payload: object,
    successMsg: string,
  ) => {
    setIsSubmitting(true);
    try {
      const res = await fetch(`/api/${endpoint}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = await res.json();
      if (res.ok && (data.success || data.imported !== undefined)) {
        const count = data.imported || data.count || 0;
        if (count === 0) {
          setSuccessData({
            count: 0,
            msg: `Nominal Status: No new fragments found in ${endpoint}.`,
          });
        } else {
          setSuccessData({
            count,
            msg: successMsg.replace("{count}", String(count)),
          });
        }
        if (endpoint === "github") setGhUsername("");
        if (endpoint === "leetcode") setLcUsername("");
        if (endpoint === "wakatime") setWtApiKey("");
      } else {
        alert(data.error || data.message || `Failed to bridge ${endpoint}`);
      }
    } catch (err) {
      console.error(err);
      alert(`Critical Bridge Failure: ${endpoint}`);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <main className="flex-1 container mx-auto px-4 py-12 max-w-2xl animate-fade-in relative z-10">
      <header className="text-center mb-12">
        <div className="flex flex-col items-center gap-4">
          <div className="text-[10px] font-black uppercase tracking-[0.4em] text-primary bg-primary/5 px-4 py-1.5 rounded-full border border-primary/20 flex items-center gap-2">
            <Sparkles className="w-3 h-3" /> Neural Input Layer
          </div>
          <h1 className="text-5xl font-black uppercase tracking-tighter">
            Sync DNA
          </h1>
          <p className="text-textSecondary text-sm max-w-sm mx-auto opacity-75 leading-relaxed">
            Populate your development topography manually or via automated
            neural bridges.
          </p>
        </div>
      </header>

      {/* Tabs Layout matching MINIMIN Dashboard */}
      <div className="flex bg-surface/80 backdrop-blur-md border border-border p-1.5 rounded-xl mb-8 shadow-glass items-center justify-between">
        <button
          onClick={() => setActiveTab("manual")}
          className={`flex-1 flex items-center justify-center gap-2 py-2 text-xs font-bold uppercase tracking-wider rounded-lg transition-all ${activeTab === "manual" ? "bg-primary text-background shadow-[0_0_15px_rgba(212,255,0,0.3)]" : "text-textSecondary hover:text-textPrimary"}`}
        >
          <Plus className="w-3.5 h-3.5" /> Manual
        </button>
        <button
          onClick={() => setActiveTab("github")}
          className={`flex-1 flex items-center justify-center gap-2 py-2 text-xs font-bold uppercase tracking-wider rounded-lg transition-all ${activeTab === "github" ? "bg-[#FFFFFF] text-background shadow-[0_0_15px_rgba(255,255,255,0.2)]" : "text-textSecondary hover:text-textPrimary"}`}
        >
          <Github className="w-3.5 h-3.5" /> Git
        </button>
        <button
          onClick={() => setActiveTab("leetcode")}
          className={`flex-1 flex items-center justify-center gap-2 py-2 text-xs font-bold uppercase tracking-wider rounded-lg transition-all ${activeTab === "leetcode" ? "bg-primary/20 border border-primary/40 text-primary shadow-glow" : "text-textSecondary hover:text-textPrimary"}`}
        >
          <Terminal className="w-3.5 h-3.5" /> DSA
        </button>
        <button
          onClick={() => setActiveTab("wakatime")}
          className={`flex-1 flex items-center justify-center gap-2 py-2 text-xs font-bold uppercase tracking-wider rounded-lg transition-all ${activeTab === "wakatime" ? "bg-primary text-background shadow-[0_0_15px_#D4FF00]" : "text-textSecondary hover:text-textPrimary"}`}
        >
          <ActivityIcon className="w-3.5 h-3.5" /> Pulse
        </button>
      </div>

      <div className="glass-panel p-10 bg-surface relative overflow-hidden">
        <div className="absolute top-0 right-0 w-48 h-48 bg-primary/5 blur-[60px] pointer-events-none"></div>
        <div className="absolute bottom-0 left-0 w-32 h-32 bg-primary/5 blur-[50px] pointer-events-none"></div>

        {activeTab === "manual" && (
          <form onSubmit={handleSubmit} className="space-y-8 relative z-10">
            <div className="space-y-2">
              <label className="text-[10px] font-black uppercase tracking-widest text-textSecondary flex items-center gap-2">
                <Code className="w-3 h-3 text-primary" /> Entry Title
              </label>
              <input
                type="text"
                required
                value={formData.title}
                onChange={(e) =>
                  setFormData({ ...formData, title: e.target.value })
                }
                placeholder="SEQUENCE IDENTITY (E.G. API REFACTOR)"
                className="w-full bg-background border-b border-border/80 px-0 py-3 text-sm text-textPrimary placeholder:text-textSecondary/30 focus:outline-none focus:border-primary transition-colors uppercase font-bold"
              />
            </div>

            <div className="grid grid-cols-2 gap-8">
              <div className="space-y-2">
                <label className="text-[10px] font-black uppercase tracking-widest text-textSecondary flex items-center gap-2">
                  <Target className="w-3 h-3 text-primary" /> Vector HUB
                </label>
                <select
                  value={formData.type}
                  onChange={(e) =>
                    setFormData({ ...formData, type: e.target.value })
                  }
                  className="w-full bg-transparent border-b border-border/80 px-0 py-3 text-xs text-textPrimary uppercase font-bold appearance-none cursor-pointer focus:outline-none focus:border-primary transition-colors"
                >
                  <option value="ui">UI Synthesis</option>
                  <option value="logic">Core Processing</option>
                  <option value="backend">Server Engineering</option>
                  <option value="perf">Optimization</option>
                  <option value="infra">Cloud / Infra</option>
                </select>
              </div>

              <div className="space-y-2">
                <label className="text-[10px] font-black uppercase tracking-widest text-textSecondary flex items-center gap-2">
                  <Clock className="w-3 h-3 text-primary" /> Hours
                </label>
                <input
                  type="number"
                  min="0.5"
                  step="0.5"
                  required
                  value={formData.hours}
                  onChange={(e) =>
                    setFormData({ ...formData, hours: e.target.value })
                  }
                  placeholder="0.0H"
                  className="w-full bg-transparent border-b border-border/80 px-0 py-3 text-sm text-textPrimary placeholder:text-textSecondary/30 focus:outline-none focus:border-primary transition-colors font-mono"
                />
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-[10px] font-black uppercase tracking-widest text-textSecondary">
                Secondary Tags
              </label>
              <input
                type="text"
                value={formData.tags}
                onChange={(e) =>
                  setFormData({ ...formData, tags: e.target.value })
                }
                placeholder="RUST, NEXT.JS, AWS, K8S..."
                className="w-full bg-transparent border-b border-border/80 px-0 py-3 text-xs text-textPrimary placeholder:text-textSecondary/30 focus:outline-none focus:border-primary transition-colors font-bold"
              />
            </div>

            <button
              disabled={isSubmitting}
              className="w-full h-14 bg-primary text-background font-black uppercase tracking-[0.2em] text-sm hover:scale-[1.02] active:scale-[0.98] transition-all flex items-center justify-center gap-3 shadow-[0_10px_30px_rgba(212,255,0,0.2)] disabled:opacity-50 mt-10"
            >
              {isSubmitting ? "Syncing..." : "Initiate Log"}{" "}
              <Send className="w-4 h-4" />
            </button>
          </form>
        )}

        {activeTab === "github" && (
          <div className="space-y-8 relative z-10 py-4 text-center animate-fade-in">
            <div className="space-y-4">
              <div className="w-20 h-20 rounded-full bg-white/5 border border-white/10 flex items-center justify-center mx-auto shadow-2xl relative">
                <Github className="w-8 h-8 text-white" />
                {session?.provider === "github" && (
                  <div className="absolute -bottom-1 -right-1 bg-primary p-1 rounded-full border-2 border-surface shadow-glow">
                    <ShieldCheck className="w-3 h-3 text-background" />
                  </div>
                )}
              </div>
              <h2 className="text-2xl font-black uppercase tracking-tighter">
                Carbon Commit Sync
              </h2>
              <p className="text-[11px] text-textSecondary max-w-xs mx-auto leading-relaxed">
                {session?.provider === "github"
                  ? `Authenticated as ${session?.user?.name}. Neural bridge established for public and private fragments.`
                  : "Scanning public clusters is unrestricted. Linking your GitHub provides secure access to private developmental cycles."}
              </p>
            </div>

            {session?.provider === "github" ? (
              <button
                onClick={() =>
                  handleSync(
                    "github",
                    {},
                    "Imported {count} activities via Neural GitHub Link.",
                  )
                }
                disabled={isSubmitting}
                className="w-full h-14 bg-primary text-background font-black uppercase tracking-[0.2em] text-sm transition-all flex items-center justify-center gap-3 disabled:opacity-50 shadow-glow"
              >
                {isSubmitting
                  ? "Syncing Private Data..."
                  : "Sync Linked Profile"}{" "}
                <RefreshCw className="w-4 h-4" />
              </button>
            ) : (
              <div className="space-y-4">
                <div className="p-4 bg-background/30 rounded-xl border border-border border-dashed">
                  <input
                    type="text"
                    required
                    value={ghUsername}
                    onChange={(e) => setGhUsername(e.target.value)}
                    placeholder="PUBLIC USERNAME"
                    className="w-full bg-transparent text-center py-2 text-lg font-black tracking-widest uppercase focus:outline-none placeholder:opacity-20"
                  />
                  <button
                    onClick={() =>
                      handleSync(
                        "github",
                        { username: ghUsername },
                        "Imported {count} public activities.",
                      )
                    }
                    disabled={isSubmitting || !ghUsername}
                    className="w-full mt-4 h-12 border border-white/20 text-white font-black uppercase tracking-[0.1em] text-[10px] transition-all flex items-center justify-center gap-3 disabled:opacity-30"
                  >
                    Sync Public Data <RefreshCw className="w-4 h-4" />
                  </button>
                </div>

                <div className="flex items-center gap-4 py-2">
                  <div className="h-[1px] flex-1 bg-border/30"></div>
                  <span className="text-[10px] font-black uppercase text-textSecondary">
                    OR
                  </span>
                  <div className="h-[1px] flex-1 bg-border/30"></div>
                </div>

                <button
                  onClick={() => signIn("github")}
                  className="w-full h-14 bg-white text-background font-black uppercase tracking-[0.2em] text-sm transition-all flex items-center justify-center gap-3"
                >
                  Delegate OAuth Permissions <Github className="w-4 h-4" />
                </button>
              </div>
            )}
          </div>
        )}

        {/* LeetCode Sync */}
        {activeTab === "leetcode" && (
          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleSync(
                "leetcode",
                { username: lcUsername },
                "Successfully bridged {count} algorithmic logic hours.",
              );
            }}
            className="space-y-8 relative z-10 py-4 text-center"
          >
            <div className="space-y-4">
              <div className="w-20 h-20 rounded-full bg-primary/10 border border-primary/20 flex items-center justify-center mx-auto shadow-glow">
                <Terminal className="w-8 h-8 text-primary" />
              </div>
              <h2 className="text-2xl font-black uppercase tracking-tighter text-primary">
                Algorithm Mastery
              </h2>
              <p className="text-[11px] text-textSecondary max-w-xs mx-auto leading-relaxed">
                Mining LeetCode algorithmic structures to populate pure Logic
                DNA vectors.
              </p>
            </div>
            <input
              type="text"
              required
              value={lcUsername}
              onChange={(e) => setLcUsername(e.target.value)}
              placeholder="LEETCODE ID"
              className="w-full bg-background/50 border border-border text-center py-4 rounded-xl text-lg font-black tracking-widest uppercase focus:border-primary focus:outline-none transition-all placeholder:opacity-30"
            />
            <button
              disabled={isSubmitting}
              className="w-full h-14 bg-primary/20 text-primary border border-primary/40 font-black uppercase tracking-[0.2em] text-sm transition-all flex items-center justify-center gap-3 disabled:opacity-50"
            >
              Sync Logic <RefreshCw className="w-4 h-4" />
            </button>
          </form>
        )}

        {/* WakaTime Sync */}
        {activeTab === "wakatime" && (
          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleSync(
                "wakatime",
                { apiKey: wtApiKey },
                "Synced {count} distinct editor telemetry pulses.",
              );
            }}
            className="space-y-8 relative z-10 py-4 text-center"
          >
            <div className="space-y-4">
              <div className="w-20 h-20 rounded-full bg-primary/20 border border-primary/30 flex items-center justify-center mx-auto shadow-glow">
                <ActivityIcon className="w-8 h-8 text-primary" />
              </div>
              <h2 className="text-2xl font-black uppercase tracking-tighter text-primary">
                Editor Telemetry
              </h2>
              <p className="text-[11px] text-textSecondary max-w-xs mx-auto leading-relaxed">
                Direct tunnel into IDE keystroke trackers for absolute hourly
                data mapping.
              </p>
            </div>
            <input
              type="password"
              required
              value={wtApiKey}
              onChange={(e) => setWtApiKey(e.target.value)}
              placeholder="SECRET API KEY"
              className="w-full bg-background/50 border border-border text-center py-4 rounded-xl text-lg font-black tracking-[0.5em] uppercase focus:border-primary focus:outline-none transition-all"
            />
            <button
              disabled={isSubmitting}
              className="w-full h-14 bg-primary text-background font-black uppercase tracking-[0.2em] text-sm transition-all flex items-center justify-center gap-3 disabled:opacity-50"
            >
              Establish Pulse <RefreshCw className="w-4 h-4" />
            </button>
          </form>
        )}
      </div>

      {/* Sync / Submission Overlay */}
      {isSubmitting && (
        <div className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-background/80 backdrop-blur-xl animate-fade-in">
          <div className="w-24 h-24 relative flex items-center justify-center mb-8">
            <div className="absolute inset-0 rounded-full border-2 border-primary/20 animate-spin-slow"></div>
            <div className="absolute inset-4 rounded-full border border-primary/40 animate-pulse-slow"></div>
            <div className="absolute inset-0 border-t-2 border-primary rounded-full animate-spin"></div>
            <Zap className="w-6 h-6 text-primary animate-pulse" />
          </div>
          <div className="flex flex-col items-center gap-2">
            <h2 className="text-xl font-black uppercase tracking-[0.4em] text-white">
              Neural Uplink
            </h2>
            <p className="text-[10px] text-textSecondary uppercase tracking-widest animate-pulse">
              Scanning remote repositories for DNA fragments...
            </p>
          </div>
        </div>
      )}

      {/* Success Modal Overlay */}
      {successData && (
        <div className="fixed inset-0 z-[101] flex items-center justify-center p-6 bg-[#0F100F]/90 backdrop-blur-md animate-fade-in">
          <div className="glass-panel p-10 max-w-sm w-full text-center relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-primary/10 blur-[40px]"></div>

            <div className="w-16 h-16 rounded-full bg-primary/10 border border-primary/40 flex items-center justify-center mx-auto mb-6 shadow-glow">
              <ShieldCheck className="w-8 h-8 text-primary" />
            </div>

            <h3 className="text-xl font-black uppercase tracking-tighter text-textPrimary mb-2">
              Sync Verified
            </h3>
            <p className="text-[11px] text-textSecondary uppercase tracking-widest leading-relaxed mb-8">
              {successData.msg}
            </p>

            <button
              onClick={() => setSuccessData(null)}
              className="w-full h-12 bg-primary text-background font-black uppercase tracking-[0.2em] text-[10px] hover:scale-[1.05] transition-all"
            >
              Continue Protocol
            </button>
          </div>
        </div>
      )}
    </main>
  );
}

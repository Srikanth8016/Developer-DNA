"use client";

import { User2, Zap, Search } from 'lucide-react';
import { useState, useEffect } from 'react';

type Peer = {
    name: string;
    affinity: string;
    match: number;
    status: 'online' | 'offline' | 'busy';
};

export default function PeerDiscovery({ topSkill }: { topSkill: string }) {
    const [isScanning, setIsScanning] = useState(true);
    const [peers, setPeers] = useState<Peer[]>([]);

    useEffect(() => {
        const timer = setTimeout(() => {
            setPeers([
                { name: 'Sarah Vector', affinity: topSkill, match: 98, status: 'online' },
                { name: 'Marcus Code', affinity: 'Backend', match: 85, status: 'online' },
                { name: 'Elena Architect', affinity: 'Logic', match: 72, status: 'busy' }
            ]);
            setIsScanning(false);
        }, 3000);
        return () => clearTimeout(timer);
    }, [topSkill]);

    return (
        <div className="glass-panel p-8 bg-surface/80 relative overflow-hidden h-full flex flex-col">
            <div className="flex items-center justify-between mb-8">
                <div className="flex flex-col">
                    <h2 className="font-black text-[10px] uppercase tracking-[0.4em] text-textSecondary">Neural Network</h2>
                    <span className="text-sm font-bold tracking-tight text-textPrimary">Peer Discovery</span>
                </div>
                {isScanning ? (
                    <div className="w-5 h-5 rounded-full border border-primary/20 border-t-primary animate-spin"></div>
                ) : (
                    <Search className="w-4 h-4 text-textSecondary opacity-30" />
                )}
            </div>

            <div className="flex-1 space-y-6">
                {isScanning ? (
                    <div className="flex flex-col items-center justify-center h-full gap-4 text-center">
                        <div className="w-12 h-12 bg-primary/5 border border-primary/20 rounded-none animate-pulse flex items-center justify-center">
                            <Zap className="w-5 h-5 text-primary opacity-50" />
                        </div>
                        <p className="text-[10px] font-black uppercase tracking-[0.2em] text-textSecondary animate-pulse">Syncing Peer fragments...</p>
                    </div>
                ) : (
                    peers.map((peer, i) => (
                        <div key={i} className="flex items-center justify-between group transition-all">
                            <div className="flex items-center gap-4">
                                <div className="relative">
                                    <div className="w-10 h-10 bg-background border border-border group-hover:border-primary/40 transition-colors flex items-center justify-center">
                                        <User2 className="w-5 h-5 text-textSecondary" />
                                    </div>
                                    <div className={`absolute -bottom-1 -right-1 w-2.5 h-2.5 rounded-full border-2 border-surface ${peer.status === 'online' ? 'bg-primary' : peer.status === 'busy' ? 'bg-warning' : 'bg-textSecondary'}`}></div>
                                </div>
                                <div className="flex flex-col">
                                    <span className="text-xs font-black uppercase text-textPrimary group-hover:text-primary transition-colors tracking-tight">{peer.name}</span>
                                    <span className="text-[9px] text-textSecondary uppercase tracking-widest">{peer.affinity} specialist</span>
                                </div>
                            </div>
                            <button 
                                onClick={() => alert(`Initiating secure handshake with ${peer.name}...`)}
                                className="flex flex-col items-end group/btn"
                            >
                                <span className="text-[10px] font-mono text-primary font-black group-hover/btn:underline">{peer.match}%</span>
                                <span className="text-[8px] text-textSecondary uppercase tracking-tighter">Match</span>
                            </button>
                        </div>
                    ))
                )}
            </div>

            {!isScanning && (
                <div className="mt-8 pt-6 border-t border-border/20">
                   <p className="text-[9px] text-textSecondary uppercase tracking-widest leading-relaxed opacity-40 text-center">
                     Finding peer clusters with similar DNA topography.
                   </p>
                </div>
            )}
        </div>
    );
}

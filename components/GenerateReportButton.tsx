"use client";

import { useState } from 'react';
import { Download } from 'lucide-react';
import NeuralReportModal from './NeuralReportModal';

export default function GenerateReportButton({ stats, projects }: { stats: any, projects: any }) {
    const [isOpen, setIsOpen] = useState(false);

    return (
        <>
            <button 
                onClick={() => setIsOpen(true)}
                className="w-full mt-4 h-12 border border-primary/20 bg-primary/5 text-primary text-[10px] font-black uppercase tracking-[0.2em] hover:bg-primary hover:text-background transition-all flex items-center justify-center gap-2 shadow-glow"
            >
                <Download className="w-3 h-3" /> Generate DNA Signature
            </button>

            <NeuralReportModal 
                isOpen={isOpen}
                onClose={() => setIsOpen(false)}
                stats={stats}
                projects={projects}
            />
        </>
    );
}

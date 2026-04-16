"use client";

import { Share2, Check } from 'lucide-react';
import { useState } from 'react';

export default function ShareButton({ textToShare, userId }: { textToShare: string, userId: string }) {
  const [copied, setCopied] = useState(false);

  const handleShare = async () => {
    const shareUrl = `${window.location.origin}/share/${userId}`;
    const fullText = `${textToShare}\n\n🔗 View My Neural Uplink: ${shareUrl}`;
    
    try {
      await navigator.clipboard.writeText(fullText);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error('Failed to copy', err);
    }
  };

  return (
    <button 
      onClick={handleShare}
      className="px-6 py-2.5 bg-surface border border-border flex items-center justify-center gap-2 hover:bg-surfaceHover transition-all text-[10px] font-black uppercase tracking-[0.2em] text-textSecondary hover:text-primary hover:border-primary/40"
    >
      {copied ? <Check className="w-3.5 h-3.5 text-primary" /> : <Share2 className="w-3.5 h-3.5" />}
      <span>{copied ? 'Uplink Synced' : 'Sync Share Link'}</span>
    </button>
  );
}

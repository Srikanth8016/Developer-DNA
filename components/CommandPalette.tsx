"use client";

import { useEffect, useState, useRef } from 'react';
import { useRouter } from 'next/navigation';
import { Search, LayoutDashboard, PieChart, User, PlusCircle, Github, Activity, Terminal, Trophy, Briefcase } from 'lucide-react';

const COMMANDS = [
  { id: 'dash', title: 'Open Dashboard', category: 'Navigation', icon: LayoutDashboard, route: '/dashboard' },
  { id: 'analytics', title: 'View Global Analytics', category: 'Navigation', icon: PieChart, route: '/analytics' },
  { id: 'leaderboard', title: 'Global DNA Hub', category: 'Social', icon: Trophy, route: '/leaderboard' },
  { id: 'uplinks', title: 'Career Uplinks', category: 'Career', icon: Briefcase, route: '/uplinks' },
  { id: 'profile', title: 'Manage DNA Identity', category: 'Settings', icon: User, route: '/profile' },
  { id: 'add', title: 'Track New Activity', category: 'Neural Sync', icon: PlusCircle, route: '/add-activity' }
];

export default function CommandPalette() {
  const [isOpen, setIsOpen] = useState(false);
  const [query, setQuery] = useState('');
  const [selectedIndex, setSelectedIndex] = useState(0);
  const router = useRouter();
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault();
        setIsOpen(prev => !prev);
      }
      if (e.key === 'Escape') setIsOpen(false);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const filteredCommands = COMMANDS.filter(cmd => 
    cmd.title.toLowerCase().includes(query.toLowerCase()) || 
    cmd.category.toLowerCase().includes(query.toLowerCase())
  );

  useEffect(() => {
    setSelectedIndex(0);
  }, [query]);

  // Handle keyboard navigation inside the palette
  useEffect(() => {
    if (!isOpen) {
       setQuery('');
       return;
    }
    inputRef.current?.focus();

    const handleModalKeys = (e: KeyboardEvent) => {
      if (e.key === 'ArrowDown') {
        e.preventDefault();
        setSelectedIndex(prev => (prev + 1) % filteredCommands.length);
      }
      if (e.key === 'ArrowUp') {
        e.preventDefault();
        setSelectedIndex(prev => (prev - 1 + filteredCommands.length) % filteredCommands.length);
      }
      if (e.key === 'Enter' && filteredCommands[selectedIndex]) {
        e.preventDefault();
        router.push(filteredCommands[selectedIndex].route);
        setIsOpen(false);
      }
    };

    window.addEventListener('keydown', handleModalKeys);
    return () => window.removeEventListener('keydown', handleModalKeys);
  }, [isOpen, filteredCommands, selectedIndex, router]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-start justify-center pt-[15vh] px-4 animate-fade-in bg-background/80 backdrop-blur-sm">
      {/* Background click listener */}
      <div className="absolute inset-0" onClick={() => setIsOpen(false)}></div>
      
      <div className="relative w-full max-w-lg glass-panel overflow-hidden border border-primary/30 shadow-[0_0_40px_rgba(56,189,248,0.15)] rounded-2xl animate-scale-in">
        <div className="flex items-center px-4 py-4 border-b border-border">
          <Search className="w-5 h-5 text-primary shrink-0" />
          <input
            ref={inputRef}
            type="text"
            className="w-full bg-transparent px-4 py-1 text-lg text-textPrimary placeholder:text-textSecondary/50 focus:outline-none"
            placeholder="Type a command or search..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
          <div className="shrink-0 flex gap-1">
             <kbd className="px-2 py-1 text-[10px] font-mono bg-surface border border-border rounded text-textSecondary hidden sm:block">ESC</kbd>
          </div>
        </div>

        <div className="max-h-[60vh] overflow-y-auto p-2">
          {filteredCommands.length === 0 ? (
            <div className="px-4 py-12 text-center text-textSecondary text-sm">
              No matching DNA strings found.
            </div>
          ) : (
             filteredCommands.map((cmd, idx) => {
               const isSelected = idx === selectedIndex;
               return (
                 <div 
                   key={cmd.id}
                   onMouseEnter={() => setSelectedIndex(idx)}
                   onClick={() => {
                     router.push(cmd.route);
                     setIsOpen(false);
                   }}
                   className={`flex items-center gap-3 px-4 py-3 rounded-xl cursor-pointer transition-colors ${
                     isSelected ? 'bg-primary/10 text-primary border border-primary/20' : 'text-textSecondary hover:bg-surface border border-transparent'
                   }`}
                 >
                   <div className={`p-2 rounded-lg ${isSelected ? 'bg-primary/20 text-primary' : 'bg-surface text-textSecondary'}`}>
                     <cmd.icon className="w-4 h-4" />
                   </div>
                   <div className="flex flex-col">
                     <span className={`text-sm font-semibold ${isSelected ? 'text-textPrimary' : 'text-textSecondary'}`}>
                       {cmd.title}
                     </span>
                     <span className="text-[10px] uppercase tracking-wider opacity-60">
                       {cmd.category}
                     </span>
                   </div>
                   {isSelected && (
                     <div className="ml-auto">
                        <kbd className="px-2 py-1 text-[10px] font-mono bg-primary/20 border border-primary/30 rounded text-primary">Enter</kbd>
                     </div>
                   )}
                 </div>
               );
             })
          )}
        </div>
      </div>
    </div>
  );
}

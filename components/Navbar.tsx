"use client";
import Link from 'next/link';
import { useSession, signOut } from 'next-auth/react';
import { BrainCircuit, LayoutDashboard, PlusCircle, PieChart, User, LogOut, Trophy, Briefcase } from 'lucide-react';

export default function Navbar() {
  const { data: session } = useSession();

  return (
    <nav className="sticky top-0 z-50 w-full border-b border-border/50 bg-background/80 backdrop-blur-md">
      <div className="container mx-auto px-4 h-16 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2 group">
          <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center text-background font-black group-hover:shadow-glow transition-all">
            <BrainCircuit className="w-5 h-5" />
          </div>
          <span className="font-bold text-lg tracking-tight uppercase">Code <span className="text-textSecondary">DNA</span></span>
        </Link>
        
        <div className="hidden md:flex items-center gap-6">
          <NavLink href="/dashboard" icon={<LayoutDashboard className="w-4 h-4" />} text="Overview" />
          <NavLink href="/analytics" icon={<PieChart className="w-4 h-4" />} text="Analytics" />
          <NavLink href="/leaderboard" icon={<Trophy className="w-4 h-4" />} text="Hub" />
          <NavLink href="/uplinks" icon={<Briefcase className="w-4 h-4" />} text="Careers" />
          <NavLink href="/add-activity" icon={<PlusCircle className="w-4 h-4" />} text="Log Work" />
        </div>
        
        <div className="flex items-center gap-4">
          {session ? (
            <div className="flex items-center gap-3">
              <Link href="/profile" className="w-9 h-9 rounded bg-surface border border-border flex items-center justify-center text-textSecondary cursor-pointer hover:bg-primary/10 hover:text-primary transition-all overflow-hidden" title="Edit Profile">
                 <User className="w-5 h-5" />
              </Link>
              <button 
                onClick={() => signOut()}
                className="flex items-center gap-2 text-[10px] font-black uppercase tracking-widest text-textSecondary hover:text-error transition-colors px-3 py-1.5 border border-transparent hover:border-error/20 rounded"
              >
                <LogOut className="w-3.5 h-3.5" /> <span className="hidden sm:inline">Log out</span>
              </button>
            </div>
          ) : (
            <Link href="/api/auth/signin" className="px-4 py-2 bg-primary text-background text-xs font-black uppercase tracking-widest rounded transition-all hover:scale-105 active:scale-95">
              Login
            </Link>
          )}
        </div>
      </div>
    </nav>
  );
}

function NavLink({ href, icon, text }: { href: string, icon: React.ReactNode, text: string }) {
  return (
    <Link href={href} className="flex items-center gap-2 text-sm font-medium text-textSecondary hover:text-textPrimary transition-colors relative group">
      {icon}
      <span>{text}</span>
      <span className="absolute -bottom-5 left-0 w-full h-[2px] bg-primary scale-x-0 group-hover:scale-x-100 transition-transform origin-left rounded-t-full"></span>
    </Link>
  )
}

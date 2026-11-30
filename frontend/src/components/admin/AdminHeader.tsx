'use client';

import React from 'react';
import { Menu, LogOut, ExternalLink, ShieldCheck } from 'lucide-react';
import { useAdminAuth } from './AdminAuthContext';
import { ThemeToggle } from '@/components/ui/ThemeToggle';

interface HeaderProps {
  onToggleSidebar: () => void;
  title?: string;
}

export const AdminHeader: React.FC<HeaderProps> = ({ onToggleSidebar, title }) => {
  const { admin, logout } = useAdminAuth();

  return (
    <header className="h-16 bg-zinc-950/80 backdrop-blur-md border-b border-zinc-800/80 sticky top-0 z-30 px-4 md:px-6 flex items-center justify-between">
      <div className="flex items-center gap-3">
        <button
          onClick={onToggleSidebar}
          className="lg:hidden p-2 text-zinc-400 hover:text-zinc-100 hover:bg-zinc-900 rounded-lg transition-colors"
          aria-label="Open sidebar"
        >
          <Menu className="w-5 h-5" />
        </button>

        {title && (
          <h1 className="text-sm md:text-base font-semibold text-zinc-100 font-sans tracking-tight">
            {title}
          </h1>
        )}
      </div>

      <div className="flex items-center gap-2 md:gap-3">
        <ThemeToggle variant="minimal" />

        <a
          href="/"
          target="_blank"
          rel="noopener noreferrer"
          className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-zinc-300 hover:text-white bg-zinc-900 hover:bg-zinc-850 border border-zinc-800 rounded-lg transition-colors"
        >
          <span>Live Site</span>
          <ExternalLink className="w-3.5 h-3.5" />
        </a>

        {/* Current Admin Badge */}
        <div className="hidden sm:flex items-center gap-2 px-3 py-1 bg-zinc-900/60 border border-zinc-800 rounded-lg text-xs font-mono text-zinc-300">
          <ShieldCheck className="w-3.5 h-3.5 text-indigo-400" />
          <span className="truncate max-w-[150px]">{admin?.email}</span>
        </div>

        {/* Logout Button */}
        <button
          onClick={logout}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-rose-300 hover:text-rose-200 bg-rose-500/10 hover:bg-rose-500/20 border border-rose-500/30 rounded-lg transition-colors"
          title="Sign out of Admin session"
        >
          <LogOut className="w-3.5 h-3.5" />
          <span className="hidden sm:inline">Logout</span>
        </button>
      </div>
    </header>
  );
};

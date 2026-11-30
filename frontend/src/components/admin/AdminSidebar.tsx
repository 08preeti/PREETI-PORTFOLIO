'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  LayoutDashboard,
  User,
  FolderGit2,
  Wrench,
  Briefcase,
  GraduationCap,
  BookOpen,
  Award,
  Mail,
  Palette,
  Sparkles,
  Layers,
  Image as ImageIcon,
  Globe,
  ExternalLink,
} from 'lucide-react';

interface SidebarProps {
  isOpen: boolean;
  onClose: () => void;
}

export const AdminSidebar: React.FC<SidebarProps> = ({ isOpen, onClose }) => {
  const pathname = usePathname();

  const navGroups = [
    {
      title: 'OVERVIEW',
      items: [
        { label: 'Dashboard', href: '/admin/dashboard', icon: LayoutDashboard },
      ],
    },
    {
      title: 'CONTENT MANAGEMENT',
      items: [
        { label: 'Profile', href: '/admin/profile', icon: User },
        { label: 'Projects', href: '/admin/projects', icon: FolderGit2 },
        { label: 'Skills', href: '/admin/skills', icon: Wrench },
        { label: 'Experience', href: '/admin/experience', icon: Briefcase },
        { label: 'Education', href: '/admin/education', icon: GraduationCap },
        { label: 'Publications', href: '/admin/publications', icon: BookOpen },
        { label: 'Certifications', href: '/admin/certifications', icon: Award },
        { label: 'Messages', href: '/admin/messages', icon: Mail },
      ],
    },
    {
      title: 'STUDIOS & SYSTEM',
      items: [
        { label: 'Theme Studio', href: '/admin/theme-studio', icon: Palette },
        { label: 'Animation Studio', href: '/admin/animation-studio', icon: Sparkles },
        { label: 'Section Manager', href: '/admin/section-manager', icon: Layers },
        { label: 'Asset Manager', href: '/admin/assets', icon: ImageIcon },
        { label: 'SEO Manager', href: '/admin/seo', icon: Globe },
      ],
    },
  ];

  return (
    <>
      {/* Mobile Backdrop */}
      {isOpen && (
        <div
          onClick={onClose}
          className="fixed inset-0 z-40 bg-black/60 backdrop-blur-sm lg:hidden"
        />
      )}

      <aside
        className={`fixed top-0 bottom-0 left-0 z-40 w-64 bg-zinc-950 border-r border-zinc-800/80 flex flex-col transition-transform duration-200 lg:translate-x-0 ${
          isOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        {/* Brand Header */}
        <div className="h-16 flex items-center justify-between px-5 border-b border-zinc-800/80 bg-zinc-950/60">
          <div className="flex items-center gap-2.5">
            <div className="h-7 w-7 rounded-lg bg-indigo-600 flex items-center justify-center text-white font-bold text-xs">
              PV
            </div>
            <div>
              <span className="font-bold text-sm tracking-tight text-zinc-100 block">
                PANELVERSE
              </span>
              <span className="text-[10px] text-zinc-400 font-mono block -mt-0.5">
                Admin Console
              </span>
            </div>
          </div>

          <a
            href="/"
            target="_blank"
            rel="noopener noreferrer"
            title="View Live Portfolio"
            className="p-1.5 text-zinc-400 hover:text-zinc-200 hover:bg-zinc-900 rounded-md transition-colors"
          >
            <ExternalLink className="w-4 h-4" />
          </a>
        </div>

        {/* Navigation Items List */}
        <div className="flex-1 overflow-y-auto px-3 py-4 space-y-6">
          {navGroups.map((group, gIdx) => (
            <div key={gIdx} className="space-y-1">
              <div className="px-3 text-[10px] font-mono font-bold tracking-wider text-zinc-400 mb-1.5">
                {group.title}
              </div>
              {group.items.map((item) => {
                const Icon = item.icon;
                const isActive = pathname === item.href;

                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => {
                      if (window.innerWidth < 1024) onClose();
                    }}
                    className={`flex items-center gap-2.5 px-3 py-2 rounded-lg text-xs font-medium transition-all ${
                      isActive
                        ? 'bg-indigo-600/15 text-indigo-400 border border-indigo-500/30 font-semibold'
                        : 'text-zinc-400 hover:text-zinc-200 hover:bg-zinc-900/80 border border-transparent'
                    }`}
                  >
                    <Icon className={`w-4 h-4 ${isActive ? 'text-indigo-400' : 'text-zinc-400'}`} />
                    <span>{item.label}</span>
                  </Link>
                );
              })}
            </div>
          ))}
        </div>

        {/* Footer info */}
        <div className="p-4 border-t border-zinc-800/80 text-[11px] font-mono text-zinc-400 flex items-center justify-between">
          <span>v2.0 &bull; Secure</span>
          <span className="text-emerald-400">● Live API</span>
        </div>
      </aside>
    </>
  );
};

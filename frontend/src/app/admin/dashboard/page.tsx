'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import {
  FolderGit2,
  Wrench,
  Briefcase,
  Mail,
  Palette,
  Sparkles,
  Layers,
  ArrowRight,
  Clock,
  CheckCircle2,
  RefreshCw,
  ExternalLink,
} from 'lucide-react';
import { adminApi } from '@/lib/adminApi';
import { useToast } from '@/components/admin/AdminToast';

export default function AdminDashboardPage() {
  const [stats, setStats] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const { toast } = useToast();

  const fetchStats = async () => {
    setLoading(true);
    try {
      const res = await adminApi.getStats();
      const data = res?.data || res;
      setStats(data);
    } catch (error) {
      toast('Failed to load dashboard metrics from backend', 'error');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchStats();
  }, []);

  const metrics = stats?.metrics || stats?.data?.metrics;
  const recentMessages = stats?.recentMessages || stats?.data?.recentMessages || [];

  const metricCards = [
    {
      label: 'Total Projects',
      value: metrics?.totalProjects ?? 0,
      icon: FolderGit2,
      color: 'text-indigo-400 bg-indigo-500/10 border-indigo-500/20',
      href: '/admin/projects',
    },
    {
      label: 'Skills Registered',
      value: metrics?.totalSkills ?? 0,
      icon: Wrench,
      color: 'text-cyan-400 bg-cyan-500/10 border-cyan-500/20',
      href: '/admin/skills',
    },
    {
      label: 'Experience Records',
      value: metrics?.totalExperience ?? 0,
      icon: Briefcase,
      color: 'text-amber-400 bg-amber-500/10 border-amber-500/20',
      href: '/admin/experience',
    },
    {
      label: 'Contact Inquiries',
      value: metrics?.totalMessages ?? 0,
      badge: metrics?.unreadMessages ? `${metrics.unreadMessages} unread` : null,
      icon: Mail,
      color: 'text-rose-400 bg-rose-500/10 border-rose-500/20',
      href: '/admin/messages',
    },
  ];

  return (
    <div className="space-y-8">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-zinc-800">
        <div>
          <h1 className="text-xl md:text-2xl font-bold text-zinc-100 tracking-tight">
            Dashboard Overview
          </h1>
          <p className="text-xs text-zinc-400 mt-1">
            Real-time telemetry and management controls for PANELVERSE.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={fetchStats}
            disabled={loading}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-zinc-300 hover:text-white bg-zinc-900 hover:bg-zinc-800 border border-zinc-800 rounded-lg transition-colors disabled:opacity-50"
          >
            <RefreshCw className={`w-3.5 h-3.5 ${loading ? 'animate-spin' : ''}`} />
            <span>Refresh</span>
          </button>

          <Link
            href="/admin/theme-studio"
            className="inline-flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-medium text-white bg-indigo-600 hover:bg-indigo-500 rounded-lg transition-colors"
          >
            <Palette className="w-3.5 h-3.5" />
            <span>Theme Studio</span>
          </Link>
        </div>
      </div>

      {/* Metrics Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {metricCards.map((card, idx) => {
          const Icon = card.icon;
          return (
            <Link
              key={idx}
              href={card.href}
              className="bg-zinc-900 border border-zinc-800/80 hover:border-zinc-700 rounded-xl p-5 transition-all hover:bg-zinc-850 flex flex-col justify-between group"
            >
              <div className="flex items-center justify-between">
                <span className="text-xs font-medium text-zinc-400">{card.label}</span>
                <div className={`p-2 rounded-lg border ${card.color}`}>
                  <Icon className="w-4 h-4" />
                </div>
              </div>

              <div className="mt-4 flex items-baseline justify-between">
                <span className="text-2xl font-bold text-zinc-100 tracking-tight font-mono">
                  {loading ? '...' : card.value}
                </span>

                {card.badge && (
                  <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-rose-500/20 text-rose-300 border border-rose-500/30">
                    {card.badge}
                  </span>
                )}
              </div>
            </Link>
          );
        })}
      </div>

      {/* Quick Studios & Workflows Bar */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Link
          href="/admin/theme-studio"
          className="p-5 rounded-xl bg-zinc-900 border border-zinc-800 hover:border-indigo-500/40 transition-colors group flex items-start gap-4"
        >
          <div className="p-3 rounded-lg bg-indigo-500/10 text-indigo-400 border border-indigo-500/20">
            <Palette className="w-5 h-5" />
          </div>
          <div>
            <h3 className="text-sm font-semibold text-zinc-100 group-hover:text-indigo-300 transition-colors">
              Theme Studio
            </h3>
            <p className="text-xs text-zinc-400 mt-1 leading-relaxed">
              Live visual customization, colors, border tokens, draft & publish controls.
            </p>
          </div>
        </Link>

        <Link
          href="/admin/animation-studio"
          className="p-5 rounded-xl bg-zinc-900 border border-zinc-800 hover:border-violet-500/40 transition-colors group flex items-start gap-4"
        >
          <div className="p-3 rounded-lg bg-violet-500/10 text-violet-400 border border-violet-500/20">
            <Sparkles className="w-5 h-5" />
          </div>
          <div>
            <h3 className="text-sm font-semibold text-zinc-100 group-hover:text-violet-300 transition-colors">
              Animation Studio
            </h3>
            <p className="text-xs text-zinc-400 mt-1 leading-relaxed">
              Fine-tune motion speed, intensity, parallax, and scroll-trigger physics.
            </p>
          </div>
        </Link>

        <Link
          href="/admin/section-manager"
          className="p-5 rounded-xl bg-zinc-900 border border-zinc-800 hover:border-cyan-500/40 transition-colors group flex items-start gap-4"
        >
          <div className="p-3 rounded-lg bg-cyan-500/10 text-cyan-400 border border-cyan-500/20">
            <Layers className="w-5 h-5" />
          </div>
          <div>
            <h3 className="text-sm font-semibold text-zinc-100 group-hover:text-cyan-300 transition-colors">
              Section Manager
            </h3>
            <p className="text-xs text-zinc-400 mt-1 leading-relaxed">
              Reorder page chapters, toggle section visibility, and customize headlines.
            </p>
          </div>
        </Link>
      </div>

      {/* Recent Contact Inquiries */}
      <div className="bg-zinc-900 border border-zinc-800 rounded-xl overflow-hidden">
        <div className="p-5 border-b border-zinc-800 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Mail className="w-4 h-4 text-indigo-400" />
            <h2 className="text-sm font-semibold text-zinc-100">Recent Contact Enquiries</h2>
          </div>
          <Link
            href="/admin/messages"
            className="text-xs text-indigo-400 hover:text-indigo-300 flex items-center gap-1 transition-colors"
          >
            <span>View All</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        <div className="divide-y divide-zinc-800/80">
          {loading ? (
            <div className="p-6 text-center text-xs text-zinc-500">Loading inquiries...</div>
          ) : recentMessages.length > 0 ? (
            recentMessages.map((msg: any) => (
              <div
                key={msg._id}
                className="p-4 hover:bg-zinc-850/50 transition-colors flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs"
              >
                <div>
                  <div className="flex items-center gap-2">
                    <span className="font-semibold text-zinc-200">{msg.name}</span>
                    <span className="text-zinc-500">&lt;{msg.email}&gt;</span>
                    {!msg.isRead && (
                      <span className="px-1.5 py-0.5 rounded text-[10px] bg-rose-500/10 text-rose-400 border border-rose-500/20">
                        NEW
                      </span>
                    )}
                  </div>
                  <p className="text-zinc-400 mt-1 line-clamp-1">
                    <span className="font-medium text-zinc-300">{msg.subject}: </span>
                    {msg.message}
                  </p>
                </div>

                <div className="flex items-center gap-3 shrink-0 text-zinc-500 text-[11px] font-mono">
                  <span className="flex items-center gap-1">
                    <Clock className="w-3 h-3" />
                    {new Date(msg.createdAt).toLocaleDateString()}
                  </span>
                </div>
              </div>
            ))
          ) : (
            <div className="p-6 text-center text-xs text-zinc-500">
              No contact inquiries recorded yet.
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

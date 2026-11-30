'use client';

import React, { useState, useEffect } from 'react';
import { Globe, Save, Search, Share2, Sparkles, AlertCircle } from 'lucide-react';
import { adminApi, SiteSettings } from '@/lib/adminApi';
import { useToast } from '@/components/admin/AdminToast';

export default function SeoManagerPage() {
  const { showToast } = useToast();
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [settings, setSettings] = useState<SiteSettings>({
    siteTitle: 'Preeti Chikkali | Full-Stack Developer & Creative Technologist',
    metaDescription: 'Portfolio of Preeti Chikkali - Full-Stack Developer crafting high-performance digital experiences with comic storytelling aesthetics.',
    metaKeywords: ['Preeti Chikkali', 'Full Stack Developer', 'React', 'Next.js', 'Node.js', 'Creative Portfolio'],
    ogTitle: 'Preeti Chikkali – Creative Developer Portfolio',
    ogDescription: 'Explore featured engineering work, research publications, and interactive digital experiences.',
    ogImage: '/og-image.jpg',
    canonicalUrl: 'https://preetichikkali.dev',
    contactEmail: 'contact@preetichikkali.dev',
    socialLinks: {
      github: 'https://github.com/preetichikkali',
      linkedin: 'https://linkedin.com/in/preetichikkali',
      twitter: '',
      codepen: ''
    }
  });

  const [keywordsText, setKeywordsText] = useState('');

  const fetchSettings = async () => {
    try {
      setLoading(true);
      const res = await adminApi.getSettings();
      const data = res?.data?.data || res?.data || res;
      if (data && typeof data === 'object') {
        setSettings({
          siteTitle: data.siteTitle || '',
          metaDescription: data.metaDescription || '',
          metaKeywords: Array.isArray(data.metaKeywords) ? data.metaKeywords : [],
          ogTitle: data.ogTitle || data.siteTitle || '',
          ogDescription: data.ogDescription || data.metaDescription || '',
          ogImage: data.ogImage || '/og-image.jpg',
          canonicalUrl: data.canonicalUrl || 'https://preetichikkali.dev',
          contactEmail: data.contactEmail || '',
          socialLinks: data.socialLinks || { github: '', linkedin: '', twitter: '', codepen: '' }
        });
        setKeywordsText((data.metaKeywords || []).join(', '));
      }
    } catch {
      showToast('error', 'Failed to load SEO settings');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchSettings();
  }, []);

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      setSaving(true);
      const cleanedKeywords = keywordsText
        .split(',')
        .map((k) => k.trim())
        .filter(Boolean);

      const payload = {
        ...settings,
        metaKeywords: cleanedKeywords
      };

      const res = await adminApi.updateSettings(payload);
      if (res.data.success) {
        setSettings(payload);
        showToast('success', 'SEO and metadata settings updated');
      }
    } catch {
      showToast('error', 'Failed to save SEO settings');
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <div className="flex h-64 items-center justify-center">
        <div className="h-8 w-8 animate-spin rounded-full border-4 border-indigo-500 border-t-transparent" />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-white flex items-center gap-2">
            <Globe className="h-6 w-6 text-indigo-400" />
            SEO & Open Graph Metadata
          </h1>
          <p className="mt-1 text-sm text-zinc-400">
            Control search engine snippets, social cards for Twitter/LinkedIn, canonical URLs, and global site indexing.
          </p>
        </div>

        <button
          onClick={handleSave}
          disabled={saving}
          className="inline-flex items-center gap-2 rounded-lg bg-indigo-600 px-4 py-2 text-sm font-semibold text-white shadow-lg shadow-indigo-600/20 hover:bg-indigo-500 transition-colors disabled:opacity-50"
        >
          <Save className="h-4 w-4" />
          {saving ? 'Saving...' : 'Save Meta Configuration'}
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Form Controls */}
        <form onSubmit={handleSave} className="lg:col-span-7 space-y-6">
          {/* General SEO */}
          <div className="rounded-xl border border-zinc-800 bg-zinc-900 p-5 space-y-4">
            <h3 className="text-sm font-semibold uppercase tracking-wider text-zinc-300 flex items-center gap-2">
              <Search className="h-4 w-4 text-indigo-400" />
              Search Engine Optimization
            </h3>

            <div>
              <label className="block text-xs font-medium text-zinc-400 mb-1">
                Document Title ({settings.siteTitle.length} chars)
              </label>
              <input
                type="text"
                value={settings.siteTitle}
                onChange={(e) => setSettings({ ...settings, siteTitle: e.target.value })}
                required
                className="w-full rounded-lg border border-zinc-700 bg-zinc-800 px-3 py-2 text-sm text-white focus:border-indigo-500 focus:outline-none"
              />
              <p className="mt-1 text-[11px] text-zinc-500">Recommended length: 50-60 characters</p>
            </div>

            <div>
              <label className="block text-xs font-medium text-zinc-400 mb-1">
                Meta Description ({settings.metaDescription.length} chars)
              </label>
              <textarea
                rows={3}
                value={settings.metaDescription}
                onChange={(e) => setSettings({ ...settings, metaDescription: e.target.value })}
                required
                className="w-full rounded-lg border border-zinc-700 bg-zinc-800 px-3 py-2 text-sm text-white focus:border-indigo-500 focus:outline-none"
              />
              <p className="mt-1 text-[11px] text-zinc-500">Recommended length: 120-160 characters</p>
            </div>

            <div>
              <label className="block text-xs font-medium text-zinc-400 mb-1">
                Meta Keywords (comma-separated)
              </label>
              <input
                type="text"
                value={keywordsText}
                onChange={(e) => setKeywordsText(e.target.value)}
                placeholder="Preeti Chikkali, Full Stack, Next.js, Developer"
                className="w-full rounded-lg border border-zinc-700 bg-zinc-800 px-3 py-2 text-sm text-white focus:border-indigo-500 focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-zinc-400 mb-1">
                Canonical URL
              </label>
              <input
                type="url"
                value={settings.canonicalUrl}
                onChange={(e) => setSettings({ ...settings, canonicalUrl: e.target.value })}
                placeholder="https://preetichikkali.dev"
                className="w-full rounded-lg border border-zinc-700 bg-zinc-800 px-3 py-2 text-sm text-white focus:border-indigo-500 focus:outline-none"
              />
            </div>
          </div>

          {/* Social Media / Open Graph */}
          <div className="rounded-xl border border-zinc-800 bg-zinc-900 p-5 space-y-4">
            <h3 className="text-sm font-semibold uppercase tracking-wider text-zinc-300 flex items-center gap-2">
              <Share2 className="h-4 w-4 text-violet-400" />
              Social Card Tags (Open Graph & Twitter)
            </h3>

            <div>
              <label className="block text-xs font-medium text-zinc-400 mb-1">OG Title</label>
              <input
                type="text"
                value={settings.ogTitle}
                onChange={(e) => setSettings({ ...settings, ogTitle: e.target.value })}
                className="w-full rounded-lg border border-zinc-700 bg-zinc-800 px-3 py-2 text-sm text-white focus:border-indigo-500 focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-zinc-400 mb-1">OG Description</label>
              <textarea
                rows={2}
                value={settings.ogDescription}
                onChange={(e) => setSettings({ ...settings, ogDescription: e.target.value })}
                className="w-full rounded-lg border border-zinc-700 bg-zinc-800 px-3 py-2 text-sm text-white focus:border-indigo-500 focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-zinc-400 mb-1">Social Preview Image URL</label>
              <input
                type="text"
                value={settings.ogImage}
                onChange={(e) => setSettings({ ...settings, ogImage: e.target.value })}
                placeholder="/og-image.jpg or https://..."
                className="w-full rounded-lg border border-zinc-700 bg-zinc-800 px-3 py-2 text-sm text-white focus:border-indigo-500 focus:outline-none"
              />
              <p className="mt-1 text-[11px] text-zinc-500">Suggested resolution: 1200 x 630 pixels</p>
            </div>
          </div>
        </form>

        {/* Live Search & Social Card Previews */}
        <div className="lg:col-span-5 space-y-6">
          {/* Google SERP Preview */}
          <div className="rounded-xl border border-zinc-800 bg-zinc-900 p-5">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-zinc-400 mb-3 flex items-center gap-2">
              <Search className="h-3.5 w-3.5 text-blue-400" />
              Google Search Result Preview
            </h3>

            <div className="rounded-lg bg-zinc-950 p-4 border border-zinc-800/80 font-sans">
              <div className="flex items-center gap-2">
                <div className="h-4 w-4 rounded-full bg-indigo-500 flex items-center justify-center text-[10px] text-white font-bold">
                  P
                </div>
                <div>
                  <div className="text-xs text-zinc-300 font-medium">Preeti Chikkali Portfolio</div>
                  <div className="text-[10px] text-zinc-500">{settings.canonicalUrl || 'https://preetichikkali.dev'}</div>
                </div>
              </div>

              <div className="mt-2 text-sm font-medium text-blue-400 hover:underline cursor-pointer truncate">
                {settings.siteTitle || 'Preeti Chikkali | Full-Stack Developer'}
              </div>

              <p className="mt-1 text-xs text-zinc-400 line-clamp-2 leading-relaxed">
                {settings.metaDescription || 'Portfolio of Preeti Chikkali - Full-Stack Developer crafting high-performance digital experiences with comic storytelling aesthetics.'}
              </p>
            </div>
          </div>

          {/* Social Share Preview (LinkedIn/Twitter) */}
          <div className="rounded-xl border border-zinc-800 bg-zinc-900 p-5">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-zinc-400 mb-3 flex items-center gap-2">
              <Share2 className="h-3.5 w-3.5 text-violet-400" />
              Social Card Preview (1200x630)
            </h3>

            <div className="rounded-lg bg-zinc-950 border border-zinc-800 overflow-hidden">
              <div className="aspect-video bg-zinc-900 flex items-center justify-center text-zinc-600 relative overflow-hidden">
                {settings.ogImage ? (
                  <img
                    src={settings.ogImage}
                    alt="OG Social Card Preview"
                    className="w-full h-full object-cover"
                    onError={(e) => {
                      (e.target as HTMLElement).style.display = 'none';
                    }}
                  />
                ) : null}
                <div className="absolute inset-0 bg-indigo-950/20 flex flex-col items-center justify-center p-4 text-center">
                  <Sparkles className="h-8 w-8 text-indigo-400 mb-2 opacity-60" />
                  <div className="font-bold text-white text-sm">PANELVERSE</div>
                  <div className="text-[11px] text-zinc-400">Preeti Chikkali Portfolio</div>
                </div>
              </div>

              <div className="p-3 border-t border-zinc-800/80">
                <div className="text-[10px] font-mono uppercase text-zinc-500">
                  {new URL(settings.canonicalUrl || 'https://preetichikkali.dev').hostname}
                </div>
                <div className="text-xs font-bold text-white mt-0.5 truncate">
                  {settings.ogTitle || settings.siteTitle}
                </div>
                <div className="text-[11px] text-zinc-400 mt-1 line-clamp-2">
                  {settings.ogDescription || settings.metaDescription}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

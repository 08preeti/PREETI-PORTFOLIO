'use client';

import React, { useState, useEffect, useCallback } from 'react';
import { Palette, Eye, Check, RefreshCw, Undo2, Sparkles, Smartphone, Monitor, AlertTriangle } from 'lucide-react';
import { adminApi, ThemeSettings } from '@/lib/adminApi';
import { useToast } from '@/components/admin/AdminToast';

const defaultSafeTheme: ThemeSettings = {
  hasUnpublishedChanges: false,
  published: {
    colors: { primary: '#FFDA79', secondary: '#FF7185', accent: '#8D8BFF', paper: '#F4F0E8', ink: '#171827' },
    typography: { headingFont: 'Bangers, cursive', bodyFont: 'Space Grotesk, sans-serif', fontSizeScale: 'normal' },
    decorations: { patternIntensity: 18, borderWidth: '3px', borderRadius: '8px', shadowStyle: 'hard-offset' },
    layout: { sectionSpacing: 'normal', containerMaxWidth: '1280px' },
  },
  draft: {
    colors: { primary: '#FFDA79', secondary: '#FF7185', accent: '#8D8BFF', paper: '#F4F0E8', ink: '#171827' },
    typography: { headingFont: 'Bangers, cursive', bodyFont: 'Space Grotesk, sans-serif', fontSizeScale: 'normal' },
    decorations: { patternIntensity: 18, borderWidth: '3px', borderRadius: '8px', shadowStyle: 'hard-offset' },
    layout: { sectionSpacing: 'normal', containerMaxWidth: '1280px' },
  },
};

export default function ThemeStudioPage() {
  const { showToast } = useToast();
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [publishing, setPublishing] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [theme, setTheme] = useState<ThemeSettings | null>(null);
  const [activeTab, setActiveTab] = useState<'colors' | 'typography' | 'decorations' | 'layout'>('colors');
  const [previewMode, setPreviewMode] = useState<'desktop' | 'mobile'>('desktop');
  const [iframeKey, setIframeKey] = useState(0);

  const fetchTheme = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);
      const res = await adminApi.getTheme();

      // Support either unwrapped data ({ draft, published }) or API response wrapper ({ success, data })
      const rawTheme = res?.data?.data || res?.data || res;

      if (rawTheme && (rawTheme.draft || rawTheme.published)) {
        // Normalize nested groups so controls never crash on partial records
        const normalized: ThemeSettings = {
          _id: rawTheme._id,
          hasUnpublishedChanges: Boolean(rawTheme.hasUnpublishedChanges),
          published: {
            colors: { ...defaultSafeTheme.published.colors, ...(rawTheme.published?.colors || {}) },
            typography: { ...defaultSafeTheme.published.typography, ...(rawTheme.published?.typography || {}) },
            decorations: { ...defaultSafeTheme.published.decorations, ...(rawTheme.published?.decorations || {}) },
            layout: { ...defaultSafeTheme.published.layout, ...(rawTheme.published?.layout || {}) },
          },
          draft: {
            colors: { ...defaultSafeTheme.draft.colors, ...(rawTheme.draft?.colors || {}) },
            typography: { ...defaultSafeTheme.draft.typography, ...(rawTheme.draft?.typography || {}) },
            decorations: { ...defaultSafeTheme.draft.decorations, ...(rawTheme.draft?.decorations || {}) },
            layout: { ...defaultSafeTheme.draft.layout, ...(rawTheme.draft?.layout || {}) },
          },
        };
        setTheme(normalized);
      } else {
        // Fall back to safe defaults if collection is empty
        setTheme(defaultSafeTheme);
      }
    } catch (err: any) {
      const status = err?.response?.status;
      let errMsg = 'Failed to load theme configuration.';
      if (status === 401) {
        errMsg = 'Your administrative session has expired. Please sign in again.';
      } else if (err?.response?.data?.message) {
        errMsg = err.response.data.message;
      } else if (err?.message) {
        errMsg = err.message;
      }
      setError(errMsg);
      showToast('error', errMsg);
    } finally {
      setLoading(false);
    }
  }, [showToast]);

  useEffect(() => {
    fetchTheme();
  }, [fetchTheme]);

  const handleDraftChange = (field: string, subfield: string, value: any) => {
    if (!theme) return;
    setTheme({
      ...theme,
      hasUnpublishedChanges: true,
      draft: {
        ...theme.draft,
        [field]: {
          ...((theme.draft as any)?.[field] || {}),
          [subfield]: value,
        },
      },
    });
  };

  const handleSaveDraft = async () => {
    if (!theme) return;
    try {
      setSaving(true);
      const res = await adminApi.saveThemeDraft(theme.draft);
      const rawUpdated = res?.data?.data || res?.data || res;
      if (rawUpdated && (rawUpdated.draft || rawUpdated.published)) {
        setTheme((prev) => ({
          ...prev!,
          hasUnpublishedChanges: true,
          draft: {
            colors: { ...defaultSafeTheme.draft.colors, ...(rawUpdated.draft?.colors || theme.draft.colors) },
            typography: { ...defaultSafeTheme.draft.typography, ...(rawUpdated.draft?.typography || theme.draft.typography) },
            decorations: { ...defaultSafeTheme.draft.decorations, ...(rawUpdated.draft?.decorations || theme.draft.decorations) },
            layout: { ...defaultSafeTheme.draft.layout, ...(rawUpdated.draft?.layout || theme.draft.layout) },
          },
        }));
      } else {
        setTheme((prev) => (prev ? { ...prev, hasUnpublishedChanges: true } : null));
      }
      showToast('success', res?.message || 'Theme draft saved successfully');
      setIframeKey((k) => k + 1);
    } catch (err: any) {
      showToast('error', err?.response?.data?.message || 'Failed to save theme draft');
    } finally {
      setSaving(false);
    }
  };

  const handlePublish = async () => {
    if (!theme) return;
    try {
      setPublishing(true);
      const res = await adminApi.publishTheme();
      const rawPublished = res?.data?.data || res?.data || res;
      if (rawPublished && (rawPublished.published || rawPublished.draft)) {
        setTheme((prev) => ({
          ...prev!,
          hasUnpublishedChanges: false,
          published: JSON.parse(JSON.stringify(rawPublished.published || prev!.draft)),
        }));
      } else {
        setTheme((prev) =>
          prev
            ? {
                ...prev,
                hasUnpublishedChanges: false,
                published: JSON.parse(JSON.stringify(prev.draft)),
              }
            : null
        );
      }
      showToast('success', res?.message || 'Theme published live to portfolio!');
      setIframeKey((k) => k + 1);
    } catch (err: any) {
      showToast('error', err?.response?.data?.message || 'Failed to publish theme');
    } finally {
      setPublishing(false);
    }
  };

  const handleDiscardDraft = async () => {
    if (!theme) return;
    setTheme({
      ...theme,
      hasUnpublishedChanges: false,
      draft: JSON.parse(JSON.stringify(theme.published || defaultSafeTheme.published)),
    });
    showToast('info', 'Reverted draft to currently published theme');
    setIframeKey((k) => k + 1);
  };

  if (loading) {
    return (
      <div className="flex flex-col h-72 items-center justify-center gap-3">
        <div className="h-9 w-9 animate-spin rounded-full border-4 border-indigo-500 border-t-transparent shadow-lg shadow-indigo-500/20" />
        <p className="text-xs font-mono text-zinc-400 animate-pulse">
          Loading PANELVERSE Theme Studio configuration...
        </p>
      </div>
    );
  }

  if (error && !theme) {
    const is401 = error.toLowerCase().includes('session') || error.toLowerCase().includes('sign in');
    return (
      <div className="rounded-xl border border-rose-500/30 bg-rose-950/20 p-8 text-center max-w-lg mx-auto my-12">
        <div className="w-12 h-12 rounded-full bg-rose-500/10 border border-rose-500/30 flex items-center justify-center mx-auto mb-4 text-rose-400">
          <AlertTriangle className="w-6 h-6" />
        </div>
        <h2 className="text-lg font-bold text-white mb-2">Unable to Load Theme Studio</h2>
        <p className="text-sm text-zinc-400 mb-6 font-mono">{error}</p>
        <div className="flex items-center justify-center gap-3">
          {is401 ? (
            <a
              href="/admin/login"
              className="inline-flex items-center gap-2 rounded-lg bg-indigo-600 px-4 py-2 text-xs font-semibold text-white hover:bg-indigo-500 transition-colors"
            >
              Sign In to Admin
            </a>
          ) : (
            <button
              onClick={fetchTheme}
              className="inline-flex items-center gap-2 rounded-lg bg-indigo-600 px-4 py-2 text-xs font-semibold text-white hover:bg-indigo-500 transition-colors"
            >
              <RefreshCw className="h-3.5 w-3.5" />
              Retry Connection
            </button>
          )}
          <button
            onClick={() => {
              setTheme(defaultSafeTheme);
              setError(null);
            }}
            className="inline-flex items-center gap-2 rounded-lg border border-zinc-700 bg-zinc-800 px-4 py-2 text-xs font-semibold text-zinc-300 hover:bg-zinc-700 transition-colors"
          >
            Load Safe Defaults
          </button>
        </div>
      </div>
    );
  }

  const currentTheme = theme || defaultSafeTheme;
  const draft = currentTheme.draft;

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <div className="flex items-center gap-3">
            <h1 className="text-2xl font-bold tracking-tight text-white">Theme Studio</h1>
            {currentTheme.hasUnpublishedChanges ? (
              <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-500/10 px-2.5 py-0.5 text-xs font-medium text-amber-400 border border-amber-500/20">
                <span className="h-1.5 w-1.5 rounded-full bg-amber-400 animate-pulse" />
                Unpublished Draft Changes
              </span>
            ) : (
              <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-500/10 px-2.5 py-0.5 text-xs font-medium text-emerald-400 border border-emerald-500/20">
                <Check className="h-3 w-3" />
                Published Up To Date
              </span>
            )}
          </div>
          <p className="mt-1 text-sm text-zinc-400">
            Customize the visual tokens, colors, halftone patterns, and typography of PANELVERSE.
          </p>
        </div>

        <div className="flex items-center gap-3">
          {currentTheme.hasUnpublishedChanges && (
            <button
              onClick={handleDiscardDraft}
              className="inline-flex items-center gap-2 rounded-lg border border-zinc-700 bg-zinc-800 px-3.5 py-2 text-sm font-medium text-zinc-300 hover:bg-zinc-700 hover:text-white transition-colors"
            >
              <Undo2 className="h-4 w-4" />
              Discard Draft
            </button>
          )}

          <button
            onClick={handleSaveDraft}
            disabled={saving}
            className="inline-flex items-center gap-2 rounded-lg border border-indigo-600 bg-indigo-600/20 px-3.5 py-2 text-sm font-medium text-indigo-400 hover:bg-indigo-600/30 transition-colors disabled:opacity-50"
          >
            <RefreshCw className={`h-4 w-4 ${saving ? 'animate-spin' : ''}`} />
            Save Draft
          </button>

          <button
            onClick={handlePublish}
            disabled={publishing}
            className="inline-flex items-center gap-2 rounded-lg bg-emerald-600 px-4 py-2 text-sm font-semibold text-white shadow-lg shadow-emerald-600/20 hover:bg-emerald-500 transition-colors disabled:opacity-50"
          >
            <Sparkles className="h-4 w-4" />
            {publishing ? 'Publishing...' : 'Publish to Live'}
          </button>
        </div>
      </div>

      {/* Main Studio Grid: Controls on Left, Live Preview on Right */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Controls Column */}
        <div className="lg:col-span-5 space-y-6">
          {/* Navigation Tabs */}
          <div className="flex rounded-lg border border-zinc-800 bg-zinc-900/90 p-1">
            {(['colors', 'typography', 'decorations', 'layout'] as const).map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`flex-1 rounded-md py-2 text-xs font-semibold uppercase tracking-wider transition-colors ${
                  activeTab === tab
                    ? 'bg-zinc-800 text-white shadow'
                    : 'text-zinc-400 hover:text-zinc-200'
                }`}
              >
                {tab}
              </button>
            ))}
          </div>

          {/* Tab 1: Colors */}
          {activeTab === 'colors' && (
            <div className="rounded-xl border border-zinc-800 bg-zinc-900 p-5 space-y-4">
              <h3 className="text-sm font-semibold uppercase tracking-wider text-zinc-300 flex items-center gap-2">
                <Palette className="h-4 w-4 text-indigo-400" />
                Color Palette Tokens
              </h3>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-medium text-zinc-400 mb-1">Comic Yellow (Primary)</label>
                  <div className="flex items-center gap-2">
                    <input
                      type="color"
                      value={draft.colors.primary}
                      onChange={(e) => handleDraftChange('colors', 'primary', e.target.value)}
                      className="h-9 w-12 rounded cursor-pointer border border-zinc-700 bg-zinc-800 p-1"
                    />
                    <input
                      type="text"
                      value={draft.colors.primary}
                      onChange={(e) => handleDraftChange('colors', 'primary', e.target.value)}
                      className="flex-1 rounded-lg border border-zinc-700 bg-zinc-800 px-3 py-1.5 text-xs font-mono text-white"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-medium text-zinc-400 mb-1">Coral (Secondary)</label>
                  <div className="flex items-center gap-2">
                    <input
                      type="color"
                      value={draft.colors.secondary}
                      onChange={(e) => handleDraftChange('colors', 'secondary', e.target.value)}
                      className="h-9 w-12 rounded cursor-pointer border border-zinc-700 bg-zinc-800 p-1"
                    />
                    <input
                      type="text"
                      value={draft.colors.secondary}
                      onChange={(e) => handleDraftChange('colors', 'secondary', e.target.value)}
                      className="flex-1 rounded-lg border border-zinc-700 bg-zinc-800 px-3 py-1.5 text-xs font-mono text-white"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-medium text-zinc-400 mb-1">Violet (Accent)</label>
                  <div className="flex items-center gap-2">
                    <input
                      type="color"
                      value={draft.colors.accent}
                      onChange={(e) => handleDraftChange('colors', 'accent', e.target.value)}
                      className="h-9 w-12 rounded cursor-pointer border border-zinc-700 bg-zinc-800 p-1"
                    />
                    <input
                      type="text"
                      value={draft.colors.accent}
                      onChange={(e) => handleDraftChange('colors', 'accent', e.target.value)}
                      className="flex-1 rounded-lg border border-zinc-700 bg-zinc-800 px-3 py-1.5 text-xs font-mono text-white"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-medium text-zinc-400 mb-1">Paper (Background)</label>
                  <div className="flex items-center gap-2">
                    <input
                      type="color"
                      value={draft.colors.paper}
                      onChange={(e) => handleDraftChange('colors', 'paper', e.target.value)}
                      className="h-9 w-12 rounded cursor-pointer border border-zinc-700 bg-zinc-800 p-1"
                    />
                    <input
                      type="text"
                      value={draft.colors.paper}
                      onChange={(e) => handleDraftChange('colors', 'paper', e.target.value)}
                      className="flex-1 rounded-lg border border-zinc-700 bg-zinc-800 px-3 py-1.5 text-xs font-mono text-white"
                    />
                  </div>
                </div>

                <div className="col-span-2">
                  <label className="block text-xs font-medium text-zinc-400 mb-1">Ink (Deep Outline / Black)</label>
                  <div className="flex items-center gap-2">
                    <input
                      type="color"
                      value={draft.colors.ink}
                      onChange={(e) => handleDraftChange('colors', 'ink', e.target.value)}
                      className="h-9 w-12 rounded cursor-pointer border border-zinc-700 bg-zinc-800 p-1"
                    />
                    <input
                      type="text"
                      value={draft.colors.ink}
                      onChange={(e) => handleDraftChange('colors', 'ink', e.target.value)}
                      className="flex-1 rounded-lg border border-zinc-700 bg-zinc-800 px-3 py-1.5 text-xs font-mono text-white"
                    />
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Tab 2: Typography */}
          {activeTab === 'typography' && (
            <div className="rounded-xl border border-zinc-800 bg-zinc-900 p-5 space-y-4">
              <h3 className="text-sm font-semibold uppercase tracking-wider text-zinc-300">
                Typography System
              </h3>

              <div className="space-y-3">
                <div>
                  <label className="block text-xs font-medium text-zinc-400 mb-1">Heading Font Family</label>
                  <select
                    value={draft.typography.headingFont}
                    onChange={(e) => handleDraftChange('typography', 'headingFont', e.target.value)}
                    className="w-full rounded-lg border border-zinc-700 bg-zinc-800 px-3 py-2 text-xs text-white focus:border-indigo-500"
                  >
                    <option value="Bangers, cursive">Bangers (Expressive Comic)</option>
                    <option value="Cabinet Grotesk, sans-serif">Cabinet Grotesk (Editorial Brutalist)</option>
                    <option value="Impact, sans-serif">Impact (Bold Punchy)</option>
                    <option value="Inter, sans-serif">Inter (Clean Modern)</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-medium text-zinc-400 mb-1">Body Font Family</label>
                  <select
                    value={draft.typography.bodyFont}
                    onChange={(e) => handleDraftChange('typography', 'bodyFont', e.target.value)}
                    className="w-full rounded-lg border border-zinc-700 bg-zinc-800 px-3 py-2 text-xs text-white focus:border-indigo-500"
                  >
                    <option value="Space Grotesk, sans-serif">Space Grotesk (Tech Geometric)</option>
                    <option value="Inter, sans-serif">Inter (Neutral Clean)</option>
                    <option value="system-ui, sans-serif">System Default</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-medium text-zinc-400 mb-1">Font Size Scale</label>
                  <select
                    value={draft.typography.fontSizeScale}
                    onChange={(e) => handleDraftChange('typography', 'fontSizeScale', e.target.value)}
                    className="w-full rounded-lg border border-zinc-700 bg-zinc-800 px-3 py-2 text-xs text-white focus:border-indigo-500"
                  >
                    <option value="compact">Compact (Dense editorial)</option>
                    <option value="normal">Standard Portfolio</option>
                    <option value="large">Spacious / Expressive</option>
                  </select>
                </div>
              </div>
            </div>
          )}

          {/* Tab 3: Decorations & Borders */}
          {activeTab === 'decorations' && (
            <div className="rounded-xl border border-zinc-800 bg-zinc-900 p-5 space-y-4">
              <h3 className="text-sm font-semibold uppercase tracking-wider text-zinc-300">
                Comic Effects & Borders
              </h3>

              <div className="space-y-4">
                <div>
                  <div className="flex justify-between items-center mb-1">
                    <label className="text-xs font-medium text-zinc-400">Halftone Dot Intensity</label>
                    <span className="text-xs font-mono text-indigo-400 font-bold">{draft.decorations.patternIntensity}%</span>
                  </div>
                  <input
                    type="range"
                    min="0"
                    max="100"
                    value={draft.decorations.patternIntensity}
                    onChange={(e) => handleDraftChange('decorations', 'patternIntensity', parseInt(e.target.value, 10))}
                    className="w-full accent-indigo-500"
                  />
                </div>

                <div>
                  <label className="block text-xs font-medium text-zinc-400 mb-1">Border Width</label>
                  <select
                    value={draft.decorations.borderWidth}
                    onChange={(e) => handleDraftChange('decorations', 'borderWidth', e.target.value)}
                    className="w-full rounded-lg border border-zinc-700 bg-zinc-800 px-3 py-2 text-xs text-white focus:border-indigo-500"
                  >
                    <option value="2px">2px (Thin comic)</option>
                    <option value="3px">3px (Standard)</option>
                    <option value="4px">4px (Heavy ink)</option>
                    <option value="5px">5px (Ultra punchy)</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-medium text-zinc-400 mb-1">Border Radius</label>
                  <select
                    value={draft.decorations.borderRadius}
                    onChange={(e) => handleDraftChange('decorations', 'borderRadius', e.target.value)}
                    className="w-full rounded-lg border border-zinc-700 bg-zinc-800 px-3 py-2 text-xs text-white focus:border-indigo-500"
                  >
                    <option value="0px">Sharp 0px (Brutalist Manga)</option>
                    <option value="4px">Slight 4px (Subtle)</option>
                    <option value="8px">Rounded 8px (Comic Panel Standard)</option>
                    <option value="12px">Friendly 12px</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-medium text-zinc-400 mb-1">Card Shadow Offset</label>
                  <select
                    value={draft.decorations.shadowStyle}
                    onChange={(e) => handleDraftChange('decorations', 'shadowStyle', e.target.value)}
                    className="w-full rounded-lg border border-zinc-700 bg-zinc-800 px-3 py-2 text-xs text-white focus:border-indigo-500"
                  >
                    <option value="hard-offset">Hard Comic Drop (4px 4px 0px #000)</option>
                    <option value="deep-offset">Deep Punch (8px 8px 0px #000)</option>
                    <option value="soft-diffused">Soft Modern Elevation</option>
                  </select>
                </div>
              </div>
            </div>
          )}

          {/* Tab 4: Layout */}
          {activeTab === 'layout' && (
            <div className="rounded-xl border border-zinc-800 bg-zinc-900 p-5 space-y-4">
              <h3 className="text-sm font-semibold uppercase tracking-wider text-zinc-300">
                Layout & Density
              </h3>

              <div className="space-y-4">
                <div>
                  <label className="block text-xs font-medium text-zinc-400 mb-1">Section Spacing</label>
                  <select
                    value={draft.layout.sectionSpacing}
                    onChange={(e) => handleDraftChange('layout', 'sectionSpacing', e.target.value)}
                    className="w-full rounded-lg border border-zinc-700 bg-zinc-800 px-3 py-2 text-xs text-white focus:border-indigo-500"
                  >
                    <option value="compact">Compact (py-12 / py-16)</option>
                    <option value="normal">Normal (py-20 / py-24)</option>
                    <option value="spacious">Spacious (py-28 / py-32)</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-medium text-zinc-400 mb-1">Max Container Width</label>
                  <select
                    value={draft.layout.containerMaxWidth}
                    onChange={(e) => handleDraftChange('layout', 'containerMaxWidth', e.target.value)}
                    className="w-full rounded-lg border border-zinc-700 bg-zinc-800 px-3 py-2 text-xs text-white focus:border-indigo-500"
                  >
                    <option value="1100px">1100px (Compact)</option>
                    <option value="1280px">1280px (Standard 7xl)</option>
                    <option value="1440px">1440px (Wide Screen)</option>
                  </select>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Live Preview Column */}
        <div className="lg:col-span-7 flex flex-col space-y-3">
          <div className="flex items-center justify-between rounded-t-xl border border-zinc-800 bg-zinc-900 px-4 py-2.5">
            <div className="flex items-center gap-2">
              <Eye className="h-4 w-4 text-indigo-400" />
              <span className="text-xs font-semibold text-zinc-200">Portfolio Live Viewport</span>
              <span className="rounded bg-zinc-800 px-2 py-0.5 text-[10px] font-mono text-zinc-400">
                {previewMode === 'desktop' ? '100% Width' : '390px Mobile View'}
              </span>
            </div>

            <div className="flex items-center gap-1 bg-zinc-800/80 p-0.5 rounded-lg border border-zinc-700/50">
              <button
                onClick={() => setPreviewMode('desktop')}
                className={`p-1.5 rounded transition-colors ${previewMode === 'desktop' ? 'bg-zinc-700 text-white' : 'text-zinc-400 hover:text-white'}`}
                title="Desktop View"
              >
                <Monitor className="h-3.5 w-3.5" />
              </button>
              <button
                onClick={() => setPreviewMode('mobile')}
                className={`p-1.5 rounded transition-colors ${previewMode === 'mobile' ? 'bg-zinc-700 text-white' : 'text-zinc-400 hover:text-white'}`}
                title="Mobile View"
              >
                <Smartphone className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>

          <div className="flex-1 flex justify-center rounded-b-xl border border-zinc-800 bg-zinc-950/70 p-2 overflow-hidden min-h-[580px]">
            <div
              className={`transition-all duration-300 h-[620px] rounded-lg overflow-hidden border border-zinc-800 shadow-2xl bg-white ${
                previewMode === 'mobile' ? 'w-[390px]' : 'w-full'
              }`}
            >
              <iframe
                key={iframeKey}
                src="/"
                title="Portfolio Live Preview"
                className="w-full h-full border-0 select-none"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

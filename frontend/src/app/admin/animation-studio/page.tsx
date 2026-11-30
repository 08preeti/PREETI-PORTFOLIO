'use client';

import React, { useState, useEffect } from 'react';
import { Play, RotateCcw, Save, Zap, Compass, Sparkles, Wind } from 'lucide-react';
import { adminApi, AnimationSettings } from '@/lib/adminApi';
import { useToast } from '@/components/admin/AdminToast';

export default function AnimationStudioPage() {
  const { showToast } = useToast();
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [anim, setAnim] = useState<AnimationSettings>({
    isEnabled: true,
    speed: 1,
    intensity: 'medium',
    enableParallax: true,
    enableHoverEffects: true,
    enableScrollEffects: true,
    reducedMotionRespect: true
  });

  const [previewPulse, setPreviewPulse] = useState(0);

  const fetchAnimation = async () => {
    try {
      setLoading(true);
      const res = await adminApi.getAnimation();
      const data = res?.data?.data || res?.data || res;
      if (data && typeof data === 'object') {
        setAnim(data);
      }
    } catch {
      showToast('error', 'Failed to load animation settings');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchAnimation();
  }, []);

  const handleSave = async () => {
    try {
      setSaving(true);
      const res = await adminApi.updateAnimation(anim);
      const data = res?.data?.data || res?.data || res;
      if (data) {
        setAnim(data);
        showToast('success', 'Animation configuration updated');
      }
    } catch {
      showToast('error', 'Failed to save animation settings');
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

  // Calculate preview animation duration based on speed
  const speedSec = 1 / anim.speed;
  const intensityMap = {
    subtle: 'scale-105 shadow-md',
    medium: 'scale-110 shadow-xl',
    high: 'scale-125 shadow-2xl -rotate-2'
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-white flex items-center gap-2">
            <Zap className="h-6 w-6 text-amber-400" />
            Animation Studio
          </h1>
          <p className="mt-1 text-sm text-zinc-400">
            Tune motion physics, Framer Motion springs, parallax scroll effects, and accessibility settings.
          </p>
        </div>

        <button
          onClick={handleSave}
          disabled={saving}
          className="inline-flex items-center gap-2 rounded-lg bg-indigo-600 px-4 py-2 text-sm font-semibold text-white shadow-lg shadow-indigo-600/20 hover:bg-indigo-500 transition-colors disabled:opacity-50"
        >
          <Save className="h-4 w-4" />
          {saving ? 'Saving...' : 'Save Animation Config'}
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Controls Column */}
        <div className="lg:col-span-7 space-y-6">
          {/* Global Master Switch */}
          <div className="rounded-xl border border-zinc-800 bg-zinc-900 p-5 flex items-center justify-between">
            <div>
              <h3 className="text-sm font-bold text-white flex items-center gap-2">
                <Sparkles className="h-4 w-4 text-amber-400" />
                Master Animation Engine
              </h3>
              <p className="text-xs text-zinc-400 mt-0.5">
                Globally enable or disable all GSAP, Framer Motion, and CSS transitions across the entire site.
              </p>
            </div>
            <label className="relative inline-flex items-center cursor-pointer">
              <input
                type="checkbox"
                checked={anim.isEnabled}
                onChange={(e) => setAnim({ ...anim, isEnabled: e.target.checked })}
                className="sr-only peer"
              />
              <div className="w-11 h-6 bg-zinc-800 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-zinc-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-indigo-600"></div>
            </label>
          </div>

          {/* Speed & Intensity */}
          <div className="rounded-xl border border-zinc-800 bg-zinc-900 p-5 space-y-5">
            <h3 className="text-sm font-semibold uppercase tracking-wider text-zinc-300">
              Motion Dynamics
            </h3>

            <div>
              <div className="flex justify-between items-center mb-2">
                <label className="text-xs font-medium text-zinc-400">Global Playback Speed</label>
                <span className="text-xs font-mono font-bold text-indigo-400">{anim.speed}x Normal</span>
              </div>
              <div className="grid grid-cols-4 gap-2">
                {[0.5, 1.0, 1.5, 2.0].map((s) => (
                  <button
                    key={s}
                    type="button"
                    onClick={() => setAnim({ ...anim, speed: s })}
                    className={`rounded-lg py-2 text-xs font-semibold border transition-all ${
                      anim.speed === s
                        ? 'border-indigo-500 bg-indigo-500/20 text-indigo-300'
                        : 'border-zinc-700 bg-zinc-800 text-zinc-400 hover:text-white'
                    }`}
                  >
                    {s}x {s === 1.0 && '(Default)'}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="block text-xs font-medium text-zinc-400 mb-2">Motion Intensity Level</label>
              <div className="grid grid-cols-3 gap-3">
                {(['subtle', 'medium', 'high'] as const).map((lvl) => (
                  <button
                    key={lvl}
                    type="button"
                    onClick={() => setAnim({ ...anim, intensity: lvl })}
                    className={`rounded-lg p-3 text-left border transition-all ${
                      anim.intensity === lvl
                        ? 'border-indigo-500 bg-indigo-500/10 text-white'
                        : 'border-zinc-800 bg-zinc-800/60 text-zinc-400 hover:border-zinc-700'
                    }`}
                  >
                    <div className="text-xs font-bold capitalize">{lvl}</div>
                    <div className="text-[11px] text-zinc-500 mt-1">
                      {lvl === 'subtle' && 'Gentle 4px offsets, minimal tilt'}
                      {lvl === 'medium' && 'Snappy comic popups, 8px drift'}
                      {lvl === 'high' && 'Expressive anime impacts, 16px float'}
                    </div>
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Behavior Feature Switches */}
          <div className="rounded-xl border border-zinc-800 bg-zinc-900 p-5 space-y-4">
            <h3 className="text-sm font-semibold uppercase tracking-wider text-zinc-300">
              Feature Triggers
            </h3>

            <div className="space-y-3">
              <label className="flex items-center justify-between p-3 rounded-lg border border-zinc-800/80 bg-zinc-800/40 hover:bg-zinc-800/70 transition-colors cursor-pointer">
                <div>
                  <div className="text-xs font-semibold text-white flex items-center gap-2">
                    <Compass className="h-4 w-4 text-violet-400" />
                    Parallax Floating Panels
                  </div>
                  <div className="text-[11px] text-zinc-400 mt-0.5">
                    Background halftone dots and comic stamps shift depth relative to mouse coordinates
                  </div>
                </div>
                <input
                  type="checkbox"
                  checked={anim.enableParallax}
                  onChange={(e) => setAnim({ ...anim, enableParallax: e.target.checked })}
                  className="rounded border-zinc-700 text-indigo-600 focus:ring-indigo-500 h-4 w-4"
                />
              </label>

              <label className="flex items-center justify-between p-3 rounded-lg border border-zinc-800/80 bg-zinc-800/40 hover:bg-zinc-800/70 transition-colors cursor-pointer">
                <div>
                  <div className="text-xs font-semibold text-white flex items-center gap-2">
                    <Zap className="h-4 w-4 text-amber-400" />
                    Interactive Card Hover Pops
                  </div>
                  <div className="text-[11px] text-zinc-400 mt-0.5">
                    Cards snap forward with sharp comic drop-shadow offsets when hovered
                  </div>
                </div>
                <input
                  type="checkbox"
                  checked={anim.enableHoverEffects}
                  onChange={(e) => setAnim({ ...anim, enableHoverEffects: e.target.checked })}
                  className="rounded border-zinc-700 text-indigo-600 focus:ring-indigo-500 h-4 w-4"
                />
              </label>

              <label className="flex items-center justify-between p-3 rounded-lg border border-zinc-800/80 bg-zinc-800/40 hover:bg-zinc-800/70 transition-colors cursor-pointer">
                <div>
                  <div className="text-xs font-semibold text-white flex items-center gap-2">
                    <Wind className="h-4 w-4 text-blue-400" />
                    Scroll Stagger Reveals
                  </div>
                  <div className="text-[11px] text-zinc-400 mt-0.5">
                    Section headers and skills grid cascade into view as the viewport scrolls
                  </div>
                </div>
                <input
                  type="checkbox"
                  checked={anim.enableScrollEffects}
                  onChange={(e) => setAnim({ ...anim, enableScrollEffects: e.target.checked })}
                  className="rounded border-zinc-700 text-indigo-600 focus:ring-indigo-500 h-4 w-4"
                />
              </label>

              <label className="flex items-center justify-between p-3 rounded-lg border border-zinc-800/80 bg-zinc-800/40 hover:bg-zinc-800/70 transition-colors cursor-pointer">
                <div>
                  <div className="text-xs font-semibold text-white">
                    Strict Accessibility (prefers-reduced-motion)
                  </div>
                  <div className="text-[11px] text-zinc-400 mt-0.5">
                    Automatically collapse motion when the visitor has reduced-motion enabled in their operating system
                  </div>
                </div>
                <input
                  type="checkbox"
                  checked={anim.reducedMotionRespect}
                  onChange={(e) => setAnim({ ...anim, reducedMotionRespect: e.target.checked })}
                  className="rounded border-zinc-700 text-indigo-600 focus:ring-indigo-500 h-4 w-4"
                />
              </label>
            </div>
          </div>
        </div>

        {/* Live Motion Physics Sandbox */}
        <div className="lg:col-span-5 space-y-6">
          <div className="rounded-xl border border-zinc-800 bg-zinc-900 p-5">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-sm font-semibold uppercase tracking-wider text-zinc-300 flex items-center gap-2">
                <Play className="h-4 w-4 text-indigo-400" />
                Live Physics Sandbox
              </h3>
              <button
                type="button"
                onClick={() => setPreviewPulse((k) => k + 1)}
                className="text-xs flex items-center gap-1 text-zinc-400 hover:text-white transition-colors"
              >
                <RotateCcw className="h-3 w-3" />
                Trigger Test Impact
              </button>
            </div>

            <p className="text-xs text-zinc-400 mb-6">
              Test hover responses, spring velocity, and comic border snaps with your chosen parameters:
            </p>

            <div className="flex flex-col items-center justify-center p-8 bg-zinc-950/80 rounded-xl border border-zinc-800/80 min-h-[300px]">
              <div
                key={previewPulse}
                style={{
                  transitionDuration: `${speedSec * 250}ms`
                }}
                className={`w-48 p-4 bg-[#FFDA79] text-[#171827] rounded-xl border-4 border-black font-bold cursor-pointer select-none transition-all transform ${
                  anim.isEnabled && anim.enableHoverEffects
                    ? `hover:${intensityMap[anim.intensity]} shadow-[5px_5px_0px_#000]`
                    : 'shadow-none'
                }`}
              >
                <div className="text-xs uppercase tracking-wider font-extrabold text-black/60">Comic Element</div>
                <div className="text-base font-black mt-1">POW! HOVER ME</div>
                <div className="text-[11px] mt-2 font-normal text-black/80">
                  Speed: {anim.speed}x | {anim.intensity.toUpperCase()}
                </div>
              </div>

              <div className="mt-6 text-center text-xs text-zinc-500">
                Hover cursor over the card to experience spring tension and shadow shift.
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

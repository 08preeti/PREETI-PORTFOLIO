'use client';

import React, { useState, useEffect } from 'react';
import { Layers, Eye, EyeOff, ArrowUp, ArrowDown, Edit2, Check, X, ShieldAlert, Sparkles } from 'lucide-react';
import { adminApi, SectionConfig } from '@/lib/adminApi';
import { useToast } from '@/components/admin/AdminToast';

export default function SectionManagerPage() {
  const { showToast } = useToast();
  const [sections, setSections] = useState<SectionConfig[]>([]);
  const [loading, setLoading] = useState(true);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editForm, setEditForm] = useState<{ title: string; heading: string; subtitle: string }>({
    title: '',
    heading: '',
    subtitle: ''
  });

  const fetchSections = async () => {
    try {
      setLoading(true);
      const res = await adminApi.getSections();
      const data = res?.data?.data || res?.data || res;
      if (Array.isArray(data)) {
        setSections(data);
      }
    } catch {
      showToast('error', 'Failed to fetch section settings');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchSections();
  }, []);

  const handleToggleEnable = async (sec: SectionConfig) => {
    try {
      const updated = !sec.isEnabled;
      await adminApi.updateSection(sec.sectionId, { isEnabled: updated });
      setSections((prev) =>
        prev.map((s) => (s.sectionId === sec.sectionId ? { ...s, isEnabled: updated } : s))
      );
      showToast('success', `${sec.title} is now ${updated ? 'Enabled' : 'Disabled'}`);
    } catch {
      showToast('error', 'Failed to update section state');
    }
  };

  const handleToggleVisible = async (sec: SectionConfig) => {
    try {
      const updated = !sec.isVisible;
      await adminApi.updateSection(sec.sectionId, { isVisible: updated });
      setSections((prev) =>
        prev.map((s) => (s.sectionId === sec.sectionId ? { ...s, isVisible: updated } : s))
      );
      showToast('success', `${sec.title} visibility set to ${updated ? 'Visible' : 'Hidden'}`);
    } catch {
      showToast('error', 'Failed to update section visibility');
    }
  };

  const handleMove = async (index: number, direction: 'up' | 'down') => {
    if ((direction === 'up' && index === 0) || (direction === 'down' && index === sections.length - 1)) {
      return;
    }
    const targetIndex = direction === 'up' ? index - 1 : index + 1;
    const reordered = [...sections];
    const [moved] = reordered.splice(index, 1);
    reordered.splice(targetIndex, 0, moved);

    // Update order property
    const withOrder = reordered.map((s, idx) => ({ ...s, order: idx + 1 }));
    setSections(withOrder);

    try {
      await adminApi.reorderSections(withOrder.map((s) => ({ sectionId: s.sectionId, order: s.order })));
      showToast('success', 'Sections reordered successfully');
    } catch {
      showToast('error', 'Failed to save section order');
      fetchSections();
    }
  };

  const startEdit = (sec: SectionConfig) => {
    setEditingId(sec.sectionId);
    setEditForm({
      title: sec.title || '',
      heading: sec.heading || '',
      subtitle: sec.subtitle || ''
    });
  };

  const saveEdit = async (sectionId: string) => {
    try {
      await adminApi.updateSection(sectionId, editForm);
      setSections((prev) =>
        prev.map((s) => (s.sectionId === sectionId ? { ...s, ...editForm } : s))
      );
      setEditingId(null);
      showToast('success', 'Section headers updated');
    } catch {
      showToast('error', 'Failed to update section headers');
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
            <Layers className="h-6 w-6 text-indigo-400" />
            Section Architecture Manager
          </h1>
          <p className="mt-1 text-sm text-zinc-400">
            Reorder portfolio chapters, toggle visibility, and customize section titles without modifying underlying database models.
          </p>
        </div>
      </div>

      {/* Safety Notice */}
      <div className="rounded-xl border border-indigo-500/20 bg-indigo-500/10 p-4 flex items-start gap-3">
        <Sparkles className="h-5 w-5 text-indigo-400 mt-0.5 shrink-0" />
        <div className="text-xs text-indigo-200">
          <strong>Safe Chapter Toggling:</strong> Disabling or hiding a section does not delete any of your projects, skills, or publications. It merely instructs the Next.js portfolio renderer whether to render that section on the landing page.
        </div>
      </div>

      {/* Sections List */}
      <div className="space-y-3">
        {sections.map((sec, idx) => {
          const isEditing = editingId === sec.sectionId;

          return (
            <div
              key={sec.sectionId}
              className={`rounded-xl border transition-all ${
                sec.isEnabled && sec.isVisible
                  ? 'border-zinc-800 bg-zinc-900/90'
                  : 'border-zinc-800/50 bg-zinc-900/40 opacity-75'
              } p-4 sm:p-5`}
            >
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                {/* Left: Reorder Controls & Title */}
                <div className="flex items-start sm:items-center gap-3">
                  <div className="flex flex-col gap-1">
                    <button
                      onClick={() => handleMove(idx, 'up')}
                      disabled={idx === 0}
                      className="p-1 rounded hover:bg-zinc-800 text-zinc-400 hover:text-white disabled:opacity-20"
                      title="Move Up"
                    >
                      <ArrowUp className="h-4 w-4" />
                    </button>
                    <button
                      onClick={() => handleMove(idx, 'down')}
                      disabled={idx === sections.length - 1}
                      className="p-1 rounded hover:bg-zinc-800 text-zinc-400 hover:text-white disabled:opacity-20"
                      title="Move Down"
                    >
                      <ArrowDown className="h-4 w-4" />
                    </button>
                  </div>

                  <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-zinc-800 font-mono text-xs font-bold text-zinc-300">
                    {idx + 1}
                  </span>

                  <div>
                    <div className="flex items-center gap-2">
                      <h3 className="font-semibold text-white text-base">{sec.title}</h3>
                      <span className="font-mono text-xs text-zinc-500">#{sec.sectionId}</span>
                    </div>

                    {!isEditing ? (
                      <p className="text-xs text-zinc-400 mt-0.5">
                        <span className="text-zinc-500 font-medium">Heading:</span> &quot;{sec.heading || 'Default'}&quot;
                        {sec.subtitle && (
                          <span className="ml-2">
                            <span className="text-zinc-500 font-medium">Subtitle:</span> &quot;{sec.subtitle}&quot;
                          </span>
                        )}
                      </p>
                    ) : null}
                  </div>
                </div>

                {/* Right: Actions */}
                <div className="flex items-center gap-2 self-end sm:self-auto">
                  {!isEditing ? (
                    <button
                      onClick={() => startEdit(sec)}
                      className="inline-flex items-center gap-1.5 rounded-lg border border-zinc-700 bg-zinc-800 px-3 py-1.5 text-xs font-medium text-zinc-300 hover:bg-zinc-700 hover:text-white transition-colors"
                    >
                      <Edit2 className="h-3.5 w-3.5" />
                      Edit Headings
                    </button>
                  ) : null}

                  <button
                    onClick={() => handleToggleVisible(sec)}
                    className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-medium transition-colors ${
                      sec.isVisible
                        ? 'border-emerald-500/30 bg-emerald-500/10 text-emerald-400 hover:bg-emerald-500/20'
                        : 'border-zinc-700 bg-zinc-800 text-zinc-400 hover:text-zinc-200'
                    }`}
                    title="Toggle Visibility"
                  >
                    {sec.isVisible ? <Eye className="h-3.5 w-3.5" /> : <EyeOff className="h-3.5 w-3.5" />}
                    {sec.isVisible ? 'Visible' : 'Hidden'}
                  </button>

                  <button
                    onClick={() => handleToggleEnable(sec)}
                    className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-medium transition-colors ${
                      sec.isEnabled
                        ? 'border-indigo-500/30 bg-indigo-500/10 text-indigo-400 hover:bg-indigo-500/20'
                        : 'border-red-500/30 bg-red-500/10 text-red-400 hover:bg-red-500/20'
                    }`}
                  >
                    {sec.isEnabled ? 'Active' : 'Disabled'}
                  </button>
                </div>
              </div>

              {/* Inline Editor Form */}
              {isEditing && (
                <div className="mt-4 pt-4 border-t border-zinc-800 space-y-3">
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                    <div>
                      <label className="block text-[11px] font-medium text-zinc-400 mb-1">Navbar Title</label>
                      <input
                        type="text"
                        value={editForm.title}
                        onChange={(e) => setEditForm({ ...editForm, title: e.target.value })}
                        className="w-full rounded-lg border border-zinc-700 bg-zinc-800 px-3 py-1.5 text-xs text-white"
                      />
                    </div>
                    <div>
                      <label className="block text-[11px] font-medium text-zinc-400 mb-1">Comic Display Heading</label>
                      <input
                        type="text"
                        value={editForm.heading}
                        onChange={(e) => setEditForm({ ...editForm, heading: e.target.value })}
                        className="w-full rounded-lg border border-zinc-700 bg-zinc-800 px-3 py-1.5 text-xs text-white"
                      />
                    </div>
                    <div>
                      <label className="block text-[11px] font-medium text-zinc-400 mb-1">Section Subtitle</label>
                      <input
                        type="text"
                        value={editForm.subtitle}
                        onChange={(e) => setEditForm({ ...editForm, subtitle: e.target.value })}
                        className="w-full rounded-lg border border-zinc-700 bg-zinc-800 px-3 py-1.5 text-xs text-white"
                      />
                    </div>
                  </div>

                  <div className="flex justify-end gap-2 pt-2">
                    <button
                      onClick={() => setEditingId(null)}
                      className="inline-flex items-center gap-1 rounded-lg border border-zinc-700 bg-zinc-800 px-3 py-1 text-xs text-zinc-400 hover:text-white"
                    >
                      <X className="h-3.5 w-3.5" />
                      Cancel
                    </button>
                    <button
                      onClick={() => saveEdit(sec.sectionId)}
                      className="inline-flex items-center gap-1 rounded-lg bg-indigo-600 px-3 py-1 text-xs font-semibold text-white hover:bg-indigo-500"
                    >
                      <Check className="h-3.5 w-3.5" />
                      Save Headings
                    </button>
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}

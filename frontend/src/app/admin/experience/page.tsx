'use client';

import React, { useEffect, useState } from 'react';
import { Plus, Pencil, Trash2, Eye, EyeOff, Briefcase, Calendar, MapPin } from 'lucide-react';
import { adminApi } from '@/lib/adminApi';
import { useToast } from '@/components/admin/AdminToast';
import { AdminConfirmDialog } from '@/components/admin/AdminConfirmDialog';
import { ImageUploadField } from '@/components/admin/ImageUploadField';

export default function AdminExperiencePage() {
  const [experience, setExperience] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingExp, setEditingExp] = useState<any>(null);
  const [deleteId, setDeleteId] = useState<string | null>(null);
  const { toast } = useToast();

  const emptyExp = {
    company: '',
    role: '',
    location: 'Bangalore, India',
    period: '2023 — Present',
    summary: '',
    achievements: '',
    technologies: '',
    imageUrl: '',
    isCurrent: false,
    isVisible: true,
  };
  const [formState, setFormState] = useState<any>(emptyExp);

  const fetchExperience = async () => {
    setLoading(true);
    try {
      const data = await adminApi.getExperience();
      setExperience(data || []);
    } catch (e) {
      toast('Failed to load experience records', 'error');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchExperience();
  }, []);

  const openCreateModal = () => {
    setEditingExp(null);
    setFormState(emptyExp);
    setIsModalOpen(true);
  };

  const openEditModal = (exp: any) => {
    setEditingExp(exp);
    setFormState({
      ...exp,
      achievements: Array.isArray(exp.achievements) ? exp.achievements.join('\n') : '',
      technologies: Array.isArray(exp.technologies) ? exp.technologies.join(', ') : '',
    });
    setIsModalOpen(true);
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const payload = {
        ...formState,
        achievements: formState.achievements
          ? formState.achievements.split('\n').map((a: string) => a.trim()).filter(Boolean)
          : [],
        technologies: formState.technologies
          ? formState.technologies.split(',').map((t: string) => t.trim()).filter(Boolean)
          : [],
      };

      if (editingExp) {
        await adminApi.updateExperience(editingExp._id, payload);
        toast('Experience milestone updated', 'success');
      } else {
        await adminApi.createExperience(payload);
        toast('New experience milestone added', 'success');
      }

      setIsModalOpen(false);
      fetchExperience();
    } catch (e) {
      toast('Failed to save experience record', 'error');
    }
  };

  const handleDelete = async () => {
    if (!deleteId) return;
    try {
      await adminApi.deleteExperience(deleteId);
      toast('Record removed', 'success');
      setDeleteId(null);
      fetchExperience();
    } catch (e) {
      toast('Failed to delete record', 'error');
    }
  };

  const handleToggleVisibility = async (id: string) => {
    try {
      await adminApi.toggleExperienceVisibility(id);
      fetchExperience();
    } catch (e) {
      toast('Failed to toggle visibility', 'error');
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-zinc-800">
        <div>
          <h1 className="text-xl font-bold text-zinc-100 tracking-tight">Story Arc & Experience</h1>
          <p className="text-xs text-zinc-400 mt-1">
            Maintain your chronological career trajectory, roles, and engineering deliverables.
          </p>
        </div>

        <button
          onClick={openCreateModal}
          className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-medium text-white bg-indigo-600 hover:bg-indigo-500 rounded-lg transition-colors shadow-lg shadow-indigo-600/20"
        >
          <Plus className="w-3.5 h-3.5" />
          <span>New Experience</span>
        </button>
      </div>

      <div className="space-y-4">
        {loading ? (
          <div className="py-12 text-center text-xs text-zinc-500">Loading experience...</div>
        ) : experience.length === 0 ? (
          <div className="py-12 text-center text-xs text-zinc-500">
            No experience records found.
          </div>
        ) : (
          experience.map((exp) => (
            <div
              key={exp._id}
              className="p-5 bg-zinc-900 border border-zinc-800 rounded-xl hover:border-zinc-700 transition-colors flex flex-col md:flex-row md:items-start justify-between gap-4"
            >
              <div className="space-y-2 flex-1">
                <div className="flex flex-wrap items-center gap-2">
                  {exp.imageUrl && (
                    <img
                      src={exp.imageUrl}
                      alt={exp.company}
                      className="w-8 h-8 rounded-lg object-cover border border-zinc-800 shrink-0"
                    />
                  )}
                  <h3 className="text-base font-semibold text-zinc-100">{exp.role}</h3>
                  <span className="text-xs font-mono font-bold text-indigo-400">
                    @ {exp.company}
                  </span>
                  {exp.isCurrent && (
                    <span className="text-[10px] px-1.5 py-0.5 rounded bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 font-mono">
                      CURRENT
                    </span>
                  )}
                </div>

                <div className="flex flex-wrap items-center gap-3 text-xs text-zinc-500 font-mono">
                  <span className="flex items-center gap-1">
                    <Calendar className="w-3.5 h-3.5" /> {exp.period}
                  </span>
                  <span className="flex items-center gap-1">
                    <MapPin className="w-3.5 h-3.5" /> {exp.location}
                  </span>
                </div>

                <p className="text-xs text-zinc-400 leading-relaxed pt-1">{exp.summary}</p>

                {Array.isArray(exp.achievements) && exp.achievements.length > 0 && (
                  <ul className="list-disc list-inside text-xs text-zinc-400 space-y-0.5 pt-1">
                    {exp.achievements.map((ach: string, i: number) => (
                      <li key={i} className="line-clamp-1">{ach}</li>
                    ))}
                  </ul>
                )}
              </div>

              <div className="flex items-center gap-2 shrink-0 self-end md:self-start">
                <button
                  onClick={() => handleToggleVisibility(exp._id)}
                  className={`p-1.5 rounded-lg border transition-colors ${
                    exp.isVisible
                      ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-400'
                      : 'bg-zinc-800 border-zinc-700 text-zinc-500 hover:text-white'
                  }`}
                  title={exp.isVisible ? 'Visible' : 'Hidden'}
                >
                  {exp.isVisible ? <Eye className="w-3.5 h-3.5" /> : <EyeOff className="w-3.5 h-3.5" />}
                </button>
                <button
                  onClick={() => openEditModal(exp)}
                  className="p-1.5 bg-zinc-800 hover:bg-zinc-700 text-zinc-300 rounded-lg border border-zinc-700"
                  title="Edit"
                >
                  <Pencil className="w-3.5 h-3.5" />
                </button>
                <button
                  onClick={() => setDeleteId(exp._id)}
                  className="p-1.5 bg-rose-500/10 hover:bg-rose-500/20 text-rose-400 rounded-lg border border-rose-500/30"
                  title="Delete"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          ))
        )}
      </div>

      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm overflow-y-auto">
          <div className="bg-zinc-900 border border-zinc-800 rounded-2xl max-w-xl w-full p-6 shadow-2xl space-y-4 my-8">
            <h3 className="text-base font-semibold text-zinc-100">
              {editingExp ? 'Edit Experience' : 'Add Experience'}
            </h3>

            <form onSubmit={handleSave} className="space-y-4 text-xs">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-zinc-400 mb-1">Company *</label>
                  <input
                    type="text"
                    required
                    value={formState.company}
                    onChange={(e) => setFormState({ ...formState, company: e.target.value })}
                    className="w-full px-3 py-2 bg-zinc-950 border border-zinc-800 rounded-lg text-zinc-100 focus:outline-none focus:border-indigo-500"
                  />
                </div>
                <div>
                  <label className="block text-zinc-400 mb-1">Role Title *</label>
                  <input
                    type="text"
                    required
                    value={formState.role}
                    onChange={(e) => setFormState({ ...formState, role: e.target.value })}
                    className="w-full px-3 py-2 bg-zinc-950 border border-zinc-800 rounded-lg text-zinc-100 focus:outline-none focus:border-indigo-500"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-zinc-400 mb-1">Period (e.g. 2023 — Present)</label>
                  <input
                    type="text"
                    required
                    value={formState.period}
                    onChange={(e) => setFormState({ ...formState, period: e.target.value })}
                    className="w-full px-3 py-2 bg-zinc-950 border border-zinc-800 rounded-lg text-zinc-100 focus:outline-none focus:border-indigo-500"
                  />
                </div>
                <div>
                  <label className="block text-zinc-400 mb-1">Location</label>
                  <input
                    type="text"
                    value={formState.location}
                    onChange={(e) => setFormState({ ...formState, location: e.target.value })}
                    className="w-full px-3 py-2 bg-zinc-950 border border-zinc-800 rounded-lg text-zinc-100 focus:outline-none focus:border-indigo-500"
                  />
                </div>
              </div>

              <div>
                <label className="block text-zinc-400 mb-1">Summary *</label>
                <textarea
                  required
                  rows={2}
                  value={formState.summary}
                  onChange={(e) => setFormState({ ...formState, summary: e.target.value })}
                  className="w-full px-3 py-2 bg-zinc-950 border border-zinc-800 rounded-lg text-zinc-100 focus:outline-none focus:border-indigo-500 resize-none"
                />
              </div>

              <div>
                <label className="block text-zinc-400 mb-1">
                  Key Deliverables & Achievements (one per line)
                </label>
                <textarea
                  rows={3}
                  value={formState.achievements}
                  onChange={(e) => setFormState({ ...formState, achievements: e.target.value })}
                  className="w-full px-3 py-2 bg-zinc-950 border border-zinc-800 rounded-lg text-zinc-100 focus:outline-none focus:border-indigo-500 resize-none"
                />
              </div>

              <div>
                <label className="block text-zinc-400 mb-1">
                  Technologies (comma separated)
                </label>
                <input
                  type="text"
                  value={formState.technologies}
                  onChange={(e) => setFormState({ ...formState, technologies: e.target.value })}
                  placeholder="Next.js, TypeScript, Docker, Tailwind"
                  className="w-full px-3 py-2 bg-zinc-950 border border-zinc-800 rounded-lg text-zinc-100 focus:outline-none focus:border-indigo-500"
                />
              </div>

              <ImageUploadField
                label="Company Logo / Visual (Optional)"
                value={formState.imageUrl || ''}
                onChange={(url) => setFormState({ ...formState, imageUrl: url })}
                folder="experience"
                aspectClass="aspect-video max-w-xs"
                objectFit="contain"
                helperText="Optional company logo or milestone visual"
              />

              <div className="flex items-center gap-6 pt-1">
                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={formState.isCurrent}
                    onChange={(e) => setFormState({ ...formState, isCurrent: e.target.checked })}
                    className="rounded bg-zinc-950 border-zinc-800 text-indigo-600 focus:ring-0"
                  />
                  <span className="text-zinc-300">Currently working here</span>
                </label>
                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={formState.isVisible}
                    onChange={(e) => setFormState({ ...formState, isVisible: e.target.checked })}
                    className="rounded bg-zinc-950 border-zinc-800 text-indigo-600 focus:ring-0"
                  />
                  <span className="text-zinc-300">Visible on public portfolio</span>
                </label>
              </div>

              <div className="flex items-center justify-end gap-3 pt-3 border-t border-zinc-800">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="px-4 py-2 text-zinc-400 hover:text-white bg-zinc-800 rounded-lg"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 text-white bg-indigo-600 hover:bg-indigo-500 rounded-lg"
                >
                  {editingExp ? 'Save Changes' : 'Create Record'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      <AdminConfirmDialog
        isOpen={Boolean(deleteId)}
        title="Delete Experience Milestone?"
        message="Are you sure you want to permanently delete this career record?"
        onConfirm={handleDelete}
        onCancel={() => setDeleteId(null)}
      />
    </div>
  );
}

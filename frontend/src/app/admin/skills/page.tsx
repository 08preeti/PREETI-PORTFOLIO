'use client';

import React, { useEffect, useState } from 'react';
import { Plus, Pencil, Trash2, Eye, EyeOff, Wrench } from 'lucide-react';
import { adminApi } from '@/lib/adminApi';
import { useToast } from '@/components/admin/AdminToast';
import { AdminConfirmDialog } from '@/components/admin/AdminConfirmDialog';

const CATEGORIES = ['frontend', 'backend', 'database', 'tools', 'other'];

export default function AdminSkillsPage() {
  const [skills, setSkills] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('frontend');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingSkill, setEditingSkill] = useState<any>(null);
  const [deleteId, setDeleteId] = useState<string | null>(null);
  const { toast } = useToast();

  const emptySkill = {
    name: '',
    category: 'frontend',
    level: 85,
    note: '',
    isVisible: true,
  };
  const [formState, setFormState] = useState<any>(emptySkill);

  const fetchSkills = async () => {
    setLoading(true);
    try {
      const data = await adminApi.getSkills();
      setSkills(data || []);
    } catch (e) {
      toast('Failed to load skills list', 'error');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchSkills();
  }, []);

  const openCreateModal = () => {
    setEditingSkill(null);
    setFormState({ ...emptySkill, category: activeTab });
    setIsModalOpen(true);
  };

  const openEditModal = (skill: any) => {
    setEditingSkill(skill);
    setFormState({ ...skill });
    setIsModalOpen(true);
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      if (editingSkill) {
        await adminApi.updateSkill(editingSkill._id, formState);
        toast('Skill updated successfully', 'success');
      } else {
        await adminApi.createSkill(formState);
        toast('New skill registered', 'success');
      }
      setIsModalOpen(false);
      fetchSkills();
    } catch (e) {
      toast('Failed to save skill', 'error');
    }
  };

  const handleDelete = async () => {
    if (!deleteId) return;
    try {
      await adminApi.deleteSkill(deleteId);
      toast('Skill removed', 'success');
      setDeleteId(null);
      fetchSkills();
    } catch (e) {
      toast('Failed to delete skill', 'error');
    }
  };

  const handleToggleVisibility = async (id: string) => {
    try {
      await adminApi.toggleSkillVisibility(id);
      fetchSkills();
    } catch (e) {
      toast('Failed to toggle visibility', 'error');
    }
  };

  const filteredSkills = skills.filter((s) => s.category === activeTab);

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-zinc-800">
        <div>
          <h1 className="text-xl font-bold text-zinc-100 tracking-tight">Power Grid & Skills</h1>
          <p className="text-xs text-zinc-400 mt-1">
            Configure technical proficiencies, competency categories, and contextual notes.
          </p>
        </div>

        <button
          onClick={openCreateModal}
          className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-medium text-white bg-indigo-600 hover:bg-indigo-500 rounded-lg transition-colors shadow-lg shadow-indigo-600/20"
        >
          <Plus className="w-3.5 h-3.5" />
          <span>New Skill</span>
        </button>
      </div>

      {/* Category Tabs */}
      <div className="flex flex-wrap items-center gap-2 border-b border-zinc-800 pb-3">
        {CATEGORIES.map((cat) => (
          <button
            key={cat}
            onClick={() => setActiveTab(cat)}
            className={`px-3.5 py-1.5 text-xs font-mono uppercase rounded-lg transition-colors ${
              activeTab === cat
                ? 'bg-indigo-600 text-white font-bold'
                : 'text-zinc-400 hover:text-zinc-200 bg-zinc-900'
            }`}
          >
            {cat} ({skills.filter((s) => s.category === cat).length})
          </button>
        ))}
      </div>

      {/* Skills Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {loading ? (
          <div className="col-span-2 py-12 text-center text-xs text-zinc-500">Loading skills...</div>
        ) : filteredSkills.length === 0 ? (
          <div className="col-span-2 py-12 text-center text-xs text-zinc-500">
            No skills found in this category. Click &quot;New Skill&quot; to add one.
          </div>
        ) : (
          filteredSkills.map((skill) => (
            <div
              key={skill._id}
              className="p-4 bg-zinc-900 border border-zinc-800 rounded-xl hover:border-zinc-700 transition-colors flex items-center justify-between gap-4"
            >
              <div className="space-y-1 flex-1 min-w-0">
                <div className="flex items-center justify-between">
                  <h3 className="text-sm font-semibold text-zinc-200 truncate">{skill.name}</h3>
                  <span className="text-xs font-mono text-indigo-400 font-bold">{skill.level}%</span>
                </div>

                <div className="w-full h-1.5 bg-zinc-800 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-indigo-500 rounded-full"
                    style={{ width: `${skill.level}%` }}
                  />
                </div>

                {skill.note && (
                  <p className="text-[11px] font-mono text-zinc-500 truncate mt-1">
                    &gt; {skill.note}
                  </p>
                )}
              </div>

              <div className="flex items-center gap-1.5 shrink-0 pl-2">
                <button
                  onClick={() => handleToggleVisibility(skill._id)}
                  className={`p-1.5 rounded-lg border transition-colors ${
                    skill.isVisible
                      ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-400'
                      : 'bg-zinc-800 border-zinc-700 text-zinc-500 hover:text-white'
                  }`}
                  title={skill.isVisible ? 'Visible' : 'Hidden'}
                >
                  {skill.isVisible ? <Eye className="w-3.5 h-3.5" /> : <EyeOff className="w-3.5 h-3.5" />}
                </button>
                <button
                  onClick={() => openEditModal(skill)}
                  className="p-1.5 bg-zinc-800 hover:bg-zinc-700 text-zinc-300 rounded-lg border border-zinc-700"
                  title="Edit"
                >
                  <Pencil className="w-3.5 h-3.5" />
                </button>
                <button
                  onClick={() => setDeleteId(skill._id)}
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

      {/* Modal Form */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
          <div className="bg-zinc-900 border border-zinc-800 rounded-2xl max-w-md w-full p-6 shadow-2xl space-y-4">
            <h3 className="text-base font-semibold text-zinc-100">
              {editingSkill ? 'Edit Skill' : 'Add New Skill'}
            </h3>

            <form onSubmit={handleSave} className="space-y-4 text-xs">
              <div>
                <label className="block text-zinc-400 mb-1">Skill Name *</label>
                <input
                  type="text"
                  required
                  value={formState.name}
                  onChange={(e) => setFormState({ ...formState, name: e.target.value })}
                  placeholder="e.g. Next.js 14"
                  className="w-full px-3 py-2 bg-zinc-950 border border-zinc-800 rounded-lg text-zinc-100 focus:outline-none focus:border-indigo-500"
                />
              </div>

              <div>
                <label className="block text-zinc-400 mb-1">Category</label>
                <select
                  value={formState.category}
                  onChange={(e) => setFormState({ ...formState, category: e.target.value })}
                  className="w-full px-3 py-2 bg-zinc-950 border border-zinc-800 rounded-lg text-zinc-100 focus:outline-none focus:border-indigo-500"
                >
                  {CATEGORIES.map((cat) => (
                    <option key={cat} value={cat}>
                      {cat.toUpperCase()}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <div className="flex items-center justify-between mb-1">
                  <label className="text-zinc-400">Proficiency Level</label>
                  <span className="font-mono text-indigo-400 font-bold">{formState.level}%</span>
                </div>
                <input
                  type="range"
                  min="0"
                  max="100"
                  value={formState.level}
                  onChange={(e) => setFormState({ ...formState, level: Number(e.target.value) })}
                  className="w-full accent-indigo-500 cursor-pointer"
                />
              </div>

              <div>
                <label className="block text-zinc-400 mb-1">Context / Annotation Note</label>
                <input
                  type="text"
                  value={formState.note}
                  onChange={(e) => setFormState({ ...formState, note: e.target.value })}
                  placeholder="e.g. Server Components, SSR, ISR"
                  className="w-full px-3 py-2 bg-zinc-950 border border-zinc-800 rounded-lg text-zinc-100 focus:outline-none focus:border-indigo-500"
                />
              </div>

              <div className="flex items-center gap-2 pt-1">
                <input
                  type="checkbox"
                  id="skillVis"
                  checked={formState.isVisible}
                  onChange={(e) => setFormState({ ...formState, isVisible: e.target.checked })}
                  className="rounded bg-zinc-950 border-zinc-800 text-indigo-600 focus:ring-0"
                />
                <label htmlFor="skillVis" className="text-zinc-300 cursor-pointer">
                  Visible on public portfolio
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
                  {editingSkill ? 'Save Changes' : 'Create Skill'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      <AdminConfirmDialog
        isOpen={Boolean(deleteId)}
        title="Delete Skill?"
        message="Are you sure you want to delete this technical skill from your portfolio?"
        onConfirm={handleDelete}
        onCancel={() => setDeleteId(null)}
      />
    </div>
  );
}

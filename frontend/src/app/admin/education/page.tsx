'use client';

import React, { useEffect, useState } from 'react';
import { Plus, Pencil, Trash2, Eye, EyeOff, GraduationCap } from 'lucide-react';
import { adminApi } from '@/lib/adminApi';
import { useToast } from '@/components/admin/AdminToast';
import { AdminConfirmDialog } from '@/components/admin/AdminConfirmDialog';
import { ImageUploadField } from '@/components/admin/ImageUploadField';

export default function AdminEducationPage() {
  const [education, setEducation] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingEdu, setEditingEdu] = useState<any>(null);
  const [deleteId, setDeleteId] = useState<string | null>(null);
  const { toast } = useToast();

  const emptyEdu = {
    institution: '',
    degree: '',
    fieldOfStudy: '',
    startDate: '2017',
    endDate: '2021',
    grade: 'First Class with Distinction',
    description: '',
    highlights: '',
    imageUrl: '',
    isVisible: true,
  };
  const [formState, setFormState] = useState<any>(emptyEdu);

  const fetchEducation = async () => {
    setLoading(true);
    try {
      const data = await adminApi.getEducation();
      setEducation(data || []);
    } catch (e) {
      toast('Failed to load education entries', 'error');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchEducation();
  }, []);

  const openCreateModal = () => {
    setEditingEdu(null);
    setFormState(emptyEdu);
    setIsModalOpen(true);
  };

  const openEditModal = (edu: any) => {
    setEditingEdu(edu);
    setFormState({
      ...edu,
      highlights: Array.isArray(edu.highlights) ? edu.highlights.join('\n') : '',
    });
    setIsModalOpen(true);
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const payload = {
        ...formState,
        highlights: formState.highlights
          ? formState.highlights.split('\n').map((h: string) => h.trim()).filter(Boolean)
          : [],
      };

      if (editingEdu) {
        await adminApi.updateEducation(editingEdu._id, payload);
        toast('Education record updated', 'success');
      } else {
        await adminApi.createEducation(payload);
        toast('New education record added', 'success');
      }

      setIsModalOpen(false);
      fetchEducation();
    } catch (e) {
      toast('Failed to save education record', 'error');
    }
  };

  const handleDelete = async () => {
    if (!deleteId) return;
    try {
      await adminApi.deleteEducation(deleteId);
      toast('Record removed', 'success');
      setDeleteId(null);
      fetchEducation();
    } catch (e) {
      toast('Failed to delete education record', 'error');
    }
  };

  const handleToggleVisibility = async (id: string) => {
    try {
      await adminApi.toggleEducationVisibility(id);
      fetchEducation();
    } catch (e) {
      toast('Failed to toggle visibility', 'error');
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-zinc-800">
        <div>
          <h1 className="text-xl font-bold text-zinc-100 tracking-tight">Academic Education</h1>
          <p className="text-xs text-zinc-400 mt-1">
            Manage university degrees, honors, and computer science foundations.
          </p>
        </div>

        <button
          onClick={openCreateModal}
          className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-medium text-white bg-indigo-600 hover:bg-indigo-500 rounded-lg transition-colors shadow-lg shadow-indigo-600/20"
        >
          <Plus className="w-3.5 h-3.5" />
          <span>New Education</span>
        </button>
      </div>

      <div className="space-y-4">
        {loading ? (
          <div className="py-12 text-center text-xs text-zinc-500">Loading education...</div>
        ) : education.length === 0 ? (
          <div className="py-12 text-center text-xs text-zinc-500">
            No education records added yet.
          </div>
        ) : (
          education.map((edu) => (
            <div
              key={edu._id}
              className="p-5 bg-zinc-900 border border-zinc-800 rounded-xl hover:border-zinc-700 transition-colors flex flex-col md:flex-row md:items-start justify-between gap-4"
            >
              <div className="space-y-1.5 flex-1">
                <div className="flex items-center gap-2">
                  {edu.imageUrl && (
                    <img
                      src={edu.imageUrl}
                      alt={edu.institution}
                      className="w-8 h-8 rounded-lg object-cover border border-zinc-800 shrink-0"
                    />
                  )}
                  <h3 className="text-base font-semibold text-zinc-100">{edu.degree}</h3>
                  <span className="text-xs font-mono text-indigo-400">
                    in {edu.fieldOfStudy}
                  </span>
                </div>

                <div className="text-xs font-mono text-zinc-400">
                  {edu.institution} &bull; {edu.startDate} — {edu.endDate}
                </div>

                {edu.grade && (
                  <div className="text-xs font-mono text-emerald-400">
                    Grade: {edu.grade}
                  </div>
                )}

                {edu.description && (
                  <p className="text-xs text-zinc-400 leading-relaxed pt-1">
                    {edu.description}
                  </p>
                )}
              </div>

              <div className="flex items-center gap-2 shrink-0 self-end md:self-start">
                <button
                  onClick={() => handleToggleVisibility(edu._id)}
                  className={`p-1.5 rounded-lg border transition-colors ${
                    edu.isVisible
                      ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-400'
                      : 'bg-zinc-800 border-zinc-700 text-zinc-500 hover:text-white'
                  }`}
                  title={edu.isVisible ? 'Visible' : 'Hidden'}
                >
                  {edu.isVisible ? <Eye className="w-3.5 h-3.5" /> : <EyeOff className="w-3.5 h-3.5" />}
                </button>
                <button
                  onClick={() => openEditModal(edu)}
                  className="p-1.5 bg-zinc-800 hover:bg-zinc-700 text-zinc-300 rounded-lg border border-zinc-700"
                  title="Edit"
                >
                  <Pencil className="w-3.5 h-3.5" />
                </button>
                <button
                  onClick={() => setDeleteId(edu._id)}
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
          <div className="bg-zinc-900 border border-zinc-800 rounded-2xl max-w-lg w-full p-6 shadow-2xl space-y-4 my-8">
            <h3 className="text-base font-semibold text-zinc-100">
              {editingEdu ? 'Edit Education' : 'Add Education'}
            </h3>

            <form onSubmit={handleSave} className="space-y-4 text-xs">
              <div>
                <label className="block text-zinc-400 mb-1">Institution *</label>
                <input
                  type="text"
                  required
                  value={formState.institution}
                  onChange={(e) => setFormState({ ...formState, institution: e.target.value })}
                  placeholder="e.g. Visvesvaraya Technological University (VTU)"
                  className="w-full px-3 py-2 bg-zinc-950 border border-zinc-800 rounded-lg text-zinc-100 focus:outline-none focus:border-indigo-500"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-zinc-400 mb-1">Degree *</label>
                  <input
                    type="text"
                    required
                    value={formState.degree}
                    onChange={(e) => setFormState({ ...formState, degree: e.target.value })}
                    placeholder="Bachelor of Engineering"
                    className="w-full px-3 py-2 bg-zinc-950 border border-zinc-800 rounded-lg text-zinc-100 focus:outline-none focus:border-indigo-500"
                  />
                </div>
                <div>
                  <label className="block text-zinc-400 mb-1">Field of Study *</label>
                  <input
                    type="text"
                    required
                    value={formState.fieldOfStudy}
                    onChange={(e) => setFormState({ ...formState, fieldOfStudy: e.target.value })}
                    placeholder="Computer Science & Engineering"
                    className="w-full px-3 py-2 bg-zinc-950 border border-zinc-800 rounded-lg text-zinc-100 focus:outline-none focus:border-indigo-500"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div>
                  <label className="block text-zinc-400 mb-1">Start Year</label>
                  <input
                    type="text"
                    value={formState.startDate}
                    onChange={(e) => setFormState({ ...formState, startDate: e.target.value })}
                    className="w-full px-3 py-2 bg-zinc-950 border border-zinc-800 rounded-lg text-zinc-100 focus:outline-none focus:border-indigo-500"
                  />
                </div>
                <div>
                  <label className="block text-zinc-400 mb-1">End Year</label>
                  <input
                    type="text"
                    value={formState.endDate}
                    onChange={(e) => setFormState({ ...formState, endDate: e.target.value })}
                    className="w-full px-3 py-2 bg-zinc-950 border border-zinc-800 rounded-lg text-zinc-100 focus:outline-none focus:border-indigo-500"
                  />
                </div>
                <div>
                  <label className="block text-zinc-400 mb-1">Grade / Distinction</label>
                  <input
                    type="text"
                    value={formState.grade}
                    onChange={(e) => setFormState({ ...formState, grade: e.target.value })}
                    className="w-full px-3 py-2 bg-zinc-950 border border-zinc-800 rounded-lg text-zinc-100 focus:outline-none focus:border-indigo-500"
                  />
                </div>
              </div>

              <div>
                <label className="block text-zinc-400 mb-1">Description</label>
                <textarea
                  rows={2}
                  value={formState.description}
                  onChange={(e) => setFormState({ ...formState, description: e.target.value })}
                  className="w-full px-3 py-2 bg-zinc-950 border border-zinc-800 rounded-lg text-zinc-100 focus:outline-none focus:border-indigo-500 resize-none"
                />
              </div>

              <ImageUploadField
                label="Institution Logo / Badge (Optional)"
                value={formState.imageUrl || ''}
                onChange={(url) => setFormState({ ...formState, imageUrl: url })}
                folder="education"
                aspectClass="aspect-video max-w-xs"
                objectFit="contain"
                helperText="Optional university crest or campus badge"
              />

              <div className="flex items-center gap-2 pt-1">
                <input
                  type="checkbox"
                  id="eduVis"
                  checked={formState.isVisible}
                  onChange={(e) => setFormState({ ...formState, isVisible: e.target.checked })}
                  className="rounded bg-zinc-950 border-zinc-800 text-indigo-600 focus:ring-0"
                />
                <label htmlFor="eduVis" className="text-zinc-300 cursor-pointer">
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
                  {editingEdu ? 'Save Changes' : 'Create Record'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      <AdminConfirmDialog
        isOpen={Boolean(deleteId)}
        title="Delete Education Record?"
        message="Are you sure you want to permanently delete this academic credential?"
        onConfirm={handleDelete}
        onCancel={() => setDeleteId(null)}
      />
    </div>
  );
}

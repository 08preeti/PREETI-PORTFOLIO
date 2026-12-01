'use client';

import React, { useEffect, useState } from 'react';
import { Plus, Pencil, Trash2, Eye, EyeOff, BookOpen, ExternalLink } from 'lucide-react';
import { adminApi } from '@/lib/adminApi';
import { useToast } from '@/components/admin/AdminToast';
import { AdminConfirmDialog } from '@/components/admin/AdminConfirmDialog';
import { ImageUploadField } from '@/components/admin/ImageUploadField';

export default function AdminPublicationsPage() {
  const [publications, setPublications] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingPub, setEditingPub] = useState<any>(null);
  const [deleteId, setDeleteId] = useState<string | null>(null);
  const { toast } = useToast();

  const emptyPub = {
    title: '',
    venue: '',
    year: '2024',
    abstract: '',
    authors: 'Preeti Chikkali',
    url: '',
    doi: '',
    tags: '',
    imageUrl: '',
    isVisible: true,
  };
  const [formState, setFormState] = useState<any>(emptyPub);

  const fetchPublications = async () => {
    setLoading(true);
    try {
      const data = await adminApi.getPublications();
      setPublications(data || []);
    } catch (e) {
      toast('Failed to load publications', 'error');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchPublications();
  }, []);

  const openCreateModal = () => {
    setEditingPub(null);
    setFormState(emptyPub);
    setIsModalOpen(true);
  };

  const openEditModal = (pub: any) => {
    setEditingPub(pub);
    setFormState({
      ...pub,
      authors: Array.isArray(pub.authors) ? pub.authors.join(', ') : '',
      tags: Array.isArray(pub.tags) ? pub.tags.join(', ') : '',
    });
    setIsModalOpen(true);
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const payload = {
        ...formState,
        authors: formState.authors
          ? formState.authors.split(',').map((a: string) => a.trim()).filter(Boolean)
          : ['Preeti Chikkali'],
        tags: formState.tags
          ? formState.tags.split(',').map((t: string) => t.trim()).filter(Boolean)
          : [],
      };

      if (editingPub) {
        await adminApi.updatePublication(editingPub._id, payload);
        toast('Publication updated', 'success');
      } else {
        await adminApi.createPublication(payload);
        toast('New publication added', 'success');
      }

      setIsModalOpen(false);
      fetchPublications();
    } catch (e) {
      toast('Failed to save publication', 'error');
    }
  };

  const handleDelete = async () => {
    if (!deleteId) return;
    try {
      await adminApi.deletePublication(deleteId);
      toast('Publication deleted', 'success');
      setDeleteId(null);
      fetchPublications();
    } catch (e) {
      toast('Failed to delete publication', 'error');
    }
  };

  const handleToggleVisibility = async (id: string) => {
    try {
      await adminApi.togglePublicationVisibility(id);
      fetchPublications();
    } catch (e) {
      toast('Failed to toggle visibility', 'error');
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-zinc-800">
        <div>
          <h1 className="text-xl font-bold text-zinc-100 tracking-tight">Research Chronicles</h1>
          <p className="text-xs text-zinc-400 mt-1">
            Publish academic papers, conference publications, and technical whitepapers.
          </p>
        </div>

        <button
          onClick={openCreateModal}
          className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-medium text-white bg-indigo-600 hover:bg-indigo-500 rounded-lg transition-colors shadow-lg shadow-indigo-600/20"
        >
          <Plus className="w-3.5 h-3.5" />
          <span>New Publication</span>
        </button>
      </div>

      <div className="space-y-4">
        {loading ? (
          <div className="py-12 text-center text-xs text-zinc-500">Loading publications...</div>
        ) : publications.length === 0 ? (
          <div className="py-12 text-center text-xs text-zinc-500">
            No research papers published yet.
          </div>
        ) : (
          publications.map((pub) => (
            <div
              key={pub._id}
              className="p-5 bg-zinc-900 border border-zinc-800 rounded-xl hover:border-zinc-700 transition-colors flex flex-col md:flex-row md:items-start justify-between gap-4"
            >
              <div className="space-y-2 flex-1">
                <div className="flex items-center gap-2">
                  {pub.imageUrl && (
                    <img
                      src={pub.imageUrl}
                      alt={pub.title}
                      className="w-10 h-8 rounded-md object-cover border border-zinc-800 shrink-0"
                    />
                  )}
                  <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-zinc-800 text-indigo-400 font-bold">
                    {pub.year}
                  </span>
                  <span className="text-xs font-mono font-bold text-zinc-400">
                    {pub.venue}
                  </span>
                </div>

                <h3 className="text-base font-semibold text-zinc-100">{pub.title}</h3>

                <p className="text-xs text-zinc-400 leading-relaxed">{pub.abstract}</p>

                {Array.isArray(pub.tags) && pub.tags.length > 0 && (
                  <div className="flex flex-wrap gap-1.5 pt-1">
                    {pub.tags.map((t: string, i: number) => (
                      <span
                        key={i}
                        className="text-[10px] font-mono px-2 py-0.5 rounded bg-zinc-950 border border-zinc-800 text-zinc-400"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                )}
              </div>

              <div className="flex items-center gap-2 shrink-0 self-end md:self-start">
                <button
                  onClick={() => handleToggleVisibility(pub._id)}
                  className={`p-1.5 rounded-lg border transition-colors ${
                    pub.isVisible
                      ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-400'
                      : 'bg-zinc-800 border-zinc-700 text-zinc-500 hover:text-white'
                  }`}
                  title={pub.isVisible ? 'Visible' : 'Hidden'}
                >
                  {pub.isVisible ? <Eye className="w-3.5 h-3.5" /> : <EyeOff className="w-3.5 h-3.5" />}
                </button>
                <button
                  onClick={() => openEditModal(pub)}
                  className="p-1.5 bg-zinc-800 hover:bg-zinc-700 text-zinc-300 rounded-lg border border-zinc-700"
                  title="Edit"
                >
                  <Pencil className="w-3.5 h-3.5" />
                </button>
                <button
                  onClick={() => setDeleteId(pub._id)}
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
              {editingPub ? 'Edit Publication' : 'Add Publication'}
            </h3>

            <form onSubmit={handleSave} className="space-y-4 text-xs">
              <div>
                <label className="block text-zinc-400 mb-1">Paper Title *</label>
                <input
                  type="text"
                  required
                  value={formState.title}
                  onChange={(e) => setFormState({ ...formState, title: e.target.value })}
                  className="w-full px-3 py-2 bg-zinc-950 border border-zinc-800 rounded-lg text-zinc-100 focus:outline-none focus:border-indigo-500"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-zinc-400 mb-1">Conference / Journal *</label>
                  <input
                    type="text"
                    required
                    value={formState.venue}
                    onChange={(e) => setFormState({ ...formState, venue: e.target.value })}
                    placeholder="Journal of Web Engineering"
                    className="w-full px-3 py-2 bg-zinc-950 border border-zinc-800 rounded-lg text-zinc-100 focus:outline-none focus:border-indigo-500"
                  />
                </div>
                <div>
                  <label className="block text-zinc-400 mb-1">Year</label>
                  <input
                    type="text"
                    value={formState.year}
                    onChange={(e) => setFormState({ ...formState, year: e.target.value })}
                    className="w-full px-3 py-2 bg-zinc-950 border border-zinc-800 rounded-lg text-zinc-100 focus:outline-none focus:border-indigo-500"
                  />
                </div>
              </div>

              <div>
                <label className="block text-zinc-400 mb-1">Abstract *</label>
                <textarea
                  required
                  rows={4}
                  value={formState.abstract}
                  onChange={(e) => setFormState({ ...formState, abstract: e.target.value })}
                  className="w-full px-3 py-2 bg-zinc-950 border border-zinc-800 rounded-lg text-zinc-100 focus:outline-none focus:border-indigo-500 resize-none"
                />
              </div>

              <div>
                <label className="block text-zinc-400 mb-1">Authors (comma separated)</label>
                <input
                  type="text"
                  value={formState.authors}
                  onChange={(e) => setFormState({ ...formState, authors: e.target.value })}
                  className="w-full px-3 py-2 bg-zinc-950 border border-zinc-800 rounded-lg text-zinc-100 focus:outline-none focus:border-indigo-500"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-zinc-400 mb-1">Paper Link / URL</label>
                  <input
                    type="text"
                    value={formState.url}
                    onChange={(e) => setFormState({ ...formState, url: e.target.value })}
                    className="w-full px-3 py-2 bg-zinc-950 border border-zinc-800 rounded-lg text-zinc-100 focus:outline-none focus:border-indigo-500"
                  />
                </div>
                <div>
                  <label className="block text-zinc-400 mb-1">DOI Reference</label>
                  <input
                    type="text"
                    value={formState.doi}
                    onChange={(e) => setFormState({ ...formState, doi: e.target.value })}
                    className="w-full px-3 py-2 bg-zinc-950 border border-zinc-800 rounded-lg text-zinc-100 focus:outline-none focus:border-indigo-500"
                  />
                </div>
              </div>

              <div>
                <label className="block text-zinc-400 mb-1">Tags (comma separated)</label>
                <input
                  type="text"
                  value={formState.tags}
                  onChange={(e) => setFormState({ ...formState, tags: e.target.value })}
                  placeholder="Micro-frontends, Performance, Architecture"
                  className="w-full px-3 py-2 bg-zinc-950 border border-zinc-800 rounded-lg text-zinc-100 focus:outline-none focus:border-indigo-500"
                />
              </div>

              <ImageUploadField
                label="Publication Cover / Diagram (Optional)"
                value={formState.imageUrl || ''}
                onChange={(url) => setFormState({ ...formState, imageUrl: url })}
                folder="publications"
                aspectClass="aspect-video max-w-xs"
                helperText="Optional paper cover or system architecture figure"
              />

              <div className="flex items-center gap-2 pt-1">
                <input
                  type="checkbox"
                  id="pubVis"
                  checked={formState.isVisible}
                  onChange={(e) => setFormState({ ...formState, isVisible: e.target.checked })}
                  className="rounded bg-zinc-950 border-zinc-800 text-indigo-600 focus:ring-0"
                />
                <label htmlFor="pubVis" className="text-zinc-300 cursor-pointer">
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
                  {editingPub ? 'Save Changes' : 'Create Publication'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      <AdminConfirmDialog
        isOpen={Boolean(deleteId)}
        title="Delete Publication?"
        message="Are you sure you want to permanently delete this research paper?"
        onConfirm={handleDelete}
        onCancel={() => setDeleteId(null)}
      />
    </div>
  );
}

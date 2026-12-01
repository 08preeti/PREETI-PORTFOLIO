'use client';

import React, { useEffect, useState } from 'react';
import {
  Plus,
  Pencil,
  Trash2,
  Eye,
  EyeOff,
  Star,
  ChevronUp,
  ChevronDown,
  Search,
  ExternalLink,
  Github,
} from 'lucide-react';
import { adminApi } from '@/lib/adminApi';
import { useToast } from '@/components/admin/AdminToast';
import { AdminConfirmDialog } from '@/components/admin/AdminConfirmDialog';
import { ImageUploadField } from '@/components/admin/ImageUploadField';

export default function AdminProjectsPage() {
  const [projects, setProjects] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingProject, setEditingProject] = useState<any>(null);
  const [deleteId, setDeleteId] = useState<string | null>(null);
  const { toast } = useToast();

  const emptyProject = {
    title: '',
    slug: '',
    tagline: '',
    description: '',
    category: 'Full Stack',
    role: 'Lead Full-Stack Engineer',
    technologies: '',
    highlights: '',
    githubUrl: '',
    liveUrl: '',
    thumbnailUrl: '',
    featured: false,
    isVisible: true,
  };

  const [formState, setFormState] = useState<any>(emptyProject);

  const fetchProjects = async () => {
    setLoading(true);
    try {
      const data = await adminApi.getProjects();
      setProjects(data || []);
    } catch (e) {
      toast('Failed to load projects list', 'error');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProjects();
  }, []);

  const openCreateModal = () => {
    setEditingProject(null);
    setFormState(emptyProject);
    setIsModalOpen(true);
  };

  const openEditModal = (proj: any) => {
    setEditingProject(proj);
    setFormState({
      ...proj,
      technologies: Array.isArray(proj.technologies) ? proj.technologies.join(', ') : '',
      highlights: Array.isArray(proj.highlights) ? proj.highlights.join('\n') : '',
    });
    setIsModalOpen(true);
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const payload = {
        ...formState,
        slug:
          formState.slug ||
          formState.title
            .toLowerCase()
            .replace(/[^\w\s-]/g, '')
            .replace(/\s+/g, '-'),
        technologies: formState.technologies
          ? formState.technologies.split(',').map((t: string) => t.trim()).filter(Boolean)
          : [],
        highlights: formState.highlights
          ? formState.highlights.split('\n').map((h: string) => h.trim()).filter(Boolean)
          : [],
      };

      if (editingProject) {
        await adminApi.updateProject(editingProject._id, payload);
        toast('Project updated successfully', 'success');
      } else {
        await adminApi.createProject(payload);
        toast('New project created', 'success');
      }

      setIsModalOpen(false);
      fetchProjects();
    } catch (e) {
      toast('Failed to save project', 'error');
    }
  };

  const handleDelete = async () => {
    if (!deleteId) return;
    try {
      await adminApi.deleteProject(deleteId);
      toast('Project removed', 'success');
      setDeleteId(null);
      fetchProjects();
    } catch (e) {
      toast('Failed to delete project', 'error');
    }
  };

  const handleToggleVisibility = async (id: string) => {
    try {
      await adminApi.toggleProjectVisibility(id);
      fetchProjects();
    } catch (e) {
      toast('Failed to toggle visibility', 'error');
    }
  };

  const handleToggleFeatured = async (id: string) => {
    try {
      await adminApi.toggleProjectFeatured(id);
      fetchProjects();
    } catch (e) {
      toast('Failed to toggle featured status', 'error');
    }
  };

  const moveProject = async (index: number, direction: 'up' | 'down') => {
    const targetIdx = direction === 'up' ? index - 1 : index + 1;
    if (targetIdx < 0 || targetIdx >= projects.length) return;

    const newOrder = [...projects];
    const [moved] = newOrder.splice(index, 1);
    newOrder.splice(targetIdx, 0, moved);

    setProjects(newOrder);

    try {
      const orderedIds = newOrder.map((p) => p._id);
      await adminApi.reorderProjects(orderedIds);
      toast('Order updated', 'success');
    } catch (e) {
      toast('Failed to persist order', 'error');
      fetchProjects();
    }
  };

  const filteredProjects = projects.filter(
    (p) =>
      p.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.category.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="space-y-6">
      {/* Top Controls Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-zinc-800">
        <div>
          <h1 className="text-xl font-bold text-zinc-100 tracking-tight">Case Files & Projects</h1>
          <p className="text-xs text-zinc-400 mt-1">
            Manage showcase projects, tech tags, live demo links, and ordering.
          </p>
        </div>

        <button
          onClick={openCreateModal}
          className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-medium text-white bg-indigo-600 hover:bg-indigo-500 rounded-lg transition-colors shadow-lg shadow-indigo-600/20"
        >
          <Plus className="w-3.5 h-3.5" />
          <span>New Project</span>
        </button>
      </div>

      {/* Search Bar */}
      <div className="relative max-w-sm">
        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-zinc-400">
          <Search className="w-4 h-4" />
        </div>
        <input
          type="text"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          placeholder="Filter by title or category..."
          className="w-full pl-9 pr-3 py-2 text-xs bg-zinc-900 border border-zinc-800 rounded-lg text-zinc-100 focus:outline-none focus:border-indigo-500"
        />
      </div>

      {/* Projects List Table */}
      <div className="bg-zinc-900 border border-zinc-800 rounded-xl overflow-hidden">
        {loading ? (
          <div className="py-12 text-center text-xs text-zinc-500">Loading projects...</div>
        ) : filteredProjects.length === 0 ? (
          <div className="py-12 text-center text-xs text-zinc-500">
            No projects found matching your query.
          </div>
        ) : (
          <div className="divide-y divide-zinc-800">
            {filteredProjects.map((proj, idx) => (
              <div
                key={proj._id}
                className="p-4 hover:bg-zinc-850/50 transition-colors flex flex-col md:flex-row md:items-center justify-between gap-4"
              >
                <div className="flex items-start gap-3">
                  {/* Reorder Buttons */}
                  <div className="flex flex-col gap-1 text-zinc-400 pt-0.5">
                    <button
                      onClick={() => moveProject(idx, 'up')}
                      disabled={idx === 0}
                      className="p-0.5 hover:text-white disabled:opacity-30"
                      title="Move Up"
                    >
                      <ChevronUp className="w-3.5 h-3.5" />
                    </button>
                    <button
                      onClick={() => moveProject(idx, 'down')}
                      disabled={idx === filteredProjects.length - 1}
                      className="p-0.5 hover:text-white disabled:opacity-30"
                      title="Move Down"
                    >
                      <ChevronDown className="w-3.5 h-3.5" />
                    </button>
                  </div>

                  <div>
                    <div className="flex items-center gap-3">
                      {proj.thumbnailUrl && (
                        <img
                          src={proj.thumbnailUrl}
                          alt={proj.title}
                          className="w-12 h-9 rounded-md object-cover border border-zinc-800 shrink-0"
                        />
                      )}
                      <div>
                        <div className="flex items-center gap-2">
                          <h3 className="text-sm font-semibold text-zinc-100">{proj.title}</h3>
                          <span className="px-2 py-0.5 text-[10px] rounded bg-zinc-800 text-zinc-300 font-mono">
                            {proj.category}
                          </span>
                          {proj.featured && (
                            <span className="px-1.5 py-0.5 text-[10px] rounded bg-amber-500/10 text-amber-400 border border-amber-500/20 flex items-center gap-1">
                              <Star className="w-2.5 h-2.5 fill-current" />
                              Featured
                            </span>
                          )}
                        </div>
                        <p className="text-xs text-zinc-400 mt-1 line-clamp-1">{proj.tagline}</p>
                      </div>
                    </div>

                    <div className="flex flex-wrap gap-1.5 mt-2">
                      {Array.isArray(proj.technologies) &&
                        proj.technologies.slice(0, 5).map((t: string, i: number) => (
                          <span
                            key={i}
                            className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-zinc-950 border border-zinc-800 text-zinc-400"
                          >
                            {t}
                          </span>
                        ))}
                    </div>
                  </div>
                </div>

                {/* Actions Bar */}
                <div className="flex items-center gap-2 self-end md:self-center shrink-0">
                  <button
                    onClick={() => handleToggleFeatured(proj._id)}
                    className={`p-1.5 rounded-lg border transition-colors ${
                      proj.featured
                        ? 'bg-amber-500/10 border-amber-500/30 text-amber-400'
                        : 'bg-zinc-800 border-zinc-700 text-zinc-400 hover:text-white'
                    }`}
                    title="Toggle Featured"
                  >
                    <Star className="w-3.5 h-3.5" />
                  </button>

                  <button
                    onClick={() => handleToggleVisibility(proj._id)}
                    className={`p-1.5 rounded-lg border transition-colors ${
                      proj.isVisible
                        ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-400'
                        : 'bg-zinc-800 border-zinc-700 text-zinc-400 hover:text-white'
                    }`}
                    title={proj.isVisible ? 'Visible on site' : 'Hidden from site'}
                  >
                    {proj.isVisible ? <Eye className="w-3.5 h-3.5" /> : <EyeOff className="w-3.5 h-3.5" />}
                  </button>

                  <button
                    onClick={() => openEditModal(proj)}
                    className="p-1.5 bg-zinc-800 hover:bg-zinc-700 text-zinc-300 rounded-lg border border-zinc-700 transition-colors"
                    title="Edit project"
                  >
                    <Pencil className="w-3.5 h-3.5" />
                  </button>

                  <button
                    onClick={() => setDeleteId(proj._id)}
                    className="p-1.5 bg-rose-500/10 hover:bg-rose-500/20 text-rose-400 rounded-lg border border-rose-500/30 transition-colors"
                    title="Delete project"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Create / Edit Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm overflow-y-auto">
          <div className="bg-zinc-900 border border-zinc-800 rounded-2xl max-w-2xl w-full p-6 shadow-2xl space-y-4 my-8">
            <h3 className="text-base font-semibold text-zinc-100">
              {editingProject ? 'Edit Project' : 'Add New Project'}
            </h3>

            <form onSubmit={handleSave} className="space-y-4 text-xs">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-zinc-400 mb-1">Project Title *</label>
                  <input
                    type="text"
                    required
                    value={formState.title}
                    onChange={(e) => setFormState({ ...formState, title: e.target.value })}
                    className="w-full px-3 py-2 bg-zinc-950 border border-zinc-800 rounded-lg text-zinc-100 focus:outline-none focus:border-indigo-500"
                  />
                </div>
                <div>
                  <label className="block text-zinc-400 mb-1">Category</label>
                  <input
                    type="text"
                    value={formState.category}
                    onChange={(e) => setFormState({ ...formState, category: e.target.value })}
                    className="w-full px-3 py-2 bg-zinc-950 border border-zinc-800 rounded-lg text-zinc-100 focus:outline-none focus:border-indigo-500"
                  />
                </div>
              </div>

              <div>
                <label className="block text-zinc-400 mb-1">Tagline *</label>
                <input
                  type="text"
                  required
                  value={formState.tagline}
                  onChange={(e) => setFormState({ ...formState, tagline: e.target.value })}
                  className="w-full px-3 py-2 bg-zinc-950 border border-zinc-800 rounded-lg text-zinc-100 focus:outline-none focus:border-indigo-500"
                />
              </div>

              <ImageUploadField
                label="Project Cover Image (Optional)"
                value={formState.thumbnailUrl || ''}
                onChange={(url) => setFormState({ ...formState, thumbnailUrl: url })}
                folder="projects"
                helperText="Recommended 16:9 cover screenshot or banner (JPG, PNG, WEBP up to 5MB)"
              />

              <div>
                <label className="block text-zinc-400 mb-1">Detailed Description *</label>
                <textarea
                  required
                  rows={3}
                  value={formState.description}
                  onChange={(e) => setFormState({ ...formState, description: e.target.value })}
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
                  placeholder="Next.js 14, TypeScript, Tailwind CSS, Express"
                  className="w-full px-3 py-2 bg-zinc-950 border border-zinc-800 rounded-lg text-zinc-100 focus:outline-none focus:border-indigo-500"
                />
              </div>

              <div>
                <label className="block text-zinc-400 mb-1">
                  Key Highlights (one per line)
                </label>
                <textarea
                  rows={2}
                  value={formState.highlights}
                  onChange={(e) => setFormState({ ...formState, highlights: e.target.value })}
                  placeholder="Sub-100ms streaming updates&#10;99.9% uptime architecture"
                  className="w-full px-3 py-2 bg-zinc-950 border border-zinc-800 rounded-lg text-zinc-100 focus:outline-none focus:border-indigo-500 resize-none"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-zinc-400 mb-1">GitHub URL</label>
                  <input
                    type="text"
                    value={formState.githubUrl}
                    onChange={(e) => setFormState({ ...formState, githubUrl: e.target.value })}
                    className="w-full px-3 py-2 bg-zinc-950 border border-zinc-800 rounded-lg text-zinc-100 focus:outline-none focus:border-indigo-500"
                  />
                </div>
                <div>
                  <label className="block text-zinc-400 mb-1">Live Demo URL</label>
                  <input
                    type="text"
                    value={formState.liveUrl}
                    onChange={(e) => setFormState({ ...formState, liveUrl: e.target.value })}
                    className="w-full px-3 py-2 bg-zinc-950 border border-zinc-800 rounded-lg text-zinc-100 focus:outline-none focus:border-indigo-500"
                  />
                </div>
              </div>

              <div className="flex items-center gap-6 pt-2">
                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={formState.featured}
                    onChange={(e) => setFormState({ ...formState, featured: e.target.checked })}
                    className="rounded bg-zinc-950 border-zinc-800 text-indigo-600 focus:ring-0"
                  />
                  <span className="text-zinc-300">Feature on homepage</span>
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

              <div className="flex items-center justify-end gap-3 pt-4 border-t border-zinc-800">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="px-4 py-2 text-zinc-400 hover:text-white bg-zinc-800 rounded-lg transition-colors"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 text-white bg-indigo-600 hover:bg-indigo-500 rounded-lg transition-colors"
                >
                  {editingProject ? 'Save Changes' : 'Create Project'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Confirmation Dialog for deletion */}
      <AdminConfirmDialog
        isOpen={Boolean(deleteId)}
        title="Delete Project?"
        message="Are you sure you want to delete this case file? This action will permanently remove it from the database."
        onConfirm={handleDelete}
        onCancel={() => setDeleteId(null)}
      />
    </div>
  );
}

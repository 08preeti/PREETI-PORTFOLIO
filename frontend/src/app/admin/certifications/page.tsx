'use client';

import React, { useEffect, useState } from 'react';
import { Plus, Pencil, Trash2, Eye, EyeOff, Award, ExternalLink } from 'lucide-react';
import { adminApi } from '@/lib/adminApi';
import { useToast } from '@/components/admin/AdminToast';
import { AdminConfirmDialog } from '@/components/admin/AdminConfirmDialog';
import { ImageUploadField } from '@/components/admin/ImageUploadField';

export default function AdminCertificationsPage() {
  const [certifications, setCertifications] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingCert, setEditingCert] = useState<any>(null);
  const [deleteId, setDeleteId] = useState<string | null>(null);
  const { toast } = useToast();

  const emptyCert = {
    name: '',
    issuer: '',
    issueDate: '2023',
    expiryDate: 'No Expiration',
    credentialId: '',
    credentialUrl: '',
    imageUrl: '',
    isVisible: true,
  };
  const [formState, setFormState] = useState<any>(emptyCert);

  const fetchCertifications = async () => {
    setLoading(true);
    try {
      const data = await adminApi.getCertifications();
      setCertifications(data || []);
    } catch (e) {
      toast('Failed to load certifications', 'error');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCertifications();
  }, []);

  const openCreateModal = () => {
    setEditingCert(null);
    setFormState(emptyCert);
    setIsModalOpen(true);
  };

  const openEditModal = (cert: any) => {
    setEditingCert(cert);
    setFormState({ ...cert });
    setIsModalOpen(true);
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      if (editingCert) {
        await adminApi.updateCertification(editingCert._id, formState);
        toast('Certification updated', 'success');
      } else {
        await adminApi.createCertification(formState);
        toast('New certification registered', 'success');
      }
      setIsModalOpen(false);
      fetchCertifications();
    } catch (e) {
      toast('Failed to save certification', 'error');
    }
  };

  const handleDelete = async () => {
    if (!deleteId) return;
    try {
      await adminApi.deleteCertification(deleteId);
      toast('Certification removed', 'success');
      setDeleteId(null);
      fetchCertifications();
    } catch (e) {
      toast('Failed to delete certification', 'error');
    }
  };

  const handleToggleVisibility = async (id: string) => {
    try {
      await adminApi.toggleCertificationVisibility(id);
      fetchCertifications();
    } catch (e) {
      toast('Failed to toggle visibility', 'error');
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-zinc-800">
        <div>
          <h1 className="text-xl font-bold text-zinc-100 tracking-tight">Verified Certifications</h1>
          <p className="text-xs text-zinc-400 mt-1">
            Display industry credentials, cloud certifications, and validated skills.
          </p>
        </div>

        <button
          onClick={openCreateModal}
          className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-medium text-white bg-indigo-600 hover:bg-indigo-500 rounded-lg transition-colors shadow-lg shadow-indigo-600/20"
        >
          <Plus className="w-3.5 h-3.5" />
          <span>New Certification</span>
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {loading ? (
          <div className="col-span-2 py-12 text-center text-xs text-zinc-500">Loading certifications...</div>
        ) : certifications.length === 0 ? (
          <div className="col-span-2 py-12 text-center text-xs text-zinc-500">
            No certifications registered yet.
          </div>
        ) : (
          certifications.map((cert) => (
            <div
              key={cert._id}
              className="p-5 bg-zinc-900 border border-zinc-800 rounded-xl hover:border-zinc-700 transition-colors flex items-start justify-between gap-4"
            >
              <div className="space-y-1.5 flex-1 min-w-0">
                <div className="flex items-center gap-2">
                  {cert.imageUrl ? (
                    <img
                      src={cert.imageUrl}
                      alt={cert.name}
                      className="w-8 h-8 rounded-md object-cover border border-zinc-800 shrink-0"
                    />
                  ) : (
                    <Award className="w-4 h-4 text-indigo-400 shrink-0" />
                  )}
                  <h3 className="text-sm font-semibold text-zinc-100 truncate">{cert.name}</h3>
                </div>

                <div className="text-xs font-mono text-zinc-400">
                  {cert.issuer} &bull; Issued {cert.issueDate}
                </div>

                {cert.credentialId && (
                  <div className="text-[11px] font-mono text-zinc-500 truncate">
                    ID: {cert.credentialId}
                  </div>
                )}

                {cert.credentialUrl && (
                  <a
                    href={cert.credentialUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-[11px] font-mono text-indigo-400 hover:underline pt-1"
                  >
                    <span>Verify Credential</span>
                    <ExternalLink className="w-3 h-3" />
                  </a>
                )}
              </div>

              <div className="flex items-center gap-2 shrink-0">
                <button
                  onClick={() => handleToggleVisibility(cert._id)}
                  className={`p-1.5 rounded-lg border transition-colors ${
                    cert.isVisible
                      ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-400'
                      : 'bg-zinc-800 border-zinc-700 text-zinc-500 hover:text-white'
                  }`}
                  title={cert.isVisible ? 'Visible' : 'Hidden'}
                >
                  {cert.isVisible ? <Eye className="w-3.5 h-3.5" /> : <EyeOff className="w-3.5 h-3.5" />}
                </button>
                <button
                  onClick={() => openEditModal(cert)}
                  className="p-1.5 bg-zinc-800 hover:bg-zinc-700 text-zinc-300 rounded-lg border border-zinc-700"
                  title="Edit"
                >
                  <Pencil className="w-3.5 h-3.5" />
                </button>
                <button
                  onClick={() => setDeleteId(cert._id)}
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
          <div className="bg-zinc-900 border border-zinc-800 rounded-2xl max-w-md w-full p-6 shadow-2xl space-y-4 my-8">
            <h3 className="text-base font-semibold text-zinc-100">
              {editingCert ? 'Edit Certification' : 'Add Certification'}
            </h3>

            <form onSubmit={handleSave} className="space-y-4 text-xs">
              <div>
                <label className="block text-zinc-400 mb-1">Certification Name *</label>
                <input
                  type="text"
                  required
                  value={formState.name}
                  onChange={(e) => setFormState({ ...formState, name: e.target.value })}
                  placeholder="AWS Certified Developer - Associate"
                  className="w-full px-3 py-2 bg-zinc-950 border border-zinc-800 rounded-lg text-zinc-100 focus:outline-none focus:border-indigo-500"
                />
              </div>

              <div>
                <label className="block text-zinc-400 mb-1">Issuing Authority *</label>
                <input
                  type="text"
                  required
                  value={formState.issuer}
                  onChange={(e) => setFormState({ ...formState, issuer: e.target.value })}
                  placeholder="Amazon Web Services"
                  className="w-full px-3 py-2 bg-zinc-950 border border-zinc-800 rounded-lg text-zinc-100 focus:outline-none focus:border-indigo-500"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-zinc-400 mb-1">Issue Date</label>
                  <input
                    type="text"
                    value={formState.issueDate}
                    onChange={(e) => setFormState({ ...formState, issueDate: e.target.value })}
                    placeholder="2023"
                    className="w-full px-3 py-2 bg-zinc-950 border border-zinc-800 rounded-lg text-zinc-100 focus:outline-none focus:border-indigo-500"
                  />
                </div>
                <div>
                  <label className="block text-zinc-400 mb-1">Expiry Date</label>
                  <input
                    type="text"
                    value={formState.expiryDate}
                    onChange={(e) => setFormState({ ...formState, expiryDate: e.target.value })}
                    placeholder="2026 or No Expiration"
                    className="w-full px-3 py-2 bg-zinc-950 border border-zinc-800 rounded-lg text-zinc-100 focus:outline-none focus:border-indigo-500"
                  />
                </div>
              </div>

              <div>
                <label className="block text-zinc-400 mb-1">Credential ID</label>
                <input
                  type="text"
                  value={formState.credentialId}
                  onChange={(e) => setFormState({ ...formState, credentialId: e.target.value })}
                  className="w-full px-3 py-2 bg-zinc-950 border border-zinc-800 rounded-lg text-zinc-100 focus:outline-none focus:border-indigo-500"
                />
              </div>

              <div>
                <label className="block text-zinc-400 mb-1">Verification URL</label>
                <input
                  type="text"
                  value={formState.credentialUrl}
                  onChange={(e) => setFormState({ ...formState, credentialUrl: e.target.value })}
                  className="w-full px-3 py-2 bg-zinc-950 border border-zinc-800 rounded-lg text-zinc-100 focus:outline-none focus:border-indigo-500"
                />
              </div>

              <ImageUploadField
                label="Certificate Image / Badge (Optional)"
                value={formState.imageUrl || ''}
                onChange={(url) => setFormState({ ...formState, imageUrl: url })}
                folder="certifications"
                aspectClass="aspect-video max-w-xs"
                helperText="Optional certificate scan or issuer badge"
              />

              <div className="flex items-center gap-2 pt-1">
                <input
                  type="checkbox"
                  id="certVis"
                  checked={formState.isVisible}
                  onChange={(e) => setFormState({ ...formState, isVisible: e.target.checked })}
                  className="rounded bg-zinc-950 border-zinc-800 text-indigo-600 focus:ring-0"
                />
                <label htmlFor="certVis" className="text-zinc-300 cursor-pointer">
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
                  {editingCert ? 'Save Changes' : 'Create Credential'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      <AdminConfirmDialog
        isOpen={Boolean(deleteId)}
        title="Delete Certification?"
        message="Are you sure you want to permanently delete this certification credential?"
        onConfirm={handleDelete}
        onCancel={() => setDeleteId(null)}
      />
    </div>
  );
}

'use client';

import React, { useState, useEffect, useRef } from 'react';
import {
  Image as ImageIcon,
  UploadCloud,
  Trash2,
  Copy,
  Check,
  ExternalLink,
  Search,
  Filter,
  AlertTriangle,
  Link2,
  Loader2,
} from 'lucide-react';
import { adminApi, Asset } from '@/lib/adminApi';
import { useToast } from '@/components/admin/AdminToast';
import { AdminConfirmDialog } from '@/components/admin/AdminConfirmDialog';
import { ASSET_FOLDERS } from '@/components/admin/MediaLibraryPicker';

const ALLOWED_TYPES = ['image/jpeg', 'image/png', 'image/webp', 'image/gif', 'image/svg+xml'];
const MAX_BYTES = 5 * 1024 * 1024;

export default function AssetManagerPage() {
  const { showToast } = useToast();
  const [assets, setAssets] = useState<Asset[]>([]);
  const [loading, setLoading] = useState(true);
  const [uploading, setUploading] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(0);
  const [uploadFolder, setUploadFolder] = useState('projects');
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterFolder, setFilterFolder] = useState<string>('all');
  const [deleteTarget, setDeleteTarget] = useState<Asset | null>(null);
  const [usageWarningTarget, setUsageWarningTarget] = useState<Asset | null>(null);

  const fileInputRef = useRef<HTMLInputElement>(null);

  const fetchAssets = async () => {
    try {
      setLoading(true);
      const list = await adminApi.getAssets();
      setAssets(Array.isArray(list) ? list : []);
    } catch {
      showToast('error', 'Failed to fetch media assets');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchAssets();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files || files.length === 0) return;

    const file = files[0];
    if (!ALLOWED_TYPES.includes(file.type)) {
      showToast('error', 'Unsupported format. Use JPEG, PNG, WEBP, SVG, or GIF.');
      if (fileInputRef.current) fileInputRef.current.value = '';
      return;
    }

    if (file.size > MAX_BYTES) {
      showToast('error', 'File size exceeds maximum 5MB limit');
      if (fileInputRef.current) fileInputRef.current.value = '';
      return;
    }

    try {
      setUploading(true);
      setUploadProgress(10);
      const formData = new FormData();
      formData.append('image', file);
      formData.append('title', file.name.replace(/\.[^/.]+$/, ''));
      formData.append('folder', filterFolder !== 'all' ? filterFolder : uploadFolder);

      const res = await adminApi.uploadAsset(formData, (pct) => setUploadProgress(pct));
      if (res?.success && res?.data) {
        setAssets((prev) => [res.data, ...prev]);
        showToast('success', `Uploaded "${file.name}" to Cloudinary`);
      } else {
        throw new Error(res?.message || 'Upload failed');
      }
    } catch (err: any) {
      const msg = err?.response?.data?.message || err?.message || 'Failed to upload asset';
      showToast('error', msg);
    } finally {
      setUploading(false);
      setUploadProgress(0);
      if (fileInputRef.current) {
        fileInputRef.current.value = '';
      }
    }
  };

  const requestDelete = (asset: Asset) => {
    if (asset.usedIn && asset.usedIn.length > 0) {
      setUsageWarningTarget(asset);
      return;
    }
    setDeleteTarget(asset);
  };

  const handleDelete = async () => {
    if (!deleteTarget) return;
    try {
      const res = await adminApi.deleteAsset(deleteTarget._id);
      if (res?.success) {
        setAssets((prev) => prev.filter((a) => a._id !== deleteTarget._id));
        showToast('success', 'Asset deleted from Cloudinary & Media Library');
      }
    } catch (err: any) {
      if (err?.response?.status === 409) {
        const refs = err?.response?.data?.references || [];
        setUsageWarningTarget({ ...deleteTarget, usedIn: refs });
        showToast('error', err?.response?.data?.message || 'Asset is currently in use');
      } else {
        showToast('error', err?.response?.data?.message || 'Failed to delete asset');
      }
    } finally {
      setDeleteTarget(null);
    }
  };

  const handleCopyUrl = (url: string, id: string) => {
    navigator.clipboard.writeText(url);
    setCopiedId(id);
    showToast('info', 'Asset URL copied to clipboard');
    setTimeout(() => setCopiedId(null), 2500);
  };

  const filteredAssets = assets.filter((asset) => {
    const matchesSearch =
      asset.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      (asset.tags && asset.tags.some((t) => t.toLowerCase().includes(searchTerm.toLowerCase())));
    const matchesFolder = filterFolder === 'all' || asset.folder === filterFolder;
    return matchesSearch && matchesFolder;
  });

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between pb-4 border-b border-zinc-800">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-white flex items-center gap-2">
            <ImageIcon className="h-6 w-6 text-indigo-400" />
            Media Asset Library
          </h1>
          <p className="mt-1 text-sm text-zinc-400">
            Upload, organize, and reuse Cloudinary-hosted images across projects, experience, education, certifications, publications, and profile cards.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <select
            value={filterFolder !== 'all' ? filterFolder : uploadFolder}
            onChange={(e) => setUploadFolder(e.target.value)}
            disabled={filterFolder !== 'all' || uploading}
            title="Target upload folder"
            className="rounded-lg border border-zinc-800 bg-zinc-900 px-3 py-2 text-xs text-zinc-200 focus:border-indigo-500 focus:outline-none disabled:opacity-60"
          >
            {ASSET_FOLDERS.map((f) => (
              <option key={f.value} value={f.value}>
                Folder: {f.label}
              </option>
            ))}
          </select>

          <input
            type="file"
            ref={fileInputRef}
            onChange={handleFileUpload}
            accept={ALLOWED_TYPES.join(',')}
            className="hidden"
          />
          <button
            onClick={() => fileInputRef.current?.click()}
            disabled={uploading}
            className="inline-flex items-center gap-2 rounded-lg bg-indigo-600 px-4 py-2 text-sm font-semibold text-white shadow-lg shadow-indigo-600/20 hover:bg-indigo-500 transition-colors disabled:opacity-50"
          >
            {uploading ? <Loader2 className="h-4 w-4 animate-spin" /> : <UploadCloud className="h-4 w-4" />}
            {uploading ? `Uploading ${uploadProgress}%` : 'Upload Image'}
          </button>
        </div>
      </div>

      {/* Upload Progress Strip */}
      {uploading && (
        <div className="rounded-xl border border-indigo-500/30 bg-indigo-950/20 p-3 space-y-1.5">
          <div className="flex items-center justify-between text-xs font-mono text-indigo-300">
            <span>Uploading image to Cloudinary...</span>
            <span>{uploadProgress}%</span>
          </div>
          <div className="h-1.5 w-full rounded-full bg-zinc-800 overflow-hidden">
            <div
              className="h-full bg-indigo-500 transition-all duration-150"
              style={{ width: `${uploadProgress}%` }}
            />
          </div>
        </div>
      )}

      {/* Filter / Search Bar */}
      <div className="flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-2.5 h-4 w-4 text-zinc-500" />
          <input
            type="text"
            placeholder="Search assets by title or tag..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full rounded-lg border border-zinc-800 bg-zinc-900 pl-9 pr-4 py-2 text-sm text-white placeholder-zinc-500 focus:border-indigo-500 focus:outline-none"
          />
        </div>

        <div className="flex items-center gap-2">
          <Filter className="h-4 w-4 text-zinc-500" />
          <select
            value={filterFolder}
            onChange={(e) => setFilterFolder(e.target.value)}
            className="rounded-lg border border-zinc-800 bg-zinc-900 px-3 py-2 text-xs text-white focus:border-indigo-500 focus:outline-none"
          >
            <option value="all">All Categories</option>
            {ASSET_FOLDERS.map((f) => (
              <option key={f.value} value={f.value}>
                {f.label}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Asset Grid */}
      {loading ? (
        <div className="flex h-64 items-center justify-center">
          <div className="h-8 w-8 animate-spin rounded-full border-4 border-indigo-500 border-t-transparent" />
        </div>
      ) : filteredAssets.length === 0 ? (
        <div className="rounded-xl border border-dashed border-zinc-800 p-12 text-center">
          <UploadCloud className="mx-auto h-12 w-12 text-zinc-600" />
          <h3 className="mt-2 text-sm font-semibold text-white">No media assets found</h3>
          <p className="mt-1 text-xs text-zinc-500">
            Upload project cover images, company logos, certificate badges, or portraits to build your reusable gallery.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {filteredAssets.map((asset) => {
            const inUseCount = asset.usedIn?.length || 0;
            return (
              <div
                key={asset._id}
                className="group relative rounded-xl border border-zinc-800 bg-zinc-900 overflow-hidden flex flex-col justify-between hover:border-zinc-700 transition-all shadow-md"
              >
                {/* Image Preview Box */}
                <div className="relative aspect-video bg-zinc-950 flex items-center justify-center overflow-hidden border-b border-zinc-800">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={asset.url}
                    alt={asset.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-200"
                    onError={(e) => {
                      (e.target as HTMLElement).style.display = 'none';
                    }}
                  />
                  <span className="absolute top-2 left-2 rounded bg-black/75 backdrop-blur-sm px-1.5 py-0.5 text-[10px] font-mono capitalize text-indigo-300 border border-zinc-700/60">
                    {asset.folder || 'general'}
                  </span>
                  <span className="absolute top-2 right-2 rounded bg-black/75 backdrop-blur-sm px-1.5 py-0.5 text-[10px] font-mono uppercase text-zinc-300">
                    {asset.format || 'img'}
                  </span>
                </div>

                {/* Asset Metadata */}
                <div className="p-3.5 flex-1 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <h4 className="text-xs font-semibold text-white truncate" title={asset.title}>
                        {asset.title}
                      </h4>
                      <span className="text-[10px] text-zinc-500 font-mono shrink-0">
                        {Math.max(1, Math.round((asset.bytes || 0) / 1024))} KB
                      </span>
                    </div>

                    <div className="mt-1 flex items-center justify-between text-[10px] font-mono text-zinc-500">
                      <span>
                        {asset.width && asset.height ? `${asset.width} x ${asset.height}px` : 'Vector / Image'}
                      </span>
                      {inUseCount > 0 ? (
                        <span
                          className="inline-flex items-center gap-1 text-emerald-400"
                          title={asset.usedIn?.map((u) => u.label).join(', ')}
                        >
                          <Link2 className="w-3 h-3" />
                          In use ({inUseCount})
                        </span>
                      ) : (
                        <span className="text-zinc-600">Unused</span>
                      )}
                    </div>

                    {inUseCount > 0 && (
                      <div className="mt-2 text-[10px] text-zinc-400 bg-zinc-950/70 border border-zinc-800/80 rounded px-2 py-1 truncate">
                        {asset.usedIn?.map((u) => u.label).join(', ')}
                      </div>
                    )}
                  </div>

                  <div className="mt-3 flex items-center justify-between pt-2.5 border-t border-zinc-800/80">
                    <button
                      onClick={() => handleCopyUrl(asset.url, asset._id)}
                      className="inline-flex items-center gap-1 text-[11px] text-zinc-400 hover:text-indigo-400 transition-colors"
                    >
                      {copiedId === asset._id ? (
                        <Check className="h-3 w-3 text-emerald-400" />
                      ) : (
                        <Copy className="h-3 w-3" />
                      )}
                      {copiedId === asset._id ? 'Copied' : 'Copy URL'}
                    </button>

                    <div className="flex items-center gap-1">
                      <a
                        href={asset.url}
                        target="_blank"
                        rel="noreferrer"
                        className="p-1 rounded text-zinc-400 hover:text-white transition-colors"
                        title="Open full size"
                      >
                        <ExternalLink className="h-3.5 w-3.5" />
                      </a>
                      <button
                        onClick={() => requestDelete(asset)}
                        className={`p-1 rounded transition-colors ${
                          inUseCount > 0
                            ? 'text-amber-400 hover:text-amber-300'
                            : 'text-zinc-400 hover:text-red-400'
                        }`}
                        title={
                          inUseCount > 0
                            ? 'In use by portfolio content (click to see references)'
                            : 'Delete asset'
                        }
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Confirmation Dialog for unused assets */}
      <AdminConfirmDialog
        isOpen={Boolean(deleteTarget)}
        title="Delete Media Asset?"
        message={`Are you sure you want to permanently delete "${deleteTarget?.title}" from Cloudinary and the Media Asset Library?`}
        confirmLabel="Delete Asset"
        isDestructive
        onConfirm={handleDelete}
        onCancel={() => setDeleteTarget(null)}
      />

      {/* Usage Blocker / Warning Modal when asset is currently referenced */}
      {usageWarningTarget && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
          <div className="bg-zinc-900 border border-zinc-800 rounded-xl max-w-md w-full p-6 shadow-2xl space-y-4">
            <div className="flex items-center gap-3">
              <div className="p-2.5 rounded-lg bg-amber-500/10 text-amber-400">
                <AlertTriangle className="w-5 h-5" />
              </div>
              <h3 className="text-base font-semibold text-zinc-100">Asset Currently in Use</h3>
            </div>

            <p className="text-xs text-zinc-400 leading-relaxed">
              &ldquo;{usageWarningTarget.title}&rdquo; cannot be deleted because it is currently referenced by the following portfolio items. Remove or replace the image on those items first:
            </p>

            <ul className="space-y-1.5 rounded-lg border border-zinc-800 bg-zinc-950 p-3 text-xs text-zinc-300">
              {(usageWarningTarget.usedIn || []).map((ref, idx) => (
                <li key={idx} className="flex items-center gap-2">
                  <Link2 className="w-3.5 h-3.5 text-indigo-400 shrink-0" />
                  <span>{ref.label}</span>
                </li>
              ))}
            </ul>

            <div className="flex justify-end pt-2">
              <button
                onClick={() => setUsageWarningTarget(null)}
                className="px-4 py-2 text-xs font-medium text-white bg-indigo-600 hover:bg-indigo-500 rounded-lg transition-colors"
              >
                Understood
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

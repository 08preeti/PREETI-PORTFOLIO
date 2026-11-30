'use client';

import React, { useState, useEffect, useRef } from 'react';
import { Image as ImageIcon, UploadCloud, Trash2, Copy, Check, ExternalLink, Search, Filter } from 'lucide-react';
import { adminApi, Asset } from '@/lib/adminApi';
import { useToast } from '@/components/admin/AdminToast';
import { AdminConfirmDialog } from '@/components/admin/AdminConfirmDialog';

export default function AssetManagerPage() {
  const { showToast } = useToast();
  const [assets, setAssets] = useState<Asset[]>([]);
  const [loading, setLoading] = useState(true);
  const [uploading, setUploading] = useState(false);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterFolder, setFilterFolder] = useState<string>('all');
  const [deleteTarget, setDeleteTarget] = useState<Asset | null>(null);

  const fileInputRef = useRef<HTMLInputElement>(null);

  const fetchAssets = async () => {
    try {
      setLoading(true);
      const res = await adminApi.getAssets();
      const data = res?.data?.data || res?.data || res;
      if (Array.isArray(data)) {
        setAssets(data);
      }
    } catch {
      showToast('error', 'Failed to fetch media assets');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchAssets();
  }, []);

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files || files.length === 0) return;

    const file = files[0];
    if (file.size > 5 * 1024 * 1024) {
      showToast('error', 'File size exceeds maximum 5MB limit');
      return;
    }

    try {
      setUploading(true);
      const formData = new FormData();
      formData.append('file', file);
      formData.append('title', file.name.replace(/\.[^/.]+$/, ''));
      formData.append('folder', filterFolder !== 'all' ? filterFolder : 'portfolio');

      const res = await adminApi.uploadAsset(formData);
      if (res.data.success) {
        setAssets([res.data.data, ...assets]);
        showToast('success', `Uploaded "${file.name}" successfully`);
      }
    } catch {
      showToast('error', 'Failed to upload asset');
    } finally {
      setUploading(false);
      if (fileInputRef.current) {
        fileInputRef.current.value = '';
      }
    }
  };

  const handleDelete = async () => {
    if (!deleteTarget) return;
    try {
      const res = await adminApi.deleteAsset(deleteTarget._id);
      if (res.data.success) {
        setAssets(assets.filter((a) => a._id !== deleteTarget._id));
        showToast('success', 'Asset removed');
      }
    } catch {
      showToast('error', 'Failed to delete asset');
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
    const matchesSearch = asset.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      (asset.tags && asset.tags.some((t) => t.toLowerCase().includes(searchTerm.toLowerCase())));
    const matchesFolder = filterFolder === 'all' || asset.folder === filterFolder;
    return matchesSearch && matchesFolder;
  });

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-white flex items-center gap-2">
            <ImageIcon className="h-6 w-6 text-indigo-400" />
            Media Asset Library
          </h1>
          <p className="mt-1 text-sm text-zinc-400">
            Upload, preview, and organize project screenshots, comic avatars, and stickers. Supports JPG, PNG, WEBP, SVG, and GIF up to 5MB.
          </p>
        </div>

        <div>
          <input
            type="file"
            ref={fileInputRef}
            onChange={handleFileUpload}
            accept="image/*"
            className="hidden"
          />
          <button
            onClick={() => fileInputRef.current?.click()}
            disabled={uploading}
            className="inline-flex items-center gap-2 rounded-lg bg-indigo-600 px-4 py-2 text-sm font-semibold text-white shadow-lg shadow-indigo-600/20 hover:bg-indigo-500 transition-colors disabled:opacity-50"
          >
            <UploadCloud className={`h-4 w-4 ${uploading ? 'animate-bounce' : ''}`} />
            {uploading ? 'Uploading...' : 'Upload Image'}
          </button>
        </div>
      </div>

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
            <option value="all">All Folders</option>
            <option value="portfolio">Portfolio</option>
            <option value="projects">Projects</option>
            <option value="avatars">Avatars</option>
            <option value="badges">Badges</option>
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
            Upload your project illustrations, badges, or comic assets to start building your media gallery.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {filteredAssets.map((asset) => (
            <div
              key={asset._id}
              className="group relative rounded-xl border border-zinc-800 bg-zinc-900 overflow-hidden flex flex-col justify-between hover:border-zinc-700 transition-all shadow-md"
            >
              {/* Image Preview Box */}
              <div className="relative aspect-video bg-zinc-950 flex items-center justify-center overflow-hidden border-b border-zinc-800">
                <img
                  src={asset.url}
                  alt={asset.title}
                  className="max-h-full max-w-full object-contain group-hover:scale-105 transition-transform duration-200"
                  onError={(e) => {
                    // Fallback visual for broken or local relative links
                    (e.target as HTMLElement).style.display = 'none';
                  }}
                />
                <span className="absolute top-2 right-2 rounded bg-black/70 backdrop-blur-sm px-1.5 py-0.5 text-[10px] font-mono uppercase text-zinc-300">
                  {asset.format || 'img'}
                </span>
              </div>

              {/* Asset Metadata */}
              <div className="p-3">
                <div className="flex items-center justify-between">
                  <h4 className="text-xs font-semibold text-white truncate max-w-[150px]" title={asset.title}>
                    {asset.title}
                  </h4>
                  <span className="text-[10px] text-zinc-500 font-mono">
                    {Math.round(asset.bytes / 1024)} KB
                  </span>
                </div>

                <div className="mt-3 flex items-center justify-between pt-2 border-t border-zinc-800/80">
                  <button
                    onClick={() => handleCopyUrl(asset.url, asset._id)}
                    className="inline-flex items-center gap-1 text-[11px] text-zinc-400 hover:text-indigo-400 transition-colors"
                  >
                    {copiedId === asset._id ? <Check className="h-3 w-3 text-emerald-400" /> : <Copy className="h-3 w-3" />}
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
                      onClick={() => setDeleteTarget(asset)}
                      className="p-1 rounded text-zinc-400 hover:text-red-400 transition-colors"
                      title="Delete asset"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Confirmation Dialog */}
      <AdminConfirmDialog
        isOpen={Boolean(deleteTarget)}
        title="Delete Media Asset?"
        message={`Are you sure you want to delete "${deleteTarget?.title}"? Any sections referencing this asset URL may show broken links.`}
        confirmLabel="Delete Asset"
        isDestructive
        onConfirm={handleDelete}
        onCancel={() => setDeleteTarget(null)}
      />
    </div>
  );
}

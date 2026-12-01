'use client';

import React, { useEffect, useState, useRef } from 'react';
import { X, Search, Filter, UploadCloud, CheckCircle2, Image as ImageIcon, Loader2 } from 'lucide-react';
import { adminApi, Asset } from '@/lib/adminApi';
import { useToast } from './AdminToast';

export const ASSET_FOLDERS = [
  { value: 'projects', label: 'Projects' },
  { value: 'experience', label: 'Experience' },
  { value: 'education', label: 'Education' },
  { value: 'certifications', label: 'Certifications' },
  { value: 'publications', label: 'Publications' },
  { value: 'profile', label: 'Profile' },
  { value: 'general', label: 'General' },
];

interface MediaLibraryPickerProps {
  isOpen: boolean;
  onClose: () => void;
  onSelect: (url: string, asset: Asset) => void;
  selectedUrl?: string;
  defaultFolder?: string;
}

export const MediaLibraryPicker: React.FC<MediaLibraryPickerProps> = ({
  isOpen,
  onClose,
  onSelect,
  selectedUrl = '',
  defaultFolder = 'all',
}) => {
  const { toast } = useToast();
  const [assets, setAssets] = useState<Asset[]>([]);
  const [loading, setLoading] = useState(true);
  const [uploading, setUploading] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterFolder, setFilterFolder] = useState<string>(defaultFolder || 'all');
  const fileInputRef = useRef<HTMLInputElement>(null);

  const loadAssets = async () => {
    setLoading(true);
    try {
      const list = await adminApi.getAssets();
      setAssets(Array.isArray(list) ? list : []);
    } catch {
      toast('Failed to load Media Asset Library', 'error');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (isOpen) {
      setFilterFolder(defaultFolder || 'all');
      loadAssets();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isOpen]);

  if (!isOpen) return null;

  const handleQuickUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (file.size > 5 * 1024 * 1024) {
      toast('File size exceeds maximum 5MB limit', 'error');
      return;
    }

    try {
      setUploading(true);
      const formData = new FormData();
      formData.append('image', file);
      formData.append('title', file.name.replace(/\.[^/.]+$/, ''));
      formData.append('folder', filterFolder !== 'all' ? filterFolder : 'general');

      const res = await adminApi.uploadAsset(formData);
      if (res?.success && res?.data) {
        const created: Asset = res.data;
        setAssets((prev) => [created, ...prev]);
        toast('Image uploaded to Media Library', 'success');
        onSelect(created.url, created);
        onClose();
      }
    } catch (err: any) {
      const msg = err?.response?.data?.message || 'Failed to upload image';
      toast(msg, 'error');
    } finally {
      setUploading(false);
      if (fileInputRef.current) fileInputRef.current.value = '';
    }
  };

  const filtered = assets.filter((asset) => {
    const matchesSearch =
      asset.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      (asset.tags && asset.tags.some((t) => t.toLowerCase().includes(searchTerm.toLowerCase())));
    const matchesFolder = filterFolder === 'all' || asset.folder === filterFolder;
    return matchesSearch && matchesFolder;
  });

  return (
    <div className="fixed inset-0 z-[70] flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm">
      <div className="bg-zinc-900 border border-zinc-800 rounded-2xl max-w-4xl w-full max-h-[85vh] flex flex-col shadow-2xl overflow-hidden">
        {/* Header */}
        <div className="px-6 py-4 border-b border-zinc-800 flex items-center justify-between gap-4">
          <div>
            <h3 className="text-sm font-semibold text-zinc-100 flex items-center gap-2">
              <ImageIcon className="w-4 h-4 text-indigo-400" />
              Select Image from Media Library
            </h3>
            <p className="text-[11px] text-zinc-400 mt-0.5">
              Choose a previously uploaded Cloudinary asset or upload a new image.
            </p>
          </div>

          <div className="flex items-center gap-2">
            <input
              type="file"
              ref={fileInputRef}
              onChange={handleQuickUpload}
              accept="image/jpeg,image/png,image/webp,image/gif,image/svg+xml"
              className="hidden"
            />
            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              disabled={uploading}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-xs font-medium text-white transition-colors disabled:opacity-50"
            >
              {uploading ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <UploadCloud className="w-3.5 h-3.5" />}
              <span>{uploading ? 'Uploading...' : 'Upload New'}</span>
            </button>
            <button
              type="button"
              onClick={onClose}
              className="p-1.5 rounded-lg text-zinc-400 hover:text-white hover:bg-zinc-800 transition-colors"
              aria-label="Close Media Picker"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Filters */}
        <div className="px-6 py-3 border-b border-zinc-800/80 bg-zinc-950/40 flex flex-col sm:flex-row gap-3">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-2.5 h-3.5 w-3.5 text-zinc-500" />
            <input
              type="text"
              placeholder="Search uploaded images..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full rounded-lg border border-zinc-800 bg-zinc-900 pl-8 pr-3 py-1.5 text-xs text-white placeholder-zinc-500 focus:border-indigo-500 focus:outline-none"
            />
          </div>

          <div className="flex items-center gap-2">
            <Filter className="h-3.5 w-3.5 text-zinc-500" />
            <select
              value={filterFolder}
              onChange={(e) => setFilterFolder(e.target.value)}
              className="rounded-lg border border-zinc-800 bg-zinc-900 px-3 py-1.5 text-xs text-white focus:border-indigo-500 focus:outline-none"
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
        <div className="flex-1 overflow-y-auto p-6">
          {loading ? (
            <div className="flex h-48 items-center justify-center">
              <Loader2 className="w-6 h-6 animate-spin text-indigo-400" />
            </div>
          ) : filtered.length === 0 ? (
            <div className="rounded-xl border border-dashed border-zinc-800 p-10 text-center">
              <UploadCloud className="mx-auto h-10 w-10 text-zinc-600" />
              <p className="mt-2 text-xs font-medium text-zinc-300">No matching images in this folder</p>
              <p className="mt-1 text-[11px] text-zinc-500">
                Try switching categories to &ldquo;All Categories&rdquo; or click &ldquo;Upload New&rdquo;.
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3.5">
              {filtered.map((asset) => {
                const isSelected = selectedUrl === asset.url;
                return (
                  <button
                    key={asset._id}
                    type="button"
                    onClick={() => {
                      onSelect(asset.url, asset);
                      onClose();
                    }}
                    className={`group text-left rounded-xl border overflow-hidden transition-all flex flex-col ${
                      isSelected
                        ? 'border-indigo-500 ring-2 ring-indigo-500/30 bg-indigo-950/20'
                        : 'border-zinc-800 bg-zinc-950 hover:border-zinc-600'
                    }`}
                  >
                    <div className="relative aspect-video w-full bg-zinc-900 overflow-hidden">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={asset.url}
                        alt={asset.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-200"
                      />
                      {isSelected && (
                        <div className="absolute top-2 left-2 rounded-full bg-indigo-600 text-white p-0.5 shadow">
                          <CheckCircle2 className="w-3.5 h-3.5" />
                        </div>
                      )}
                      <span className="absolute bottom-1.5 right-1.5 rounded bg-black/75 px-1.5 py-0.5 text-[9px] font-mono uppercase text-zinc-300">
                        {asset.folder}
                      </span>
                    </div>
                    <div className="p-2.5">
                      <div className="text-[11px] font-medium text-zinc-200 truncate" title={asset.title}>
                        {asset.title}
                      </div>
                      <div className="text-[10px] font-mono text-zinc-500 mt-0.5">
                        {asset.width && asset.height ? `${asset.width}x${asset.height} • ` : ''}
                        {Math.max(1, Math.round((asset.bytes || 0) / 1024))} KB
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

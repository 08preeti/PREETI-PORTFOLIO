'use client';

import React, { useRef, useState } from 'react';
import { UploadCloud, FolderOpen, RefreshCw, Trash2, AlertCircle, Loader2 } from 'lucide-react';
import { adminApi, Asset } from '@/lib/adminApi';
import { useToast } from './AdminToast';
import { ImagePreview } from './ImagePreview';
import { MediaLibraryPicker } from './MediaLibraryPicker';

const ALLOWED_TYPES = ['image/jpeg', 'image/png', 'image/webp', 'image/gif', 'image/svg+xml'];
const MAX_BYTES = 5 * 1024 * 1024;

interface ImageUploadFieldProps {
  label: string;
  value?: string;
  onChange: (url: string) => void;
  folder?: string;
  aspectClass?: string;
  objectFit?: 'cover' | 'contain';
  helperText?: string;
}

export const ImageUploadField: React.FC<ImageUploadFieldProps> = ({
  label,
  value = '',
  onChange,
  folder = 'general',
  aspectClass = 'aspect-video',
  objectFit = 'cover',
  helperText,
}) => {
  const { toast } = useToast();
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [uploading, setUploading] = useState(false);
  const [progress, setProgress] = useState<number>(0);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [pickerOpen, setPickerOpen] = useState(false);

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setErrorMsg(null);

    if (!ALLOWED_TYPES.includes(file.type)) {
      const msg = 'Unsupported image format. Please choose JPG, PNG, WEBP, SVG, or GIF.';
      setErrorMsg(msg);
      toast(msg, 'error');
      if (fileInputRef.current) fileInputRef.current.value = '';
      return;
    }

    if (file.size > MAX_BYTES) {
      const msg = 'File size exceeds maximum 5MB limit.';
      setErrorMsg(msg);
      toast(msg, 'error');
      if (fileInputRef.current) fileInputRef.current.value = '';
      return;
    }

    try {
      setUploading(true);
      setProgress(10);

      const formData = new FormData();
      formData.append('image', file);
      formData.append('title', file.name.replace(/\.[^/.]+$/, ''));
      formData.append('folder', folder);

      const res = await adminApi.uploadAsset(formData, (pct) => setProgress(pct));
      if (res?.success && res?.data?.url) {
        onChange(res.data.url);
        toast(`Uploaded "${file.name}" to Cloudinary`, 'success');
      } else {
        throw new Error(res?.message || 'Upload failed');
      }
    } catch (err: any) {
      // Preserve existing image value on upload failure!
      const msg = err?.response?.data?.message || err?.message || 'Failed to upload image.';
      setErrorMsg(msg);
      toast(msg, 'error');
    } finally {
      setUploading(false);
      setProgress(0);
      if (fileInputRef.current) fileInputRef.current.value = '';
    }
  };

  const handlePickedAsset = (url: string, _asset: Asset) => {
    setErrorMsg(null);
    onChange(url);
  };

  const handleRemove = () => {
    setErrorMsg(null);
    onChange('');
  };

  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between gap-2">
        <label className="block text-xs font-medium text-zinc-300">{label}</label>
        {value && (
          <span className="text-[10px] font-mono text-emerald-400">Image attached</span>
        )}
      </div>

      <input
        type="file"
        ref={fileInputRef}
        onChange={handleFileChange}
        accept={ALLOWED_TYPES.join(',')}
        className="hidden"
      />

      {value ? (
        <div className="space-y-2.5 rounded-xl border border-zinc-800 bg-zinc-950/60 p-3">
          <ImagePreview
            src={value}
            alt={label}
            aspectClass={aspectClass}
            objectFit={objectFit}
            badge={folder}
          />

          {uploading && (
            <div className="space-y-1">
              <div className="flex items-center justify-between text-[10px] font-mono text-indigo-300">
                <span>Uploading replacement...</span>
                <span>{progress}%</span>
              </div>
              <div className="h-1.5 w-full rounded-full bg-zinc-800 overflow-hidden">
                <div
                  className="h-full bg-indigo-500 transition-all duration-150"
                  style={{ width: `${progress}%` }}
                />
              </div>
            </div>
          )}

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              disabled={uploading}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-zinc-800 hover:bg-zinc-700 text-zinc-200 border border-zinc-700 text-[11px] font-medium transition-colors disabled:opacity-50"
            >
              {uploading ? <Loader2 className="w-3 h-3 animate-spin" /> : <RefreshCw className="w-3 h-3" />}
              <span>Replace</span>
            </button>

            <button
              type="button"
              onClick={() => setPickerOpen(true)}
              disabled={uploading}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-zinc-800 hover:bg-zinc-700 text-zinc-200 border border-zinc-700 text-[11px] font-medium transition-colors disabled:opacity-50"
            >
              <FolderOpen className="w-3 h-3 text-indigo-400" />
              <span>Choose From Library</span>
            </button>

            <button
              type="button"
              onClick={handleRemove}
              disabled={uploading}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-rose-500/10 hover:bg-rose-500/20 text-rose-400 border border-rose-500/30 text-[11px] font-medium transition-colors ml-auto disabled:opacity-50"
            >
              <Trash2 className="w-3 h-3" />
              <span>Remove</span>
            </button>
          </div>
        </div>
      ) : (
        <div className="rounded-xl border border-dashed border-zinc-800 bg-zinc-950/60 p-4 text-center space-y-3">
          {uploading ? (
            <div className="py-3 space-y-2">
              <Loader2 className="w-6 h-6 animate-spin text-indigo-400 mx-auto" />
              <p className="text-xs text-zinc-300">Uploading to Cloudinary... {progress}%</p>
              <div className="h-1.5 max-w-xs mx-auto rounded-full bg-zinc-800 overflow-hidden">
                <div
                  className="h-full bg-indigo-500 transition-all duration-150"
                  style={{ width: `${progress}%` }}
                />
              </div>
            </div>
          ) : (
            <>
              <UploadCloud className="w-7 h-7 text-zinc-600 mx-auto" />
              <div>
                <p className="text-xs font-medium text-zinc-300">No image uploaded yet</p>
                <p className="text-[11px] text-zinc-500 mt-0.5">
                  {helperText || 'JPG, PNG, WEBP, SVG or GIF up to 5MB'}
                </p>
              </div>
              <div className="flex flex-wrap items-center justify-center gap-2">
                <button
                  type="button"
                  onClick={() => fileInputRef.current?.click()}
                  className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white text-[11px] font-semibold transition-colors shadow"
                >
                  <UploadCloud className="w-3.5 h-3.5" />
                  <span>Upload Image</span>
                </button>

                <button
                  type="button"
                  onClick={() => setPickerOpen(true)}
                  className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-zinc-800 hover:bg-zinc-700 text-zinc-200 border border-zinc-700 text-[11px] font-medium transition-colors"
                >
                  <FolderOpen className="w-3.5 h-3.5 text-indigo-400" />
                  <span>Choose From Media Library</span>
                </button>
              </div>
            </>
          )}
        </div>
      )}

      {errorMsg && (
        <div className="flex items-center gap-2 rounded-lg border border-rose-500/30 bg-rose-500/10 px-3 py-2 text-[11px] text-rose-300">
          <AlertCircle className="w-3.5 h-3.5 shrink-0 text-rose-400" />
          <span>{errorMsg}</span>
        </div>
      )}

      <MediaLibraryPicker
        isOpen={pickerOpen}
        onClose={() => setPickerOpen(false)}
        onSelect={handlePickedAsset}
        selectedUrl={value}
        defaultFolder={folder}
      />
    </div>
  );
};

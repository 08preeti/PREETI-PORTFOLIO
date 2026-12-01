'use client';

import React, { useState, useEffect } from 'react';
import { ImageOff, Image as ImageIcon } from 'lucide-react';

interface ImagePreviewProps {
  src?: string;
  alt?: string;
  className?: string;
  aspectClass?: string;
  objectFit?: 'cover' | 'contain';
  badge?: string;
  emptyLabel?: string;
}

export const ImagePreview: React.FC<ImagePreviewProps> = ({
  src,
  alt = 'Preview image',
  className = '',
  aspectClass = 'aspect-video',
  objectFit = 'cover',
  badge,
  emptyLabel = 'No image selected',
}) => {
  const [hasError, setHasError] = useState(false);

  useEffect(() => {
    setHasError(false);
  }, [src]);

  if (!src || hasError) {
    return (
      <div
        className={`w-full ${aspectClass} rounded-xl border border-dashed border-zinc-800 bg-zinc-950/70 flex flex-col items-center justify-center gap-1.5 text-zinc-500 p-4 ${className}`}
      >
        {hasError ? (
          <>
            <ImageOff className="w-6 h-6 text-rose-400/70" />
            <span className="text-[11px] text-rose-400/80">Failed to load image preview</span>
          </>
        ) : (
          <>
            <ImageIcon className="w-6 h-6 text-zinc-600" />
            <span className="text-[11px] text-zinc-500">{emptyLabel}</span>
          </>
        )}
      </div>
    );
  }

  return (
    <div
      className={`relative w-full ${aspectClass} rounded-xl border border-zinc-800 bg-zinc-950 overflow-hidden ${className}`}
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={src}
        alt={alt}
        onError={() => setHasError(true)}
        className={`w-full h-full ${objectFit === 'contain' ? 'object-contain' : 'object-cover'}`}
      />
      {badge && (
        <span className="absolute top-2 right-2 rounded bg-black/70 backdrop-blur-sm px-2 py-0.5 text-[10px] font-mono uppercase text-zinc-200 border border-zinc-700/60">
          {badge}
        </span>
      )}
    </div>
  );
};

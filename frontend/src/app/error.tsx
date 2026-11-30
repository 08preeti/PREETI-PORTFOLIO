'use client';

import React, { useEffect } from 'react';
import { RefreshCw, Home, AlertOctagon } from 'lucide-react';
import Link from 'next/link';
import { ComicPanel } from '@/components/ui/ComicPanel';
import { PrimaryButton } from '@/components/ui/Buttons';

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error('Unhandled application exception:', error);
  }, [error]);

  return (
    <div className="min-h-[80vh] flex items-center justify-center px-4 py-20 bg-paper">
      <div className="max-w-xl w-full text-center space-y-6">
        <ComicPanel
          tag="CRITICAL EXCEPTION"
          tagBg="bg-rose-500 text-white font-bold"
          soundEffect="*STATIC*"
          className="p-8"
        >
          <div className="space-y-4">
            <div className="w-16 h-16 mx-auto bg-rose-500/10 border-3 border-ink rounded-2xl flex items-center justify-center shadow-comic">
              <AlertOctagon className="w-8 h-8 text-rose-600" />
            </div>

            <h1 className="text-3xl font-black font-sans uppercase tracking-tight text-ink">
              System Disruption Detected
            </h1>

            <p className="text-xs md:text-sm font-mono text-ink-muted max-w-md mx-auto leading-relaxed">
              An unexpected anomaly occurred during transmission rendering. The console has logged this event.
            </p>

            <div className="pt-4 flex flex-col sm:flex-row gap-3 justify-center">
              <button
                onClick={() => reset()}
                className="inline-flex items-center justify-center gap-2 px-5 py-3 text-xs md:text-sm font-mono font-bold uppercase tracking-wider text-ink bg-comic-yellow border-2.5 border-ink shadow-comic hover:shadow-none hover:translate-x-1 hover:translate-y-1 transition-all"
              >
                <RefreshCw className="w-4 h-4" />
                Reinitialize Subsystem
              </button>
              <Link href="/">
                <button className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-3 text-xs md:text-sm font-mono font-bold uppercase tracking-wider text-ink bg-paper border-2.5 border-ink shadow-comic-sm hover:shadow-none hover:translate-x-0.5 hover:translate-y-0.5 transition-all">
                  <Home className="w-4 h-4" />
                  Main Deck
                </button>
              </Link>
            </div>
          </div>
        </ComicPanel>
      </div>
    </div>
  );
}

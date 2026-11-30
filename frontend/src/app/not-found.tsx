'use client';

import React from 'react';
import Link from 'next/link';
import { Home, ArrowLeft, AlertTriangle } from 'lucide-react';
import { ComicPanel } from '@/components/ui/ComicPanel';
import { SpeechBubble } from '@/components/ui/SpeechBubble';
import { PrimaryButton } from '@/components/ui/Buttons';

export default function NotFound() {
  return (
    <div className="min-h-[80vh] flex items-center justify-center px-4 py-20 bg-paper">
      <div className="max-w-xl w-full text-center space-y-6">
        <SpeechBubble speaker="CONSOLE" tailDirection="bottom-left" bg="bg-comic-coral text-white font-bold">
          FREQUENCY OUT OF RANGE! The requested sector cannot be located in this universe.
        </SpeechBubble>

        <ComicPanel tag="STATUS: 404 NOT FOUND" tagBg="bg-comic-yellow" soundEffect="*CRACKLE*" className="p-8">
          <div className="space-y-4">
            <div className="w-20 h-20 mx-auto bg-comic-coral/20 border-3 border-ink rounded-2xl flex items-center justify-center shadow-comic">
              <AlertTriangle className="w-10 h-10 text-comic-coral" />
            </div>

            <h1 className="text-4xl md:text-5xl font-black font-sans uppercase tracking-tight text-ink">
              Dimension Lost
            </h1>

            <p className="text-xs md:text-sm font-mono text-ink-muted max-w-md mx-auto leading-relaxed">
              The page or panel you are trying to transmit does not exist or has been shifted to an alternate timeline.
            </p>

            <div className="pt-4 flex flex-col sm:flex-row gap-3 justify-center">
              <Link href="/">
                <PrimaryButton icon={<Home className="w-4 h-4" />}>
                  Return to Main Deck
                </PrimaryButton>
              </Link>
            </div>
          </div>
        </ComicPanel>
      </div>
    </div>
  );
}

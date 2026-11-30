'use client';

import React from 'react';
import { ArrowUp, Github, Linkedin, Mail, Twitter, Heart } from 'lucide-react';
import { portfolioData } from '@/lib/data';

export const Footer: React.FC = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="relative mt-20 border-t-3 border-ink bg-paper-light">
      {/* Top Graphic Comic Strip Ending Banner */}
      <div className="bg-ink text-paper py-3 px-4 border-b-2 border-ink">
        <div className="max-w-6xl mx-auto flex items-center justify-between text-xs font-mono font-bold tracking-widest uppercase">
          <span className="flex items-center gap-2">
            <span className="h-2 w-2 rounded-full bg-comic-yellow animate-ping inline-block" />
            END OF EPISODE 01 &bull; PANELVERSE ARCHIVE
          </span>
          <span className="text-comic-coral hidden sm:inline-block">
            *TO BE CONTINUED IN PRODUCTION*
          </span>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-4 md:px-6 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-10">
          {/* Brand Colophon */}
          <div className="md:col-span-2">
            <div className="flex items-center gap-2 mb-3">
              <span className="text-2xl font-black font-sans tracking-tight text-ink uppercase">
                PANELVERSE
              </span>
              <span className="px-1.5 py-0.5 text-[10px] font-mono font-bold bg-comic-coral text-white border border-ink">
                ARCHIVE
              </span>
            </div>
            <p className="text-xs md:text-sm text-ink-muted leading-relaxed max-w-md mb-4">
              The creative engineering portfolio of{' '}
              <strong className="text-ink">Preeti Chikkali</strong>. Engineered with Next.js,
              TypeScript, Tailwind CSS, Framer Motion, and Node.js.
            </p>
            <div className="inline-block p-2 bg-comic-yellow/30 border-2 border-ink text-[11px] font-mono text-ink">
              💡 Designed as an intersection of sequential art and modern software craft.
            </div>
          </div>

          {/* Chapters Quick Links */}
          <div>
            <h4 className="text-xs font-mono font-bold text-ink uppercase tracking-wider mb-3">
              Chapters Index
            </h4>
            <ul className="space-y-1.5 text-xs font-mono text-ink-muted">
              <li>
                <a href="#about" className="hover:text-comic-coral transition-colors">
                  &gt; Act 01: Origin Story
                </a>
              </li>
              <li>
                <a href="#skills" className="hover:text-comic-coral transition-colors">
                  &gt; Act 02: Power Grid
                </a>
              </li>
              <li>
                <a href="#projects" className="hover:text-comic-coral transition-colors">
                  &gt; Act 03: Case Files
                </a>
              </li>
              <li>
                <a href="#experience" className="hover:text-comic-coral transition-colors">
                  &gt; Act 04: Story Arc
                </a>
              </li>
              <li>
                <a href="#research" className="hover:text-comic-coral transition-colors">
                  &gt; Act 05: Publications
                </a>
              </li>
            </ul>
          </div>

          {/* Social Channels & Back to Top */}
          <div>
            <h4 className="text-xs font-mono font-bold text-ink uppercase tracking-wider mb-3">
              Direct Frequency
            </h4>
            <div className="flex flex-col space-y-2 mb-4">
              <a
                href={portfolioData.profile.socials.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-xs font-mono text-ink hover:text-comic-coral transition-colors"
              >
                <Github className="w-3.5 h-3.5" />
                <span>GitHub Repository</span>
              </a>
              <a
                href={portfolioData.profile.socials.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-xs font-mono text-ink hover:text-comic-coral transition-colors"
              >
                <Linkedin className="w-3.5 h-3.5" />
                <span>LinkedIn Profile</span>
              </a>
              <a
                href={`mailto:${portfolioData.profile.socials.email}`}
                className="inline-flex items-center gap-2 text-xs font-mono text-ink hover:text-comic-coral transition-colors"
              >
                <Mail className="w-3.5 h-3.5" />
                <span>Direct Mail Dispatch</span>
              </a>
            </div>

            <button
              onClick={scrollToTop}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-mono font-bold uppercase text-ink bg-paper-card border-2 border-ink shadow-comic-sm hover:bg-comic-yellow hover:shadow-comic transition-all"
            >
              <ArrowUp className="w-3.5 h-3.5" />
              <span>Back to Top</span>
            </button>
          </div>
        </div>

        {/* Bottom Editorial Copyright */}
        <div className="pt-6 border-t-2 border-ink/15 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs font-mono text-ink-light">
          <div>
            &copy; {new Date().getFullYear()} Preeti Chikkali. All rights reserved.
          </div>
          <div className="flex items-center gap-1 text-[11px]">
            <span>Assembled with precision in Bangalore</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

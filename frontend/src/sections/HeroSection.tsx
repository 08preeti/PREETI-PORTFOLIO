'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Github, Linkedin, Mail, ArrowDown, Download, Sparkles, Terminal } from 'lucide-react';
import { portfolioData } from '@/lib/data';
import { PrimaryButton, SecondaryButton } from '@/components/ui/Buttons';
import { Sticker } from '@/components/ui/Sticker';
import { SpeechBubble } from '@/components/ui/SpeechBubble';
import { CharacterIllustration } from '@/components/ui/CharacterIllustration';
import { HalftoneBackground } from '@/components/ui/HalftoneBackground';

export const HeroSection: React.FC = () => {
  const { profile } = portfolioData;

  return (
    <section className="relative pt-24 pb-16 md:py-28 overflow-hidden">
      {/* Subtle Halftone Print Texture */}
      <HalftoneBackground variant="subtle" />

      <div className="max-w-6xl mx-auto px-4 md:px-6 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center">
          {/* Left Column: Narrative & Oversized Editorial Typography */}
          <div className="lg:col-span-7 text-left space-y-6">
            {/* Top Comic Speech Bubble */}
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              <SpeechBubble
                speaker="HERO INTRO"
                tailDirection="bottom-left"
                bg="bg-comic-yellow/30"
              >
                👋 Hello world! Welcome to the <strong>Panelverse</strong>.
              </SpeechBubble>
            </motion.div>

            {/* Title / Identity Badges */}
            <div className="flex flex-wrap items-center gap-2">
              <span className="px-3 py-1 text-xs font-mono font-bold tracking-wider uppercase text-ink bg-comic-yellow border-2 border-ink shadow-comic-sm">
                ISSUE #01
              </span>
              <span className="px-3 py-1 text-xs font-mono font-bold tracking-wider uppercase text-white bg-comic-coral border-2 border-ink shadow-comic-sm">
                {profile.title}
              </span>
              <span className="px-3 py-1 text-xs font-mono font-semibold tracking-wider text-ink-muted bg-paper-card border-2 border-ink">
                📍 {profile.location}
              </span>
            </div>

            {/* Oversized Expressive Headline */}
            <motion.h1
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="text-4xl sm:text-5xl md:text-6xl xl:text-7xl font-black tracking-tight text-ink uppercase font-sans leading-[1.05]"
            >
              {profile.name}
            </motion.h1>

            {/* Suggested Vision Headline with Comic Color Accents */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="p-4 md:p-5 bg-paper-card border-3 border-ink shadow-comic"
            >
              <div className="flex items-center gap-2 mb-1.5 text-xs font-mono text-ink-light">
                <Terminal className="w-3.5 h-3.5 text-comic-coral" />
                <span>CORE DIRECTIVE // MISSION STATEMENT</span>
              </div>
              <p className="text-lg md:text-2xl font-bold text-ink leading-snug font-sans">
                &ldquo;{profile.headline}&rdquo;
              </p>
              <p className="mt-2 text-xs md:text-sm text-ink-muted leading-relaxed font-medium">
                {profile.subheading}
              </p>
            </motion.div>

            {/* Small Tech Stack Stickers */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="flex flex-wrap items-center gap-2 pt-1"
            >
              <span className="text-xs font-mono font-bold text-ink uppercase mr-1">
                Tech Gear:
              </span>
              <Sticker label="Next.js 14" variant="yellow" rotation={-2} size="sm" />
              <Sticker label="TypeScript" variant="violet" rotation={2} size="sm" />
              <Sticker label="React" variant="cyan" rotation={-1} size="sm" />
              <Sticker label="Tailwind CSS" variant="coral" rotation={3} size="sm" />
              <Sticker label="Node.js" variant="mint" rotation={-2} size="sm" />
              <Sticker label="MongoDB" variant="white" rotation={1} size="sm" />
            </motion.div>

            {/* Action CTA Buttons & Social Links */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="flex flex-wrap items-center gap-4 pt-2"
            >
              <PrimaryButton
                href="#projects"
                icon={<ArrowDown className="w-4 h-4" />}
              >
                Explore Projects
              </PrimaryButton>

              <SecondaryButton
                href={profile.resumeUrl || "/preeti-chikkali-resume.pdf"}
                target="_blank"
                rel="noopener noreferrer"
                icon={<Download className="w-4 h-4" />}
              >
                Download Resume
              </SecondaryButton>

              {/* Social Channels */}
              <div className="flex items-center gap-2 pl-2">
                <a
                  href={profile.socials.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2.5 bg-paper-card border-2 border-ink shadow-comic-sm hover:bg-comic-yellow hover:shadow-comic transition-all"
                  aria-label="GitHub"
                >
                  <Github className="w-4 h-4 text-ink" />
                </a>
                <a
                  href={profile.socials.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2.5 bg-paper-card border-2 border-ink shadow-comic-sm hover:bg-comic-yellow hover:shadow-comic transition-all"
                  aria-label="LinkedIn"
                >
                  <Linkedin className="w-4 h-4 text-ink" />
                </a>
                <a
                  href={`mailto:${profile.socials.email}`}
                  className="p-2.5 bg-paper-card border-2 border-ink shadow-comic-sm hover:bg-comic-yellow hover:shadow-comic transition-all"
                  aria-label="Email"
                >
                  <Mail className="w-4 h-4 text-ink" />
                </a>
              </div>
            </motion.div>
          </div>

          {/* Right Column: Unique Illustrated Character Avatar Placeholder */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="lg:col-span-5 flex flex-col items-center justify-center relative"
          >
            <CharacterIllustration />

            {/* Quick Metrics Bar below Avatar */}
            <div className="w-full max-w-[340px] md:max-w-[420px] mt-4 grid grid-cols-4 gap-2">
              {profile.stats.map((stat, idx) => (
                <div
                  key={idx}
                  className="p-2 bg-paper-card border-2 border-ink text-center shadow-comic-sm"
                >
                  <div className="text-sm md:text-base font-black font-mono text-ink">
                    {stat.value}
                  </div>
                  <div className="text-[9px] md:text-[10px] font-mono text-ink-muted uppercase leading-tight truncate">
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

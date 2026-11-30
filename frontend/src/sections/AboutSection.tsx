'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Sparkles, Code, Cpu, Compass } from 'lucide-react';
import { portfolioData } from '@/lib/data';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { ComicPanel } from '@/components/ui/ComicPanel';
import { Sticker } from '@/components/ui/Sticker';
import { SpeechBubble } from '@/components/ui/SpeechBubble';

export const AboutSection: React.FC = () => {
  const { originStory } = portfolioData;

  const acts = [
    {
      ...originStory.act1,
      icon: <Sparkles className="w-5 h-5 text-comic-yellow" />,
      color: 'bg-comic-yellow',
      borderColor: 'border-comic-yellow',
    },
    {
      ...originStory.act2,
      icon: <Cpu className="w-5 h-5 text-comic-coral" />,
      color: 'bg-comic-coral',
      borderColor: 'border-comic-coral',
    },
    {
      ...originStory.act3,
      icon: <Compass className="w-5 h-5 text-comic-violet" />,
      color: 'bg-comic-violet',
      borderColor: 'border-comic-violet',
    },
  ];

  return (
    <section id="about" className="py-20 relative">
      <div className="max-w-6xl mx-auto px-4 md:px-6">
        <SectionHeading
          chapter="CHAPTER 01"
          title="The Origin Story"
          subtitle="How an insatiable curiosity for computational logic evolved into modern full-stack web engineering."
          soundEffect="*GENESIS*"
        />

        {/* Narrative Comic Strip Strip Panels */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 relative">
          {acts.map((act, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.5, delay: index * 0.15 }}
            >
              <ComicPanel
                tag={act.number}
                tagBg={act.color}
                soundEffect={index === 1 ? '*LEVEL UP*' : undefined}
                className="h-full flex flex-col justify-between"
              >
                <div>
                  {/* Panel Header */}
                  <div className="flex items-center justify-between mb-3 border-b-2 border-ink/10 pb-3">
                    <div className="flex items-center gap-2">
                      <div className="p-1.5 bg-ink text-white border border-ink">
                        {act.icon}
                      </div>
                      <h3 className="font-sans font-black text-lg md:text-xl text-ink uppercase">
                        {act.title}
                      </h3>
                    </div>
                    <Sticker label={act.sticker} variant="white" size="sm" rotation={index % 2 === 0 ? -2 : 2} />
                  </div>

                  {/* Subtitle */}
                  <p className="text-xs font-mono font-bold text-ink-light mb-4">
                    {'// '}{act.subtitle}
                  </p>

                  {/* Narrative Body */}
                  <p className="text-xs md:text-sm text-ink-muted leading-relaxed font-medium">
                    {act.content}
                  </p>
                </div>

                {/* Bottom Strip Annotation */}
                <div className="mt-6 pt-3 border-t-2 border-dashed border-ink/20 flex items-center justify-between text-[10px] font-mono text-ink-light">
                  <span>LOG #{index + 1}.0</span>
                  <span className="font-bold text-ink uppercase">ARCHIVED &bull; VERIFIED</span>
                </div>
              </ComicPanel>
            </motion.div>
          ))}
        </div>

        {/* Dialogue Interlude Banner */}
        <div className="mt-10 p-5 bg-comic-yellow/20 border-3 border-ink shadow-comic flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <span className="h-3 w-3 rounded-full bg-comic-coral animate-ping" />
            <p className="text-xs md:text-sm font-mono text-ink font-bold">
              💡 CORE ATTRIBUTE: Passionate about clean modular code, TypeScript type safety, and zero layout shift.
            </p>
          </div>
          <SpeechBubble tailDirection="left" speaker="DEV NOTE" className="shrink-0">
            No shortcuts, no compromises.
          </SpeechBubble>
        </div>
      </div>
    </section>
  );
};

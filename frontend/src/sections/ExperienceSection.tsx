'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Briefcase, Calendar, MapPin, CheckCircle2 } from 'lucide-react';
import { portfolioData, ExperienceItem } from '@/lib/data';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { ComicPanel } from '@/components/ui/ComicPanel';
import { Sticker } from '@/components/ui/Sticker';

export const ExperienceSection: React.FC = () => {
  const { experience } = portfolioData;

  return (
    <section id="experience" className="py-20 relative bg-paper-light border-y-3 border-ink">
      <div className="max-w-6xl mx-auto px-4 md:px-6">
        <SectionHeading
          chapter="CHAPTER 04"
          title="The Story Arc"
          subtitle="Chronological career milestones, leadership responsibilities, and architectural deliverables."
          soundEffect="*MILESTONE*"
        />

        {/* Timeline Container */}
        <div className="relative border-l-3 border-ink ml-3 md:ml-6 pl-6 md:pl-10 space-y-12">
          {experience.map((exp: ExperienceItem, idx: number) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.5, delay: idx * 0.15 }}
              className="relative"
            >
              {/* Comic Node Point on the Rail */}
              <div className="absolute -left-[35px] md:-left-[51px] top-6 w-6 h-6 rounded-full bg-comic-yellow border-3 border-ink shadow-comic-sm flex items-center justify-center">
                <div className="w-2 h-2 rounded-full bg-ink" />
              </div>

              {/* Episode Panel */}
              <ComicPanel
                tag={exp.arc}
                tagBg={idx === 0 ? 'bg-comic-coral text-white' : 'bg-comic-yellow'}
                className="w-full"
              >
                {/* Header Information */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-3 mb-4 border-b-2 border-ink">
                  <div>
                    <h3 className="font-sans font-black text-xl text-ink uppercase">
                      {exp.role}
                    </h3>
                    <div className="text-sm font-mono font-bold text-comic-coral">
                      @ {exp.company}
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center gap-2 text-xs font-mono text-ink-muted">
                    <span className="inline-flex items-center gap-1 bg-paper px-2 py-0.5 border border-ink">
                      <Calendar className="w-3.5 h-3.5" />
                      {exp.period}
                    </span>
                    <span className="inline-flex items-center gap-1 bg-paper px-2 py-0.5 border border-ink">
                      <MapPin className="w-3.5 h-3.5" />
                      {exp.location}
                    </span>
                  </div>
                </div>

                {/* Summary */}
                <p className="text-xs md:text-sm text-ink-muted leading-relaxed font-medium mb-4">
                  {exp.summary}
                </p>

                {/* Achievements List */}
                <div className="space-y-2 mb-5">
                  <div className="text-[10px] font-mono font-bold uppercase tracking-wider text-ink">
                    Key Deliverables:
                  </div>
                  {exp.achievements.map((ach: string, aIdx: number) => (
                    <div
                      key={aIdx}
                      className="flex items-start gap-2 text-xs font-mono text-ink-muted"
                    >
                      <CheckCircle2 className="w-3.5 h-3.5 text-comic-coral shrink-0 mt-0.5" />
                      <span>{ach}</span>
                    </div>
                  ))}
                </div>

                {/* Technologies Used Stickers */}
                <div className="flex flex-wrap gap-1.5 pt-3 border-t-2 border-dashed border-ink/20">
                  {exp.technologies.map((t: string, tIdx: number) => (
                    <Sticker
                      key={tIdx}
                      label={t}
                      variant={tIdx % 2 === 0 ? 'white' : 'violet'}
                      size="sm"
                    />
                  ))}
                </div>
              </ComicPanel>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

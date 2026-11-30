'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { portfolioData } from '@/lib/data';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { ComicPanel } from '@/components/ui/ComicPanel';
import { Sticker } from '@/components/ui/Sticker';

export const SkillsSection: React.FC = () => {
  const { skills } = portfolioData;

  return (
    <section id="skills" className="py-20 relative bg-paper-light border-y-3 border-ink">
      <div className="max-w-6xl mx-auto px-4 md:px-6">
        <SectionHeading
          chapter="CHAPTER 02"
          title="The Power Grid"
          subtitle="Battle-tested tools, runtime environments, and architectural competencies."
          soundEffect="*POW!*"
        />

        {/* 3-Column Skills Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {skills.map((category, catIdx) => (
            <motion.div
              key={catIdx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.5, delay: catIdx * 0.15 }}
            >
              <ComicPanel
                tag={category.badge}
                tagBg={
                  catIdx === 0
                    ? 'bg-comic-yellow'
                    : catIdx === 1
                    ? 'bg-comic-violet text-white'
                    : 'bg-comic-coral text-white'
                }
                className="h-full flex flex-col justify-between"
              >
                <div>
                  {/* Category Title */}
                  <div className="flex items-center justify-between mb-6 pb-2 border-b-2 border-ink">
                    <h3 className="font-sans font-black text-xl text-ink uppercase tracking-tight">
                      {category.title}
                    </h3>
                    <span className="text-[10px] font-mono font-bold text-ink-muted">
                      LVL 90+
                    </span>
                  </div>

                  {/* Skills List with Comic Gauges */}
                  <div className="space-y-4">
                    {category.skills.map((skill, sIdx) => (
                      <div key={sIdx} className="space-y-1.5">
                        <div className="flex items-center justify-between text-xs font-mono font-bold text-ink">
                          <span>{skill.name}</span>
                          <span className="text-[11px] text-ink-light">{skill.level}%</span>
                        </div>

                        {/* Comic Skill Gauge Bar */}
                        <div className="w-full h-3 bg-paper border-2 border-ink relative overflow-hidden shadow-comic-sm">
                          <motion.div
                            initial={{ width: 0 }}
                            whileInView={{ width: `${skill.level}%` }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.8, delay: 0.2 + sIdx * 0.08 }}
                            className="h-full bg-ink"
                            style={{
                              backgroundColor:
                                catIdx === 0
                                  ? '#FFDA79'
                                  : catIdx === 1
                                  ? '#8D8BFF'
                                  : '#FF7185',
                            }}
                          />
                        </div>

                        {/* Skill Context Note */}
                        <div className="text-[10px] font-mono text-ink-muted">
                          &gt; {skill.note}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Footer Gauge Note */}
                <div className="mt-8 pt-3 border-t-2 border-ink/10 flex items-center justify-between text-[10px] font-mono text-ink-light">
                  <span>MASTERY CHECK</span>
                  <span className="text-comic-coral font-bold font-mono">100% OPERATIONAL</span>
                </div>
              </ComicPanel>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

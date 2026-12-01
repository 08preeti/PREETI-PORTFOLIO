'use client';

import React, { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { Code2, Layout, Server, Database, ArrowRight, Sparkles } from 'lucide-react';
import { portfolioData } from '@/lib/data';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { Reveal } from '@/components/animations/Reveal';
import { SkillModal, SkillCategoryModalData } from '@/components/modals/SkillModal';

export const SkillsSection: React.FC = () => {
  const { skills } = portfolioData;
  const [selectedSkill, setSelectedSkill] = useState<SkillCategoryModalData | null>(null);
  const prefersReducedMotion = useReducedMotion();

  const categoryIcons = [Code2, Layout, Server, Database];

  return (
    <>
      <section id="skills" className="py-24 lg:py-28 relative overflow-hidden bg-white dark:bg-gray-950 transition-colors">
        <div className="max-w-6xl mx-auto px-4 md:px-6">
          <Reveal direction="up" className="mb-14">
            <SectionHeading
              badge="Technical Stack"
              title="Skills & Core Competencies"
              subtitle="Structured overview of programming languages, frontend ecosystems, backend runtimes, and databases."
              align="center"
            />
          </Reveal>

          {/* 4-Column Grid matching reference Skills.jsx & SkillCard.jsx */}
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6 lg:gap-8 auto-rows-fr">
            {skills.map((category, catIdx) => {
              const Icon = categoryIcons[catIdx % categoryIcons.length] || Sparkles;
              return (
                <Reveal
                  key={catIdx}
                  direction="up"
                  className="group relative flex h-full flex-col overflow-hidden bg-surface-50/70 dark:bg-gray-900/60 border border-gray-200/80 dark:border-gray-800 hover:border-brand-300 dark:hover:border-brand-700/60 rounded-3xl transition-all duration-300 hover:-translate-y-2 hover:shadow-[0_14px_30px_-8px_rgba(83,109,254,0.22)] shadow-soft-sm"
                >
                  {/* Subtle Corner Label */}
                  <div className="absolute top-0 right-0 bg-brand-500 text-white px-3 py-1 text-[10px] font-mono font-semibold uppercase tracking-wider rounded-bl-xl">
                    Dossier
                  </div>

                  <div className="flex flex-1 flex-col p-6 sm:p-7 relative z-10">
                    {/* Top Bar with Rotating/Scaling Icon Box matching SkillCard.jsx */}
                    <div className="flex justify-between items-start mb-6">
                      <motion.div
                        whileHover={prefersReducedMotion ? undefined : { rotate: -8, scale: 1.1 }}
                        transition={{ type: 'spring', stiffness: 300, damping: 18 }}
                        className="w-12 h-12 rounded-2xl bg-white dark:bg-gray-800 border border-gray-200/80 dark:border-gray-700 flex items-center justify-center text-brand-600 dark:text-brand-400 shadow-soft-xs"
                      >
                        <Icon className="w-6 h-6" />
                      </motion.div>

                      <span className="text-[10px] font-mono font-semibold uppercase tracking-wider text-brand-600 dark:text-brand-400 pt-5">
                        {category.badge}
                      </span>
                    </div>

                    <h3 className="font-heading font-bold text-lg text-gray-900 dark:text-gray-100 mb-5">
                      {category.title}
                    </h3>

                    {/* Animated Skill Bars matching SkillCard.jsx */}
                    <div className="space-y-4 mb-6">
                      {category.skills.map((skill, sIdx) => (
                        <div key={sIdx} className="space-y-1.5">
                          <div className="flex items-center justify-between text-xs font-medium text-gray-800 dark:text-gray-200">
                            <span>{skill.name}</span>
                            <span className="font-mono text-[11px] text-gray-500 dark:text-gray-400">
                              {skill.level}%
                            </span>
                          </div>

                          <div className="w-full h-2 bg-gray-200/80 dark:bg-gray-800 rounded-full overflow-hidden p-0.5">
                            <motion.div
                              initial={prefersReducedMotion ? { width: `${skill.level}%` } : { width: 0 }}
                              whileInView={{ width: `${skill.level}%` }}
                              viewport={{ once: false, amount: 0.2 }}
                              transition={{ duration: 1, delay: 0.08 * sIdx, ease: 'easeOut' }}
                              className="h-full bg-gradient-to-r from-brand-500 to-indigo-600 rounded-full"
                            />
                          </div>

                          <p className="text-[10px] text-gray-500 dark:text-gray-400 font-mono truncate">
                            &gt; {skill.note}
                          </p>
                        </div>
                      ))}
                    </div>

                    {/* Divider */}
                    <div className="mt-auto mb-4 h-[1px] bg-gray-200/70 dark:bg-gray-800" />

                    {/* View Details Button with exact slide + tap animation */}
                    <motion.button
                      whileHover={prefersReducedMotion ? undefined : { x: 6 }}
                      whileTap={prefersReducedMotion ? undefined : { scale: 0.95 }}
                      onClick={() => setSelectedSkill(category as any)}
                      className="w-full inline-flex items-center justify-center gap-1.5 text-xs font-semibold py-2.5 px-3 rounded-xl bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-200 hover:bg-brand-500 hover:text-white dark:hover:bg-brand-500 border border-gray-200/80 dark:border-gray-700 transition-colors shadow-soft-xs"
                    >
                      <span>View Dossier</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </motion.button>
                  </div>

                  {/* Hover Glow matching SkillCard.jsx */}
                  <div className="pointer-events-none absolute inset-0 opacity-0 group-hover:opacity-100 transition duration-500 bg-gradient-to-br from-brand-500/10 via-transparent to-transparent" />
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* Detail Modal */}
      <SkillModal
        open={Boolean(selectedSkill)}
        data={selectedSkill}
        onClose={() => setSelectedSkill(null)}
      />
    </>
  );
};

'use client';

import React, { useRef } from 'react';
import { motion, useScroll, useSpring, useReducedMotion } from 'framer-motion';
import { Calendar, MapPin, Building2, GraduationCap, Briefcase, CheckCircle2, Sparkles } from 'lucide-react';
import { portfolioData } from '@/lib/data';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { Reveal } from '@/components/animations/Reveal';

interface MilestoneItem {
  period: string;
  role: string;
  company: string;
  location: string;
  summary: string;
  achievements: string[];
  technologies: string[];
  type: 'education' | 'experience';
  reverse: boolean;
}

export const ExperienceSection: React.FC = () => {
  const { experience } = portfolioData;
  const timelineRef = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ['start 80%', 'end 60%'],
  });

  const lineScaleY = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 24,
    mass: 0.4,
  });

  const milestones: MilestoneItem[] = [
    {
      period: '2022 – 2026',
      role: 'Bachelor of Technology in Computer Science',
      company: 'Sandip University',
      location: 'Nashik, India',
      summary:
        'Rigorous coursework in Data Structures, Algorithms, Computer Networks, and DBMS. Maintained academic distinction with an 8.46 CGPA.',
      achievements: [
        'Graduating with 8.46 CGPA and Academic Honors',
        'Authored and published research paper on HireMate in IRJMETS Journal',
      ],
      technologies: ['C++', 'Python', 'Java', 'SQL', 'Algorithms'],
      type: 'education',
      reverse: false,
    },
    ...experience.map((exp, idx) => ({
      period: exp.period,
      role: exp.role,
      company: exp.company,
      location: exp.location,
      summary: exp.summary,
      achievements: exp.achievements,
      technologies: exp.technologies,
      type: 'experience' as const,
      reverse: (idx + 1) % 2 === 1,
    })),
  ];

  return (
    <section id="experience" className="py-24 lg:py-28 relative overflow-hidden bg-white dark:bg-gray-950 transition-colors">
      <div className="max-w-6xl mx-auto px-4 md:px-6 relative z-10">
        <Reveal direction="up" className="mb-16">
          <SectionHeading
            badge="Chronology"
            title="Experience & Education Journey"
            subtitle="Academic foundation and real-world software engineering across four progressive industry internships."
            align="center"
          />
        </Reveal>

        {/* Central Vertical Timeline Container matching reference Timeline.jsx */}
        <div ref={timelineRef} className="relative max-w-5xl mx-auto">
          {/* Desktop Scroll-Drawn Center Line */}
          <div className="hidden md:block absolute left-1/2 top-4 bottom-4 w-1 bg-gray-200/70 dark:bg-gray-800/80 -translate-x-1/2 rounded-full overflow-hidden">
            <motion.div
              style={{ scaleY: prefersReducedMotion ? 1 : lineScaleY, transformOrigin: 'top' }}
              className="w-full h-full bg-gradient-to-b from-brand-500 via-indigo-500 to-brand-400 rounded-full"
            />
          </div>

          {/* Mobile Scroll-Drawn Left Line */}
          <div className="md:hidden absolute left-5 top-4 bottom-4 w-1 bg-gray-200/70 dark:bg-gray-800/80 rounded-full overflow-hidden">
            <motion.div
              style={{ scaleY: prefersReducedMotion ? 1 : lineScaleY, transformOrigin: 'top' }}
              className="w-full h-full bg-gradient-to-b from-brand-500 to-indigo-500 rounded-full"
            />
          </div>

          <div className="space-y-12 sm:space-y-16 lg:space-y-20">
            {milestones.map((item, idx) => {
              const isEven = item.reverse;
              const Icon = item.type === 'education' ? GraduationCap : Briefcase;

              return (
                <div
                  key={idx}
                  className={`relative flex flex-col items-center ${
                    isEven ? 'md:flex-row-reverse' : 'md:flex-row'
                  }`}
                >
                  {/* Content Card with Directional Reveal + Spring Hover matching Timeline.jsx */}
                  <div
                    className={`w-full md:w-1/2 pl-12 md:pl-0 ${
                      isEven ? 'md:pl-14' : 'md:pr-14'
                    }`}
                  >
                    <Reveal direction={isEven ? 'right' : 'left'}>
                      <motion.div
                        whileHover={
                          prefersReducedMotion
                            ? undefined
                            : {
                                y: -10,
                                rotate: -1,
                                scale: 1.02,
                              }
                        }
                        transition={{
                          type: 'spring',
                          stiffness: 250,
                        }}
                        className="group relative overflow-hidden bg-surface-50/70 dark:bg-gray-900/60 border border-gray-200/80 dark:border-gray-800 hover:border-brand-300 dark:hover:border-brand-700/60 rounded-3xl p-6 sm:p-7 transition-colors duration-300 shadow-soft-sm hover:shadow-soft-lg"
                      >
                        {/* Top-Right Status Pill */}
                        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-brand-500 text-white text-[10px] font-mono font-semibold uppercase tracking-wider mb-4 shadow-soft-xs">
                          <span>{item.type === 'education' ? 'Foundation' : 'Milestone'}</span>
                        </div>

                        {/* Spinning/Scaling Icon Box matching Timeline.jsx */}
                        <div className="flex items-start justify-between gap-4 mb-4">
                          <motion.div
                            whileHover={prefersReducedMotion ? undefined : { rotate: 360, scale: 1.15 }}
                            transition={{ duration: 0.6 }}
                            className="flex h-12 w-12 items-center justify-center rounded-2xl border border-brand-200 dark:border-brand-800 bg-white dark:bg-gray-800 text-brand-600 dark:text-brand-400 shadow-soft-xs shrink-0"
                          >
                            <Icon className="w-6 h-6" />
                          </motion.div>

                          <div className="text-right">
                            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-white dark:bg-gray-800 border border-gray-200/60 dark:border-gray-700/60 text-xs font-mono font-medium text-brand-600 dark:text-brand-400">
                              <Calendar className="w-3.5 h-3.5" />
                              {item.period}
                            </span>
                            <span className="text-[11px] text-gray-500 dark:text-gray-400 font-mono flex items-center justify-end gap-1 mt-1">
                              <MapPin className="w-3 h-3" />
                              {item.location}
                            </span>
                          </div>
                        </div>

                        {/* Title and Company */}
                        <h3 className="font-heading font-bold text-lg sm:text-xl text-gray-900 dark:text-gray-100 group-hover:text-brand-600 dark:group-hover:text-brand-400 transition-colors">
                          {item.role}
                        </h3>
                        <div className="flex items-center gap-1.5 text-sm font-semibold text-brand-600 dark:text-brand-400 mt-1 mb-3">
                          <Building2 className="w-4 h-4" />
                          <span>{item.company}</span>
                        </div>

                        {/* Summary */}
                        <p className="text-xs sm:text-sm text-gray-600 dark:text-gray-300 leading-relaxed mb-4 font-normal">
                          {item.summary}
                        </p>

                        {/* Achievements */}
                        <div className="space-y-1.5 mb-4">
                          {item.achievements.map((ach: string, aIdx: number) => (
                            <div
                              key={aIdx}
                              className="flex items-start gap-2 text-xs text-gray-700 dark:text-gray-300"
                            >
                              <CheckCircle2 className="w-3.5 h-3.5 text-brand-500 shrink-0 mt-0.5" />
                              <span>{ach}</span>
                            </div>
                          ))}
                        </div>

                        {/* Tech tags */}
                        <div className="flex flex-wrap gap-1.5 pt-3 border-t border-gray-200/60 dark:border-gray-800/80">
                          {item.technologies.map((t: string, tIdx: number) => (
                            <span
                              key={tIdx}
                              className="px-2 py-0.5 text-[11px] font-mono rounded-md bg-white dark:bg-gray-800 text-gray-600 dark:text-gray-400 border border-gray-200/60 dark:border-gray-700/60"
                            >
                              {t}
                            </span>
                          ))}
                        </div>

                        {/* Animated Bottom Progress Accent Line matching Timeline.jsx */}
                        <motion.div
                          initial={prefersReducedMotion ? { width: '100%' } : { width: 0 }}
                          whileInView={{ width: '100%' }}
                          viewport={{ once: false, amount: 0.3 }}
                          transition={{ duration: 0.9 }}
                          className="mt-6 h-1 bg-gradient-to-r from-brand-500 to-indigo-500 rounded-full"
                        />
                      </motion.div>
                    </Reveal>
                  </div>

                  {/* Desktop Animated Timeline Dot matching Timeline.jsx */}
                  <motion.div
                    initial={prefersReducedMotion ? false : { scale: 0, rotate: -180 }}
                    whileInView={{ scale: 1, rotate: 0 }}
                    viewport={{ once: false, amount: 0.4 }}
                    transition={{
                      type: 'spring',
                      stiffness: 220,
                      damping: 12,
                    }}
                    className="hidden md:flex absolute left-1/2 -translate-x-1/2 w-10 h-10 rounded-full bg-white dark:bg-gray-900 border-2 border-brand-500 z-20 items-center justify-center shadow-[0_0_20px_rgba(83,109,254,0.45)]"
                  >
                    <motion.div
                      animate={prefersReducedMotion ? undefined : { scale: [1, 1.35, 1] }}
                      transition={{ repeat: Infinity, duration: 2 }}
                      className="w-3 h-3 rounded-full bg-brand-500"
                    />
                  </motion.div>

                  {/* Mobile Node Dot */}
                  <motion.div
                    initial={prefersReducedMotion ? false : { scale: 0 }}
                    whileInView={{ scale: 1 }}
                    viewport={{ once: false, amount: 0.4 }}
                    transition={{ type: 'spring', stiffness: 220, damping: 14 }}
                    className="md:hidden absolute left-5 -translate-x-1/2 top-7 w-7 h-7 rounded-full bg-white dark:bg-gray-900 border-2 border-brand-500 flex items-center justify-center z-20 shadow-soft-xs"
                  >
                    <div className="w-2.5 h-2.5 rounded-full bg-brand-500" />
                  </motion.div>

                  {/* Empty Opposite Column for 50/50 alignment */}
                  <div className={`hidden md:block md:w-1/2 ${isEven ? 'md:pr-14' : 'md:pl-14'}`} />
                </div>
              );
            })}
          </div>

          {/* Ending Chapter Banner Card matching Timeline.jsx */}
          <Reveal direction="up" offset={['start 98%', 'start 78%']}>
            <motion.div
              whileHover={prefersReducedMotion ? undefined : { scale: 1.05, rotate: -2 }}
              transition={{ type: 'spring', stiffness: 250 }}
              className="mt-20 flex justify-center"
            >
              <div className="rounded-3xl border border-brand-200/80 dark:border-brand-800/80 bg-brand-50/70 dark:bg-brand-950/50 px-6 py-6 sm:px-10 sm:py-7 shadow-soft-md text-center max-w-lg">
                <div className="inline-flex items-center gap-1.5 text-xs font-mono font-semibold uppercase tracking-widest text-brand-600 dark:text-brand-400 mb-2">
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>Continuing Forward</span>
                </div>
                <h3 className="text-xl sm:text-2xl font-heading font-bold text-gray-900 dark:text-gray-100">
                  The Next Chapter...
                </h3>
                <p className="mt-2 text-xs sm:text-sm text-gray-600 dark:text-gray-300">
                  Focused on engineering impactful software systems and contributing to high-velocity engineering teams.
                </p>
              </div>
            </motion.div>
          </Reveal>
        </div>
      </div>
    </section>
  );
};

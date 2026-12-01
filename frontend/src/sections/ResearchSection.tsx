'use client';

import React, { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { BookOpen, ArrowUpRight, GraduationCap, Briefcase, Sparkles, Award } from 'lucide-react';
import { portfolioData } from '@/lib/data';
import { PublicationData, CertificationData } from '@/types';
import { Reveal } from '@/components/animations/Reveal';

interface ResearchSectionProps {
  publicationsData?: PublicationData[];
  certificationsData?: CertificationData[];
}

interface ArchiveCard {
  id: string;
  badge: string;
  year: string;
  icon: typeof BookOpen;
  title: string;
  subtitle: string;
  description: string;
  tags: string[];
  link: string;
  actionLabel: string;
  imageUrl?: string;
}

export const ResearchSection: React.FC<ResearchSectionProps> = ({
  publicationsData,
  certificationsData,
}) => {
  const prefersReducedMotion = useReducedMotion();
  const [brokenImages, setBrokenImages] = useState<Record<string, boolean>>({});

  const livePubs: ArchiveCard[] =
    publicationsData && publicationsData.length > 0
      ? publicationsData.map((pub, idx) => ({
          id: pub._id || `pub-${idx}`,
          badge: 'PUBLISHED RESEARCH',
          year: pub.year,
          icon: BookOpen,
          title: pub.title,
          subtitle: pub.venue + (pub.doi ? ` • ${pub.doi}` : ''),
          description: pub.abstract,
          tags: Array.isArray(pub.tags) ? pub.tags : [],
          link: pub.url || 'https://www.irjmets.com',
          actionLabel: 'Read Publication',
          imageUrl: pub.imageUrl || '',
        }))
      : portfolioData.publications.map((pub, idx) => ({
          id: `pub-fallback-${idx}`,
          badge: 'PUBLISHED RESEARCH',
          year: pub.year,
          icon: BookOpen,
          title: pub.title,
          subtitle: pub.venue + (pub.doi ? ` • ${pub.doi}` : ''),
          description: pub.abstract,
          tags: pub.tags,
          link: pub.url || 'https://www.irjmets.com',
          actionLabel: 'Read Journal Index',
          imageUrl: pub.imageUrl || '',
        }));

  const liveCerts: ArchiveCard[] =
    certificationsData && certificationsData.length > 0
      ? certificationsData.map((cert, idx) => ({
          id: cert._id || `cert-${idx}`,
          badge: 'CERTIFICATION',
          year: cert.issueDate,
          icon: Award,
          title: cert.name,
          subtitle: cert.issuer + (cert.credentialId ? ` • ID: ${cert.credentialId}` : ''),
          description: `Verified credential issued by ${cert.issuer}${cert.expiryDate ? ` (${cert.expiryDate})` : ''}.`,
          tags: [cert.issuer, cert.issueDate].filter(Boolean),
          link: cert.credentialUrl || '',
          actionLabel: cert.credentialUrl ? 'Verify Credential' : 'Verified Credential',
          imageUrl: cert.imageUrl || '',
        }))
      : [];

  const milestoneFallbacks: ArchiveCard[] = [
    {
      id: 'academic-honors',
      badge: 'ACADEMIC HONORS',
      year: '2022 – 2026',
      icon: GraduationCap,
      title: 'B.Tech in Computer Science',
      subtitle: 'Sandip University • 8.46 CGPA',
      description:
        'Graduating with Academic Honors in Computer Science & Engineering. Strong core grounding in Data Structures, Relational DBMS, and Network Protocols.',
      tags: ['8.46 / 10 CGPA', 'Algorithms', 'Software Engineering'],
      link: '',
      actionLabel: 'Verified Degree',
    },
    {
      id: 'industry-internships',
      badge: 'INDUSTRY EXPERIENCE',
      year: '2024 – 2026',
      icon: Briefcase,
      title: '4 Production Internships',
      subtitle: 'Agile Software Engineering Teams',
      description:
        'Successfully completed competitive internships at NerdTech, Denk Fabrik, Unified Mentor, and Edustation, delivering REST APIs, OCR pipelines, and payment checkouts.',
      tags: ['Full-Stack MERN', 'Tesseract.js OCR', 'CI/CD Pipelines'],
      link: '#experience',
      actionLabel: 'View Timeline',
    },
  ];

  const achievements: ArchiveCard[] = [...livePubs, ...liveCerts, ...milestoneFallbacks];

  return (
    <section id="research" className="py-24 lg:py-28 relative overflow-hidden bg-surface-50 dark:bg-gray-950/60 transition-colors">
      <div className="max-w-6xl mx-auto px-4 md:px-6 relative z-10">
        {/* Heading + Hoverable Count Pill */}
        <Reveal direction="up" className="mb-14">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div>
              <span className="text-xs font-mono font-medium text-brand-600 dark:text-brand-400 uppercase tracking-widest block mb-2">
                Scholarly &amp; Professional
              </span>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold font-heading text-gray-900 dark:text-gray-50 tracking-tight leading-none">
                Research &amp; Achievements
              </h2>
              <div className="h-1 w-14 bg-brand-500 rounded-full my-3" />
              <p className="text-sm sm:text-base text-gray-600 dark:text-gray-400 max-w-xl leading-relaxed">
                Peer-reviewed scholarly publications, academic honors, certifications, and verified engineering milestones.
              </p>
            </div>

            <motion.div
              whileHover={prefersReducedMotion ? undefined : { scale: 1.05, rotate: 2 }}
              transition={{ type: 'spring', stiffness: 300, damping: 18 }}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white dark:bg-gray-900 border border-gray-200/80 dark:border-gray-800 text-xs font-semibold text-gray-800 dark:text-gray-200 shadow-soft-sm self-start md:self-auto cursor-default"
            >
              <span className="w-2 h-2 rounded-full bg-brand-500" />
              <span>{achievements.length} Major Milestones</span>
            </motion.div>
          </div>
        </Reveal>

        {/* 3-Column Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8 auto-rows-fr">
          {achievements.map((item, index) => {
            const Icon = item.icon;
            const showCover = Boolean(item.imageUrl && !brokenImages[item.id]);

            return (
              <Reveal key={item.id} direction="up" className="h-full">
                <motion.div
                  initial="rest"
                  whileHover={prefersReducedMotion ? undefined : 'hover'}
                  variants={{
                    rest: { y: 0, scale: 1 },
                    hover: { y: -6, scale: 1.02 },
                  }}
                  transition={{ type: 'spring', stiffness: 220 }}
                  className="group relative flex h-full w-full flex-col overflow-hidden rounded-3xl border border-gray-200/80 dark:border-gray-800 hover:border-brand-300 dark:hover:border-brand-700/60 bg-white dark:bg-gray-900 p-6 sm:p-7 shadow-soft-sm hover:shadow-soft-lg transition-colors duration-300"
                >
                  {/* Diagonal Shine Sweep on Hover */}
                  {!prefersReducedMotion && (
                    <motion.div
                      variants={{
                        rest: { x: '-160%' },
                        hover: { x: '380%', transition: { duration: 0.9 } },
                      }}
                      className="pointer-events-none absolute inset-y-0 w-24 -skew-x-12 bg-gradient-to-r from-transparent via-white/40 dark:via-white/10 to-transparent z-20"
                    />
                  )}

                  {/* Optional Uploaded Cover / Certificate Image */}
                  {showCover && (
                    <div className="mb-5 aspect-video w-full overflow-hidden rounded-2xl border border-gray-100 dark:border-gray-800 bg-gray-100 dark:bg-gray-800">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={item.imageUrl}
                        alt={item.title}
                        onError={() =>
                          setBrokenImages((prev) => ({ ...prev, [item.id]: true }))
                        }
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                      />
                    </div>
                  )}

                  {/* Top-Right Hover Tilting Badge */}
                  <div className="flex items-center justify-between pb-4 border-b border-gray-100 dark:border-gray-800 mb-5">
                    <motion.div
                      whileHover={prefersReducedMotion ? undefined : { rotate: 360, scale: 1.15 }}
                      transition={{ duration: 0.6 }}
                      className="w-13 h-13 p-3 rounded-2xl bg-brand-50 dark:bg-brand-950/50 border border-brand-100 dark:border-brand-900 flex items-center justify-center text-brand-600 dark:text-brand-400 shadow-soft-xs"
                    >
                      <Icon className="w-6 h-6" />
                    </motion.div>

                    <motion.div
                      whileHover={prefersReducedMotion ? undefined : { rotate: 8, scale: 1.1 }}
                      className="text-right"
                    >
                      <span className="inline-block px-2.5 py-1 rounded-lg bg-brand-500 text-white text-[10px] font-mono font-semibold uppercase tracking-wider shadow-soft-xs">
                        {item.badge}
                      </span>
                      <span className="block text-xs font-mono text-gray-500 dark:text-gray-400 mt-1">
                        {item.year}
                      </span>
                    </motion.div>
                  </div>

                  <div className="flex-1 flex flex-col">
                    <h3 className="font-heading font-bold text-lg sm:text-xl text-gray-900 dark:text-gray-100 group-hover:text-brand-600 dark:group-hover:text-brand-400 transition-colors mb-1">
                      {item.title}
                    </h3>

                    <p className="text-xs font-mono text-brand-600 dark:text-brand-400 mb-3.5">
                      {item.subtitle}
                    </p>

                    <p className="text-sm text-gray-600 dark:text-gray-300 leading-relaxed font-normal mb-5">
                      {item.description}
                    </p>

                    {/* Tags */}
                    <div className="flex flex-wrap gap-1.5 mb-6">
                      {item.tags.map((tag, tIdx) => (
                        <span
                          key={tIdx}
                          className="px-2.5 py-1 text-xs font-mono rounded-lg bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-400 border border-gray-200/60 dark:border-gray-700/60"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>

                    {/* Animated Progress Line */}
                    <motion.div
                      initial={prefersReducedMotion ? { width: '100%' } : { width: 0 }}
                      whileInView={{ width: '100%' }}
                      viewport={{ once: false, amount: 0.2 }}
                      transition={{ duration: 1, delay: index * 0.1 }}
                      className="mt-auto h-0.5 bg-gradient-to-r from-brand-500 to-indigo-500 rounded-full mb-4"
                    />

                    {/* Footer Action */}
                    <div className="flex items-center justify-between text-xs pr-6">
                      <span className="font-mono text-gray-400 dark:text-gray-500">PEER VERIFIED</span>
                      {item.link ? (
                        <a
                          href={item.link}
                          target={item.link.startsWith('http') ? '_blank' : '_self'}
                          rel={item.link.startsWith('http') ? 'noopener noreferrer' : ''}
                          className="font-semibold text-brand-600 dark:text-brand-400 hover:text-brand-700 inline-flex items-center gap-1 transition-colors"
                        >
                          <span>{item.actionLabel}</span>
                          <ArrowUpRight className="w-3.5 h-3.5" />
                        </a>
                      ) : (
                        <span className="font-semibold text-emerald-600 dark:text-emerald-400">
                          {item.actionLabel}
                        </span>
                      )}
                    </div>
                  </div>

                  {/* Subtle Floating Corner Accent Star */}
                  <motion.div
                    animate={
                      prefersReducedMotion
                        ? undefined
                        : {
                            rotate: [-8, 8, -8],
                            scale: [1, 1.1, 1],
                          }
                    }
                    transition={{ repeat: Infinity, duration: 2.5 }}
                    className="absolute bottom-3 right-3 flex h-7 w-7 items-center justify-center rounded-full border border-brand-200 dark:border-brand-800 bg-brand-50 dark:bg-brand-950/60 text-brand-600 dark:text-brand-400 shadow-soft-xs pointer-events-none"
                  >
                    <Sparkles className="w-3.5 h-3.5" />
                  </motion.div>
                </motion.div>
              </Reveal>
            );
          })}
        </div>

        {/* Bottom Highlight Banner Card */}
        <Reveal direction="up" offset={['start 98%', 'start 78%']}>
          <motion.div
            whileHover={prefersReducedMotion ? undefined : { scale: 1.03, rotate: -1 }}
            transition={{ type: 'spring', stiffness: 220 }}
            className="relative mt-14 lg:mt-20 overflow-hidden rounded-3xl border border-brand-200/80 dark:border-brand-800/80 bg-gradient-to-br from-brand-50 via-white to-indigo-50/70 dark:from-brand-950/60 dark:via-gray-900 dark:to-indigo-950/40 shadow-soft-md"
          >
            {!prefersReducedMotion && (
              <motion.div
                animate={{ x: ['-120%', '350%'] }}
                transition={{ repeat: Infinity, duration: 5, ease: 'linear' }}
                className="pointer-events-none absolute inset-y-0 w-36 -skew-x-12 bg-gradient-to-r from-transparent via-brand-500/10 dark:via-white/10 to-transparent"
              />
            )}

            <div className="relative z-10 px-6 py-8 sm:px-10 sm:py-10 text-center">
              <motion.span
                animate={
                  prefersReducedMotion
                    ? undefined
                    : {
                        rotate: [-4, 4, -4],
                        scale: [1, 1.08, 1],
                      }
                }
                transition={{ repeat: Infinity, duration: 2.2 }}
                className="mb-4 inline-block rounded-full border border-brand-200 dark:border-brand-800 bg-white dark:bg-gray-900 px-4 py-1.5 text-xs font-mono font-semibold uppercase tracking-wider text-brand-600 dark:text-brand-400 shadow-soft-xs"
              >
                Continuous Growth
              </motion.span>

              <h3 className="font-heading font-bold text-2xl sm:text-3xl text-gray-900 dark:text-gray-100">
                Every Milestone Opens a New Chapter
              </h3>

              <p className="mx-auto mt-3 max-w-2xl text-sm sm:text-base text-gray-600 dark:text-gray-300 leading-relaxed">
                Every publication, internship, and academic milestone has strengthened my foundation in building resilient, production-grade full-stack software.
              </p>
            </div>
          </motion.div>
        </Reveal>
      </div>
    </section>
  );
};

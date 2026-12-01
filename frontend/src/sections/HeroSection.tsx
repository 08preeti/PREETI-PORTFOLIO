'use client';

import React, { useRef, useState } from 'react';
import { motion, useScroll, useTransform, useReducedMotion } from 'framer-motion';
import { Github, Linkedin, Mail, FileText, Code2, ArrowRight } from 'lucide-react';
import { portfolioData } from '@/lib/data';
import { ProfileData } from '@/types';

interface HeroSectionProps {
  profileData?: ProfileData | null;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ profileData }) => {
  const fallback = portfolioData.profile;
  const profile = {
    ...fallback,
    ...(profileData || {}),
    socials: { ...fallback.socials, ...(profileData?.socials || {}) },
    stats:
      profileData?.stats && profileData.stats.length > 0
        ? profileData.stats
        : fallback.stats,
  };

  const [avatarError, setAvatarError] = useState(false);
  const avatarSrc =
    profile.avatarUrl &&
    profile.avatarUrl !== '/images/avatar-placeholder.svg' &&
    !avatarError
      ? profile.avatarUrl
      : '';

  const heroRef = useRef<HTMLElement>(null);
  const prefersReducedMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });

  // Scroll-linked parallax behavior matching reference Hero.jsx
  const textMove = useTransform(scrollYProgress, [0, 1], prefersReducedMotion ? [0, 0] : [0, -180]);
  const imageMove = useTransform(scrollYProgress, [0, 1], prefersReducedMotion ? [0, 0] : [0, 180]);
  const imageRotate = useTransform(scrollYProgress, [0, 1], prefersReducedMotion ? [0, 0] : [0, 8]);
  const fade = useTransform(scrollYProgress, [0, 0.8], prefersReducedMotion ? [1, 1] : [1, 0]);
  const imageScale = useTransform(scrollYProgress, [0, 0.8], prefersReducedMotion ? [1, 1] : [1, 0.92]);

  return (
    <section
      ref={heroRef}
      id="hero"
      className="relative min-h-screen flex items-center justify-center overflow-hidden pt-28 md:pt-36 pb-12 bg-surface-50 dark:bg-gray-950 transition-colors"
    >
      {/* Subtle Ambient Background Gradient */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[650px] h-[380px] bg-gradient-to-tr from-brand-500/12 via-indigo-500/8 to-transparent blur-[120px] rounded-full pointer-events-none" />

      <div className="max-w-6xl mx-auto px-4 md:px-6 w-full grid md:grid-cols-12 gap-10 lg:gap-8 items-center relative z-10">
        {/* LEFT CONTENT */}
        <motion.div
          style={{
            x: textMove,
            opacity: fade,
          }}
          initial={prefersReducedMotion ? false : { opacity: 0, x: -120 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.9 }}
          className="md:col-span-6 space-y-6"
        >
          {/* Availability / Role Tag */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, x: -80, rotate: -6 }}
            animate={{ opacity: 1, x: 0, rotate: -1 }}
            transition={{ delay: 0.2, duration: 0.6 }}
            className="inline-flex items-center gap-2 bg-brand-50 dark:bg-brand-950/60 text-brand-700 dark:text-brand-300 border border-brand-200/80 dark:border-brand-800/80 px-4 py-1.5 rounded-full text-xs font-mono font-semibold uppercase tracking-wider shadow-soft-xs"
          >
            <Code2 className="w-3.5 h-3.5 text-brand-600 dark:text-brand-400" />
            <span>{profile.status || 'Available for Engineering Roles'}</span>
          </motion.div>

          {/* Main Display Heading */}
          <motion.h1
            initial={prefersReducedMotion ? false : { opacity: 0, x: -150 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.4, duration: 0.8 }}
            className="font-heading font-bold text-4xl sm:text-5xl lg:text-6xl leading-[1.05] text-gray-900 dark:text-gray-50 tracking-tight"
          >
            Hi, I&apos;m{' '}
            <span className="bg-gradient-to-r from-brand-600 to-indigo-600 bg-clip-text text-transparent">
              {profile.name}
            </span>
            .
            <span className="block text-xl sm:text-2xl lg:text-3xl font-semibold text-gray-700 dark:text-gray-300 mt-3">
              {profile.title}
            </span>
          </motion.h1>

          {/* Intro Paragraph */}
          <motion.p
            initial={prefersReducedMotion ? false : { opacity: 0, x: -80 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.7, duration: 0.7 }}
            className="text-base sm:text-lg max-w-lg border-l-4 border-brand-500 pl-5 py-1.5 text-gray-600 dark:text-gray-300 leading-relaxed"
          >
            Building robust, scalable web applications and high-performance APIs. Sandip University B.Tech CSE (8.46 CGPA), published researcher, with experience across 4 internships.
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.0, duration: 0.6 }}
            className="flex flex-wrap gap-4 pt-2"
          >
            <motion.button
              whileHover={{ y: -3, scale: 1.02 }}
              whileTap={{ scale: 0.96 }}
              onClick={() =>
                document.querySelector('#projects')?.scrollIntoView({
                  behavior: 'smooth',
                })
              }
              className="px-7 py-3.5 bg-brand-500 hover:bg-brand-600 text-white font-semibold text-sm rounded-xl shadow-soft-md hover:shadow-soft-lg transition-all duration-200 inline-flex items-center gap-2"
            >
              <span>View Projects</span>
              <ArrowRight className="w-4 h-4" />
            </motion.button>

            <motion.a
              whileHover={{ y: -3, scale: 1.02 }}
              whileTap={{ scale: 0.96 }}
              href={profile.resumeUrl || '/preeti-chikkali-resume.pdf'}
              target="_blank"
              rel="noopener noreferrer"
              className="px-7 py-3.5 bg-white dark:bg-gray-900 text-gray-800 dark:text-gray-100 font-semibold text-sm rounded-xl border border-gray-200 dark:border-gray-800 hover:border-brand-300 dark:hover:border-brand-700 shadow-soft-xs hover:shadow-soft-md transition-all duration-200 inline-flex items-center gap-2"
            >
              <FileText className="w-4 h-4 text-brand-500" />
              <span>Download Resume</span>
            </motion.a>
          </motion.div>

          {/* Minimal Social Links */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.15, duration: 0.6 }}
            className="flex items-center gap-4 pt-2 text-gray-500 dark:text-gray-400 text-sm"
          >
            <a
              href={profile.socials.github}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-brand-600 dark:hover:text-brand-400 transition-colors p-1.5 rounded-lg hover:bg-white dark:hover:bg-gray-900"
              aria-label="GitHub Profile"
            >
              <Github className="w-5 h-5" />
            </a>
            <a
              href={profile.socials.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-brand-600 dark:hover:text-brand-400 transition-colors p-1.5 rounded-lg hover:bg-white dark:hover:bg-gray-900"
              aria-label="LinkedIn Profile"
            >
              <Linkedin className="w-5 h-5" />
            </a>
            <a
              href={`mailto:${profile.socials.email}`}
              className="hover:text-brand-600 dark:hover:text-brand-400 transition-colors p-1.5 rounded-lg hover:bg-white dark:hover:bg-gray-900"
              aria-label="Email Preeti"
            >
              <Mail className="w-5 h-5" />
            </a>
            <span className="text-xs text-gray-400 dark:text-gray-600 font-mono pl-1">
              {profile.location} &bull; UTC+5:30
            </span>
          </motion.div>
        </motion.div>

        {/* RIGHT VISUAL SECTION */}
        <motion.div
          style={{
            x: imageMove,
            opacity: fade,
            scale: imageScale,
            rotate: imageRotate,
          }}
          initial={prefersReducedMotion ? false : { opacity: 0, x: 150 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.4, duration: 1 }}
          className="md:col-span-6 flex justify-center"
        >
          <div className="relative w-full max-w-md">
            <div className="absolute -top-8 -right-8 w-36 h-36 bg-brand-500 rounded-full blur-3xl opacity-25 pointer-events-none" />

            <div className="relative bg-white dark:bg-gray-900 border border-gray-200/90 dark:border-gray-800 rounded-3xl p-7 shadow-soft-lg transition-all duration-500 hover:border-brand-300 dark:hover:border-brand-700/60 overflow-hidden">
              {/* Top Bar with Optional Uploaded Avatar */}
              <div className="flex items-center justify-between pb-5 border-b border-gray-100 dark:border-gray-800/80 mb-6">
                <div className="flex items-center gap-3">
                  {avatarSrc ? (
                    <div className="w-12 h-12 rounded-2xl overflow-hidden border border-gray-200 dark:border-gray-700 shadow-soft-sm shrink-0">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={avatarSrc}
                        alt={profile.name}
                        onError={() => setAvatarError(true)}
                        className="w-full h-full object-cover"
                      />
                    </div>
                  ) : (
                    <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-brand-600 to-indigo-600 text-white font-heading font-black text-base flex items-center justify-center shadow-soft-sm shrink-0">
                      PC
                    </div>
                  )}
                  <div>
                    <h3 className="font-heading font-bold text-base text-gray-900 dark:text-gray-100 leading-snug">
                      {profile.name}
                    </h3>
                    <p className="text-xs text-brand-600 dark:text-brand-400 font-mono">
                      Full-Stack Software Engineer
                    </p>
                  </div>
                </div>
                <span className="px-2.5 py-1 text-[11px] font-mono rounded-lg bg-emerald-50 dark:bg-emerald-950/40 text-emerald-700 dark:text-emerald-400 border border-emerald-200/60 dark:border-emerald-800/60 font-medium">
                  Verified
                </span>
              </div>

              {/* Core Engineering Stack Snippet */}
              <div className="bg-gray-50/80 dark:bg-gray-950/80 border border-gray-100 dark:border-gray-800 rounded-2xl p-4 font-mono text-xs text-gray-700 dark:text-gray-300 mb-6 space-y-1.5 leading-relaxed">
                <div className="text-gray-400 dark:text-gray-600">{`// Core Engineering Stack`}</div>
                <div>
                  <span className="text-brand-600 dark:text-brand-400 font-semibold">const</span>{' '}
                  <span className="text-indigo-600 dark:text-indigo-300">architect</span> = &#123;
                </div>
                <div className="pl-4">
                  frontend: <span className="text-emerald-600 dark:text-emerald-400">&apos;React / Next.js&apos;</span>,
                </div>
                <div className="pl-4">
                  backend: <span className="text-emerald-600 dark:text-emerald-400">&apos;Node.js / Express&apos;</span>,
                </div>
                <div className="pl-4">
                  database: <span className="text-emerald-600 dark:text-emerald-400">&apos;MongoDB / SQL&apos;</span>,
                </div>
                <div className="pl-4">
                  typeSafety: <span className="text-amber-600 dark:text-amber-400">true</span>
                </div>
                <div>&#125;;</div>
              </div>

              {/* Verified Metrics Grid */}
              <div className="grid grid-cols-2 gap-3 pt-1">
                {profile.stats.map((stat, idx) => (
                  <div
                    key={idx}
                    className="p-3 rounded-xl bg-gray-50/70 dark:bg-gray-800/40 border border-gray-100 dark:border-gray-800 text-center"
                  >
                    <div className="text-xl font-bold font-heading text-brand-600 dark:text-brand-400">
                      {stat.value}
                    </div>
                    <div className="text-[10px] uppercase tracking-wider text-gray-500 dark:text-gray-400 font-medium mt-0.5">
                      {stat.label}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, x: 80 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 1.1, duration: 0.6 }}
              className="hidden sm:block absolute -top-3 -right-4 bg-white dark:bg-gray-900 border border-brand-200 dark:border-brand-800 px-3.5 py-2 rounded-2xl shadow-soft-md text-xs font-mono font-bold text-brand-600 dark:text-brand-400 rotate-3"
            >
              8.46 CGPA &bull; B.Tech
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

'use client';

import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowUp, Github, Linkedin, Mail, Sparkles } from 'lucide-react';
import { portfolioData } from '@/lib/data';

const FOOTER_LINKS = [
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Experience', href: '#experience' },
  { label: 'Research', href: '#research' },
  { label: 'Contact', href: '#contact' },
];

const linkVariants = {
  hidden: { opacity: 0, y: 36, rotate: -6 },
  visible: {
    opacity: 1,
    y: 0,
    rotate: 0,
    transition: {
      duration: 0.55,
      type: 'spring' as const,
      stiffness: 140,
    },
  },
};

export const Footer: React.FC = () => {
  const prefersReducedMotion = useReducedMotion();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleScroll = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <footer className="relative overflow-hidden border-t border-gray-200/80 dark:border-gray-800 bg-surface-50 dark:bg-gray-950 transition-colors py-14 sm:py-16">
      {/* Subtle Floating Corner Badge matching Footer.jsx */}
      <motion.div
        animate={
          prefersReducedMotion
            ? undefined
            : {
                rotate: [-6, 6, -6],
                y: [0, -10, 0],
              }
        }
        transition={{ repeat: Infinity, duration: 3 }}
        className="hidden lg:block absolute top-6 left-8 bg-brand-50 dark:bg-brand-950/70 border border-brand-200 dark:border-brand-800 px-3.5 py-1 rounded-full text-[11px] font-mono font-bold text-brand-600 dark:text-brand-400 shadow-soft-xs pointer-events-none"
      >
        FINAL CHAPTER
      </motion.div>

      {/* Pulsing Accent Sparkle matching Footer.jsx */}
      <motion.div
        animate={prefersReducedMotion ? undefined : { scale: [1, 1.3, 1] }}
        transition={{ repeat: Infinity, duration: 2 }}
        className="absolute right-6 bottom-6 text-brand-500/70 pointer-events-none"
      >
        <Sparkles className="w-6 h-6" />
      </motion.div>

      <div className="relative z-10 max-w-6xl mx-auto px-4 md:px-6">
        <div className="flex flex-col lg:flex-row items-center justify-between gap-10 text-center lg:text-left">
          {/* Left Logo / Identity with slide-in matching Footer.jsx */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, x: -60 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: false, amount: 0.4 }}
            transition={{ duration: 0.65 }}
            className="space-y-2"
          >
            <div className="flex items-center justify-center lg:justify-start gap-2.5">
              <div className="w-8 h-8 rounded-xl bg-brand-500 text-white font-heading font-black text-xs flex items-center justify-center">
                PC
              </div>
              <span className="text-xl font-bold font-heading text-gray-900 dark:text-gray-100">
                Preeti Chikkali
              </span>
            </div>
            <p className="text-xs text-gray-500 dark:text-gray-400 font-mono">
              Full-Stack Software Engineer &bull; Nashik, India
            </p>
          </motion.div>

          {/* Staggered Footer Navigation with Animated Underline matching Footer.jsx */}
          <motion.div
            initial={prefersReducedMotion ? 'visible' : 'hidden'}
            whileInView="visible"
            viewport={{ once: false, amount: 0.3 }}
            variants={{
              visible: {
                transition: {
                  staggerChildren: 0.1,
                },
              },
            }}
            className="flex flex-wrap justify-center gap-x-6 gap-y-3"
          >
            {FOOTER_LINKS.map((link) => (
              <motion.a
                key={link.label}
                href={link.href}
                onClick={(e) => handleScroll(e, link.href)}
                variants={linkVariants}
                whileHover={
                  prefersReducedMotion
                    ? undefined
                    : {
                        y: -6,
                        scale: 1.08,
                        rotate: 2,
                      }
                }
                className="relative group text-xs sm:text-sm font-semibold text-gray-600 dark:text-gray-400 hover:text-brand-600 dark:hover:text-brand-400 transition-colors"
              >
                {link.label}
                <span className="absolute left-0 -bottom-1.5 h-0.5 w-0 bg-brand-500 transition-all duration-300 group-hover:w-full rounded-full" />
              </motion.a>
            ))}
          </motion.div>

          {/* Social Buttons & Back to Top with Slide + Rotation Hover matching Footer.jsx */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, x: 60 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: false, amount: 0.4 }}
            transition={{ duration: 0.65 }}
            className="flex flex-wrap items-center justify-center gap-3"
          >
            <motion.a
              href={portfolioData.profile.socials.github}
              target="_blank"
              rel="noopener noreferrer"
              whileHover={prefersReducedMotion ? undefined : { scale: 1.08, rotate: 4 }}
              className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold rounded-xl bg-gray-900 dark:bg-gray-100 text-white dark:text-gray-900 shadow-soft-xs transition-colors"
            >
              <Github className="w-3.5 h-3.5" />
              <span>GitHub</span>
            </motion.a>

            <motion.a
              href={portfolioData.profile.socials.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              whileHover={prefersReducedMotion ? undefined : { scale: 1.08, rotate: -4 }}
              className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold rounded-xl bg-brand-500 text-white shadow-soft-xs transition-colors"
            >
              <Linkedin className="w-3.5 h-3.5" />
              <span>LinkedIn</span>
            </motion.a>

            <motion.button
              onClick={scrollToTop}
              whileHover={prefersReducedMotion ? undefined : { y: -3, scale: 1.05 }}
              whileTap={prefersReducedMotion ? undefined : { scale: 0.95 }}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold rounded-xl border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 text-gray-700 dark:text-gray-300 hover:border-brand-300 transition-colors shadow-soft-xs"
            >
              <ArrowUp className="w-3.5 h-3.5" />
              <span>Top</span>
            </motion.button>
          </motion.div>
        </div>

        {/* Bottom Copyright & Pulsing Tagline matching Footer.jsx */}
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.3 }}
          transition={{ duration: 0.6 }}
          className="mt-10 pt-8 border-t border-dashed border-gray-200 dark:border-gray-800 text-center space-y-2"
        >
          <p className="text-xs font-mono text-gray-600 dark:text-gray-400">
            &copy; {new Date().getFullYear()} Preeti Chikkali. All rights reserved.
          </p>

          <motion.p
            animate={prefersReducedMotion ? undefined : { opacity: [0.5, 1, 0.5] }}
            transition={{ repeat: Infinity, duration: 3 }}
            className="text-xs font-mono font-semibold uppercase tracking-[2px] text-brand-600 dark:text-brand-400"
          >
            Built for Scale &bull; Engineered with Precision
          </motion.p>
        </motion.div>
      </div>
    </footer>
  );
};

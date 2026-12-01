'use client';

import React from 'react';
import { Code2, Lightbulb, Sparkles, GraduationCap } from 'lucide-react';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { Reveal } from '@/components/animations/Reveal';

export const AboutSection: React.FC = () => {
  return (
    <section id="about" className="py-24 lg:py-28 relative overflow-hidden bg-surface-50 dark:bg-gray-950/60 transition-colors">
      <div className="max-w-6xl mx-auto px-4 md:px-6">
        {/* Section Heading with Upward Reveal & hover lift matching reference OriginStory */}
        <Reveal direction="up" className="mb-12 lg:mb-16">
          <div className="transition-all duration-300 hover:-translate-y-1">
            <SectionHeading
              badge="About Me"
              title="Origin Story & Background"
              subtitle="Bridging foundational computational rigor with high-velocity production systems."
              align="center"
            />
          </div>
        </Reveal>

        {/* Main 12-Column Grid matching reference OriginStory.jsx */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Left Column: Biography Story Panel (col-span-7) with Left Reveal & hover lift */}
          <Reveal
            direction="left"
            className="lg:col-span-7 bg-white dark:bg-gray-900 border border-gray-200/80 dark:border-gray-800 hover:border-brand-300 dark:hover:border-brand-700/60 rounded-3xl p-6 sm:p-8 lg:p-10 shadow-soft-sm hover:shadow-soft-md hover:-translate-y-2 transition-all duration-300 relative flex flex-col justify-between"
          >
            <div>
              {/* Badge */}
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-brand-500/10 text-brand-600 dark:text-brand-400 text-xs font-semibold mb-6">
                <Sparkles className="w-3.5 h-3.5" />
                Software Engineer
              </div>

              <h3 className="text-2xl sm:text-3xl font-bold font-heading text-gray-900 dark:text-gray-100 tracking-tight leading-snug mb-5">
                Turning Ideas Into Scalable
                <br />
                Digital Architectures
              </h3>

              <div className="space-y-4 text-sm sm:text-base text-gray-600 dark:text-gray-300 leading-relaxed font-normal">
                <p>
                  My engineering journey began with an insatiable curiosity for algorithmic logic and web systems. Cultivating deep fundamentals at <strong className="text-gray-900 dark:text-gray-100 font-semibold">Sandip University</strong>, I earned my Bachelor of Technology in Computer Science &amp; Engineering with an <strong className="text-brand-600 dark:text-brand-400 font-semibold">8.46 CGPA</strong>.
                </p>

                <p>
                  Today, I design and build complete full-stack web applications that combine responsive performance, clean state management, and robust backend microservices. Across four industry internships, I transitioned from theoretical computation to shipping production-grade platforms.
                </p>

                <p>
                  Beyond application development, I conduct applied research on intelligent recommendation systems—authoring and publishing in the peer-reviewed <strong className="text-gray-900 dark:text-gray-100 font-semibold">IRJMETS Journal</strong> for the HireMate platform.
                </p>

                {/* Core Philosophy Box */}
                <div className="mt-5 rounded-2xl border border-brand-200/70 dark:border-brand-900/60 bg-brand-50/60 dark:bg-brand-950/40 p-4 sm:p-5">
                  <p className="text-sm sm:text-base font-semibold italic text-brand-900 dark:text-brand-200">
                    &ldquo;Clean code, deterministic state, and responsive architectures are the foundations of every great product.&rdquo;
                  </p>
                </div>
              </div>
            </div>

            {/* Bottom Education Strip */}
            <div className="mt-8 pt-5 border-t border-gray-100 dark:border-gray-800/80 flex items-center justify-between text-xs text-gray-500 dark:text-gray-400 font-mono">
              <span className="flex items-center gap-1.5">
                <GraduationCap className="w-4 h-4 text-brand-500" />
                Sandip University B.Tech CSE (8.46 CGPA)
              </span>
              <span className="font-semibold text-emerald-600 dark:text-emerald-400">ARCHIVED &bull; VERIFIED</span>
            </div>
          </Reveal>

          {/* Right Column: Two Supporting Feature Cards (col-span-5) with Right Reveal */}
          <Reveal
            direction="right"
            className="lg:col-span-5 grid grid-cols-1 gap-6"
          >
            {/* Feature Card 1: Development (hover lift + icon scale-110 matching reference) */}
            <div className="group relative overflow-hidden bg-white dark:bg-gray-900 border border-gray-200/80 dark:border-gray-800 hover:border-brand-300 dark:hover:border-brand-700/60 rounded-3xl p-6 sm:p-8 shadow-soft-sm hover:shadow-soft-md hover:-translate-y-2 transition-all duration-300 flex flex-col justify-between">
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-brand-500/5 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

              <div className="relative">
                <div className="w-12 h-12 rounded-2xl bg-brand-50 dark:bg-brand-950/50 border border-brand-100 dark:border-brand-900 flex items-center justify-center text-brand-600 dark:text-brand-400 mb-5 group-hover:scale-110 group-hover:bg-brand-500 group-hover:text-white transition-all duration-300 shadow-soft-xs">
                  <Code2 className="w-6 h-6" />
                </div>

                <h4 className="text-xl font-bold font-heading text-gray-900 dark:text-gray-100 mb-2.5">
                  Full-Stack Development
                </h4>

                <p className="text-sm text-gray-600 dark:text-gray-300 leading-relaxed font-normal">
                  Building responsive, scalable, and type-safe web applications using React, Next.js, Node.js, Express, and MongoDB, backed by strict REST API guidelines and CI/CD automation.
                </p>
              </div>

              <div className="relative mt-6 pt-4 border-t border-gray-100 dark:border-gray-800/80 flex flex-wrap gap-2 text-xs font-mono text-gray-500 dark:text-gray-400">
                <span className="px-2 py-0.5 rounded bg-gray-100 dark:bg-gray-800">React &amp; Next.js</span>
                <span className="px-2 py-0.5 rounded bg-gray-100 dark:bg-gray-800">Node &amp; Express</span>
                <span className="px-2 py-0.5 rounded bg-gray-100 dark:bg-gray-800">MongoDB</span>
              </div>
            </div>

            {/* Feature Card 2: Innovation & Research (hover lift + icon rotate-12 matching reference) */}
            <div className="group relative overflow-hidden bg-white dark:bg-gray-900 border border-gray-200/80 dark:border-gray-800 hover:border-brand-300 dark:hover:border-brand-700/60 rounded-3xl p-6 sm:p-8 shadow-soft-sm hover:shadow-soft-md hover:-translate-y-2 transition-all duration-300 flex flex-col justify-between">
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-indigo-500/5 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

              <div className="relative">
                <div className="w-12 h-12 rounded-2xl bg-indigo-50 dark:bg-indigo-950/50 border border-indigo-100 dark:border-indigo-900 flex items-center justify-center text-indigo-600 dark:text-indigo-400 mb-5 group-hover:rotate-12 group-hover:bg-indigo-600 group-hover:text-white transition-all duration-300 shadow-soft-xs">
                  <Lightbulb className="w-6 h-6" />
                </div>

                <h4 className="text-xl font-bold font-heading text-gray-900 dark:text-gray-100 mb-2.5">
                  Research &amp; System Design
                </h4>

                <p className="text-sm text-gray-600 dark:text-gray-300 leading-relaxed font-normal">
                  Passionate about intelligent recommendation algorithms, geospatial matching architectures, OCR extraction (Tesseract.js), and transforming complex requirements into reliable products.
                </p>
              </div>

              <div className="relative mt-6 pt-4 border-t border-gray-100 dark:border-gray-800/80 flex flex-wrap gap-2 text-xs font-mono text-gray-500 dark:text-gray-400">
                <span className="px-2 py-0.5 rounded bg-gray-100 dark:bg-gray-800">IRJMETS Publication</span>
                <span className="px-2 py-0.5 rounded bg-gray-100 dark:bg-gray-800">System Architecture</span>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
};

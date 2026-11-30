'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { ExternalLink, Github, CheckCircle2, FolderGit2 } from 'lucide-react';
import { portfolioData, ProjectItem } from '@/lib/data';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { ComicPanel } from '@/components/ui/ComicPanel';
import { Sticker } from '@/components/ui/Sticker';

export const ProjectsSection: React.FC = () => {
  const { projects } = portfolioData;

  return (
    <section id="projects" className="py-20 relative">
      <div className="max-w-6xl mx-auto px-4 md:px-6">
        <SectionHeading
          chapter="CHAPTER 03"
          title="The Case Files"
          subtitle="Featured engineering endeavors: high-concurrency systems, accessible UI architectures, and interactive digital playgrounds."
          soundEffect="*SPOTLIGHT*"
        />

        {/* 2x2 Grid of Detailed Project Comic Panels */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {projects.map((project: ProjectItem, index: number) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <ComicPanel
                tag={project.chapter}
                tagBg={
                  index % 3 === 0
                    ? 'bg-comic-yellow'
                    : index % 3 === 1
                    ? 'bg-comic-violet text-white'
                    : 'bg-comic-coral text-white'
                }
                soundEffect={index === 0 ? '*FLAGSHIP*' : undefined}
                className="h-full flex flex-col justify-between"
              >
                <div>
                  {/* Project Header */}
                  <div className="flex items-start justify-between gap-3 mb-2">
                    <div>
                      <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-comic-coral block">
                        ROLE: {project.role}
                      </span>
                      <h3 className="font-sans font-black text-xl md:text-2xl text-ink uppercase tracking-tight mt-0.5">
                        {project.title}
                      </h3>
                    </div>
                  </div>

                  {/* Tagline */}
                  <p className="text-xs font-mono font-semibold text-ink-light mb-3">
                    {'// '}{project.tagline}
                  </p>

                  {/* Synopsis */}
                  <p className="text-xs md:text-sm text-ink-muted leading-relaxed font-medium mb-5">
                    {project.description}
                  </p>

                  {/* Key Engineering Highlights */}
                  <div className="bg-paper p-3.5 border-2 border-ink shadow-comic-sm mb-5">
                    <div className="text-[10px] font-mono font-bold uppercase tracking-wider text-ink mb-2">
                      Key Highlights:
                    </div>
                    <ul className="space-y-1.5">
                      {project.highlights.map((h: string, hIdx: number) => (
                        <li
                          key={hIdx}
                          className="flex items-start gap-2 text-xs font-mono text-ink-muted"
                        >
                          <CheckCircle2 className="w-3.5 h-3.5 text-comic-coral shrink-0 mt-0.5" />
                          <span>{h}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Tech Stack Stickers */}
                  <div className="flex flex-wrap gap-1.5 mb-6">
                    {project.technologies.map((tech: string, tIdx: number) => (
                      <Sticker
                        key={tIdx}
                        label={tech}
                        variant={tIdx % 2 === 0 ? 'white' : 'yellow'}
                        size="sm"
                        rotation={tIdx % 3 === 0 ? -1 : 1}
                      />
                    ))}
                  </div>
                </div>

                {/* Footer Action Links */}
                <div className="pt-3 border-t-2 border-ink flex items-center justify-between gap-3">
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-mono font-bold text-ink hover:text-comic-coral transition-colors"
                  >
                    <Github className="w-4 h-4" />
                    <span>View Repository</span>
                  </a>

                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-mono font-bold uppercase text-ink bg-comic-yellow border-2 border-ink shadow-comic-sm hover:shadow-comic hover:-translate-x-0.5 hover:-translate-y-0.5 transition-all"
                  >
                    <span>Launch App</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                </div>
              </ComicPanel>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

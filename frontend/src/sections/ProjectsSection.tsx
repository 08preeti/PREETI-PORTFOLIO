'use client';

import React, { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { ExternalLink, Github, ArrowUpRight, Layers } from 'lucide-react';
import { portfolioData, ProjectItem } from '@/lib/data';
import { ProjectData } from '@/types';
import { Reveal } from '@/components/animations/Reveal';
import { ProjectModal } from '@/components/modals/ProjectModal';

interface ProjectsSectionProps {
  projectsData?: ProjectData[];
}

export const ProjectsSection: React.FC<ProjectsSectionProps> = ({ projectsData }) => {
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [brokenImages, setBrokenImages] = useState<Record<string, boolean>>({});
  const prefersReducedMotion = useReducedMotion();

  const projects: ProjectItem[] =
    projectsData && projectsData.length > 0
      ? projectsData.map((p, idx) => ({
          id: p._id || p.slug || `proj-${idx}`,
          chapter: `0${idx + 1}`,
          title: p.title,
          tagline: p.tagline,
          description: p.description,
          technologies: Array.isArray(p.technologies) ? p.technologies : [],
          role: p.role || 'Full-Stack Developer',
          highlights: Array.isArray(p.highlights) ? p.highlights : [],
          githubUrl: p.githubUrl || '',
          liveUrl: p.liveUrl || '',
          thumbnailUrl: p.thumbnailUrl || '',
          accentColor: idx % 2 === 0 ? 'bg-comic-yellow' : 'bg-comic-violet text-white',
        }))
      : portfolioData.projects;

  return (
    <>
      <section id="projects" className="py-24 lg:py-28 relative overflow-hidden bg-surface-50 dark:bg-gray-950/60 transition-colors">
        <div className="max-w-6xl mx-auto px-4 md:px-6 relative z-10">
          {/* Section Header with Hoverable Count Pill */}
          <Reveal direction="up" className="mb-14">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-2">
              <div>
                <span className="text-xs font-mono font-medium text-brand-600 dark:text-brand-400 uppercase tracking-widest block mb-2">
                  Field Report &bull; Featured Work
                </span>
                <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold font-heading text-gray-900 dark:text-gray-50 tracking-tight leading-none">
                  Production Projects
                </h2>
                <div className="h-1 w-14 bg-brand-500 rounded-full my-3" />
                <p className="text-sm sm:text-base text-gray-600 dark:text-gray-400 max-w-xl leading-relaxed">
                  High-velocity web applications, enterprise systems, and intelligent platforms engineered for reliability and scale.
                </p>
              </div>

              <motion.div
                whileHover={prefersReducedMotion ? undefined : { rotate: 2, scale: 1.05 }}
                transition={{ type: 'spring', stiffness: 300, damping: 18 }}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white dark:bg-gray-900 border border-gray-200/80 dark:border-gray-800 text-xs font-semibold text-gray-800 dark:text-gray-200 shadow-soft-sm self-start md:self-auto cursor-default"
              >
                <span className="w-2 h-2 rounded-full bg-brand-500" />
                <span>{projects.length} Featured Systems</span>
              </motion.div>
            </div>
          </Reveal>

          {/* 2-Column Responsive Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-10">
            {projects.map((project: ProjectItem, index: number) => {
              const showCoverImage = Boolean(project.thumbnailUrl && !brokenImages[project.id]);
              return (
                <Reveal
                  key={project.id}
                  direction={index % 2 === 0 ? 'left' : 'right'}
                  className="h-full"
                >
                  <motion.div
                    whileHover={
                      prefersReducedMotion
                        ? undefined
                        : {
                            y: -10,
                            rotate: -1,
                          }
                    }
                    transition={{
                      type: 'spring',
                      stiffness: 300,
                      damping: 15,
                    }}
                    className="group relative h-full"
                  >
                    {/* Floating Top-Left Role Badge */}
                    <div className="absolute top-3 left-3 sm:top-4 sm:left-4 z-20 px-2.5 py-1 text-[10px] sm:text-xs font-mono font-semibold rounded-lg bg-white/95 dark:bg-gray-900/95 text-brand-600 dark:text-brand-400 border border-gray-200/80 dark:border-gray-700 backdrop-blur-sm shadow-soft-xs">
                      {project.role}
                    </div>

                    {/* Floating Top-Right Index Badge */}
                    <div className="absolute top-3 right-3 sm:top-4 sm:right-4 z-20 px-2.5 py-1 text-[10px] sm:text-xs font-mono font-semibold rounded-lg bg-gray-900/85 text-white backdrop-blur-sm shadow-soft-xs">
                      0{index + 1} / 0{projects.length}
                    </div>

                    {/* Main Card */}
                    <div className="overflow-hidden rounded-3xl border border-gray-200/80 dark:border-gray-800 group-hover:border-brand-300 dark:group-hover:border-brand-700/60 bg-white dark:bg-gray-900 shadow-soft-sm group-hover:shadow-soft-lg transition-all duration-300 h-full flex flex-col">
                      {/* Preview Visual Area with Hover Zoom & Overlay */}
                      <div className="relative overflow-hidden aspect-[16/10] sm:aspect-video bg-gradient-to-br from-gray-100 to-gray-200 dark:from-gray-800 dark:to-gray-900 border-b border-gray-100 dark:border-gray-800">
                        {showCoverImage ? (
                          <motion.div
                            whileHover={prefersReducedMotion ? undefined : { scale: 1.08 }}
                            transition={{ duration: 0.5 }}
                            className="w-full h-full relative"
                          >
                            {/* eslint-disable-next-line @next/next/no-img-element */}
                            <img
                              src={project.thumbnailUrl}
                              alt={project.title}
                              onError={() =>
                                setBrokenImages((prev) => ({ ...prev, [project.id]: true }))
                              }
                              className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                            />
                            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-black/15" />
                          </motion.div>
                        ) : (
                          <motion.div
                            whileHover={prefersReducedMotion ? undefined : { scale: 1.08 }}
                            transition={{ duration: 0.5 }}
                            className="w-full h-full flex flex-col items-center justify-center p-6 text-center bg-gradient-to-tr from-brand-500/10 via-indigo-500/5 to-transparent"
                          >
                            <div className="w-14 h-14 mx-auto rounded-2xl bg-white dark:bg-gray-800 border border-gray-200/80 dark:border-gray-700 flex items-center justify-center text-brand-600 dark:text-brand-400 shadow-soft-md mb-3 group-hover:scale-110 transition-transform duration-300">
                              <Layers className="w-7 h-7" />
                            </div>
                            <span className="font-heading font-bold text-lg text-gray-800 dark:text-gray-100 block">
                              {project.title}
                            </span>
                            <span className="text-xs font-mono text-gray-500 dark:text-gray-400 block mt-1">
                              {project.technologies.slice(0, 3).join(' • ')}
                            </span>
                          </motion.div>
                        )}

                        {/* Smooth Fade Hover Overlay */}
                        <div className="absolute inset-0 hidden sm:flex flex-col items-center justify-center gap-3.5 bg-gray-950/75 backdrop-blur-[2px] opacity-0 transition duration-300 group-hover:opacity-100 z-30">
                          <button
                            onClick={() => setSelectedProject(project)}
                            className="px-5 py-2.5 bg-brand-500 hover:bg-brand-600 text-white text-xs font-semibold rounded-xl shadow-soft-md hover:scale-105 transition"
                          >
                            Open Dossier &rarr;
                          </button>

                          <div className="flex gap-2.5">
                            {project.liveUrl && (
                              <a
                                href={project.liveUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="px-3.5 py-1.5 bg-white text-gray-900 text-xs font-semibold rounded-lg hover:bg-gray-100 transition"
                              >
                                Live Demo
                              </a>
                            )}

                            {project.githubUrl && (
                              <a
                                href={project.githubUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="px-3.5 py-1.5 bg-gray-900 text-white border border-gray-700 text-xs font-semibold rounded-lg hover:bg-gray-800 transition"
                              >
                                GitHub
                              </a>
                            )}
                          </div>
                        </div>
                      </div>

                      {/* Content */}
                      <div className="flex flex-1 flex-col p-6 sm:p-7">
                        <h3 className="font-heading font-bold text-xl sm:text-2xl text-gray-900 dark:text-gray-100 group-hover:text-brand-600 dark:group-hover:text-brand-400 transition-colors mb-1">
                          {project.title}
                        </h3>

                        <p className="text-xs font-mono text-brand-600 dark:text-brand-400 mb-3">
                          {project.tagline}
                        </p>

                        <p className="text-sm leading-relaxed text-gray-600 dark:text-gray-300 mb-5 line-clamp-3">
                          {project.description}
                        </p>

                        {/* Tech Stack */}
                        <div className="mb-5 flex flex-wrap gap-1.5">
                          {project.technologies.slice(0, 4).map((tech: string) => (
                            <span
                              key={tech}
                              className="px-2.5 py-1 text-xs font-mono rounded-lg bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 border border-gray-200/60 dark:border-gray-700/60"
                            >
                              {tech}
                            </span>
                          ))}
                        </div>

                        {/* Footer Action Bar */}
                        <div className="mt-auto flex items-center justify-between border-t border-gray-100 dark:border-gray-800 pt-4">
                          <div className="flex items-center gap-2">
                            {project.githubUrl && (
                              <a
                                href={project.githubUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="p-1.5 rounded-lg text-gray-500 hover:text-gray-900 dark:hover:text-gray-100 hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
                                aria-label="GitHub Repository"
                              >
                                <Github className="w-4 h-4" />
                              </a>
                            )}
                            {project.liveUrl && (
                              <a
                                href={project.liveUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="p-1.5 rounded-lg text-gray-500 hover:text-brand-600 dark:hover:text-brand-400 hover:bg-brand-50 dark:hover:bg-brand-950/40 transition-colors"
                                aria-label="Live Application"
                              >
                                <ExternalLink className="w-4 h-4" />
                              </a>
                            )}
                          </div>

                          <button
                            onClick={() => setSelectedProject(project)}
                            className="text-xs font-semibold text-brand-600 dark:text-brand-400 hover:translate-x-1 transition-transform inline-flex items-center gap-1"
                          >
                            <span>View Mission</span>
                            <ArrowUpRight className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* Project Dossier Modal */}
      <ProjectModal
        open={Boolean(selectedProject)}
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </>
  );
};

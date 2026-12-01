'use client';

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ExternalLink, Github, CheckCircle2 } from 'lucide-react';
import { ProjectItem } from '@/lib/data';

interface ProjectModalProps {
  open: boolean;
  project: ProjectItem | null;
  onClose: () => void;
}

export const ProjectModal: React.FC<ProjectModalProps> = ({ open, project, onClose }) => {
  const [imgError, setImgError] = useState(false);

  useEffect(() => {
    setImgError(false);
  }, [project?.thumbnailUrl]);

  if (!open || !project) return null;

  const hasCover = Boolean(project.thumbnailUrl && !imgError);

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/50 backdrop-blur-sm animate-in fade-in duration-200">
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 16 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 16 }}
          transition={{ duration: 0.25, ease: 'easeOut' }}
          className="w-full max-w-2xl bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-3xl p-6 sm:p-8 shadow-soft-xl max-h-[90vh] overflow-y-auto"
        >
          {/* Header */}
          <div className="flex items-start justify-between gap-4 pb-4 border-b border-gray-100 dark:border-gray-800 mb-6">
            <div>
              <span className="text-xs font-mono font-medium text-brand-600 dark:text-brand-400 uppercase tracking-wider">
                Project Dossier &bull; {project.role}
              </span>
              <h3 className="font-heading font-bold text-2xl sm:text-3xl text-gray-900 dark:text-gray-100 mt-1">
                {project.title}
              </h3>
              <p className="text-xs font-mono text-gray-500 dark:text-gray-400 mt-1">
                {project.tagline}
              </p>
            </div>
            <button
              onClick={onClose}
              className="p-2 rounded-xl text-gray-500 hover:text-gray-900 dark:hover:text-gray-100 hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
              aria-label="Close Modal"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Optional Uploaded Project Cover Image */}
          {hasCover && (
            <div className="mb-6 aspect-video w-full overflow-hidden rounded-2xl border border-gray-100 dark:border-gray-800 bg-gray-100 dark:bg-gray-800">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={project.thumbnailUrl}
                alt={project.title}
                onError={() => setImgError(true)}
                className="w-full h-full object-cover"
              />
            </div>
          )}

          {/* Description */}
          <div className="mb-6">
            <h4 className="text-xs font-mono font-semibold uppercase tracking-wider text-gray-500 dark:text-gray-400 mb-2">
              System Overview & Architecture
            </h4>
            <p className="text-sm text-gray-600 dark:text-gray-300 leading-relaxed font-normal">
              {project.description}
            </p>
          </div>

          {/* Key Deliverables & Highlights */}
          <div className="mb-6 p-4 rounded-2xl bg-surface-50 dark:bg-gray-800/50 border border-gray-100 dark:border-gray-800/80">
            <h4 className="text-xs font-mono font-semibold uppercase tracking-wider text-gray-600 dark:text-gray-400 mb-3">
              Key Engineering Deliverables
            </h4>
            <ul className="space-y-2">
              {project.highlights.map((h: string, idx: number) => (
                <li key={idx} className="flex items-start gap-2.5 text-xs sm:text-sm text-gray-700 dark:text-gray-300">
                  <CheckCircle2 className="w-4 h-4 text-brand-500 shrink-0 mt-0.5" />
                  <span>{h}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Tech Stack Pills */}
          <div className="mb-8">
            <h4 className="text-xs font-mono font-semibold uppercase tracking-wider text-gray-500 dark:text-gray-400 mb-3">
              Technologies & Frameworks
            </h4>
            <div className="flex flex-wrap gap-2">
              {project.technologies.map((t: string, idx: number) => (
                <span
                  key={idx}
                  className="px-3 py-1 text-xs font-mono rounded-lg bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 border border-gray-200/80 dark:border-gray-700"
                >
                  {t}
                </span>
              ))}
            </div>
          </div>

          {/* Action Links */}
          <div className="pt-4 border-t border-gray-100 dark:border-gray-800 flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              {project.githubUrl && (
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold rounded-xl bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-200 hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors"
                >
                  <Github className="w-4 h-4" />
                  <span>View Repository</span>
                </a>
              )}
              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold rounded-xl bg-brand-500 text-white hover:bg-brand-600 transition-colors shadow-soft-xs"
                >
                  <span>Launch Live App</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              )}
            </div>

            <button
              onClick={onClose}
              className="px-4 py-2 text-xs font-medium text-gray-500 dark:text-gray-400 hover:text-gray-900 dark:hover:text-gray-100 transition-colors"
            >
              Close Dossier
            </button>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};

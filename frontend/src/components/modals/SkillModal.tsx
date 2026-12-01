'use client';

import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, CheckCircle2, Sparkles, Layers } from 'lucide-react';

export interface SkillCategoryModalData {
  title: string;
  badge: string;
  skills: Array<{ name: string; level: number; note: string }>;
  description?: string;
  highlights?: string[];
}

interface SkillModalProps {
  open: boolean;
  data: SkillCategoryModalData | null;
  onClose: () => void;
}

export const SkillModal: React.FC<SkillModalProps> = ({ open, data, onClose }) => {
  if (!open || !data) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/50 backdrop-blur-sm animate-in fade-in duration-200">
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 16 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 16 }}
          transition={{ duration: 0.25, ease: 'easeOut' }}
          className="w-full max-w-lg bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-3xl p-6 sm:p-8 shadow-soft-xl max-h-[90vh] overflow-y-auto"
        >
          {/* Header */}
          <div className="flex items-start justify-between gap-4 pb-4 border-b border-gray-100 dark:border-gray-800 mb-6">
            <div>
              <span className="text-xs font-mono font-medium text-brand-600 dark:text-brand-400 uppercase tracking-wider">
                {data.badge}
              </span>
              <h3 className="font-heading font-bold text-2xl text-gray-900 dark:text-gray-100 mt-1">
                {data.title}
              </h3>
            </div>
            <button
              onClick={onClose}
              className="p-2 rounded-xl text-gray-500 hover:text-gray-900 dark:hover:text-gray-100 hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
              aria-label="Close Modal"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Description */}
          <p className="text-sm text-gray-600 dark:text-gray-300 leading-relaxed mb-6 font-normal">
            Battle-tested technologies and competencies deployed across production systems, agile internship sprints, and academic research.
          </p>

          {/* Skills Breakdown */}
          <div className="space-y-4 mb-6">
            <h4 className="text-xs font-mono font-semibold uppercase tracking-wider text-gray-500 dark:text-gray-400">
              Proficiency & Runtime Applications
            </h4>
            {data.skills.map((skill, idx) => (
              <div
                key={idx}
                className="p-3.5 rounded-2xl bg-surface-50 dark:bg-gray-800/50 border border-gray-100 dark:border-gray-800/80"
              >
                <div className="flex items-center justify-between text-sm font-semibold text-gray-900 dark:text-gray-100 mb-1">
                  <span>{skill.name}</span>
                  <span className="text-xs font-mono text-brand-600 dark:text-brand-400">
                    {skill.level}% Mastery
                  </span>
                </div>
                <p className="text-xs text-gray-500 dark:text-gray-400 leading-normal">
                  {skill.note}
                </p>
              </div>
            ))}
          </div>

          {/* Footer Action */}
          <div className="pt-4 border-t border-gray-100 dark:border-gray-800 flex justify-end">
            <button
              onClick={onClose}
              className="px-5 py-2.5 text-xs font-semibold rounded-xl bg-gray-900 dark:bg-gray-100 text-white dark:text-gray-900 hover:bg-gray-800 dark:hover:bg-white transition-all shadow-soft-xs"
            >
              Close Overview
            </button>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};

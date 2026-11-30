'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { BookOpen, Award, ArrowUpRight } from 'lucide-react';
import { portfolioData, PublicationItem } from '@/lib/data';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { ComicPanel } from '@/components/ui/ComicPanel';
import { Sticker } from '@/components/ui/Sticker';

export const ResearchSection: React.FC = () => {
  const { publications } = portfolioData;

  return (
    <section id="research" className="py-20 relative">
      <div className="max-w-6xl mx-auto px-4 md:px-6">
        <SectionHeading
          chapter="CHAPTER 05"
          title="Research & Publications"
          subtitle="Peer-reviewed studies, architectural benchmarking, and technical inquiries into modern computing."
          soundEffect="*SCHOLAR*"
        />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {publications.map((paper: PublicationItem, index: number) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.5, delay: index * 0.12 }}
            >
              <ComicPanel
                tag={paper.number}
                tagBg="bg-comic-violet text-white"
                className="h-full flex flex-col justify-between"
              >
                <div>
                  {/* Venue & Year Badge */}
                  <div className="flex items-center justify-between gap-2 mb-3 pb-2 border-b-2 border-ink">
                    <span className="text-[10px] font-mono font-bold uppercase text-comic-coral truncate">
                      {paper.venue}
                    </span>
                    <span className="text-xs font-mono font-bold bg-comic-yellow px-1.5 py-0.5 border border-ink">
                      {paper.year}
                    </span>
                  </div>

                  {/* Title */}
                  <h3 className="font-sans font-bold text-base md:text-lg text-ink leading-snug mb-3">
                    {paper.title}
                  </h3>

                  {/* Abstract */}
                  <p className="text-xs text-ink-muted leading-relaxed font-medium mb-5">
                    {paper.abstract}
                  </p>
                </div>

                {/* Research Tags */}
                <div>
                  <div className="flex flex-wrap gap-1.5 pt-3 border-t-2 border-dashed border-ink/20 mb-3">
                    {paper.tags.map((tag: string, tIdx: number) => (
                      <Sticker key={tIdx} label={tag} variant="white" size="sm" />
                    ))}
                  </div>

                  <div className="text-[10px] font-mono font-bold text-ink-light flex items-center justify-between">
                    <span>PEER REVIEWED</span>
                    <span className="text-comic-violet flex items-center gap-0.5 hover:underline cursor-pointer">
                      Read Paper <ArrowUpRight className="w-3 h-3" />
                    </span>
                  </div>
                </div>
              </ComicPanel>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

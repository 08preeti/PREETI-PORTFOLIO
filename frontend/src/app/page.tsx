'use client';

import React, { useEffect, useState } from 'react';
import {
  HeroSection,
  AboutSection,
  SkillsSection,
  ProjectsSection,
  ExperienceSection,
  ResearchSection,
  ContactSection,
} from '@/sections';
import { api } from '@/lib/api';

export default function Home() {
  const [sections, setSections] = useState<any[]>([]);
  const [theme, setTheme] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchPortfolioConfig = async () => {
      try {
        const [secData, themeData] = await Promise.all([
          api.getSections().catch(() => null),
          api.getTheme().catch(() => null),
        ]);

        if (secData && Array.isArray(secData)) {
          setSections(secData);
        }

        if (themeData) {
          setTheme(themeData);
          // Apply published theme CSS variables safely to document root
          if (typeof document !== 'undefined') {
            const root = document.documentElement;
            const colors = themeData.colors || themeData.published?.colors || {
              primary: themeData.primaryColor,
              secondary: themeData.secondaryColor,
              accent: themeData.accentColor,
              paper: themeData.paperColor,
              ink: themeData.inkColor,
            };
            if (colors) {
              if (colors.primary) root.style.setProperty('--comic-yellow', colors.primary);
              if (colors.secondary) root.style.setProperty('--comic-coral', colors.secondary);
              if (colors.accent) root.style.setProperty('--comic-violet', colors.accent);
              if (colors.paper) root.style.setProperty('--paper', colors.paper);
              if (colors.ink) root.style.setProperty('--ink', colors.ink);
            }
          }
        }
      } catch (err) {
        console.warn('Portfolio dynamic config fallback applied');
      } finally {
        setLoading(false);
      }
    };

    fetchPortfolioConfig();
  }, []);

  // Section mapping dictionary
  const sectionComponents: Record<string, React.ReactNode> = {
    hero: <HeroSection key="hero" />,
    about: <AboutSection key="about" />,
    skills: <SkillsSection key="skills" />,
    projects: <ProjectsSection key="projects" />,
    experience: <ExperienceSection key="experience" />,
    research: <ResearchSection key="research" />,
    contact: <ContactSection key="contact" />,
  };

  // If sections are loaded from API, render in admin-configured order and filter hidden ones
  const renderedSections =
    sections.length > 0
      ? sections
          .filter((s) => s.isEnabled !== false && s.isVisible !== false)
          .map((s) => sectionComponents[s.sectionId])
          .filter(Boolean)
      : Object.values(sectionComponents);

  return (
    <div className="relative w-full overflow-x-hidden">
      {renderedSections}
    </div>
  );
}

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
import {
  ProfileData,
  ProjectData,
  ExperienceData,
  EducationData,
  PublicationData,
  CertificationData,
} from '@/types';

export default function Home() {
  const [sections, setSections] = useState<any[]>([]);
  const [profile, setProfile] = useState<ProfileData | null>(null);
  const [projects, setProjects] = useState<ProjectData[]>([]);
  const [experience, setExperience] = useState<ExperienceData[]>([]);
  const [education, setEducation] = useState<EducationData[]>([]);
  const [publications, setPublications] = useState<PublicationData[]>([]);
  const [certifications, setCertifications] = useState<CertificationData[]>([]);

  useEffect(() => {
    const fetchPortfolioConfig = async () => {
      try {
        const [
          secData,
          themeData,
          profileRes,
          projectsRes,
          expRes,
          eduRes,
          pubRes,
          certRes,
        ] = await Promise.all([
          api.getSections().catch(() => null),
          api.getTheme().catch(() => null),
          api.getProfile().catch(() => null),
          api.getProjects().catch(() => null),
          api.getExperience().catch(() => null),
          api.getEducation().catch(() => null),
          api.getPublications().catch(() => null),
          api.getCertifications().catch(() => null),
        ]);

        if (secData && Array.isArray(secData)) setSections(secData);
        if (profileRes) setProfile(profileRes);
        if (projectsRes && Array.isArray(projectsRes)) setProjects(projectsRes);
        if (expRes && Array.isArray(expRes)) setExperience(expRes);
        if (eduRes && Array.isArray(eduRes)) setEducation(eduRes);
        if (pubRes && Array.isArray(pubRes)) setPublications(pubRes);
        if (certRes && Array.isArray(certRes)) setCertifications(certRes);

        if (themeData && typeof document !== 'undefined') {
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
      } catch {
        console.warn('Portfolio dynamic config fallback applied');
      }
    };

    fetchPortfolioConfig();
  }, []);

  const sectionComponents: Record<string, React.ReactNode> = {
    hero: <HeroSection key="hero" profileData={profile} />,
    about: <AboutSection key="about" />,
    skills: <SkillsSection key="skills" />,
    projects: <ProjectsSection key="projects" projectsData={projects} />,
    experience: (
      <ExperienceSection
        key="experience"
        experienceData={experience}
        educationData={education}
      />
    ),
    research: (
      <ResearchSection
        key="research"
        publicationsData={publications}
        certificationsData={certifications}
      />
    ),
    contact: <ContactSection key="contact" />,
  };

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

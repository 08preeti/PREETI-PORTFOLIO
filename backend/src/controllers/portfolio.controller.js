import mongoose from 'mongoose';
import {
  Profile,
  Education,
  Skill,
  Project,
  Experience,
  Publication,
  Certification,
  SiteSettings,
  ThemeSettings,
  SectionConfig,
} from '../models/index.js';
import { initialSeedData } from '../data/seedData.js';
import { memoryStore } from './admin.controller.js';

const isDBConnected = () => mongoose.connection.readyState === 1;

// GET /api/portfolio/profile
export const getProfile = async (req, res, next) => {
  try {
    if (isDBConnected()) {
      const profile = await Profile.findOne({ isVisible: true });
      if (profile) {
        return res.status(200).json({ success: true, source: 'database', data: profile });
      }
    }
    return res.status(200).json({ success: true, source: 'seed-fallback', data: initialSeedData.profile });
  } catch (error) {
    next(error);
  }
};

// GET /api/portfolio/education
export const getEducation = async (req, res, next) => {
  try {
    if (isDBConnected()) {
      const education = await Education.find({ isVisible: true }).sort({ order: 1, createdAt: -1 });
      if (education && education.length > 0) {
        return res.status(200).json({ success: true, source: 'database', data: education });
      }
    }
    return res.status(200).json({ success: true, source: 'seed-fallback', data: initialSeedData.education });
  } catch (error) {
    next(error);
  }
};

// GET /api/portfolio/skills
export const getSkills = async (req, res, next) => {
  try {
    if (isDBConnected()) {
      const skills = await Skill.find({ isVisible: true }).sort({ category: 1, order: 1 });
      if (skills && skills.length > 0) {
        return res.status(200).json({ success: true, source: 'database', data: skills });
      }
    }
    return res.status(200).json({ success: true, source: 'seed-fallback', data: initialSeedData.skills });
  } catch (error) {
    next(error);
  }
};

// GET /api/portfolio/projects
export const getProjects = async (req, res, next) => {
  try {
    if (isDBConnected()) {
      const projects = await Project.find({ isVisible: true }).sort({ order: 1, createdAt: -1 });
      if (projects && projects.length > 0) {
        return res.status(200).json({ success: true, source: 'database', data: projects });
      }
    }
    return res.status(200).json({ success: true, source: 'seed-fallback', data: initialSeedData.projects });
  } catch (error) {
    next(error);
  }
};

// GET /api/portfolio/experience
export const getExperience = async (req, res, next) => {
  try {
    if (isDBConnected()) {
      const experience = await Experience.find({ isVisible: true }).sort({ order: 1, createdAt: -1 });
      if (experience && experience.length > 0) {
        return res.status(200).json({ success: true, source: 'database', data: experience });
      }
    }
    return res.status(200).json({ success: true, source: 'seed-fallback', data: initialSeedData.experience });
  } catch (error) {
    next(error);
  }
};

// GET /api/portfolio/publications
export const getPublications = async (req, res, next) => {
  try {
    if (isDBConnected()) {
      const publications = await Publication.find({ isVisible: true }).sort({ order: 1, year: -1 });
      if (publications && publications.length > 0) {
        return res.status(200).json({ success: true, source: 'database', data: publications });
      }
    }
    return res.status(200).json({ success: true, source: 'seed-fallback', data: initialSeedData.publications });
  } catch (error) {
    next(error);
  }
};

// GET /api/portfolio/certifications
export const getCertifications = async (req, res, next) => {
  try {
    if (isDBConnected()) {
      const certifications = await Certification.find({ isVisible: true }).sort({ order: 1 });
      if (certifications && certifications.length > 0) {
        return res.status(200).json({ success: true, source: 'database', data: certifications });
      }
    }
    return res.status(200).json({ success: true, source: 'seed-fallback', data: initialSeedData.certifications });
  } catch (error) {
    next(error);
  }
};

// GET /api/portfolio/settings
export const getSiteSettings = async (req, res, next) => {
  try {
    if (isDBConnected()) {
      const settings = await SiteSettings.findOne();
      if (settings) {
        return res.status(200).json({ success: true, source: 'database', data: settings });
      }
    }
    return res.status(200).json({ success: true, source: 'seed-fallback', data: initialSeedData.siteSettings });
  } catch (error) {
    next(error);
  }
};

// GET /api/portfolio/theme
export const getThemeSettings = async (req, res, next) => {
  try {
    if (isDBConnected()) {
      const theme = await ThemeSettings.findOne();
      if (theme) {
        // Return only the published theme settings to the public website
        return res.status(200).json({ success: true, source: 'database', data: theme.published || theme });
      }
    }
    const themeData = memoryStore?.themeSettings?.published || initialSeedData.themeSettings;
    return res.status(200).json({ success: true, source: 'seed-fallback', data: themeData });
  } catch (error) {
    next(error);
  }
};

// GET /api/portfolio/sections
export const getPublicSections = async (req, res, next) => {
  try {
    if (isDBConnected()) {
      const sections = await SectionConfig.find({ isEnabled: true, isVisible: true }).sort({ order: 1 });
      if (sections && sections.length > 0) {
        return res.status(200).json({ success: true, source: 'database', data: sections });
      }
    }
    const defaultSections = [
      { sectionId: 'hero', title: 'Hero Banner', heading: 'Preeti Chikkali', subtitle: 'Building Digital Experiences', order: 1, isEnabled: true, isVisible: true },
      { sectionId: 'about', title: 'Origin Story', heading: 'The Origin Story', subtitle: 'From curiosity to software craftsmanship', order: 2, isEnabled: true, isVisible: true },
      { sectionId: 'skills', title: 'Power Grid', heading: 'The Power Grid', subtitle: 'Battle-tested tech stack and tools', order: 3, isEnabled: true, isVisible: true },
      { sectionId: 'projects', title: 'Case Files', heading: 'The Case Files', subtitle: 'Featured engineering systems & apps', order: 4, isEnabled: true, isVisible: true },
      { sectionId: 'experience', title: 'Story Arc', heading: 'The Story Arc', subtitle: 'Chronological career milestones', order: 5, isEnabled: true, isVisible: true },
      { sectionId: 'research', title: 'Research Chronicles', heading: 'Research & Publications', subtitle: 'Peer-reviewed studies & whitepapers', order: 6, isEnabled: true, isVisible: true },
      { sectionId: 'contact', title: 'Transmission', heading: 'Direct Transmission', subtitle: 'Open a communication frequency', order: 7, isEnabled: true, isVisible: true },
    ];
    return res.status(200).json({ success: true, source: 'seed-fallback', data: defaultSections });
  } catch (error) {
    next(error);
  }
};

export interface HealthStatus {
  status: string;
  project: string;
  uptime?: number;
  timestamp: string;
  services: {
    server: string;
    database: string;
    environment: string;
  };
}

export interface ProfileData {
  name: string;
  title: string;
  roleTag: string;
  headline: string;
  subheading?: string;
  bio?: string;
  location: string;
  email: string;
  phone?: string;
  avatarUrl?: string;
  resumeUrl?: string;
  status: string;
  stats: { label: string; value: string }[];
  socials: {
    github: string;
    linkedin: string;
    twitter?: string;
    email: string;
    devto?: string;
  };
}

export interface EducationData {
  _id?: string;
  institution: string;
  degree: string;
  fieldOfStudy: string;
  startDate: string;
  endDate: string;
  grade?: string;
  description?: string;
  highlights?: string[];
  imageUrl?: string;
  order: number;
}

export interface SkillData {
  _id?: string;
  name: string;
  category: 'frontend' | 'backend' | 'database' | 'tools' | 'other';
  level: number;
  note?: string;
  icon?: string;
  order: number;
}

export interface ProjectData {
  _id?: string;
  title: string;
  slug: string;
  tagline: string;
  description: string;
  category: string;
  role: string;
  technologies: string[];
  highlights: string[];
  githubUrl: string;
  liveUrl: string;
  thumbnailUrl?: string;
  featured: boolean;
  order: number;
}

export interface ExperienceData {
  _id?: string;
  company: string;
  role: string;
  location: string;
  period: string;
  startDate?: string;
  endDate?: string;
  isCurrent: boolean;
  summary: string;
  achievements: string[];
  technologies: string[];
  imageUrl?: string;
  order: number;
}

export interface PublicationData {
  _id?: string;
  title: string;
  venue: string;
  year: string;
  date?: string;
  abstract: string;
  authors: string[];
  url?: string;
  doi?: string;
  tags: string[];
  imageUrl?: string;
  order: number;
}

export interface CertificationData {
  _id?: string;
  name: string;
  issuer: string;
  issueDate: string;
  expiryDate?: string;
  credentialId?: string;
  credentialUrl?: string;
  imageUrl?: string;
  order: number;
}

export interface SiteSettingsData {
  siteName: string;
  siteTagline: string;
  siteDescription: string;
  metaKeywords: string[];
  contactEmail: string;
  socialLinks: {
    github: string;
    linkedin: string;
    twitter?: string;
  };
}

export interface ThemeSettingsData {
  primaryColor?: string;
  secondaryColor?: string;
  accentColor?: string;
  paperColor?: string;
  inkColor?: string;
  soundEffectsEnabled?: boolean;
  customCursorEnabled?: boolean;
  activeTheme?: string;
  colors?: {
    primary?: string;
    secondary?: string;
    accent?: string;
    paper?: string;
    ink?: string;
    [key: string]: any;
  };
  published?: any;
  draft?: any;
  [key: string]: any;
}

export interface ContactPayload {
  name: string;
  email: string;
  subject?: string;
  message: string;
  projectType?: string;
}

export interface ApiResponse<T = any> {
  success: boolean;
  message?: string;
  source?: 'database' | 'seed-fallback';
  data?: T;
  errors?: { field: string; message: string }[];
}

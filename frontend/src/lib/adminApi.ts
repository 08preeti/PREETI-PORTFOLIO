import axios from 'axios';

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000/api';

export const adminClient = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
  withCredentials: true,
  timeout: 15000,
});

// Interceptor to read CSRF token from cookie and attach to mutating requests
adminClient.interceptors.request.use((config) => {
  if (typeof document !== 'undefined') {
    const match = document.cookie.match(new RegExp('(^| )XSRF-TOKEN=([^;]+)'));
    if (match) {
      config.headers['X-XSRF-TOKEN'] = match[2];
    }
  }
  return config;
});

// Export TypeScript interfaces
export interface ThemeSettings {
  _id?: string;
  hasUnpublishedChanges: boolean;
  published: {
    colors: { primary: string; secondary: string; accent: string; paper: string; ink: string };
    typography: { headingFont: string; bodyFont: string; fontSizeScale: string };
    decorations: { patternIntensity: number; borderWidth: string; borderRadius: string; shadowStyle: string };
    layout: { sectionSpacing: string; containerMaxWidth: string };
  };
  draft: {
    colors: { primary: string; secondary: string; accent: string; paper: string; ink: string };
    typography: { headingFont: string; bodyFont: string; fontSizeScale: string };
    decorations: { patternIntensity: number; borderWidth: string; borderRadius: string; shadowStyle: string };
    layout: { sectionSpacing: string; containerMaxWidth: string };
  };
}

export interface AnimationSettings {
  _id?: string;
  isEnabled: boolean;
  speed: number;
  intensity: 'subtle' | 'medium' | 'high';
  enableParallax: boolean;
  enableHoverEffects: boolean;
  enableScrollEffects: boolean;
  reducedMotionRespect: boolean;
}

export interface SectionConfig {
  _id?: string;
  sectionId: string;
  title: string;
  heading: string;
  subtitle: string;
  order: number;
  isEnabled: boolean;
  isVisible: boolean;
}

export interface AssetUsageRef {
  type: string;
  id: string;
  label: string;
}

export interface Asset {
  _id: string;
  title: string;
  url: string;
  publicId: string;
  format: string;
  bytes: number;
  width?: number;
  height?: number;
  folder: string;
  mimeType?: string;
  tags: string[];
  usedIn?: AssetUsageRef[];
  createdAt: string;
}

export interface SiteSettings {
  _id?: string;
  siteTitle: string;
  metaDescription: string;
  metaKeywords: string[];
  ogTitle: string;
  ogDescription: string;
  ogImage: string;
  canonicalUrl: string;
  contactEmail: string;
  socialLinks: {
    github?: string;
    linkedin?: string;
    twitter?: string;
    codepen?: string;
  };
}

export const adminApi = {
  // Authentication
  login: async (credentials: { email: string; password: string }) => {
    const { data } = await adminClient.post('/auth/login', credentials);
    return data;
  },

  logout: async () => {
    const { data } = await adminClient.post('/auth/logout');
    return data;
  },

  getMe: async () => {
    const { data } = await adminClient.get('/auth/me');
    return data;
  },

  // Dashboard Overview Metrics
  getStats: async () => {
    const { data } = await adminClient.get('/admin/stats');
    return data.data !== undefined ? data.data : data;
  },

  // Profile Management
  getProfile: async () => {
    const { data } = await adminClient.get('/admin/profile');
    return data.data !== undefined ? data.data : data;
  },
  updateProfile: async (payload: any) => {
    const { data } = await adminClient.put('/admin/profile', payload);
    return data;
  },

  // Education CRUD
  getEducation: async () => {
    const { data } = await adminClient.get('/admin/education');
    return data.data;
  },
  createEducation: async (payload: any) => {
    const { data } = await adminClient.post('/admin/education', payload);
    return data;
  },
  updateEducation: async (id: string, payload: any) => {
    const { data } = await adminClient.put(`/admin/education/${id}`, payload);
    return data;
  },
  deleteEducation: async (id: string) => {
    const { data } = await adminClient.delete(`/admin/education/${id}`);
    return data;
  },
  reorderEducation: async (orderedIds: string[]) => {
    const { data } = await adminClient.patch('/admin/education/reorder', { orderedIds });
    return data;
  },
  toggleEducationVisibility: async (id: string) => {
    const { data } = await adminClient.patch(`/admin/education/${id}/visibility`);
    return data;
  },

  // Skills CRUD
  getSkills: async () => {
    const { data } = await adminClient.get('/admin/skills');
    return data.data;
  },
  createSkill: async (payload: any) => {
    const { data } = await adminClient.post('/admin/skills', payload);
    return data;
  },
  updateSkill: async (id: string, payload: any) => {
    const { data } = await adminClient.put(`/admin/skills/${id}`, payload);
    return data;
  },
  deleteSkill: async (id: string) => {
    const { data } = await adminClient.delete(`/admin/skills/${id}`);
    return data;
  },
  reorderSkills: async (orderedIds: string[]) => {
    const { data } = await adminClient.patch('/admin/skills/reorder', { orderedIds });
    return data;
  },
  toggleSkillVisibility: async (id: string) => {
    const { data } = await adminClient.patch(`/admin/skills/${id}/visibility`);
    return data;
  },

  // Projects CRUD
  getProjects: async () => {
    const { data } = await adminClient.get('/admin/projects');
    return data.data;
  },
  createProject: async (payload: any) => {
    const { data } = await adminClient.post('/admin/projects', payload);
    return data;
  },
  updateProject: async (id: string, payload: any) => {
    const { data } = await adminClient.put(`/admin/projects/${id}`, payload);
    return data;
  },
  deleteProject: async (id: string) => {
    const { data } = await adminClient.delete(`/admin/projects/${id}`);
    return data;
  },
  reorderProjects: async (orderedIds: string[]) => {
    const { data } = await adminClient.patch('/admin/projects/reorder', { orderedIds });
    return data;
  },
  toggleProjectVisibility: async (id: string) => {
    const { data } = await adminClient.patch(`/admin/projects/${id}/visibility`);
    return data;
  },
  toggleProjectFeatured: async (id: string) => {
    const { data } = await adminClient.patch(`/admin/projects/${id}/featured`);
    return data;
  },

  // Experience CRUD
  getExperience: async () => {
    const { data } = await adminClient.get('/admin/experience');
    return data.data;
  },
  createExperience: async (payload: any) => {
    const { data } = await adminClient.post('/admin/experience', payload);
    return data;
  },
  updateExperience: async (id: string, payload: any) => {
    const { data } = await adminClient.put(`/admin/experience/${id}`, payload);
    return data;
  },
  deleteExperience: async (id: string) => {
    const { data } = await adminClient.delete(`/admin/experience/${id}`);
    return data;
  },
  reorderExperience: async (orderedIds: string[]) => {
    const { data } = await adminClient.patch('/admin/experience/reorder', { orderedIds });
    return data;
  },
  toggleExperienceVisibility: async (id: string) => {
    const { data } = await adminClient.patch(`/admin/experience/${id}/visibility`);
    return data;
  },

  // Publications CRUD
  getPublications: async () => {
    const { data } = await adminClient.get('/admin/publications');
    return data.data;
  },
  createPublication: async (payload: any) => {
    const { data } = await adminClient.post('/admin/publications', payload);
    return data;
  },
  updatePublication: async (id: string, payload: any) => {
    const { data } = await adminClient.put(`/admin/publications/${id}`, payload);
    return data;
  },
  deletePublication: async (id: string) => {
    const { data } = await adminClient.delete(`/admin/publications/${id}`);
    return data;
  },
  reorderPublications: async (orderedIds: string[]) => {
    const { data } = await adminClient.patch('/admin/publications/reorder', { orderedIds });
    return data;
  },
  togglePublicationVisibility: async (id: string) => {
    const { data } = await adminClient.patch(`/admin/publications/${id}/visibility`);
    return data;
  },

  // Certifications CRUD
  getCertifications: async () => {
    const { data } = await adminClient.get('/admin/certifications');
    return data.data;
  },
  createCertification: async (payload: any) => {
    const { data } = await adminClient.post('/admin/certifications', payload);
    return data;
  },
  updateCertification: async (id: string, payload: any) => {
    const { data } = await adminClient.put(`/admin/certifications/${id}`, payload);
    return data;
  },
  deleteCertification: async (id: string) => {
    const { data } = await adminClient.delete(`/admin/certifications/${id}`);
    return data;
  },
  reorderCertifications: async (orderedIds: string[]) => {
    const { data } = await adminClient.patch('/admin/certifications/reorder', { orderedIds });
    return data;
  },
  toggleCertificationVisibility: async (id: string) => {
    const { data } = await adminClient.patch(`/admin/certifications/${id}/visibility`);
    return data;
  },

  // Contact Messages & Email Reliability
  getMessages: async () => {
    const { data } = await adminClient.get('/admin/messages');
    return data.data;
  },
  markMessageRead: async (id: string) => {
    const { data } = await adminClient.patch(`/admin/messages/${id}/read`);
    return data;
  },
  markMessageUnread: async (id: string) => {
    const { data } = await adminClient.patch(`/admin/messages/${id}/unread`);
    return data;
  },
  deleteMessage: async (id: string) => {
    const { data } = await adminClient.delete(`/admin/messages/${id}`);
    return data;
  },
  retryEmail: async (id: string, target: 'owner' | 'visitor') => {
    const { data } = await adminClient.post(`/admin/messages/${id}/retry-email`, { target });
    return data;
  },

  // Email Templates Studio
  getEmailTemplates: async () => {
    const { data } = await adminClient.get('/admin/email-templates');
    return data.data;
  },
  updateEmailTemplate: async (type: string, payload: { subject: string; htmlContent: string; textContent: string }) => {
    const { data } = await adminClient.put(`/admin/email-templates/${type}`, payload);
    return data;
  },
  resetEmailTemplate: async (type: string) => {
    const { data } = await adminClient.post(`/admin/email-templates/${type}/reset`);
    return data;
  },

  // Theme Studio
  getTheme: async () => {
    const { data } = await adminClient.get('/admin/theme');
    return data;
  },
  saveThemeDraft: async (draft: any) => {
    const { data } = await adminClient.put('/admin/theme/draft', draft);
    return data;
  },
  publishTheme: async () => {
    const { data } = await adminClient.post('/admin/theme/publish');
    return data;
  },

  // Animation Studio
  getAnimation: async () => {
    const { data } = await adminClient.get('/admin/animation');
    return data.data !== undefined ? data.data : data;
  },
  updateAnimation: async (payload: any) => {
    const { data } = await adminClient.put('/admin/animation', payload);
    return data;
  },

  // Section Manager
  getSections: async () => {
    const { data } = await adminClient.get('/admin/sections');
    return data.data !== undefined ? data.data : data;
  },
  updateSection: async (sectionId: string, payload: any) => {
    const { data } = await adminClient.put(`/admin/sections/${sectionId}`, payload);
    return data;
  },
  reorderSections: async (orderedSections: { sectionId: string; order: number }[]) => {
    const { data } = await adminClient.patch('/admin/sections/reorder', { orderedSections });
    return data;
  },

  // Asset Manager
  getAssets: async (): Promise<Asset[]> => {
    const { data } = await adminClient.get('/admin/assets');
    return data.data !== undefined ? data.data : data;
  },
  getAssetUsage: async (id: string) => {
    const { data } = await adminClient.get(`/admin/assets/${id}/usage`);
    return data.data !== undefined ? data.data : data;
  },
  uploadAsset: async (formData: FormData, onProgress?: (percent: number) => void) => {
    const { data } = await adminClient.post('/admin/assets', formData, {
      headers: { 'Content-Type': 'multipart/form-data' },
      timeout: 60000,
      onUploadProgress: (evt) => {
        if (onProgress && evt.total) {
          onProgress(Math.round((evt.loaded * 100) / evt.total));
        }
      },
    });
    return data;
  },
  deleteAsset: async (id: string, force = false) => {
    const { data } = await adminClient.delete(`/admin/assets/${id}${force ? '?force=true' : ''}`);
    return data;
  },

  // SEO & Global Site Settings
  getSettings: async () => {
    const { data } = await adminClient.get('/admin/settings');
    return data.data !== undefined ? data.data : data;
  },
  updateSettings: async (payload: any) => {
    const { data } = await adminClient.put('/admin/settings', payload);
    return data;
  },
};

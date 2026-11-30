import axios from 'axios';
import {
  HealthStatus,
  ProfileData,
  EducationData,
  SkillData,
  ProjectData,
  ExperienceData,
  PublicationData,
  CertificationData,
  SiteSettingsData,
  ThemeSettingsData,
  ContactPayload,
  ApiResponse,
} from '@/types';

const API_BASE_URL =
  process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000/api';

export const apiClient = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
  withCredentials: true,
  timeout: 10000,
});

export const api = {
  // System Health
  getHealth: async (): Promise<HealthStatus> => {
    const { data } = await apiClient.get<HealthStatus>('/health');
    return data;
  },

  // Public Portfolio Endpoints
  getProfile: async (): Promise<ProfileData> => {
    const { data } = await apiClient.get<ApiResponse<ProfileData>>('/portfolio/profile');
    return data.data!;
  },

  getEducation: async (): Promise<EducationData[]> => {
    const { data } = await apiClient.get<ApiResponse<EducationData[]>>('/portfolio/education');
    return data.data || [];
  },

  getSkills: async (): Promise<SkillData[]> => {
    const { data } = await apiClient.get<ApiResponse<SkillData[]>>('/portfolio/skills');
    return data.data || [];
  },

  getProjects: async (): Promise<ProjectData[]> => {
    const { data } = await apiClient.get<ApiResponse<ProjectData[]>>('/portfolio/projects');
    return data.data || [];
  },

  getExperience: async (): Promise<ExperienceData[]> => {
    const { data } = await apiClient.get<ApiResponse<ExperienceData[]>>('/portfolio/experience');
    return data.data || [];
  },

  getPublications: async (): Promise<PublicationData[]> => {
    const { data } = await apiClient.get<ApiResponse<PublicationData[]>>('/portfolio/publications');
    return data.data || [];
  },

  getCertifications: async (): Promise<CertificationData[]> => {
    const { data } = await apiClient.get<ApiResponse<CertificationData[]>>('/portfolio/certifications');
    return data.data || [];
  },

  getSettings: async (): Promise<SiteSettingsData> => {
    const { data } = await apiClient.get<ApiResponse<SiteSettingsData>>('/portfolio/settings');
    return data.data!;
  },

  getTheme: async (): Promise<ThemeSettingsData> => {
    const { data } = await apiClient.get<ApiResponse<ThemeSettingsData>>('/portfolio/theme');
    return data.data!;
  },

  getSections: async (): Promise<any[]> => {
    const { data } = await apiClient.get<ApiResponse<any[]>>('/portfolio/sections');
    return data.data || [];
  },

  // Contact Form Submission
  submitContact: async (payload: ContactPayload): Promise<ApiResponse> => {
    const { data } = await apiClient.post<ApiResponse>('/contact', payload);
    return data;
  },
};

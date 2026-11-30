import { Router } from 'express';
import {
  getProfile,
  getEducation,
  getSkills,
  getProjects,
  getExperience,
  getPublications,
  getCertifications,
  getSiteSettings,
  getThemeSettings,
  getPublicSections,
} from '../controllers/portfolio.controller.js';

const router = Router();

router.get('/profile', getProfile);
router.get('/education', getEducation);
router.get('/skills', getSkills);
router.get('/projects', getProjects);
router.get('/experience', getExperience);
router.get('/publications', getPublications);
router.get('/certifications', getCertifications);
router.get('/settings', getSiteSettings);
router.get('/theme', getThemeSettings);
router.get('/sections', getPublicSections);

export default router;

import { Router } from 'express';
import { verifyAdmin } from '../middleware/auth.middleware.js';
import { handleImageUploadFields } from '../middleware/upload.js';
import {
  getDashboardStats,
  getAdminProfile,
  updateAdminProfile,
  educationCrud,
  skillsCrud,
  projectsCrud,
  experienceCrud,
  publicationsCrud,
  certificationsCrud,
  getAdminMessages,
  markMessageRead,
  markMessageUnread,
  deleteMessage,
  retryEmailDispatch,
  getEmailTemplates,
  updateEmailTemplate,
  resetEmailTemplate,
  getAdminTheme,
  updateDraftTheme,
  publishTheme,
  getAdminAnimation,
  updateAdminAnimation,
  getAdminSections,
  updateAdminSection,
  reorderAdminSections,
  getAdminAssets,
  getAssetUsage,
  uploadAsset,
  deleteAsset,
  getAdminSiteSettings,
  updateAdminSiteSettings,
} from '../controllers/admin.controller.js';

const router = Router();

// Protect ALL admin routes with verifyAdmin JWT middleware
router.use(verifyAdmin);

// Dashboard Overview Metrics
router.get('/stats', getDashboardStats);

// Profile Management
router.get('/profile', getAdminProfile);
router.put('/profile', updateAdminProfile);

// Education CRUD
router.get('/education', educationCrud.list);
router.post('/education', educationCrud.create);
router.put('/education/:id', educationCrud.update);
router.delete('/education/:id', educationCrud.delete);
router.patch('/education/reorder', educationCrud.reorder);
router.patch('/education/:id/visibility', educationCrud.toggleVisibility);

// Skills CRUD
router.get('/skills', skillsCrud.list);
router.post('/skills', skillsCrud.create);
router.put('/skills/:id', skillsCrud.update);
router.delete('/skills/:id', skillsCrud.delete);
router.patch('/skills/reorder', skillsCrud.reorder);
router.patch('/skills/:id/visibility', skillsCrud.toggleVisibility);

// Projects CRUD
router.get('/projects', projectsCrud.list);
router.post('/projects', projectsCrud.create);
router.put('/projects/:id', projectsCrud.update);
router.delete('/projects/:id', projectsCrud.delete);
router.patch('/projects/reorder', projectsCrud.reorder);
router.patch('/projects/:id/visibility', projectsCrud.toggleVisibility);
router.patch('/projects/:id/featured', projectsCrud.toggleFeatured);

// Experience CRUD
router.get('/experience', experienceCrud.list);
router.post('/experience', experienceCrud.create);
router.put('/experience/:id', experienceCrud.update);
router.delete('/experience/:id', experienceCrud.delete);
router.patch('/experience/reorder', experienceCrud.reorder);
router.patch('/experience/:id/visibility', experienceCrud.toggleVisibility);

// Publications CRUD
router.get('/publications', publicationsCrud.list);
router.post('/publications', publicationsCrud.create);
router.put('/publications/:id', publicationsCrud.update);
router.delete('/publications/:id', publicationsCrud.delete);
router.patch('/publications/reorder', publicationsCrud.reorder);
router.patch('/publications/:id/visibility', publicationsCrud.toggleVisibility);

// Certifications CRUD
router.get('/certifications', certificationsCrud.list);
router.post('/certifications', certificationsCrud.create);
router.put('/certifications/:id', certificationsCrud.update);
router.delete('/certifications/:id', certificationsCrud.delete);
router.patch('/certifications/reorder', certificationsCrud.reorder);
router.patch('/certifications/:id/visibility', certificationsCrud.toggleVisibility);

// Contact Messages & Email Management
router.get('/messages', getAdminMessages);
router.patch('/messages/:id/read', markMessageRead);
router.patch('/messages/:id/unread', markMessageUnread);
router.delete('/messages/:id', deleteMessage);
router.post('/messages/:id/retry-email', retryEmailDispatch);

// Email Templates Management
router.get('/email-templates', getEmailTemplates);
router.put('/email-templates/:type', updateEmailTemplate);
router.post('/email-templates/:type/reset', resetEmailTemplate);

// Theme Studio (Draft & Publish)
router.get('/theme', getAdminTheme);
router.put('/theme/draft', updateDraftTheme);
router.post('/theme/publish', publishTheme);

// Animation Studio
router.get('/animation', getAdminAnimation);
router.put('/animation', updateAdminAnimation);

// Section Manager
router.get('/sections', getAdminSections);
router.put('/sections/:sectionId', updateAdminSection);
router.patch('/sections/reorder', reorderAdminSections);

// Asset Manager & Image Upload
router.get('/assets', getAdminAssets);
router.get('/assets/:id/usage', getAssetUsage);
router.post('/assets', handleImageUploadFields, uploadAsset);
router.delete('/assets/:id', deleteAsset);

// SEO & Global Site Settings
router.get('/settings', getAdminSiteSettings);
router.put('/settings', updateAdminSiteSettings);

export default router;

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
  AnimationSettings,
  SectionConfig,
  Asset,
  ContactMessage,
  EmailTemplate,
} from '../models/index.js';
import { initialSeedData } from '../data/seedData.js';
import { emailService } from '../services/email.service.js';
import { DEFAULT_TEMPLATES } from '../config/emailTemplates.js';
import {
  uploadBufferToCloudinary,
  deleteFromCloudinary,
  sanitizeFolderName,
} from '../services/cloudinary.service.js';
import { buildAssetUsageMap, findAssetReferences } from '../services/assetUsage.service.js';

const isDBConnected = () => mongoose.connection.readyState === 1;

// In-memory runtime state for disconnected dev mode
export const memoryStore = {
  profile: { ...initialSeedData.profile },
  education: [...initialSeedData.education.map((e, idx) => ({ ...e, _id: `edu-${idx + 1}` }))],
  skills: [...initialSeedData.skills.map((s, idx) => ({ ...s, _id: `skill-${idx + 1}` }))],
  projects: [...initialSeedData.projects.map((p, idx) => ({ ...p, _id: `proj-${idx + 1}` }))],
  experience: [...initialSeedData.experience.map((ex, idx) => ({ ...ex, _id: `exp-${idx + 1}` }))],
  publications: [...initialSeedData.publications.map((pb, idx) => ({ ...pb, _id: `pub-${idx + 1}` }))],
  certifications: [...initialSeedData.certifications.map((c, idx) => ({ ...c, _id: `cert-${idx + 1}` }))],
  siteSettings: { ...initialSeedData.siteSettings },
  themeSettings: {
    published: { ...initialSeedData.themeSettings },
    draft: { ...initialSeedData.themeSettings },
    hasUnpublishedChanges: false,
    activeTheme: 'comic-paper',
  },
  animationSettings: {
    enabled: true,
    speed: 1.0,
    intensity: 'medium',
    parallaxEnabled: true,
    hoverEffectsEnabled: true,
    scrollEffectsEnabled: true,
    respectReducedMotion: true,
  },
  sections: [
    { sectionId: 'hero', title: 'Hero Banner', heading: 'Preeti Chikkali', subtitle: 'Building Digital Experiences', order: 1, isEnabled: true, isVisible: true },
    { sectionId: 'about', title: 'Origin Story', heading: 'The Origin Story', subtitle: 'From curiosity to software craftsmanship', order: 2, isEnabled: true, isVisible: true },
    { sectionId: 'skills', title: 'Power Grid', heading: 'The Power Grid', subtitle: 'Battle-tested tech stack and tools', order: 3, isEnabled: true, isVisible: true },
    { sectionId: 'projects', title: 'Case Files', heading: 'The Case Files', subtitle: 'Featured engineering systems & apps', order: 4, isEnabled: true, isVisible: true },
    { sectionId: 'experience', title: 'Story Arc', heading: 'The Story Arc', subtitle: 'Chronological career milestones', order: 5, isEnabled: true, isVisible: true },
    { sectionId: 'research', title: 'Research Chronicles', heading: 'Research & Publications', subtitle: 'Peer-reviewed studies & whitepapers', order: 6, isEnabled: true, isVisible: true },
    { sectionId: 'contact', title: 'Transmission', heading: 'Direct Transmission', subtitle: 'Open a communication frequency', order: 7, isEnabled: true, isVisible: true },
  ],
  messages: [
    {
      _id: 'msg-1',
      name: 'Alex Rivera',
      email: 'alex@fintech.io',
      subject: 'Next.js Architecture Review',
      message: 'Hi Preeti, we would love to collaborate with you on our micro-frontend migration.',
      projectType: 'Architecture Consulting',
      isRead: false,
      status: 'new',
      createdAt: new Date().toISOString(),
    },
  ],
  assets: [
    {
      _id: 'asset-1',
      title: 'Hero Avatar Illustration',
      url: '/images/avatar-placeholder.svg',
      format: 'svg',
      bytes: 14200,
      width: 400,
      height: 400,
      folder: 'avatars',
      tags: ['avatar', 'hero', 'vector'],
      createdAt: new Date().toISOString(),
    },
  ],
};

/* ============================================================
   1. DASHBOARD OVERVIEW & STATS
   ============================================================ */
export const getDashboardStats = async (req, res, next) => {
  try {
    if (isDBConnected()) {
      const [
        totalProjects,
        totalSkills,
        totalExperience,
        totalMessages,
        unreadMessages,
        recentMessages,
      ] = await Promise.all([
        Project.countDocuments(),
        Skill.countDocuments(),
        Experience.countDocuments(),
        ContactMessage.countDocuments(),
        ContactMessage.countDocuments({ isRead: false }),
        ContactMessage.find().sort({ createdAt: -1 }).limit(5),
      ]);

      return res.status(200).json({
        success: true,
        data: {
          metrics: {
            totalProjects,
            totalSkills,
            totalExperience,
            totalMessages,
            unreadMessages,
          },
          recentMessages,
          systemStatus: {
            database: 'connected',
            serverUptime: process.uptime(),
          },
        },
      });
    }

    // Disconnected Dev Mode Fallback
    res.status(200).json({
      success: true,
      data: {
        metrics: {
          totalProjects: memoryStore.projects.length,
          totalSkills: memoryStore.skills.length,
          totalExperience: memoryStore.experience.length,
          totalMessages: memoryStore.messages.length,
          unreadMessages: memoryStore.messages.filter((m) => !m.isRead).length,
        },
        recentMessages: memoryStore.messages.slice(0, 5),
        systemStatus: {
          database: 'disconnected',
          serverUptime: process.uptime(),
        },
      },
    });
  } catch (error) {
    next(error);
  }
};

/* ============================================================
   2. PROFILE CRUD
   ============================================================ */
export const getAdminProfile = async (req, res, next) => {
  try {
    if (isDBConnected()) {
      let profile = await Profile.findOne();
      if (!profile) profile = await Profile.create(initialSeedData.profile);
      return res.status(200).json({ success: true, data: profile });
    }
    res.status(200).json({ success: true, data: memoryStore.profile });
  } catch (error) {
    next(error);
  }
};

export const updateAdminProfile = async (req, res, next) => {
  try {
    if (isDBConnected()) {
      let profile = await Profile.findOne();
      if (!profile) {
        profile = await Profile.create(req.body);
      } else {
        Object.assign(profile, req.body);
        await profile.save();
      }
      return res.status(200).json({ success: true, message: 'Profile updated successfully', data: profile });
    }
    Object.assign(memoryStore.profile, req.body);
    res.status(200).json({ success: true, message: 'Profile updated successfully', data: memoryStore.profile });
  } catch (error) {
    next(error);
  }
};

/* ============================================================
   3. GENERIC COLLECTION HELPERS (EDUCATION, SKILLS, ETC.)
   ============================================================ */
const createCollectionHandlers = (Model, memoryKey) => ({
  list: async (req, res, next) => {
    try {
      if (isDBConnected()) {
        const items = await Model.find().sort({ order: 1, createdAt: -1 });
        return res.status(200).json({ success: true, data: items });
      }
      res.status(200).json({ success: true, data: memoryStore[memoryKey] });
    } catch (e) {
      next(e);
    }
  },
  create: async (req, res, next) => {
    try {
      if (isDBConnected()) {
        const item = await Model.create(req.body);
        return res.status(201).json({ success: true, message: 'Created successfully', data: item });
      }
      const newItem = { ...req.body, _id: `${memoryKey}-${Date.now()}` };
      memoryStore[memoryKey].push(newItem);
      res.status(201).json({ success: true, message: 'Created successfully', data: newItem });
    } catch (e) {
      next(e);
    }
  },
  update: async (req, res, next) => {
    try {
      const { id } = req.params;
      if (isDBConnected()) {
        const updated = await Model.findByIdAndUpdate(id, req.body, { new: true });
        if (!updated) return res.status(404).json({ success: false, message: 'Record not found' });
        return res.status(200).json({ success: true, message: 'Updated successfully', data: updated });
      }
      const idx = memoryStore[memoryKey].findIndex((item) => item._id === id);
      if (idx === -1) return res.status(404).json({ success: false, message: 'Record not found' });
      memoryStore[memoryKey][idx] = { ...memoryStore[memoryKey][idx], ...req.body };
      res.status(200).json({ success: true, message: 'Updated successfully', data: memoryStore[memoryKey][idx] });
    } catch (e) {
      next(e);
    }
  },
  delete: async (req, res, next) => {
    try {
      const { id } = req.params;
      if (isDBConnected()) {
        await Model.findByIdAndDelete(id);
        return res.status(200).json({ success: true, message: 'Deleted successfully' });
      }
      memoryStore[memoryKey] = memoryStore[memoryKey].filter((item) => item._id !== id);
      res.status(200).json({ success: true, message: 'Deleted successfully' });
    } catch (e) {
      next(e);
    }
  },
  toggleVisibility: async (req, res, next) => {
    try {
      const { id } = req.params;
      if (isDBConnected()) {
        const item = await Model.findById(id);
        if (!item) return res.status(404).json({ success: false, message: 'Record not found' });
        item.isVisible = !item.isVisible;
        await item.save();
        return res.status(200).json({ success: true, message: 'Visibility toggled', data: item });
      }
      const item = memoryStore[memoryKey].find((i) => i._id === id);
      if (!item) return res.status(404).json({ success: false, message: 'Record not found' });
      item.isVisible = !item.isVisible;
      res.status(200).json({ success: true, message: 'Visibility toggled', data: item });
    } catch (e) {
      next(e);
    }
  },
  reorder: async (req, res, next) => {
    try {
      const { orderedIds } = req.body; // array of IDs in order
      if (!Array.isArray(orderedIds)) {
        return res.status(400).json({ success: false, message: 'orderedIds array required' });
      }
      if (isDBConnected()) {
        const updates = orderedIds.map((id, index) =>
          Model.findByIdAndUpdate(id, { order: index + 1 })
        );
        await Promise.all(updates);
        return res.status(200).json({ success: true, message: 'Order updated successfully' });
      }
      orderedIds.forEach((id, index) => {
        const item = memoryStore[memoryKey].find((i) => i._id === id);
        if (item) item.order = index + 1;
      });
      res.status(200).json({ success: true, message: 'Order updated successfully' });
    } catch (e) {
      next(e);
    }
  },
});

export const educationCrud = createCollectionHandlers(Education, 'education');
export const skillsCrud = createCollectionHandlers(Skill, 'skills');
export const projectsCrud = {
  ...createCollectionHandlers(Project, 'projects'),
  toggleFeatured: async (req, res, next) => {
    try {
      const { id } = req.params;
      if (isDBConnected()) {
        const proj = await Project.findById(id);
        if (!proj) return res.status(404).json({ success: false, message: 'Project not found' });
        proj.featured = !proj.featured;
        await proj.save();
        return res.status(200).json({ success: true, message: 'Featured status updated', data: proj });
      }
      const proj = memoryStore.projects.find((p) => p._id === id);
      if (!proj) return res.status(404).json({ success: false, message: 'Project not found' });
      proj.featured = !proj.featured;
      res.status(200).json({ success: true, message: 'Featured status updated', data: proj });
    } catch (e) {
      next(e);
    }
  },
};
export const experienceCrud = createCollectionHandlers(Experience, 'experience');
export const publicationsCrud = createCollectionHandlers(Publication, 'publications');
export const certificationsCrud = createCollectionHandlers(Certification, 'certifications');

/* ============================================================
   4. CONTACT MESSAGES MANAGEMENT
   ============================================================ */
export const getAdminMessages = async (req, res, next) => {
  try {
    if (isDBConnected()) {
      const messages = await ContactMessage.find().sort({ createdAt: -1 });
      return res.status(200).json({ success: true, data: messages });
    }
    res.status(200).json({ success: true, data: memoryStore.messages });
  } catch (e) {
    next(e);
  }
};

export const markMessageRead = async (req, res, next) => {
  try {
    const { id } = req.params;
    if (isDBConnected()) {
      const msg = await ContactMessage.findById(id);
      if (!msg) return res.status(404).json({ success: false, message: 'Message not found' });
      msg.isRead = true;
      msg.readAt = new Date();
      await msg.save();
      return res.status(200).json({ success: true, message: 'Message marked as read', data: msg });
    }
    const msg = memoryStore.messages.find((m) => m._id === id);
    if (!msg) return res.status(404).json({ success: false, message: 'Message not found' });
    msg.isRead = true;
    msg.readAt = new Date();
    res.status(200).json({ success: true, message: 'Message marked as read', data: msg });
  } catch (e) {
    next(e);
  }
};

export const deleteMessage = async (req, res, next) => {
  try {
    const { id } = req.params;
    if (isDBConnected()) {
      await ContactMessage.findByIdAndDelete(id);
      return res.status(200).json({ success: true, message: 'Message deleted' });
    }
    memoryStore.messages = memoryStore.messages.filter((m) => m._id !== id);
    res.status(200).json({ success: true, message: 'Message deleted' });
  } catch (e) {
    next(e);
  }
};

export const markMessageUnread = async (req, res, next) => {
  try {
    const { id } = req.params;
    if (isDBConnected()) {
      const msg = await ContactMessage.findById(id);
      if (!msg) return res.status(404).json({ success: false, message: 'Message not found' });
      msg.isRead = false;
      msg.readAt = null;
      await msg.save();
      return res.status(200).json({ success: true, message: 'Message marked as unread', data: msg });
    }
    const msg = memoryStore.messages.find((m) => m._id === id);
    if (!msg) return res.status(404).json({ success: false, message: 'Message not found' });
    msg.isRead = false;
    msg.readAt = null;
    res.status(200).json({ success: true, message: 'Message marked as unread', data: msg });
  } catch (e) {
    next(e);
  }
};

export const retryEmailDispatch = async (req, res, next) => {
  try {
    const { id } = req.params;
    const { target } = req.body; // 'owner' or 'visitor'

    if (!['owner', 'visitor'].includes(target)) {
      return res.status(400).json({ success: false, message: 'Target must be either "owner" or "visitor"' });
    }

    let msg = null;
    if (isDBConnected()) {
      msg = await ContactMessage.findById(id);
    } else {
      msg = memoryStore.messages.find((m) => m._id === id);
    }

    if (!msg) {
      return res.status(404).json({ success: false, message: 'Message record not found' });
    }

    if (target === 'owner') {
      try {
        const result = await emailService.sendOwnerNotification(msg);
        if (msg.save && typeof msg.save === 'function') {
          msg.ownerNotification.status = 'sent';
          msg.ownerNotification.sentAt = new Date();
          msg.ownerNotification.attempts = (msg.ownerNotification.attempts || 0) + 1;
          msg.ownerNotification.messageId = result.id;
          msg.ownerNotification.lastError = null;
          await msg.save();
        } else {
          msg.ownerNotification = { status: 'sent', sentAt: new Date(), attempts: 1, messageId: result.id, lastError: null };
        }
        return res.status(200).json({ success: true, message: 'Owner notification email sent successfully', data: msg });
      } catch (err) {
        if (msg.save && typeof msg.save === 'function') {
          msg.ownerNotification.status = 'failed';
          msg.ownerNotification.attempts = (msg.ownerNotification.attempts || 0) + 1;
          msg.ownerNotification.lastError = err.message;
          await msg.save();
        }
        return res.status(500).json({ success: false, message: `Failed to retry owner email: ${err.message}`, data: msg });
      }
    } else {
      try {
        const result = await emailService.sendVisitorConfirmation(msg);
        if (msg.save && typeof msg.save === 'function') {
          msg.visitorConfirmation.status = 'sent';
          msg.visitorConfirmation.sentAt = new Date();
          msg.visitorConfirmation.attempts = (msg.visitorConfirmation.attempts || 0) + 1;
          msg.visitorConfirmation.messageId = result.id;
          msg.visitorConfirmation.lastError = null;
          await msg.save();
        } else {
          msg.visitorConfirmation = { status: 'sent', sentAt: new Date(), attempts: 1, messageId: result.id, lastError: null };
        }
        return res.status(200).json({ success: true, message: 'Visitor confirmation email sent successfully', data: msg });
      } catch (err) {
        if (msg.save && typeof msg.save === 'function') {
          msg.visitorConfirmation.status = 'failed';
          msg.visitorConfirmation.attempts = (msg.visitorConfirmation.attempts || 0) + 1;
          msg.visitorConfirmation.lastError = err.message;
          await msg.save();
        }
        return res.status(500).json({ success: false, message: `Failed to retry visitor email: ${err.message}`, data: msg });
      }
    }
  } catch (e) {
    next(e);
  }
};

/* ============================================================
   4B. EMAIL TEMPLATES MANAGEMENT
   ============================================================ */
export const getEmailTemplates = async (req, res, next) => {
  try {
    if (isDBConnected()) {
      const templates = await EmailTemplate.find().lean();
      const mapped = {
        owner_notification: templates.find((t) => t.type === 'owner_notification') || DEFAULT_TEMPLATES.owner_notification,
        visitor_confirmation: templates.find((t) => t.type === 'visitor_confirmation') || DEFAULT_TEMPLATES.visitor_confirmation,
      };
      return res.status(200).json({ success: true, data: mapped });
    }
    res.status(200).json({ success: true, data: DEFAULT_TEMPLATES });
  } catch (e) {
    next(e);
  }
};

export const updateEmailTemplate = async (req, res, next) => {
  try {
    const { type } = req.params;
    const { subject, htmlContent, textContent } = req.body;

    if (!['owner_notification', 'visitor_confirmation'].includes(type)) {
      return res.status(400).json({ success: false, message: 'Invalid template type' });
    }

    if (!subject || !htmlContent || !textContent) {
      return res.status(400).json({ success: false, message: 'Subject, htmlContent, and textContent are required' });
    }

    // Safety checks against executable script injection
    if (/<script\b[^<]*(?:(?!<\/script>)<[^<]*)*<\/script>/gi.test(htmlContent)) {
      return res.status(400).json({ success: false, message: 'Executable script tags are strictly forbidden in email templates' });
    }

    if (isDBConnected()) {
      let tpl = await EmailTemplate.findOne({ type });
      if (!tpl) {
        tpl = new EmailTemplate({ type, subject, htmlContent, textContent });
      } else {
        tpl.subject = subject;
        tpl.htmlContent = htmlContent;
        tpl.textContent = textContent;
      }
      await tpl.save();
      return res.status(200).json({ success: true, message: 'Email template saved', data: tpl });
    }

    res.status(200).json({ success: true, message: 'Email template saved', data: { type, subject, htmlContent, textContent } });
  } catch (e) {
    next(e);
  }
};

export const resetEmailTemplate = async (req, res, next) => {
  try {
    const { type } = req.params;
    if (!['owner_notification', 'visitor_confirmation'].includes(type)) {
      return res.status(400).json({ success: false, message: 'Invalid template type' });
    }

    const defaultTpl = DEFAULT_TEMPLATES[type];
    if (isDBConnected()) {
      await EmailTemplate.findOneAndDelete({ type });
    }
    res.status(200).json({ success: true, message: 'Template restored to system defaults', data: defaultTpl });
  } catch (e) {
    next(e);
  }
};

/* ============================================================
   5. THEME STUDIO (DRAFT & PUBLISH)
   ============================================================ */

export const normalizeThemeData = (raw) => {
  if (!raw) return null;
  const doc = raw.toObject ? raw.toObject() : { ...raw };

  const normalizeSub = (sub = {}) => {
    return {
      colors: {
        primary: sub.colors?.primary || sub.primaryColor || '#FFDA79',
        secondary: sub.colors?.secondary || sub.secondaryColor || '#FF7185',
        accent: sub.colors?.accent || sub.accentColor || '#8D8BFF',
        paper: sub.colors?.paper || sub.paperColor || '#F4F0E8',
        ink: sub.colors?.ink || sub.inkColor || '#171827',
      },
      typography: {
        headingFont: sub.typography?.headingFont || sub.headingFont || 'Bangers, cursive',
        bodyFont: sub.typography?.bodyFont || sub.bodyFont || 'Space Grotesk, sans-serif',
        fontSizeScale: sub.typography?.fontSizeScale || 'normal',
      },
      decorations: {
        patternIntensity: sub.decorations?.patternIntensity ?? sub.comicPatternIntensity ?? 18,
        borderWidth: sub.decorations?.borderWidth || sub.borderWidth || '3px',
        borderRadius: sub.decorations?.borderRadius || sub.borderRadius || '8px',
        shadowStyle: sub.decorations?.shadowStyle || sub.shadowStyle || 'hard-offset',
      },
      layout: {
        sectionSpacing: sub.layout?.sectionSpacing || sub.sectionSpacing || 'normal',
        containerMaxWidth: sub.layout?.containerMaxWidth || '1280px',
      },
      primaryColor: sub.primaryColor || sub.colors?.primary || '#FFDA79',
      secondaryColor: sub.secondaryColor || sub.colors?.secondary || '#FF7185',
      accentColor: sub.accentColor || sub.colors?.accent || '#8D8BFF',
      paperColor: sub.paperColor || sub.colors?.paper || '#F4F0E8',
      inkColor: sub.inkColor || sub.colors?.ink || '#171827',
    };
  };

  doc.draft = normalizeSub(doc.draft);
  doc.published = normalizeSub(doc.published);
  doc.hasUnpublishedChanges = Boolean(doc.hasUnpublishedChanges);
  doc.activeTheme = doc.activeTheme || 'comic-paper';

  return doc;
};

export const getAdminTheme = async (req, res, next) => {
  try {
    if (isDBConnected()) {
      let theme = await ThemeSettings.findOne();
      if (!theme) {
        theme = await ThemeSettings.create(normalizeThemeData(memoryStore.themeSettings));
      }
      return res.status(200).json({ success: true, data: normalizeThemeData(theme) });
    }
    res.status(200).json({ success: true, data: normalizeThemeData(memoryStore.themeSettings) });
  } catch (e) {
    next(e);
  }
};

export const updateDraftTheme = async (req, res, next) => {
  try {
    const newDraft = req.body || {};
    if (isDBConnected()) {
      let theme = await ThemeSettings.findOne();
      if (!theme) theme = new ThemeSettings();
      const currentDraft = theme.draft?.toObject ? theme.draft.toObject() : (theme.draft || {});
      
      theme.draft = {
        ...currentDraft,
        ...newDraft,
        colors: { ...(currentDraft.colors || {}), ...(newDraft.colors || {}) },
        typography: { ...(currentDraft.typography || {}), ...(newDraft.typography || {}) },
        decorations: { ...(currentDraft.decorations || {}), ...(newDraft.decorations || {}) },
        layout: { ...(currentDraft.layout || {}), ...(newDraft.layout || {}) },
      };
      theme.hasUnpublishedChanges = true;
      theme.markModified('draft');
      await theme.save();
      return res.status(200).json({ success: true, message: 'Draft theme saved', data: normalizeThemeData(theme) });
    }

    const currentMemoryDraft = memoryStore.themeSettings.draft || {};
    memoryStore.themeSettings.draft = {
      ...currentMemoryDraft,
      ...newDraft,
      colors: { ...(currentMemoryDraft.colors || {}), ...(newDraft.colors || {}) },
      typography: { ...(currentMemoryDraft.typography || {}), ...(newDraft.typography || {}) },
      decorations: { ...(currentMemoryDraft.decorations || {}), ...(newDraft.decorations || {}) },
      layout: { ...(currentMemoryDraft.layout || {}), ...(newDraft.layout || {}) },
    };
    memoryStore.themeSettings.hasUnpublishedChanges = true;
    res.status(200).json({ success: true, message: 'Draft theme saved', data: normalizeThemeData(memoryStore.themeSettings) });
  } catch (e) {
    next(e);
  }
};

export const publishTheme = async (req, res, next) => {
  try {
    if (isDBConnected()) {
      let theme = await ThemeSettings.findOne();
      if (!theme) {
        theme = new ThemeSettings(normalizeThemeData(memoryStore.themeSettings));
      }
      const draftObj = theme.draft?.toObject ? theme.draft.toObject() : (theme.draft || {});
      theme.published = JSON.parse(JSON.stringify(draftObj));
      theme.hasUnpublishedChanges = false;
      theme.markModified('published');
      await theme.save();
      return res.status(200).json({ success: true, message: 'Theme published to public portfolio!', data: normalizeThemeData(theme) });
    }

    memoryStore.themeSettings.published = JSON.parse(JSON.stringify(memoryStore.themeSettings.draft));
    memoryStore.themeSettings.hasUnpublishedChanges = false;
    res.status(200).json({ success: true, message: 'Theme published to public portfolio!', data: normalizeThemeData(memoryStore.themeSettings) });
  } catch (e) {
    next(e);
  }
};

/* ============================================================
   6. ANIMATION STUDIO
   ============================================================ */
export const getAdminAnimation = async (req, res, next) => {
  try {
    if (isDBConnected()) {
      let anim = await AnimationSettings.findOne();
      if (!anim) anim = await AnimationSettings.create(memoryStore.animationSettings);
      return res.status(200).json({ success: true, data: anim });
    }
    res.status(200).json({ success: true, data: memoryStore.animationSettings });
  } catch (e) {
    next(e);
  }
};

export const updateAdminAnimation = async (req, res, next) => {
  try {
    if (isDBConnected()) {
      let anim = await AnimationSettings.findOne();
      if (!anim) {
        anim = await AnimationSettings.create(req.body);
      } else {
        Object.assign(anim, req.body);
        await anim.save();
      }
      return res.status(200).json({ success: true, message: 'Animation settings updated', data: anim });
    }
    Object.assign(memoryStore.animationSettings, req.body);
    res.status(200).json({ success: true, message: 'Animation settings updated', data: memoryStore.animationSettings });
  } catch (e) {
    next(e);
  }
};

/* ============================================================
   7. SECTION MANAGER
   ============================================================ */
export const getAdminSections = async (req, res, next) => {
  try {
    if (isDBConnected()) {
      let sections = await SectionConfig.find().sort({ order: 1 });
      if (!sections || sections.length === 0) {
        sections = await SectionConfig.insertMany(memoryStore.sections);
      }
      return res.status(200).json({ success: true, data: sections });
    }
    res.status(200).json({ success: true, data: memoryStore.sections });
  } catch (e) {
    next(e);
  }
};

export const updateAdminSection = async (req, res, next) => {
  try {
    const { sectionId } = req.params;
    if (isDBConnected()) {
      const section = await SectionConfig.findOneAndUpdate({ sectionId }, req.body, { new: true });
      if (!section) return res.status(404).json({ success: false, message: 'Section not found' });
      return res.status(200).json({ success: true, message: 'Section updated', data: section });
    }
    const idx = memoryStore.sections.findIndex((s) => s.sectionId === sectionId);
    if (idx === -1) return res.status(404).json({ success: false, message: 'Section not found' });
    memoryStore.sections[idx] = { ...memoryStore.sections[idx], ...req.body };
    res.status(200).json({ success: true, message: 'Section updated', data: memoryStore.sections[idx] });
  } catch (e) {
    next(e);
  }
};

export const reorderAdminSections = async (req, res, next) => {
  try {
    const { orderedSectionIds } = req.body;
    if (!Array.isArray(orderedSectionIds)) {
      return res.status(400).json({ success: false, message: 'orderedSectionIds array required' });
    }
    if (isDBConnected()) {
      const updates = orderedSectionIds.map((sectionId, index) =>
        SectionConfig.findOneAndUpdate({ sectionId }, { order: index + 1 })
      );
      await Promise.all(updates);
      return res.status(200).json({ success: true, message: 'Sections reordered' });
    }
    orderedSectionIds.forEach((secId, index) => {
      const s = memoryStore.sections.find((item) => item.sectionId === secId);
      if (s) s.order = index + 1;
    });
    memoryStore.sections.sort((a, b) => a.order - b.order);
    res.status(200).json({ success: true, message: 'Sections reordered' });
  } catch (e) {
    next(e);
  }
};

/* ============================================================
   8. ASSET MANAGER & CLOUDINARY UPLOAD
   ============================================================ */
export const getAdminAssets = async (req, res, next) => {
  try {
    if (isDBConnected()) {
      const [assets, usageMap] = await Promise.all([
        Asset.find().sort({ createdAt: -1 }).lean(),
        buildAssetUsageMap(),
      ]);

      const enriched = assets.map((asset) => ({
        ...asset,
        usedIn: usageMap.get(asset.url) || [],
      }));

      return res.status(200).json({ success: true, data: enriched });
    }
    res.status(200).json({ success: true, data: memoryStore.assets });
  } catch (e) {
    next(e);
  }
};

export const getAssetUsage = async (req, res, next) => {
  try {
    const { id } = req.params;
    if (!isDBConnected()) {
      return res.status(200).json({ success: true, data: { references: [] } });
    }
    const asset = await Asset.findById(id).lean();
    if (!asset) {
      return res.status(404).json({ success: false, message: 'Asset not found' });
    }
    const references = await findAssetReferences(asset.url);
    return res.status(200).json({ success: true, data: { assetId: id, url: asset.url, references } });
  } catch (e) {
    next(e);
  }
};

export const uploadAsset = async (req, res, next) => {
  try {
    const uploadedFile =
      req.file || req.files?.image?.[0] || req.files?.file?.[0];

    if (!uploadedFile) {
      return res.status(400).json({
        success: false,
        message: 'No image file uploaded. Please attach an image under "image" or "file".',
      });
    }

    const rawTitle = req.body?.title || uploadedFile.originalname.replace(/\.[^/.]+$/, '');
    const title = String(rawTitle || 'Untitled Asset').trim();
    const folder = sanitizeFolderName(req.body?.folder || 'general');
    const tags = req.body?.tags
      ? String(req.body.tags)
          .split(',')
          .map((t) => t.trim())
          .filter(Boolean)
      : [folder, 'upload'];

    // Primary persistent storage via Cloudinary buffer stream (never local ephemeral disk)
    const cloudResult = await uploadBufferToCloudinary(uploadedFile.buffer, {
      folder,
      originalname: uploadedFile.originalname,
      mimetype: uploadedFile.mimetype,
    });

    const assetData = {
      title,
      url: cloudResult.url,
      publicId: cloudResult.publicId,
      format: cloudResult.format,
      bytes: cloudResult.bytes,
      width: cloudResult.width,
      height: cloudResult.height,
      folder: cloudResult.folder,
      mimeType: uploadedFile.mimetype,
      resourceType: cloudResult.resourceType,
      tags,
    };

    if (isDBConnected()) {
      const asset = await Asset.create(assetData);
      return res.status(201).json({
        success: true,
        message: 'Image uploaded to Cloudinary and saved to Media Library',
        data: { ...asset.toObject(), usedIn: [] },
      });
    }

    const newAsset = { ...assetData, _id: `asset-${Date.now()}`, usedIn: [], createdAt: new Date().toISOString() };
    memoryStore.assets.unshift(newAsset);
    res.status(201).json({ success: true, message: 'Asset uploaded', data: newAsset });
  } catch (e) {
    next(e);
  }
};

export const deleteAsset = async (req, res, next) => {
  try {
    const { id } = req.params;
    const force = req.query.force === 'true';

    if (isDBConnected()) {
      const asset = await Asset.findById(id);
      if (!asset) {
        return res.status(404).json({ success: false, message: 'Asset not found' });
      }

      // Check whether any portfolio content still references this asset
      const references = await findAssetReferences(asset.url);
      if (references.length > 0 && !force) {
        return res.status(409).json({
          success: false,
          message: `Cannot delete "${asset.title}" because it is currently used by ${references.length} portfolio item(s). Remove it from those items first.`,
          references,
        });
      }

      // Confirm no remaining references exist before deleting from Cloudinary
      if (references.length === 0 && asset.publicId) {
        await deleteFromCloudinary(asset.publicId);
      }

      await Asset.findByIdAndDelete(id);
      return res.status(200).json({ success: true, message: 'Asset permanently removed from Media Library & Cloudinary' });
    }

    memoryStore.assets = memoryStore.assets.filter((a) => a._id !== id);
    res.status(200).json({ success: true, message: 'Asset removed' });
  } catch (e) {
    next(e);
  }
};

/* ============================================================
   9. SEO & SITE SETTINGS
   ============================================================ */
export const getAdminSiteSettings = async (req, res, next) => {
  try {
    if (isDBConnected()) {
      let settings = await SiteSettings.findOne();
      if (!settings) settings = await SiteSettings.create(initialSeedData.siteSettings);
      return res.status(200).json({ success: true, data: settings });
    }
    res.status(200).json({ success: true, data: memoryStore.siteSettings });
  } catch (e) {
    next(e);
  }
};

export const updateAdminSiteSettings = async (req, res, next) => {
  try {
    if (isDBConnected()) {
      let settings = await SiteSettings.findOne();
      if (!settings) {
        settings = await SiteSettings.create(req.body);
      } else {
        Object.assign(settings, req.body);
        await settings.save();
      }
      return res.status(200).json({ success: true, message: 'Site & SEO settings saved', data: settings });
    }
    Object.assign(memoryStore.siteSettings, req.body);
    res.status(200).json({ success: true, message: 'Site & SEO settings saved', data: memoryStore.siteSettings });
  } catch (e) {
    next(e);
  }
};

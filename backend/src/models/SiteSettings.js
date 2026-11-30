import mongoose from 'mongoose';

const SiteSettingsSchema = new mongoose.Schema(
  {
    siteName: {
      type: String,
      default: 'PANELVERSE',
      trim: true,
    },
    siteTagline: {
      type: String,
      default: 'Building Digital Experiences, One Line at a Time.',
      trim: true,
    },
    siteDescription: {
      type: String,
      default: 'Creative Developer & Full-Stack Engineer Portfolio of Preeti Chikkali.',
      trim: true,
    },
    metaKeywords: [{ type: String, trim: true }],
    ogTitle: {
      type: String,
      default: 'PANELVERSE | Preeti Chikkali — Creative Developer Portfolio',
      trim: true,
    },
    ogDescription: {
      type: String,
      default: 'High-impact full-stack web applications, interactive narrative design, and engineering case studies.',
      trim: true,
    },
    ogImage: {
      type: String,
      default: '/images/og-preview.png',
      trim: true,
    },
    canonicalUrl: {
      type: String,
      default: 'https://panelverse.dev',
      trim: true,
    },
    contactEmail: {
      type: String,
      default: 'preeti.chikkali@example.com',
      trim: true,
      lowercase: true,
    },
    socialLinks: {
      github: { type: String, default: 'https://github.com/Adil-inamdar-18/PREETI-PORTFOLIO' },
      linkedin: { type: String, default: 'https://linkedin.com' },
      twitter: { type: String, default: 'https://twitter.com' },
      devto: { type: String, default: 'https://dev.to' },
    },
    navigationItems: [
      {
        label: { type: String, required: true },
        href: { type: String, required: true },
        chapter: { type: String, default: '01' },
        isVisible: { type: Boolean, default: true },
      },
    ],
    footerSettings: {
      copyrightText: { type: String, default: 'All rights reserved.' },
      customNote: { type: String, default: 'Assembled with precision in Bangalore' },
      showBackToTop: { type: Boolean, default: true },
    },
    analyticsId: {
      type: String,
      trim: true,
      default: '',
    },
    maintenanceMode: {
      type: Boolean,
      default: false,
    },
  },
  {
    timestamps: true,
  }
);

export const SiteSettings =
  mongoose.models.SiteSettings || mongoose.model('SiteSettings', SiteSettingsSchema);

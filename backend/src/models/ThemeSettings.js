import mongoose from 'mongoose';

const ThemeSubSchema = new mongoose.Schema(
  {
    // Nested structure for Theme Studio & Seed Data
    colors: {
      primary: { type: String, default: '#FFDA79' },
      secondary: { type: String, default: '#FF7185' },
      accent: { type: String, default: '#8D8BFF' },
      paper: { type: String, default: '#F4F0E8' },
      ink: { type: String, default: '#171827' },
    },
    typography: {
      headingFont: { type: String, default: 'Bangers, cursive' },
      bodyFont: { type: String, default: 'Space Grotesk, sans-serif' },
      fontSizeScale: { type: String, default: 'normal' },
    },
    decorations: {
      patternIntensity: { type: Number, default: 18 },
      borderWidth: { type: String, default: '3px' },
      borderRadius: { type: String, default: '8px' },
      shadowStyle: { type: String, default: 'hard-offset' },
    },
    layout: {
      sectionSpacing: { type: String, default: 'normal' },
      containerMaxWidth: { type: String, default: '1280px' },
    },

    // Backward compatibility flat fields
    primaryColor: { type: String, default: '#FFDA79' },
    secondaryColor: { type: String, default: '#FF7185' },
    accentColor: { type: String, default: '#8D8BFF' },
    paperColor: { type: String, default: '#F4F0E8' },
    inkColor: { type: String, default: '#171827' },
    headingFont: { type: String, default: 'Space Grotesk' },
    bodyFont: { type: String, default: 'Inter' },
    borderRadius: { type: String, default: '8px' },
    borderWidth: { type: String, default: '3px' },
    shadowStyle: { type: String, default: 'comic' },
    comicPatternIntensity: { type: Number, default: 40 },
    decorativeElements: { type: Boolean, default: true },
    sectionSpacing: { type: String, default: 'normal' },
  },
  { _id: false, strict: false }
);

const ThemeSettingsSchema = new mongoose.Schema(
  {
    published: {
      type: ThemeSubSchema,
      default: () => ({}),
    },
    draft: {
      type: ThemeSubSchema,
      default: () => ({}),
    },
    hasUnpublishedChanges: {
      type: Boolean,
      default: false,
    },
    activeTheme: {
      type: String,
      default: 'comic-paper',
    },
  },
  {
    timestamps: true,
    strict: false,
  }
);

export const ThemeSettings =
  mongoose.models.ThemeSettings || mongoose.model('ThemeSettings', ThemeSettingsSchema);

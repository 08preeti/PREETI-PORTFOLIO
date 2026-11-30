import dotenv from 'dotenv';
import mongoose from 'mongoose';
import { connectDB } from '../config/db.js';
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

dotenv.config();

/**
 * Idempotent safe seeder:
 * Uses upserts based on unique identifiers (e.g. slug for projects, name for skills, institution+degree for education).
 * NEVER calls deleteMany() or overwrites existing administrator edits.
 */
export const seedDatabase = async () => {
  console.log('🌱 Starting safe, idempotent PANELVERSE seeding process...');

  const conn = await connectDB();
  if (!conn) {
    console.log('ℹ️ MONGODB_URI not set or unreachable. Operating in dev memory mode with verified resume dataset.');
    return;
  }

  try {
    // 1. Profile (upsert single master profile if not exists)
    const existingProfile = await Profile.findOne();
    if (!existingProfile) {
      await Profile.create(initialSeedData.profile);
      console.log('✅ Created default Profile from verified resume.');
    } else {
      console.log('ℹ️ Profile already exists. Preserving administrator profile.');
    }

    // 2. Education (upsert by institution and degree)
    for (const edu of initialSeedData.education) {
      await Education.updateOne(
        { institution: edu.institution, degree: edu.degree },
        { $setOnInsert: edu },
        { upsert: true }
      );
    }
    console.log('✅ Education verified / initialized.');

    // 3. Skills (upsert by skill name)
    for (const skill of initialSeedData.skills) {
      await Skill.updateOne(
        { name: skill.name },
        { $setOnInsert: skill },
        { upsert: true }
      );
    }
    console.log('✅ Skills verified / initialized.');

    // 4. Projects (upsert by slug)
    for (const proj of initialSeedData.projects) {
      await Project.updateOne(
        { slug: proj.slug },
        { $setOnInsert: proj },
        { upsert: true }
      );
    }
    console.log('✅ Projects verified / initialized.');

    // 5. Experience (upsert by company and role)
    for (const exp of initialSeedData.experience) {
      await Experience.updateOne(
        { company: exp.company, role: exp.role },
        { $setOnInsert: exp },
        { upsert: true }
      );
    }
    console.log('✅ Experience verified / initialized.');

    // 6. Publications (upsert by title)
    for (const pub of initialSeedData.publications) {
      await Publication.updateOne(
        { title: pub.title },
        { $setOnInsert: pub },
        { upsert: true }
      );
    }
    console.log('✅ Publications verified / initialized.');

    // 7. Certifications (upsert by name)
    for (const cert of initialSeedData.certifications) {
      await Certification.updateOne(
        { name: cert.name },
        { $setOnInsert: cert },
        { upsert: true }
      );
    }
    console.log('✅ Certifications verified / initialized.');

    // 8. SiteSettings
    const existingSettings = await SiteSettings.findOne();
    if (!existingSettings) {
      await SiteSettings.create(initialSeedData.siteSettings);
      console.log('✅ SiteSettings initialized.');
    }

    // 9. ThemeSettings
    const existingTheme = await ThemeSettings.findOne();
    if (!existingTheme) {
      await ThemeSettings.create({
        published: initialSeedData.themeSettings,
        draft: initialSeedData.themeSettings,
        hasUnpublishedChanges: false,
      });
      console.log('✅ ThemeSettings initialized.');
    }

    // 10. Default Section Configurations
    const defaultSections = [
      { sectionId: 'hero', title: 'Hero Banner', heading: 'Preeti Chikkali', subtitle: 'Building Digital Experiences', order: 1, isEnabled: true, isVisible: true },
      { sectionId: 'about', title: 'Origin Story', heading: 'The Origin Story', subtitle: 'From curiosity to software craftsmanship', order: 2, isEnabled: true, isVisible: true },
      { sectionId: 'skills', title: 'Power Grid', heading: 'The Power Grid', subtitle: 'Battle-tested tech stack and tools', order: 3, isEnabled: true, isVisible: true },
      { sectionId: 'projects', title: 'Case Files', heading: 'The Case Files', subtitle: 'Featured engineering systems & apps', order: 4, isEnabled: true, isVisible: true },
      { sectionId: 'experience', title: 'Story Arc', heading: 'The Story Arc', subtitle: 'Chronological career milestones', order: 5, isEnabled: true, isVisible: true },
      { sectionId: 'research', title: 'Research Chronicles', heading: 'Research & Publications', subtitle: 'Peer-reviewed studies & whitepapers', order: 6, isEnabled: true, isVisible: true },
      { sectionId: 'contact', title: 'Transmission', heading: 'Direct Transmission', subtitle: 'Open a communication frequency', order: 7, isEnabled: true, isVisible: true },
    ];

    for (const sec of defaultSections) {
      await SectionConfig.updateOne(
        { sectionId: sec.sectionId },
        { $setOnInsert: sec },
        { upsert: true }
      );
    }
    console.log('✅ Section Configurations verified / initialized.');

    console.log('🎉 Safe seeding completed cleanly without deleting records!');
  } catch (error) {
    console.error('❌ Seeding error:', error.message);
  } finally {
    if (mongoose.connection.readyState === 1) {
      await mongoose.disconnect();
    }
  }
};

if (process.argv[1].endsWith('seed.js')) {
  seedDatabase();
}

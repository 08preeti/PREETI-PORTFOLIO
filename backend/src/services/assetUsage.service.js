import mongoose from 'mongoose';
import {
  Project,
  Profile,
  Experience,
  Education,
  Certification,
  Publication,
  SiteSettings,
} from '../models/index.js';

const isDBConnected = () => mongoose.connection.readyState === 1;

/**
 * Collect a map of url -> array of { type, id, label } across all portfolio collections.
 * Runs a fixed set of 7 lightweight queries so GET /assets can annotate usage without N+1 calls.
 */
export const buildAssetUsageMap = async () => {
  const usageMap = new Map();
  if (!isDBConnected()) return usageMap;

  const addRef = (url, ref) => {
    if (!url || typeof url !== 'string') return;
    const key = url.trim();
    if (!key) return;
    if (!usageMap.has(key)) usageMap.set(key, []);
    usageMap.get(key).push(ref);
  };

  const [projects, profiles, experiences, educations, certifications, publications, settings] =
    await Promise.all([
      Project.find({ thumbnailUrl: { $exists: true, $ne: '' } }).select('title thumbnailUrl').lean(),
      Profile.find({ avatarUrl: { $exists: true, $ne: '' } }).select('name avatarUrl').lean(),
      Experience.find({ imageUrl: { $exists: true, $ne: '' } }).select('role company imageUrl').lean(),
      Education.find({ imageUrl: { $exists: true, $ne: '' } }).select('degree institution imageUrl').lean(),
      Certification.find({ imageUrl: { $exists: true, $ne: '' } }).select('name issuer imageUrl').lean(),
      Publication.find({ imageUrl: { $exists: true, $ne: '' } }).select('title imageUrl').lean(),
      SiteSettings.find({ ogImage: { $exists: true, $ne: '' } }).select('siteName ogImage').lean(),
    ]);

  projects.forEach((p) =>
    addRef(p.thumbnailUrl, { type: 'project', id: String(p._id), label: `Project: ${p.title}` })
  );
  profiles.forEach((pr) =>
    addRef(pr.avatarUrl, { type: 'profile', id: String(pr._id), label: `Profile Avatar (${pr.name})` })
  );
  experiences.forEach((ex) =>
    addRef(ex.imageUrl, { type: 'experience', id: String(ex._id), label: `Experience: ${ex.role} @ ${ex.company}` })
  );
  educations.forEach((ed) =>
    addRef(ed.imageUrl, { type: 'education', id: String(ed._id), label: `Education: ${ed.degree} (${ed.institution})` })
  );
  certifications.forEach((cert) =>
    addRef(cert.imageUrl, { type: 'certification', id: String(cert._id), label: `Certification: ${cert.name}` })
  );
  publications.forEach((pub) =>
    addRef(pub.imageUrl, { type: 'publication', id: String(pub._id), label: `Publication: ${pub.title}` })
  );
  settings.forEach((st) =>
    addRef(st.ogImage, { type: 'seo', id: String(st._id), label: 'SEO Social Preview (OG Image)' })
  );

  return usageMap;
};

/**
 * Find all portfolio records referencing a specific image URL.
 */
export const findAssetReferences = async (url) => {
  if (!url || !isDBConnected()) return [];
  const target = String(url).trim();
  if (!target) return [];

  const [projects, profiles, experiences, educations, certifications, publications, settings] =
    await Promise.all([
      Project.find({ thumbnailUrl: target }).select('title').lean(),
      Profile.find({ avatarUrl: target }).select('name').lean(),
      Experience.find({ imageUrl: target }).select('role company').lean(),
      Education.find({ imageUrl: target }).select('degree institution').lean(),
      Certification.find({ imageUrl: target }).select('name').lean(),
      Publication.find({ imageUrl: target }).select('title').lean(),
      SiteSettings.find({ ogImage: target }).select('siteName').lean(),
    ]);

  const refs = [];
  projects.forEach((p) => refs.push({ type: 'project', id: String(p._id), label: `Project: ${p.title}` }));
  profiles.forEach((pr) => refs.push({ type: 'profile', id: String(pr._id), label: `Profile Avatar (${pr.name})` }));
  experiences.forEach((ex) => refs.push({ type: 'experience', id: String(ex._id), label: `Experience: ${ex.role} @ ${ex.company}` }));
  educations.forEach((ed) => refs.push({ type: 'education', id: String(ed._id), label: `Education: ${ed.degree} (${ed.institution})` }));
  certifications.forEach((cert) => refs.push({ type: 'certification', id: String(cert._id), label: `Certification: ${cert.name}` }));
  publications.forEach((pub) => refs.push({ type: 'publication', id: String(pub._id), label: `Publication: ${pub.title}` }));
  settings.forEach((st) => refs.push({ type: 'seo', id: String(st._id), label: 'SEO Social Preview (OG Image)' }));

  return refs;
};

import dotenv from 'dotenv';
dotenv.config();

import http from 'http';
import express from 'express';
import cookieParser from 'cookie-parser';
import jwt from 'jsonwebtoken';
import { connectDB } from '../config/db.js';
import authRoutes from '../routes/auth.routes.js';
import adminRoutes from '../routes/admin.routes.js';
import portfolioRoutes from '../routes/portfolio.routes.js';
import { errorHandler } from '../middleware/errorHandler.js';
import { cloudinaryService } from '../services/cloudinary.service.js';
import {
  Project,
  Experience,
  Education,
  Certification,
  Publication,
  Profile,
  Asset,
} from '../models/index.js';

// 1x1 transparent PNG buffer (68 bytes)
const VALID_PNG_BUFFER = Buffer.from(
  'iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mP8z8BQDwAEhQGAhKmMIQAAAABJRU5ErkJggg==',
  'base64'
);

async function runPhase9Tests() {
  const useLiveCloudinary = process.argv.includes('--live-cloudinary');
  console.log(
    `🧪 Starting PANELVERSE Phase 9 Admin Image Upload & Card Media Verification Suite (${
      useLiveCloudinary ? 'LIVE Cloudinary' : 'Mocked Cloudinary transport + LIVE MongoDB'
    })...\n`
  );

  let passed = 0;
  let total = 0;
  const assert = (cond, msg) => {
    total++;
    if (cond) {
      console.log(`✅ PASS: ${msg}`);
      passed++;
    } else {
      console.error(`❌ FAIL: ${msg}`);
    }
  };

  const conn = await connectDB();
  if (!conn) {
    console.error('❌ Cannot run Phase 9 DB tests without MONGODB_URI.');
    process.exit(1);
  }

  // Stub Cloudinary transport unless --live-cloudinary is explicitly requested
  const destroyedPublicIds = [];
  if (!useLiveCloudinary) {
    let uploadCounter = 0;
    cloudinaryService.uploadBufferToCloudinary = async (buffer, opts = {}) => {
      uploadCounter++;
      const folder = (opts.folder || 'general').toLowerCase();
      const publicId = `panelverse/${folder}/mock_asset_${Date.now()}_${uploadCounter}`;
      return {
        url: `https://res.cloudinary.com/demo/image/upload/v1/${publicId}.png`,
        publicId,
        format: 'png',
        bytes: buffer.length,
        width: 1200,
        height: 675,
        resourceType: 'image',
        folder,
      };
    };
    cloudinaryService.deleteFromCloudinary = async (publicId) => {
      destroyedPublicIds.push(publicId);
      return { result: 'ok' };
    };
  }

  const app = express();
  app.use(express.json({ limit: '10mb' }));
  app.use(cookieParser());
  app.use('/api/auth', authRoutes);
  app.use('/api/portfolio', portfolioRoutes);
  app.use('/api/admin', adminRoutes);
  app.use(errorHandler);

  const server = http.createServer(app);
  await new Promise((resolve) => server.listen(5009, resolve));
  const baseUrl = 'http://127.0.0.1:5009';

  const adminToken = jwt.sign(
    { id: 'phase9-test-admin', email: process.env.ADMIN_EMAIL || 'admin@panelverse.dev', role: 'superadmin' },
    process.env.JWT_SECRET,
    { expiresIn: '1h' }
  );
  const csrfToken = 'phase9-csrf-test-token';
  const cookieHeader = `admin_token=${adminToken}; XSRF-TOKEN=${csrfToken}`;

  const createdIds = {
    assets: [],
    projects: [],
    experiences: [],
    educations: [],
    certifications: [],
    publications: [],
  };

  try {
    /* ------------------------------------------------------------
       1. Authentication & Server Upload Validation
       ------------------------------------------------------------ */
    console.log('--- 1. Auth & Server Upload Validation ---');

    const unauthForm = new FormData();
    unauthForm.append('image', new Blob([VALID_PNG_BUFFER], { type: 'image/png' }), 'test.png');
    const unauthRes = await fetch(`${baseUrl}/api/admin/assets`, {
      method: 'POST',
      body: unauthForm,
    });
    assert(unauthRes.status === 401, 'Rejects unauthorized image upload (401)');

    const badMimeForm = new FormData();
    badMimeForm.append('image', new Blob(['hello text'], { type: 'text/plain' }), 'malicious.txt');
    const badMimeRes = await fetch(`${baseUrl}/api/admin/assets`, {
      method: 'POST',
      headers: { Cookie: cookieHeader, 'X-XSRF-TOKEN': csrfToken },
      body: badMimeForm,
    });
    assert(badMimeRes.status === 400, 'Rejects non-image MIME type (400)');

    const oversizedBuf = Buffer.alloc(5 * 1024 * 1024 + 256, 0);
    const bigForm = new FormData();
    bigForm.append('image', new Blob([oversizedBuf], { type: 'image/png' }), 'huge.png');
    const bigRes = await fetch(`${baseUrl}/api/admin/assets`, {
      method: 'POST',
      headers: { Cookie: cookieHeader, 'X-XSRF-TOKEN': csrfToken },
      body: bigForm,
    });
    assert(bigRes.status === 400, 'Rejects oversized file > 5MB (400)');

    const emptyForm = new FormData();
    const emptyRes = await fetch(`${baseUrl}/api/admin/assets`, {
      method: 'POST',
      headers: { Cookie: cookieHeader, 'X-XSRF-TOKEN': csrfToken },
      body: emptyForm,
    });
    assert(emptyRes.status === 400, 'Rejects upload request with missing file (400)');

    /* ------------------------------------------------------------
       2. Asset Upload Tests (Both "image" & "file" fields)
       ------------------------------------------------------------ */
    console.log('\n--- 2. Asset Upload & Metadata Persistence ---');

    const form1 = new FormData();
    form1.append('image', new Blob([VALID_PNG_BUFFER], { type: 'image/png' }), 'cover-1.png');
    form1.append('title', 'Phase9 Project Cover 1');
    form1.append('folder', 'projects');

    const upload1Res = await fetch(`${baseUrl}/api/admin/assets`, {
      method: 'POST',
      headers: { Cookie: cookieHeader, 'X-XSRF-TOKEN': csrfToken },
      body: form1,
    });
    const upload1Body = await upload1Res.json();
    assert(upload1Res.status === 201 && upload1Body.success, 'Uploads image using "image" field (201)');
    assert(
      typeof upload1Body.data?.url === 'string' && upload1Body.data.url.startsWith('https://res.cloudinary.com/'),
      'Stores Cloudinary HTTPS URL'
    );
    assert(Boolean(upload1Body.data?.publicId) && upload1Body.data.folder === 'projects', 'Stores publicId and folder metadata');
    assert(upload1Body.data?.bytes > 0 && upload1Body.data?.width >= 1, 'Stores file bytes and image dimensions');
    if (upload1Body.data?._id) createdIds.assets.push(upload1Body.data._id);

    const form2 = new FormData();
    form2.append('file', new Blob([VALID_PNG_BUFFER], { type: 'image/png' }), 'cover-2.png');
    form2.append('title', 'Phase9 Project Cover 2');
    form2.append('folder', 'projects');

    const upload2Res = await fetch(`${baseUrl}/api/admin/assets`, {
      method: 'POST',
      headers: { Cookie: cookieHeader, 'X-XSRF-TOKEN': csrfToken },
      body: form2,
    });
    const upload2Body = await upload2Res.json();
    assert(upload2Res.status === 201 && upload2Body.success, 'Uploads image using "file" field cleanly (field mismatch fixed)');
    if (upload2Body.data?._id) createdIds.assets.push(upload2Body.data._id);

    const url1 = upload1Body.data.url;
    const url2 = upload2Body.data.url;
    const asset1Id = upload1Body.data._id;
    const asset2Id = upload2Body.data._id;

    /* ------------------------------------------------------------
       3. Project Cover Image CRUD, Reference Protection & Public API
       ------------------------------------------------------------ */
    console.log('\n--- 3. Project CRUD, Reference Guard & Public API ---');

    const createProjRes = await fetch(`${baseUrl}/api/admin/projects`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Cookie: cookieHeader,
        'X-XSRF-TOKEN': csrfToken,
      },
      body: JSON.stringify({
        title: 'Phase9 Test Project',
        slug: `phase9-test-proj-${Date.now()}`,
        tagline: 'Automated verification project',
        description: 'Testing thumbnailUrl persistence and public visibility.',
        thumbnailUrl: url1,
        technologies: ['Next.js', 'Cloudinary'],
        isVisible: true,
      }),
    });
    const createProjBody = await createProjRes.json();
    assert(createProjRes.status === 201 && createProjBody.data?.thumbnailUrl === url1, 'Creates Project with thumbnailUrl');
    const projId = createProjBody.data?._id;
    if (projId) createdIds.projects.push(projId);

    const pubProjRes = await fetch(`${baseUrl}/api/portfolio/projects`);
    const pubProjBody = await pubProjRes.json();
    const matchedPubProj = (pubProjBody.data || []).find((p) => String(p._id) === String(projId));
    assert(pubProjRes.status === 200 && matchedPubProj?.thumbnailUrl === url1, 'Public GET /api/portfolio/projects returns thumbnailUrl');

    const assetsListRes = await fetch(`${baseUrl}/api/admin/assets`, {
      headers: { Cookie: cookieHeader },
    });
    const assetsListBody = await assetsListRes.json();
    const asset1InList = (assetsListBody.data || []).find((a) => String(a._id) === String(asset1Id));
    assert(
      Array.isArray(asset1InList?.usedIn) && asset1InList.usedIn.some((u) => u.label.includes('Phase9 Test Project')),
      'GET /api/admin/assets annotates where asset is currently used'
    );

    const blockedDelRes = await fetch(`${baseUrl}/api/admin/assets/${asset1Id}`, {
      method: 'DELETE',
      headers: { Cookie: cookieHeader, 'X-XSRF-TOKEN': csrfToken },
    });
    const blockedDelBody = await blockedDelRes.json();
    assert(
      blockedDelRes.status === 409 && Array.isArray(blockedDelBody.references) && blockedDelBody.references.length > 0,
      'Blocks deleting asset currently used by a project (409 Conflict with references)'
    );

    const replaceProjRes = await fetch(`${baseUrl}/api/admin/projects/${projId}`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
        Cookie: cookieHeader,
        'X-XSRF-TOKEN': csrfToken,
      },
      body: JSON.stringify({ thumbnailUrl: url2 }),
    });
    const replaceProjBody = await replaceProjRes.json();
    assert(replaceProjRes.status === 200 && replaceProjBody.data?.thumbnailUrl === url2, 'Replaces project thumbnailUrl cleanly');

    const removeProjRes = await fetch(`${baseUrl}/api/admin/projects/${projId}`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
        Cookie: cookieHeader,
        'X-XSRF-TOKEN': csrfToken,
      },
      body: JSON.stringify({ thumbnailUrl: '' }),
    });
    const removeProjBody = await removeProjRes.json();
    assert(removeProjRes.status === 200 && removeProjBody.data?.thumbnailUrl === '', 'Removes project thumbnailUrl cleanly');

    /* ------------------------------------------------------------
       4. Other Card Models (Experience, Education, Certification, Publication)
       ------------------------------------------------------------ */
    console.log('\n--- 4. Other Card Media Models & Public API ---');

    const expRes = await fetch(`${baseUrl}/api/admin/experience`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Cookie: cookieHeader, 'X-XSRF-TOKEN': csrfToken },
      body: JSON.stringify({
        company: 'Phase9 Test Corp',
        role: 'Engineer',
        period: '2026',
        summary: 'Test experience card image',
        imageUrl: url1,
        isVisible: true,
      }),
    });
    const expBody = await expRes.json();
    assert(expRes.status === 201 && expBody.data?.imageUrl === url1, 'Experience saves optional imageUrl');
    if (expBody.data?._id) createdIds.experiences.push(expBody.data._id);

    const eduRes = await fetch(`${baseUrl}/api/admin/education`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Cookie: cookieHeader, 'X-XSRF-TOKEN': csrfToken },
      body: JSON.stringify({
        institution: 'Phase9 University',
        degree: 'B.Tech',
        fieldOfStudy: 'CSE',
        startDate: '2022',
        endDate: '2026',
        imageUrl: url1,
        isVisible: true,
      }),
    });
    const eduBody = await eduRes.json();
    assert(eduRes.status === 201 && eduBody.data?.imageUrl === url1, 'Education saves optional imageUrl');
    if (eduBody.data?._id) createdIds.educations.push(eduBody.data._id);

    const certRes = await fetch(`${baseUrl}/api/admin/certifications`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Cookie: cookieHeader, 'X-XSRF-TOKEN': csrfToken },
      body: JSON.stringify({
        name: 'Phase9 Cloud Cert',
        issuer: 'Cloud',
        issueDate: '2026',
        imageUrl: url1,
        isVisible: true,
      }),
    });
    const certBody = await certRes.json();
    assert(certRes.status === 201 && certBody.data?.imageUrl === url1, 'Certification saves optional imageUrl');
    if (certBody.data?._id) createdIds.certifications.push(certBody.data._id);

    const pubRes = await fetch(`${baseUrl}/api/admin/publications`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Cookie: cookieHeader, 'X-XSRF-TOKEN': csrfToken },
      body: JSON.stringify({
        title: 'Phase9 Paper',
        venue: 'IRJMETS',
        year: '2026',
        abstract: 'Test abstract',
        imageUrl: url1,
        isVisible: true,
      }),
    });
    const pubBody = await pubRes.json();
    assert(pubRes.status === 201 && pubBody.data?.imageUrl === url1, 'Publication saves optional imageUrl');
    if (pubBody.data?._id) createdIds.publications.push(pubBody.data._id);

    // Public endpoints return optional imageUrl cleanly
    const [pubExpRes, pubEduRes, pubCertRes, pubPaperRes] = await Promise.all([
      fetch(`${baseUrl}/api/portfolio/experience`).then((r) => r.json()),
      fetch(`${baseUrl}/api/portfolio/education`).then((r) => r.json()),
      fetch(`${baseUrl}/api/portfolio/certifications`).then((r) => r.json()),
      fetch(`${baseUrl}/api/portfolio/publications`).then((r) => r.json()),
    ]);
    assert((pubExpRes.data || []).some((i) => i.imageUrl === url1), 'Public experience endpoint returns imageUrl');
    assert((pubEduRes.data || []).some((i) => i.imageUrl === url1), 'Public education endpoint returns imageUrl');
    assert((pubCertRes.data || []).some((i) => i.imageUrl === url1), 'Public certifications endpoint returns imageUrl');
    assert((pubPaperRes.data || []).some((i) => i.imageUrl === url1), 'Public publications endpoint returns imageUrl');

    // Verify deleting certification reference is still checked cleanly
    const blockedByMultiRes = await fetch(`${baseUrl}/api/admin/assets/${asset1Id}`, {
      method: 'DELETE',
      headers: { Cookie: cookieHeader, 'X-XSRF-TOKEN': csrfToken },
    });
    const blockedByMultiBody = await blockedByMultiRes.json();
    assert(
      blockedByMultiRes.status === 409 && (blockedByMultiBody.references || []).length === 4,
      'Blocks deletion when referenced across Experience, Education, Certification & Publication (4 references)'
    );

    // Clean up test content references so assets become unreferenced
    await Project.deleteMany({ _id: { $in: createdIds.projects } });
    await Experience.deleteMany({ _id: { $in: createdIds.experiences } });
    await Education.deleteMany({ _id: { $in: createdIds.educations } });
    await Certification.deleteMany({ _id: { $in: createdIds.certifications } });
    await Publication.deleteMany({ _id: { $in: createdIds.publications } });

    /* ------------------------------------------------------------
       5. Unreferenced Asset Deletion (MongoDB + Cloudinary)
       ------------------------------------------------------------ */
    console.log('\n--- 5. Clean Unreferenced Asset Deletion ---');

    const del1Res = await fetch(`${baseUrl}/api/admin/assets/${asset1Id}`, {
      method: 'DELETE',
      headers: { Cookie: cookieHeader, 'X-XSRF-TOKEN': csrfToken },
    });
    assert(del1Res.status === 200, 'Deletes unreferenced asset 1 from MongoDB & Cloudinary (200)');

    const del2Res = await fetch(`${baseUrl}/api/admin/assets/${asset2Id}`, {
      method: 'DELETE',
      headers: { Cookie: cookieHeader, 'X-XSRF-TOKEN': csrfToken },
    });
    assert(del2Res.status === 200, 'Deletes unreferenced asset 2 from MongoDB & Cloudinary (200)');

    if (!useLiveCloudinary) {
      assert(destroyedPublicIds.length === 2, 'Triggers Cloudinary cleanup only after verifying zero remaining references');
    }
  } finally {
    if (createdIds.projects.length) await Project.deleteMany({ _id: { $in: createdIds.projects } });
    if (createdIds.experiences.length) await Experience.deleteMany({ _id: { $in: createdIds.experiences } });
    if (createdIds.educations.length) await Education.deleteMany({ _id: { $in: createdIds.educations } });
    if (createdIds.certifications.length) await Certification.deleteMany({ _id: { $in: createdIds.certifications } });
    if (createdIds.publications.length) await Publication.deleteMany({ _id: { $in: createdIds.publications } });
    if (createdIds.assets.length) await Asset.deleteMany({ _id: { $in: createdIds.assets } });

    await new Promise((resolve) => server.close(resolve));
    const mongoose = (await import('mongoose')).default;
    await mongoose.disconnect();
  }

  console.log(`\n📊 Phase 9 Verification Summary: Passed ${passed}/${total} (${Math.round((passed / total) * 100)}%)`);
  if (passed !== total) {
    process.exit(1);
  }
  console.log('🎉 ALL Phase 9 Media Upload & Card Management Tests PASSED!');
}

runPhase9Tests().catch((err) => {
  console.error('❌ Test runner fatal error:', err);
  process.exit(1);
});

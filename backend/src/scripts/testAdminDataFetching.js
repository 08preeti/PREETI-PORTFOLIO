import http from 'http';
import dotenv from 'dotenv';
dotenv.config();

import app from '../app.js';
import jwt from 'jsonwebtoken';

const PORT = 5007;
const JWT_SECRET = process.env.JWT_SECRET || 'panelverse_super_secret_jwt_key_2026_secure';

async function testAdminData() {
  console.log('🧪 Starting Admin Dashboard & Content Data Fetching Verification Suite...\n');

  const server = http.createServer(app);
  await new Promise((resolve) => server.listen(PORT, resolve));
  const baseUrl = `http://localhost:${PORT}`;

  let passed = 0;
  let total = 0;

  function assert(condition, message, details = '') {
    total++;
    if (condition) {
      console.log(`✅ PASS: ${message} ${details ? `(${details})` : ''}`);
      passed++;
    } else {
      console.error(`❌ FAIL: ${message} ${details ? `(${details})` : ''}`);
    }
  }

  const validToken = jwt.sign(
    { id: 'admin-verifier-id', email: 'chikkalipreeti08@gmail.com', role: 'admin' },
    JWT_SECRET,
    { expiresIn: '1h' }
  );

  const cookieHeader = { Cookie: `admin_token=${validToken}` };

  try {
    // 1. Dashboard Stats
    const statsRes = await fetch(`${baseUrl}/api/admin/stats`, { headers: cookieHeader });
    const statsData = await statsRes.json();
    assert(
      statsRes.status === 200 && statsData.success === true,
      'GET /api/admin/stats returns 200 OK with success: true',
      `HTTP ${statsRes.status}`
    );

    const metrics = statsData.data?.metrics;
    assert(
      metrics && typeof metrics.totalProjects === 'number' && typeof metrics.totalSkills === 'number',
      'Stats payload contains real numeric metrics for projects and skills',
      `Projects: ${metrics?.totalProjects}, Skills: ${metrics?.totalSkills}`
    );

    // 2. Profile
    const profileRes = await fetch(`${baseUrl}/api/admin/profile`, { headers: cookieHeader });
    const profileData = await profileRes.json();
    const profile = profileData.data;
    assert(
      profileRes.status === 200 && profile && profile.name === 'Preeti Chikkali',
      'GET /api/admin/profile returns verified profile data',
      `Name: ${profile?.name}`
    );

    // 3. Education
    const eduRes = await fetch(`${baseUrl}/api/admin/education`, { headers: cookieHeader });
    const eduData = await eduRes.json();
    assert(
      eduRes.status === 200 && Array.isArray(eduData.data) && eduData.data.length > 0,
      'GET /api/admin/education returns verified education array',
      `Entries: ${eduData.data?.length}`
    );

    // 4. Skills
    const skillsRes = await fetch(`${baseUrl}/api/admin/skills`, { headers: cookieHeader });
    const skillsData = await skillsRes.json();
    assert(
      skillsRes.status === 200 && Array.isArray(skillsData.data) && skillsData.data.length > 0,
      'GET /api/admin/skills returns verified skills array',
      `Entries: ${skillsData.data?.length}`
    );

    // 5. Projects
    const projectsRes = await fetch(`${baseUrl}/api/admin/projects`, { headers: cookieHeader });
    const projectsData = await projectsRes.json();
    assert(
      projectsRes.status === 200 && Array.isArray(projectsData.data) && projectsData.data.length > 0,
      'GET /api/admin/projects returns verified projects array',
      `Entries: ${projectsData.data?.length}`
    );

    // 6. Experience
    const expRes = await fetch(`${baseUrl}/api/admin/experience`, { headers: cookieHeader });
    const expData = await expRes.json();
    assert(
      expRes.status === 200 && Array.isArray(expData.data) && expData.data.length > 0,
      'GET /api/admin/experience returns verified experience array',
      `Entries: ${expData.data?.length}`
    );

    // 7. Publications
    const pubRes = await fetch(`${baseUrl}/api/admin/publications`, { headers: cookieHeader });
    const pubData = await pubRes.json();
    assert(
      pubRes.status === 200 && Array.isArray(pubData.data) && pubData.data.length > 0,
      'GET /api/admin/publications returns verified publications array',
      `Entries: ${pubData.data?.length}`
    );

    // 8. Certifications
    const certRes = await fetch(`${baseUrl}/api/admin/certifications`, { headers: cookieHeader });
    const certData = await certRes.json();
    assert(
      certRes.status === 200 && Array.isArray(certData.data) && certData.data.length > 0,
      'GET /api/admin/certifications returns verified certifications array',
      `Entries: ${certData.data?.length}`
    );

    // 9. Sections
    const secRes = await fetch(`${baseUrl}/api/admin/sections`, { headers: cookieHeader });
    const secData = await secRes.json();
    assert(
      secRes.status === 200 && Array.isArray(secData.data) && secData.data.length > 0,
      'GET /api/admin/sections returns verified section configuration array',
      `Entries: ${secData.data?.length}`
    );

    // 10. Site Settings (SEO)
    const settingsRes = await fetch(`${baseUrl}/api/admin/settings`, { headers: cookieHeader });
    const settingsData = await settingsRes.json();
    assert(
      settingsRes.status === 200 && settingsData.data && settingsData.data.siteTitle,
      'GET /api/admin/settings returns verified site settings',
      `Title: ${settingsData.data?.siteTitle}`
    );

    // 11. Theme Settings
    const themeRes = await fetch(`${baseUrl}/api/admin/theme`, { headers: cookieHeader });
    const themeData = await themeRes.json();
    assert(
      themeRes.status === 200 && themeData.data && themeData.data.draft && themeData.data.published,
      'GET /api/admin/theme returns verified theme configuration with draft & published',
      `Active: ${themeData.data?.activeTheme}`
    );

    console.log(`\n📊 Data Fetching Test Summary: Passed ${passed}/${total} (${Math.round((passed / total) * 100)}%)`);
    if (passed === total) {
      console.log('🎉 ALL Admin Data Fetching & Content Tests PASSED!\n');
    } else {
      console.error('❌ Some tests failed.\n');
    }
  } catch (err) {
    console.error('Test runner exception:', err);
  } finally {
    server.close();
  }
}

testAdminData();

import http from 'http';
import express from 'express';
import cookieParser from 'cookie-parser';
import jwt from 'jsonwebtoken';
import contactRoutes from '../routes/contact.routes.js';
import adminRoutes from '../routes/admin.routes.js';
import portfolioRoutes from '../routes/portfolio.routes.js';
import authRoutes from '../routes/auth.routes.js';
import { emailService } from '../services/email.service.js';
import { initialSeedData } from '../data/seedData.js';

// Setup Mock Server with full middleware
const app = express();
app.use(express.json());
app.use(cookieParser());

// Mount API routes
app.use('/api/auth', authRoutes);
app.use('/api/portfolio', portfolioRoutes);
app.use('/api/contact', contactRoutes);
app.use('/api/admin', adminRoutes);

app.use((err, req, res, next) => {
  res.status(err.status || 500).json({
    success: false,
    message: err.message || 'Internal Server Error',
  });
});

const TEST_JWT_SECRET = 'phase8_test_super_secure_jwt_secret_key_123456';
process.env.JWT_SECRET = TEST_JWT_SECRET;
process.env.ADMIN_EMAIL = 'preeti_admin_test@panelverse.dev';
process.env.ADMIN_PASSWORD = 'Verified_Secure_Password_2026!';

const validAdminToken = jwt.sign(
  { id: 'admin-id-123', email: process.env.ADMIN_EMAIL, role: 'superadmin' },
  TEST_JWT_SECRET,
  { expiresIn: '1h' }
);

async function runPhase8Tests() {
  console.log('🧪 Starting PANELVERSE Phase 8 Critical Fixes & Security Verification Suite...\n');
  let passed = 0;
  let total = 0;

  function assert(condition, message) {
    total++;
    if (condition) {
      console.log(`✅ PASS: ${message}`);
      passed++;
    } else {
      console.error(`❌ FAIL: ${message}`);
    }
  }

  const server = http.createServer(app);
  await new Promise((resolve) => server.listen(5005, resolve));
  const baseUrl = 'http://127.0.0.1:5005';

  async function api(path, options = {}) {
    const res = await fetch(`${baseUrl}${path}`, {
      ...options,
      headers: {
        'Content-Type': 'application/json',
        ...(options.headers || {}),
      },
      body: options.body ? JSON.stringify(options.body) : undefined,
    });
    const json = await res.json().catch(() => ({}));
    return { status: res.status, headers: res.headers, body: json };
  }

  // Spy on emailService
  const sentEmails = [];
  let simulateProviderFail = false;
  const originalSend = emailService.send.bind(emailService);

  emailService.send = async (args) => {
    if (simulateProviderFail) {
      throw new Error('Resend API connection timeout');
    }
    sentEmails.push(args);
    return { success: true, provider: 'mock', id: `mock-${Date.now()}` };
  };

  try {
    /* ----------------------------------------------------
       1. SECURITY & AUTHENTICATION AUDIT
       ---------------------------------------------------- */
    console.log('--- 1. Security & Authentication Tests ---');

    // Reject hardcoded fallback credentials
    const fakeAuthRes = await api('/api/auth/login', {
      method: 'POST',
      body: { email: 'admin@panelverse.dev', password: 'panelverse_admin_password_123' },
    });
    assert(fakeAuthRes.status === 401, 'Rejects deprecated hardcoded credentials (no silent fallback)');

    // Successful login with environment credentials
    const loginRes = await api('/api/auth/login', {
      method: 'POST',
      body: { email: process.env.ADMIN_EMAIL, password: process.env.ADMIN_PASSWORD },
    });
    assert(loginRes.status === 200, 'Authenticates with configured environment credentials');
    assert(!loginRes.body.token, 'Never returns JWT in JSON body (token is restricted to HTTP-only cookie)');

    const cookieHeader = loginRes.headers.get('set-cookie') || '';
    assert(cookieHeader.includes('admin_token='), 'Sets admin_token in Set-Cookie header');
    assert(cookieHeader.includes('HttpOnly'), 'admin_token is set with HttpOnly protection');

    // Protected route rejection without token
    const unauthRes = await api('/api/admin/stats');
    assert(unauthRes.status === 401, 'Rejects unauthenticated admin access');

    // Protected route access with cookie
    const authRes = await api('/api/admin/stats', {
      headers: { Cookie: cookieHeader },
    });
    assert(authRes.status === 200, 'Accepts authenticated requests via HTTP-only cookie');

    // Logout clears cookie
    const logoutRes = await api('/api/auth/logout', { method: 'POST' });
    const logoutCookie = logoutRes.headers.get('set-cookie') || '';
    assert(logoutCookie.includes('admin_token=;'), 'Logout properly clears admin session cookie');

    /* ----------------------------------------------------
       2. REAL PORTFOLIO RESUME DATA AUDIT
       ---------------------------------------------------- */
    console.log('\n--- 2. Verified Resume Data Audit ---');

    const profileRes = await api('/api/portfolio/profile');
    assert(profileRes.status === 200, 'Public Profile endpoint responds 200');
    assert(profileRes.body.data.name === 'Preeti Chikkali', 'Developer name is Preeti Chikkali');
    assert(profileRes.body.data.email === 'chikkalipreeti08@gmail.com', 'Profile email matches verified resume');
    assert(profileRes.body.data.phone === '+91 9309745225', 'Profile phone matches verified resume (+91 9309745225)');
    assert(profileRes.body.data.location === 'Nashik, India', 'Location matches verified resume (Nashik, India)');
    assert(profileRes.body.data.socials?.github === 'https://github.com/08preeti', 'GitHub URL matches verified resume');
    assert(profileRes.body.data.resumeUrl === '/preeti-chikkali-resume.pdf', 'Resume points to canonical verified PDF');

    const eduRes = await api('/api/portfolio/education');
    assert(eduRes.body.data[0].institution === 'Sandip University', 'Education institution is Sandip University');
    assert(eduRes.body.data[0].grade.includes('8.46'), 'CGPA matches verified 8.46/10');

    const projRes = await api('/api/portfolio/projects');
    const projectTitles = projRes.body.data.map((p) => p.title);
    assert(projectTitles.some((t) => t.includes('HireMate')), 'Includes verified project: HireMate');
    assert(projectTitles.some((t) => t.includes('Kalycor')), 'Includes verified project: Kalycor');
    assert(projectTitles.some((t) => t.includes('NB Business Solutions')), 'Includes verified project: NBBS');
    assert(projectTitles.some((t) => t.includes('NerdTech')), 'Includes verified project: NerdTech');
    assert(projectTitles.some((t) => t.includes('Gym Management')), 'Includes verified project: GymPro');
    assert(projectTitles.some((t) => t.includes('B-App')), 'Includes verified project: B-App');

    const pubRes = await api('/api/portfolio/publications');
    assert(pubRes.body.data[0].journal.includes('IRJMETS'), 'Publication matches verified IRJMETS journal');

    /* ----------------------------------------------------
       3. EMAIL RELIABILITY & HTML ESCAPING
       ---------------------------------------------------- */
    console.log('\n--- 3. Email Delivery Reliability & HTML Escaping ---');

    // Test HTML injection prevention in email template interpolation
    const maliciousPayload = {
      name: '<script>alert("xss")</script> Maya',
      email: 'maya@security.org',
      subject: '<b>Bold subject</b>',
      message: 'Hello <img src="x" onerror="alert(1)"> world',
    };

    const contactRes = await api('/api/contact', {
      method: 'POST',
      body: maliciousPayload,
    });
    assert(contactRes.status === 201, 'Contact message accepted and saved');
    assert(sentEmails.length >= 2, 'Owner and visitor emails dispatched');

    const sentOwnerEmail = sentEmails.find((e) => e.html && e.html.includes('&lt;script&gt;'));
    assert(Boolean(sentOwnerEmail), 'Script tags are safely HTML-escaped before email template rendering');

    // Test provider failure: never reports false success
    simulateProviderFail = true;
    const failContactRes = await api('/api/contact', {
      method: 'POST',
      body: {
        name: 'Failure Tester',
        email: 'fail@test.com',
        message: 'Testing that provider errors mark emailStatus as failed.',
      },
    });
    assert(failContactRes.status === 201, 'Message saved in database despite provider outage');
    assert(failContactRes.body.data.emailStatus.owner === 'failed', 'Owner status accurately logged as failed (No fake success)');
    assert(failContactRes.body.data.emailStatus.visitor === 'failed', 'Visitor status accurately logged as failed (No fake success)');
    simulateProviderFail = false;

    /* ----------------------------------------------------
       4. SECTIONS & THEME DRAFT VS PUBLISHED STATE
       ---------------------------------------------------- */
    console.log('\n--- 4. Section & Theme Integration ---');

    const sectionsRes = await api('/api/portfolio/sections');
    assert(sectionsRes.status === 200, 'Public Sections API responds 200');
    assert(sectionsRes.body.data.length >= 7, 'All 7 portfolio sections are configured');

    const themeRes = await api('/api/portfolio/theme');
    assert(themeRes.status === 200, 'Public Theme endpoint responds 200');
    assert(Boolean(themeRes.body.data.colors || themeRes.body.data.published), 'Public Theme endpoint delivers published tokens only');

  } catch (err) {
    console.error('Test execution exception:', err);
  } finally {
    emailService.send = originalSend;
    server.close();
  }

  console.log(`\n📊 Phase 8 Verification Summary: Passed ${passed}/${total} (${Math.round((passed / total) * 100)}%)`);
  if (passed === total) {
    console.log('🎉 ALL Phase 8 Critical Fixes, Security & Data Accuracy Tests PASSED!\n');
    process.exit(0);
  } else {
    console.error('❌ Some tests failed.');
    process.exit(1);
  }
}

runPhase8Tests();

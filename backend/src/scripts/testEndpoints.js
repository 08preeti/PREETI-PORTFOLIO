import http from 'http';
import app from '../app.js';

const PORT = 5001; // Use 5001 for automated test isolation

const runTests = async () => {
  console.log('🧪 Starting PANELVERSE Phase 3 Backend & API Test Suite...\n');

  const server = http.createServer(app);

  await new Promise((resolve) => server.listen(PORT, resolve));
  console.log(`📡 Test server running on http://localhost:${PORT}\n`);

  const results = [];

  const recordResult = (name, passed, details = '') => {
    results.push({ name, passed, details });
    const symbol = passed ? '✅ PASS' : '❌ FAIL';
    console.log(`${symbol}: ${name} ${details ? `(${details})` : ''}`);
  };

  try {
    const baseUrl = `http://localhost:${PORT}`;

    // 1. Test Health Endpoint
    const healthRes = await fetch(`${baseUrl}/api/health`);
    const healthData = await healthRes.json();
    recordResult(
      'GET /api/health',
      healthRes.status === 200 && healthData.status === 'ok',
      `Status: ${healthData.status}, Services: ${JSON.stringify(healthData.services)}`
    );

    // 2. Test Public GET Endpoints
    const publicEndpoints = [
      { path: '/api/portfolio/profile', name: 'Profile' },
      { path: '/api/portfolio/education', name: 'Education' },
      { path: '/api/portfolio/skills', name: 'Skills' },
      { path: '/api/portfolio/projects', name: 'Projects' },
      { path: '/api/portfolio/experience', name: 'Experience' },
      { path: '/api/portfolio/publications', name: 'Publications' },
      { path: '/api/portfolio/certifications', name: 'Certifications' },
      { path: '/api/portfolio/settings', name: 'Settings' },
      { path: '/api/portfolio/theme', name: 'Theme' },
    ];

    for (const ep of publicEndpoints) {
      const res = await fetch(`${baseUrl}${ep.path}`);
      const data = await res.json();
      const hasData = data.success === true && data.data !== undefined;
      recordResult(
        `GET ${ep.path}`,
        res.status === 200 && hasData,
        `Source: ${data.source}, Entries: ${Array.isArray(data.data) ? data.data.length : '1 object'}`
      );
    }

    // 3. Test Contact Submission (Valid Payload)
    const validContact = {
      name: 'Sarah Connor',
      email: 'sarah.connor@example.com',
      subject: 'Architecture Consultation',
      message: 'Hello Preeti, we would love to consult with you on our Next.js micro-frontends.',
      projectType: 'Full-Stack Consulting',
    };

    const contactRes = await fetch(`${baseUrl}/api/contact`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(validContact),
    });
    const contactData = await contactRes.json();
    recordResult(
      'POST /api/contact (Valid Submission)',
      contactRes.status === 201 && contactData.success === true,
      `Message: ${contactData.message}`
    );

    // 4. Test Contact Validation Failures (Invalid Email & Short Message)
    const invalidContact = {
      name: 'A', // too short (< 2)
      email: 'not-an-email', // invalid email
      message: 'short', // too short (< 10)
    };

    const failContactRes = await fetch(`${baseUrl}/api/contact`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(invalidContact),
    });
    const failContactData = await failContactRes.json();
    recordResult(
      'POST /api/contact (Validation Rejection)',
      failContactRes.status === 400 && failContactData.errors?.length >= 2,
      `Errors caught: ${failContactData.errors?.length || 0} validation errors`
    );

    // 5. Test Unauthorized Access to Protected Route
    const unauthRes = await fetch(`${baseUrl}/api/auth/me`);
    const unauthData = await unauthRes.json();
    recordResult(
      'GET /api/auth/me (Unauthorized Rejection)',
      unauthRes.status === 401 && unauthData.success === false,
      `Blocked: ${unauthData.message}`
    );

    // 6. Test Admin Login (Invalid Credentials)
    const badLoginRes = await fetch(`${baseUrl}/api/auth/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email: 'admin@panelverse.dev', password: 'wrong_password_999' }),
    });
    const badLoginData = await badLoginRes.json();
    recordResult(
      'POST /api/auth/login (Invalid Password Rejection)',
      badLoginRes.status === 401 && badLoginData.success === false,
      `Blocked: ${badLoginData.message}`
    );

    // 7. Test Admin Login (Valid Credentials)
    const goodLoginRes = await fetch(`${baseUrl}/api/auth/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        email: process.env.ADMIN_EMAIL || 'admin@panelverse.dev',
        password: process.env.ADMIN_PASSWORD || 'panelverse_admin_password_123',
      }),
    });
    const goodLoginData = await goodLoginRes.json();
    const setCookie = goodLoginRes.headers.get('set-cookie') || '';
    const hasAdminCookie = setCookie.includes('admin_token=') && setCookie.includes('HttpOnly');
    const tokenMatch = setCookie.match(/admin_token=([^;]+)/);
    const token = tokenMatch ? tokenMatch[1] : null;

    recordResult(
      'POST /api/auth/login (Valid Authentication)',
      goodLoginRes.status === 200 && hasAdminCookie,
      `HTTP-only cookie set: ${hasAdminCookie ? 'Yes (Secure & HttpOnly)' : 'No'}`
    );

    // 8. Test Protected Route with Cookie
    if (token) {
      const authMeRes = await fetch(`${baseUrl}/api/auth/me`, {
        headers: { Cookie: `admin_token=${token}` },
      });
      const authMeData = await authMeRes.json();
      recordResult(
        'GET /api/auth/me (Authorized with Cookie)',
        authMeRes.status === 200 && authMeData.admin?.email === (process.env.ADMIN_EMAIL || 'admin@panelverse.dev'),
        `Authenticated as: ${authMeData.admin?.email}`
      );
    }

    // 9. Test Logout
    const logoutRes = await fetch(`${baseUrl}/api/auth/logout`, { method: 'POST' });
    const logoutData = await logoutRes.json();
    recordResult(
      'POST /api/auth/logout',
      logoutRes.status === 200 && logoutData.success === true,
      logoutData.message
    );

    console.log('\n📊 Test Summary:');
    const total = results.length;
    const passed = results.filter((r) => r.passed).length;
    console.log(`Passed: ${passed}/${total} tests (${Math.round((passed / total) * 100)}%)`);

    if (passed === total) {
      console.log('🎉 All backend and API tests PASSED successfully!\n');
    } else {
      console.error('⚠️ Some tests failed.');
    }
  } catch (error) {
    console.error('Fatal test error:', error);
  } finally {
    server.close(() => {
      console.log('Test server closed.');
      process.exit(0);
    });
  }
};

runTests();

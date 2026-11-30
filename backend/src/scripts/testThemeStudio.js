import http from 'http';
import dotenv from 'dotenv';
dotenv.config();

import app from '../app.js';
import jwt from 'jsonwebtoken';

const PORT = 5006;
const JWT_SECRET = process.env.JWT_SECRET || 'panelverse_super_secret_jwt_key_2026_secure';

async function runThemeStudioTests() {
  console.log('🧪 Starting PANELVERSE Theme Studio Diagnostic & Verification Suite...\n');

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
    { id: 'theme-tester-id', email: 'chikkalipreeti08@gmail.com', role: 'admin' },
    JWT_SECRET,
    { expiresIn: '1h' }
  );

  try {
    // 1. Unauthenticated request to /api/admin/theme must be rejected (401)
    const unauthRes = await fetch(`${baseUrl}/api/admin/theme`);
    assert(
      unauthRes.status === 401,
      'Rejects unauthenticated Theme Studio access with 401',
      `HTTP ${unauthRes.status}`
    );

    // 2. Authenticated request with valid cookie
    const authRes = await fetch(`${baseUrl}/api/admin/theme`, {
      headers: { Cookie: `admin_token=${validToken}` },
    });
    const authData = await authRes.json();
    assert(
      authRes.status === 200 && authData.success === true,
      'Authenticated admin successfully loads theme configuration',
      `Status: ${authRes.status}`
    );

    // 3. Verify Theme Response Structure & Nested Groups
    const theme = authData.data;
    assert(
      theme && typeof theme === 'object' && theme.draft && theme.published,
      'Theme object contains both draft and published configurations',
      `Has draft: ${Boolean(theme?.draft)}, Has published: ${Boolean(theme?.published)}`
    );

    assert(
      theme?.draft?.colors?.primary &&
        theme?.draft?.colors?.secondary &&
        theme?.draft?.colors?.accent &&
        theme?.draft?.colors?.paper &&
        theme?.draft?.colors?.ink,
      'Draft contains all 5 color palette tokens (primary, secondary, accent, paper, ink)',
      `Primary: ${theme?.draft?.colors?.primary}, Paper: ${theme?.draft?.colors?.paper}`
    );

    assert(
      theme?.draft?.typography?.headingFont && theme?.draft?.typography?.bodyFont,
      'Draft contains typography system tokens',
      `Heading: ${theme?.draft?.typography?.headingFont}`
    );

    assert(
      typeof theme?.draft?.decorations?.patternIntensity === 'number' &&
        theme?.draft?.decorations?.borderWidth &&
        theme?.draft?.decorations?.borderRadius &&
        theme?.draft?.decorations?.shadowStyle,
      'Draft contains comic decorations & border tokens',
      `Pattern: ${theme?.draft?.decorations?.patternIntensity}%, Border: ${theme?.draft?.decorations?.borderWidth}`
    );

    assert(
      theme?.draft?.layout?.sectionSpacing && theme?.draft?.layout?.containerMaxWidth,
      'Draft contains layout & density tokens',
      `Spacing: ${theme?.draft?.layout?.sectionSpacing}, Width: ${theme?.draft?.layout?.containerMaxWidth}`
    );

    // 4. Test Save Draft functionality
    const updatedDraft = {
      colors: {
        ...theme.draft.colors,
        primary: '#FFD700', // Gold Yellow
      },
      typography: {
        ...theme.draft.typography,
        headingFont: 'Bangers, cursive',
      },
      decorations: {
        ...theme.draft.decorations,
        patternIntensity: 25,
      },
    };

    const draftRes = await fetch(`${baseUrl}/api/admin/theme/draft`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
        Cookie: `admin_token=${validToken}`,
      },
      body: JSON.stringify(updatedDraft),
    });
    const draftData = await draftRes.json();

    assert(
      draftRes.status === 200 && draftData.success === true,
      'PUT /api/admin/theme/draft successfully saves draft updates',
      `Status: ${draftRes.status}`
    );

    assert(
      draftData.data?.hasUnpublishedChanges === true,
      'Draft update marks hasUnpublishedChanges as true',
      `hasUnpublishedChanges: ${draftData.data?.hasUnpublishedChanges}`
    );

    assert(
      draftData.data?.draft?.colors?.primary === '#FFD700',
      'Draft stores the updated primary color correctly',
      `Color: ${draftData.data?.draft?.colors?.primary}`
    );

    // 5. Verify that public theme endpoint still serves the published theme (NOT the unpublished draft)
    const publicThemeRes = await fetch(`${baseUrl}/api/portfolio/theme`);
    const publicThemeData = await publicThemeRes.json();
    const publicTheme = publicThemeData.data;

    assert(
      publicThemeRes.status === 200 && publicThemeData.success === true,
      'Public GET /api/portfolio/theme responds 200',
      `Status: ${publicThemeRes.status}`
    );

    // The public endpoint should serve the published version (not the modified gold draft)
    const publicPrimary = publicTheme?.colors?.primary || publicTheme?.primaryColor;
    assert(
      publicPrimary !== '#FFD700' || theme.published?.colors?.primary === '#FFD700',
      'Public portfolio is isolated from unpublished draft modifications',
      `Public primary: ${publicPrimary}`
    );

    // 6. Test Publish functionality
    const publishRes = await fetch(`${baseUrl}/api/admin/theme/publish`, {
      method: 'POST',
      headers: { Cookie: `admin_token=${validToken}` },
    });
    const publishData = await publishRes.json();

    assert(
      publishRes.status === 200 && publishData.success === true,
      'POST /api/admin/theme/publish publishes the draft live',
      `Status: ${publishRes.status}`
    );

    assert(
      publishData.data?.hasUnpublishedChanges === false,
      'Publish resets hasUnpublishedChanges to false',
      `hasUnpublishedChanges: ${publishData.data?.hasUnpublishedChanges}`
    );

    assert(
      publishData.data?.published?.colors?.primary === '#FFD700',
      'Published configuration is synchronized with the draft',
      `Published primary: ${publishData.data?.published?.colors?.primary}`
    );

    // 7. Verify public portfolio now reflects the newly published theme
    const updatedPublicRes = await fetch(`${baseUrl}/api/portfolio/theme`);
    const updatedPublicData = await updatedPublicRes.json();
    const updatedPublic = updatedPublicData.data;
    const updatedPublicPrimary = updatedPublic?.colors?.primary || updatedPublic?.primaryColor;

    assert(
      updatedPublicPrimary === '#FFD700',
      'Public portfolio immediately reflects newly published theme tokens',
      `Live primary: ${updatedPublicPrimary}`
    );

    console.log(`\n📊 Theme Studio Test Summary: Passed ${passed}/${total} (${Math.round((passed / total) * 100)}%)`);
    if (passed === total) {
      console.log('🎉 ALL Theme Studio Bug Fix & Functionality Tests PASSED!\n');
    } else {
      console.error('❌ Some Theme Studio tests failed.\n');
    }
  } catch (err) {
    console.error('Theme Studio test runner exception:', err);
  } finally {
    server.close();
  }
}

runThemeStudioTests();

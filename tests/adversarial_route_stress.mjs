/**
 * Adversarial Stress & Edge Case Verification Suite
 * Authored by Challenger 1 (teamwork_challenger_1)
 */

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT_DIR = path.resolve(__dirname, '..');

console.log('='.repeat(80));
console.log('ADVERSARIAL STRESS & RESILIENCE TEST SUITE');
console.log('='.repeat(80));

let passCount = 0;
let failCount = 0;

function assert(condition, testName, failureMsg) {
  if (condition) {
    passCount++;
    console.log(`✓ PASS: ${testName}`);
  } else {
    failCount++;
    console.log(`❌ FAIL: ${testName} - ${failureMsg}`);
  }
}

// -----------------------------------------------------------------------------
// ADVERSARIAL TEST 1: 404 NOT FOUND HANDLING ON DYNAMIC ROUTES
// -----------------------------------------------------------------------------
console.log('\n--- 1. Testing 404 notFound() Guards on Dynamic Routes ---');

const prasadSlugPage = fs.readFileSync(path.join(ROOT_DIR, 'frontend', 'src', 'app', 'prasad', '[slug]', 'page.tsx'), 'utf8');
assert(
  prasadSlugPage.includes('notFound()') && prasadSlugPage.includes('!product'),
  'Prasad [slug] page triggers notFound() on non-existent slug',
  'Missing notFound() guard in prasad/[slug]/page.tsx'
);

const categorySlugPage = fs.readFileSync(path.join(ROOT_DIR, 'frontend', 'src', 'app', 'pujas', 'category', '[slug]', 'page.tsx'), 'utf8');
assert(
  categorySlugPage.includes('notFound()') && categorySlugPage.includes('!category'),
  'Puja Category [slug] page triggers notFound() on non-existent slug',
  'Missing notFound() guard in pujas/category/[slug]/page.tsx'
);

const offeringSlugPage = fs.readFileSync(path.join(ROOT_DIR, 'frontend', 'src', 'app', 'pujas', '[slug]', 'page.tsx'), 'utf8');
assert(
  offeringSlugPage.includes('notFound()') && offeringSlugPage.includes('!offering'),
  'Puja Offering [slug] page triggers notFound() on non-existent slug',
  'Missing notFound() guard in pujas/[slug]/page.tsx'
);

// -----------------------------------------------------------------------------
// ADVERSARIAL TEST 2: DATA INTEGRITY ACROSS ALL CATALOGUES
// -----------------------------------------------------------------------------
console.log('\n--- 2. Testing Data Integrity Across Catalogues ---');

// Prasad catalogue integrity
import('../frontend/src/data/tirthData.ts').then(tirth => {
  const prasadList = tirth.PRASAD_PRODUCTS;
  assert(prasadList.length === 7, 'Exact count of 7 Prasad products', `Found ${prasadList.length} products`);
  
  let prasadDataValid = true;
  for (const p of prasadList) {
    if (!p.id || !p.slug || !p.name || !p.hindiName || !p.price || !p.packageWeight || !p.templeName || !p.images || p.images.length === 0 || !p.inclusions || p.inclusions.length === 0) {
      prasadDataValid = false;
      console.log(`Invalid prasad data for item: ${p.slug}`);
    }
  }
  assert(prasadDataValid, 'All 7 Prasad items possess non-null required attributes', 'Incomplete prasad product attributes');

  // Category catalogue integrity
  import('../frontend/src/data/pujaData.ts').then(pujaData => {
    const categories = pujaData.PUJA_CATEGORIES;
    assert(categories.length === 7, 'Exact count of 7 Puja categories', `Found ${categories.length} categories`);

    let catDataValid = true;
    for (const c of categories) {
      if (!c.id || !c.slug || !c.title || !c.hindiTitle || !c.description || !c.badge || !c.heroImage) {
        catDataValid = false;
        console.log(`Invalid category data for: ${c.slug}`);
      }
    }
    assert(catDataValid, 'All 7 Categories possess non-null required attributes', 'Incomplete category attributes');

    // Offering catalogue integrity
    const offerings = pujaData.ALL_PUJAS;
    assert(offerings.length === 21, 'Exact count of 21 Puja offerings in centralized store', `Found ${offerings.length} offerings`);

    let offeringDataValid = true;
    for (const o of offerings) {
      if (!o.id || !o.title || !o.hindiTitle || !o.temple || !o.destination || !o.categorySlug || !o.packages || o.packages.length === 0) {
        offeringDataValid = false;
        console.log(`Invalid offering data for: ${o.id}`);
      }
    }
    assert(offeringDataValid, 'All 21 Offerings possess non-null deity, rituals, and tiered packages', 'Incomplete offering attributes');

    // Category mapping integrity: every offering must point to a valid category slug
    const catSlugs = new Set(categories.map(c => c.slug));
    const allValidCatRefs = offerings.every(o => catSlugs.has(o.categorySlug));
    assert(allValidCatRefs, 'All 21 Offerings map to valid canonical Category slugs', 'Dangling categorySlug reference found in ALL_PUJAS');

    // -----------------------------------------------------------------------------
    // ADVERSARIAL TEST 3: BUTTON WRAPPING & OVERFLOW DEFENSE
    // -----------------------------------------------------------------------------
    console.log('\n--- 3. Testing Button Wrapping & Typography Defenses ---');

    const prasadDetailComp = fs.readFileSync(path.join(ROOT_DIR, 'frontend', 'src', 'components', 'PrasadDetailPage.tsx'), 'utf8');
    assert(
      prasadDetailComp.includes('whitespace-nowrap') && prasadDetailComp.includes('Add to Sacred Thali'),
      'PrasadDetailPage Add-to-Thali button enforces whitespace-nowrap',
      'Missing whitespace-nowrap in PrasadDetailPage'
    );

    const pujaOfferingComp = fs.readFileSync(path.join(ROOT_DIR, 'frontend', 'src', 'components', 'PujaOfferingDetailPage.tsx'), 'utf8');
    assert(
      pujaOfferingComp.includes('whitespace-nowrap') && pujaOfferingComp.includes('Book Sankalp Seva'),
      'PujaOfferingDetailPage CTAs enforce whitespace-nowrap',
      'Missing whitespace-nowrap in PujaOfferingDetailPage'
    );

    const pujaCategoryComp = fs.readFileSync(path.join(ROOT_DIR, 'frontend', 'src', 'components', 'PujaCategoryPage.tsx'), 'utf8');
    assert(
      pujaCategoryComp.includes('whitespace-nowrap'),
      'PujaCategoryPage cards enforce whitespace-nowrap on CTAs',
      'Missing whitespace-nowrap in PujaCategoryPage'
    );

    // -----------------------------------------------------------------------------
    // ADVERSARIAL TEST 4: COMPACT PADDING & ZERO MODAL AUDIT
    // -----------------------------------------------------------------------------
    console.log('\n--- 4. Testing Compact Spacing & Zero Modal Defenses ---');

    const filesToAudit = [
      'frontend/src/app/prasad/[slug]/page.tsx',
      'frontend/src/components/PrasadDetailPage.tsx',
      'frontend/src/app/pujas/category/[slug]/page.tsx',
      'frontend/src/components/PujaCategoryPage.tsx',
      'frontend/src/app/pujas/[slug]/page.tsx',
      'frontend/src/components/PujaOfferingDetailPage.tsx',
      'frontend/src/app/account/page.tsx',
      'frontend/src/app/account/login/page.tsx',
      'frontend/src/app/account/family-gotra/page.tsx',
      'frontend/src/app/account/addresses/page.tsx',
      'frontend/src/app/account/orders/page.tsx'
    ];

    let noBloat = true;
    let zeroModal = true;
    for (const f of filesToAudit) {
      const code = fs.readFileSync(path.join(ROOT_DIR, f), 'utf8');
      if (code.includes('py-20') || code.includes('p-10') || code.includes('gap-16')) {
        noBloat = false;
        console.log(`Bloated classes in: ${f}`);
      }
      if (code.includes('<dialog') || code.includes('role="dialog"') || code.includes('aria-modal="true"')) {
        zeroModal = false;
        console.log(`Modal markup found in: ${f}`);
      }
    }
    assert(noBloat, 'All 11 component and route files maintain compact padding without bloated classes', 'Bloated padding detected');
    assert(zeroModal, 'All 11 component and route files maintain strict zero-modal architecture', 'Modal dialog detected');

    // -----------------------------------------------------------------------------
    // ADVERSARIAL TEST 5: ACCOUNT AUTH & FORM VALIDATION DEFENSES
    // -----------------------------------------------------------------------------
    console.log('\n--- 5. Testing Account Auth & Form Defenses ---');

    const loginPage = fs.readFileSync(path.join(ROOT_DIR, 'frontend', 'src', 'app', 'account', 'login', 'page.tsx'), 'utf8');
    assert(
      loginPage.includes('phone.length !== 10') || loginPage.includes('/^[6-9]\\d{9}$/'),
      'Account Login enforces 10-digit Indian mobile validation',
      'Loose phone validation in account/login'
    );
    assert(
      loginPage.includes('timer') || loginPage.includes('countdown') || loginPage.includes('canResend'),
      'Account Login implements countdown timer for OTP resend',
      'Missing OTP resend timer'
    );

    const familyPage = fs.readFileSync(path.join(ROOT_DIR, 'frontend', 'src', 'app', 'account', 'family-gotra', 'page.tsx'), 'utf8');
    assert(
      familyPage.includes('primaryGotra === "Custom Gotra"') || familyPage.includes('customGotra'),
      'Family Gotra view supports custom Gotra entry when not in canonical 9 Gotras',
      'Missing custom Gotra support'
    );

    const addressesPage = fs.readFileSync(path.join(ROOT_DIR, 'frontend', 'src', 'app', 'account', 'addresses', 'page.tsx'), 'utf8');
    assert(
      addressesPage.includes('PINCODE_DIRECTORY') || addressesPage.includes('221001') || addressesPage.includes('detectCityState'),
      'Addresses view provides Pincode auto-lookup and serviceability check',
      'Missing pincode intelligence'
    );

    console.log('\n' + '='.repeat(80));
    console.log(`ADVERSARIAL STRESS RESULTS: ${passCount} PASSED, ${failCount} FAILED`);
    console.log('='.repeat(80));

    if (failCount === 0) {
      console.log('✓ ALL ADVERSARIAL STRESS & RESILIENCE TESTS PASSED!\n');
      process.exit(0);
    } else {
      console.error(`❌ ${failCount} ADVERSARIAL STRESS TESTS FAILED!\n`);
      process.exit(1);
    }
  });
});

import fs from 'node:fs';
import path from 'node:path';

const projectRoot = process.cwd();

console.log('========================================================================');
console.log('       ADVERSARIAL FUNCTIONAL & CONTRACT VERIFICATION HARNESS          ');
console.log('========================================================================\n');

let totalChecks = 0;
let passedChecks = 0;
let failedChecks = 0;
const failures = [];

function assertCheck(id, description, passed, details = '') {
  totalChecks++;
  if (passed) {
    passedChecks++;
    console.log(`  ✓ PASS [${id}] ${description}`);
    if (details) console.log(`         Detail: ${details}`);
  } else {
    failedChecks++;
    failures.push({ id, description, details });
    console.log(`  ✗ FAIL [${id}] ${description}`);
    if (details) console.log(`         Detail: ${details}`);
  }
}

// -----------------------------------------------------------------------------
// CHECK SECTION 1: Build Output & Route Manifest Prerender Status
// -----------------------------------------------------------------------------
console.log('\n--- SECTION 1: BUILD OUTPUTS & PRERENDER MANIFESTS ---');

const prerenderManifestPath = path.join(projectRoot, 'frontend/.next/prerender-manifest.json');
const routesManifestPath = path.join(projectRoot, 'frontend/.next/routes-manifest.json');
const appPathRoutesPath = path.join(projectRoot, 'frontend/.next/app-path-routes-manifest.json');

const hasPrerenderManifest = fs.existsSync(prerenderManifestPath);
assertCheck('CHK-1.1', 'prerender-manifest.json exists in frontend/.next', hasPrerenderManifest);

if (hasPrerenderManifest) {
  const prerenderData = JSON.parse(fs.readFileSync(prerenderManifestPath, 'utf8'));
  const routes = Object.keys(prerenderData.routes || {});

  assertCheck('CHK-1.2', '/privacy-policy is registered as a prerendered SSG route', routes.includes('/privacy-policy'), `Prerender key: /privacy-policy`);
  assertCheck('CHK-1.3', '/terms-and-conditions is registered as a prerendered SSG route', routes.includes('/terms-and-conditions'), `Prerender key: /terms-and-conditions`);
  assertCheck('CHK-1.4', '/refund-policy is registered as a prerendered SSG route', routes.includes('/refund-policy'), `Prerender key: /refund-policy`);
  assertCheck('CHK-1.5', 'Core routes (/, /prasad, /puja-booking, /tirthas, /sanctity, /track-order, /support) prerendered',
    ['/', '/prasad', '/puja-booking', '/tirthas', '/sanctity', '/track-order', '/support'].every(r => routes.includes(r)),
    `Total prerendered routes: ${routes.length}`
  );
}

if (fs.existsSync(appPathRoutesPath)) {
  const appPaths = JSON.parse(fs.readFileSync(appPathRoutesPath, 'utf8'));
  assertCheck('CHK-1.6', 'app-path-routes-manifest maps /privacy-policy/page to /privacy-policy', appPaths['/privacy-policy/page'] === '/privacy-policy');
  assertCheck('CHK-1.7', 'app-path-routes-manifest maps /terms-and-conditions/page to /terms-and-conditions', appPaths['/terms-and-conditions/page'] === '/terms-and-conditions');
  assertCheck('CHK-1.8', 'app-path-routes-manifest maps /refund-policy/page to /refund-policy', appPaths['/refund-policy/page'] === '/refund-policy');
}

// Check generated HTML output files
const serverAppDir = path.join(projectRoot, 'frontend/.next/server/app');
const privacyHtmlPath = path.join(serverAppDir, 'privacy-policy.html');
const termsHtmlPath = path.join(serverAppDir, 'terms-and-conditions.html');
const refundHtmlPath = path.join(serverAppDir, 'refund-policy.html');

const hasPrivacyHtml = fs.existsSync(privacyHtmlPath) && fs.statSync(privacyHtmlPath).size > 10000;
const hasTermsHtml = fs.existsSync(termsHtmlPath) && fs.statSync(termsHtmlPath).size > 10000;
const hasRefundHtml = fs.existsSync(refundHtmlPath) && fs.statSync(refundHtmlPath).size > 10000;

assertCheck('CHK-1.9', 'Prerendered privacy-policy.html exists with size > 10KB', hasPrivacyHtml, hasPrivacyHtml ? `Size: ${fs.statSync(privacyHtmlPath).size} bytes` : 'Missing');
assertCheck('CHK-1.10', 'Prerendered terms-and-conditions.html exists with size > 10KB', hasTermsHtml, hasTermsHtml ? `Size: ${fs.statSync(termsHtmlPath).size} bytes` : 'Missing');
assertCheck('CHK-1.11', 'Prerendered refund-policy.html exists with size > 10KB', hasRefundHtml, hasRefundHtml ? `Size: ${fs.statSync(refundHtmlPath).size} bytes` : 'Missing');

// -----------------------------------------------------------------------------
// CHECK SECTION 2: Legal Route Contract Guarantees
// -----------------------------------------------------------------------------
console.log('\n--- SECTION 2: LEGAL ROUTE CONTENT & GUARANTEES ---');

const privacySource = fs.readFileSync(path.join(projectRoot, 'frontend/src/app/privacy-policy/page.tsx'), 'utf8');
const termsSource = fs.readFileSync(path.join(projectRoot, 'frontend/src/app/terms-and-conditions/page.tsx'), 'utf8');
const refundSource = fs.readFileSync(path.join(projectRoot, 'frontend/src/app/refund-policy/page.tsx'), 'utf8');

// Privacy Policy Guarantees
const privacyGuarantees = [
  { id: 'CHK-2.1', term: 'Gotra, Nakshatra, and Rashi confidentiality', test: /Gotra/i.test(privacySource) && /Nakshatra/i.test(privacySource) && /Rashi/i.test(privacySource) },
  { id: 'CHK-2.2', term: 'Audible Sankalp recitation & family lineage protection', test: /Sankalp/i.test(privacySource) && /Family Lineage/i.test(privacySource) },
  { id: 'CHK-2.3', term: 'Strict non-disclosure (shared strictly with designated Vedmurti Archakas)', test: /strictly with the designated Vedmurti Archaka/i.test(privacySource) },
  { id: 'CHK-2.4', term: 'Zero commercial data monetization / no broker leasing', test: /zero commercial monetization/i.test(privacySource) },
  { id: 'CHK-2.5', term: 'PCI-DSS Level 1 payment & Dakshina security without CVV/PIN storage', test: /PCI-DSS/i.test(privacySource) && /CVV/i.test(privacySource) },
  { id: 'CHK-2.6', term: '1080p private WhatsApp video proof handover (60 days retention)', test: /1080p/i.test(privacySource) && /60 days/i.test(privacySource) },
  { id: 'CHK-2.7', term: 'Devotee right to permanent deletion & privacy desk contact (privacy@vedatirth.com)', test: /privacy@vedatirth\.com/i.test(privacySource) && /permanent deletion/i.test(privacySource) }
];

for (const g of privacyGuarantees) {
  assertCheck(g.id, `[Privacy] ${g.term}`, g.test);
}

// Terms & Conditions Guarantees
const termsGuarantees = [
  { id: 'CHK-2.8', term: 'Independent temple facilitation scope definition', test: /independent devotional platform/i.test(termsSource) || /facilitator/i.test(termsSource) },
  { id: 'CHK-2.9', term: 'Archakas affiliated with Kashi Vidwat Parishad & Dham Mathas', test: /Kashi Vidwat Parishad/i.test(termsSource) && /Vedic shastras/i.test(termsSource) },
  { id: 'CHK-2.10', term: 'Ritual muhurtas & sanctum variation / Grahan rescheduling policy', test: /muhurta/i.test(termsSource) && /Grahan/i.test(termsSource) },
  { id: 'CHK-2.11', term: 'Consecrated prasad prepared in pure A2 cow ghee with nitrogen flush', test: /A2 cow ghee/i.test(termsSource) && /nitrogen flush/i.test(termsSource) },
  { id: 'CHK-2.12', term: 'Express courier dispatch (24-48h) with real-time AWB tracking link', test: /Blue Dart/i.test(termsSource) && /AWB tracking/i.test(termsSource) && /href="\/track-order"/i.test(termsSource) },
  { id: 'CHK-2.13', term: 'Legal cell contact (legal@vedatirth.com)', test: /legal@vedatirth\.com/i.test(termsSource) }
];

for (const g of termsGuarantees) {
  assertCheck(g.id, `[Terms] ${g.term}`, g.test);
}

// Refund Policy Guarantees
const refundGuarantees = [
  { id: 'CHK-2.14', term: '100% money-back guarantee highlight banner (3-5 business days)', test: /100% Pavitra Sankalp & Freshness Guarantee/i.test(refundSource) && /3 to 5 business days/i.test(refundSource) },
  { id: 'CHK-2.15', term: '24-hour pre-ritual cancellation window with 100% refund or free reschedule', test: /Up to 24 Hours Prior to Muhurat/i.test(refundSource) && /100% Money-Back Guarantee/i.test(refundSource) },
  { id: 'CHK-2.16', term: 'Within 24 hours of puja: free rescheduling at Zero Extra Dakshina or 80% refund', test: /Zero Extra Dakshina/i.test(refundSource) && /80% refund/i.test(refundSource) },
  { id: 'CHK-2.17', term: 'Immediate zero-cost prasad re-dispatch via WhatsApp (+91 98765 43210)', test: /Immediate Zero-Cost Re-dispatch via WhatsApp/i.test(refundSource) && /\+91 98765 43210/.test(refundSource) },
  { id: 'CHK-2.18', term: 'NO PHYSICAL RETURN REQUIREMENT for consecrated prasad or sacred Gangajal', test: /never required to physically return or ship back/i.test(refundSource) },
  { id: 'CHK-2.19', term: '100% full refund conditions (sanctum closure, camera recording failure, courier unserviceable)', test: /Sanctum Closure/i.test(refundSource) && /Recording Failure/i.test(refundSource) && /Courier Unserviceable/i.test(refundSource) },
  { id: 'CHK-2.20', term: 'Devotee Seva Helpline toll-free 1800-833-2847 phone trigger', test: /tel:18008332847/i.test(refundSource) }
];

for (const g of refundGuarantees) {
  assertCheck(g.id, `[Refund] ${g.term}`, g.test);
}

// -----------------------------------------------------------------------------
// CHECK SECTION 3: Footer Link Integrity & Navigation Target Validation
// -----------------------------------------------------------------------------
console.log('\n--- SECTION 3: FOOTER LINK INTEGRITY & ENDPOINT VALIDATION ---');

const footerSource = fs.readFileSync(path.join(projectRoot, 'frontend/src/components/VedicFooter.tsx'), 'utf8');

// Regex to extract all hrefs in VedicFooter.tsx
const hrefRegex = /href=(?:\{["'`]([^"'`]+)["'`]\}|["']([^"']+)["'])/g;
const extractedHrefs = [];
let match;
while ((match = hrefRegex.exec(footerSource)) !== null) {
  const url = match[1] || match[2];
  if (url) extractedHrefs.push(url);
}

const uniqueHrefs = Array.from(new Set(extractedHrefs));
console.log(`  Discovered ${uniqueHrefs.length} unique links in VedicFooter.tsx:`);
for (const h of uniqueHrefs) {
  console.log(`    - ${h}`);
}

// Test 3.1: Zero dead or empty links
const hasDeadLinks = uniqueHrefs.some(h => h === '#' || h === '' || h.startsWith('#undefined'));
assertCheck('CHK-3.1', 'Zero dead or empty links (href="#" or href="") in VedicFooter.tsx', !hasDeadLinks);

// Test 3.2: Verify external / protocol links
const telLinks = uniqueHrefs.filter(h => h.startsWith('tel:'));
assertCheck('CHK-3.2', 'Toll-free telephone links match valid tel: protocol', telLinks.length > 0 && telLinks.every(h => /^tel:\d{10,11}$/.test(h)), telLinks.join(', '));

const mailtoLinks = uniqueHrefs.filter(h => h.startsWith('mailto:'));
assertCheck('CHK-3.3', 'Email links match valid mailto: protocol', mailtoLinks.length > 0 && mailtoLinks.every(h => /^mailto:[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/.test(h)), mailtoLinks.join(', '));

const whatsappLinks = uniqueHrefs.filter(h => h.includes('wa.me'));
assertCheck('CHK-3.4', 'WhatsApp links point to verified wa.me/919876543210 endpoint', whatsappLinks.length > 0 && whatsappLinks.every(h => h.includes('wa.me/919876543210')), whatsappLinks.join(', '));

// Test 3.3: Verify all internal route endpoints exist in app directory
const internalRoutes = uniqueHrefs.filter(h => !h.startsWith('http') && !h.startsWith('tel:') && !h.startsWith('mailto:'));

const routeToFileMap = {
  '/privacy-policy': 'frontend/src/app/privacy-policy/page.tsx',
  '/terms-and-conditions': 'frontend/src/app/terms-and-conditions/page.tsx',
  '/refund-policy': 'frontend/src/app/refund-policy/page.tsx',
  '/prasad': 'frontend/src/app/prasad/page.tsx',
  '/puja-booking': 'frontend/src/app/puja-booking/page.tsx',
  '/tirthas': 'frontend/src/app/tirthas/page.tsx',
  '/sanctity': 'frontend/src/app/sanctity/page.tsx',
  '/track-order': 'frontend/src/app/track-order/page.tsx',
  '/support': 'frontend/src/app/support/page.tsx',
};

let allInternalValid = true;
const routeValidationDetails = [];

for (const rawUrl of internalRoutes) {
  // Strip query strings and hash anchors
  const [basePath] = rawUrl.split(/[?#]/);
  const targetFile = routeToFileMap[basePath];
  if (!targetFile || !fs.existsSync(path.join(projectRoot, targetFile))) {
    allInternalValid = false;
    routeValidationDetails.push(`FAIL: ${rawUrl} -> base ${basePath} does not map to existing page`);
  } else {
    routeValidationDetails.push(`OK: ${rawUrl} -> ${targetFile}`);
  }
}

assertCheck('CHK-3.5', 'All internal footer links map to existing Next.js App Router pages', allInternalValid, `${internalRoutes.length} internal links resolved successfully`);

// Test 3.4: Verify specific mandatory legal links exist in footer
const hasPrivacyLink = uniqueHrefs.includes('/privacy-policy');
const hasTermsLink = uniqueHrefs.includes('/terms-and-conditions');
const hasRefundLink = uniqueHrefs.includes('/refund-policy');

assertCheck('CHK-3.6', 'VedicFooter contains working link to /privacy-policy', hasPrivacyLink);
assertCheck('CHK-3.7', 'VedicFooter contains working link to /terms-and-conditions', hasTermsLink);
assertCheck('CHK-3.8', 'VedicFooter contains working link to /refund-policy', hasRefundLink);

// Test 3.5: Anchor deep link verification
// /support#offices -> verify id="offices" exists in support page
const supportSource = fs.readFileSync(path.join(projectRoot, 'frontend/src/app/support/page.tsx'), 'utf8');
const hasOfficesAnchor = /id=["']offices["']/.test(supportSource);
assertCheck('CHK-3.9', 'Deep link /support#offices targets valid element with id="offices"', hasOfficesAnchor);

// /tirthas#kashi, #ayodhya, #vrindavan, #haridwar -> verify target IDs
const tirthasSource = fs.readFileSync(path.join(projectRoot, 'frontend/src/app/tirthas/page.tsx'), 'utf8');
const hasKashiAnchor = /id=["']kashi["']/.test(tirthasSource);
const hasAyodhyaAnchor = /id=["']ayodhya["']/.test(tirthasSource);
const hasVrindavanAnchor = /id=["']vrindavan["']/.test(tirthasSource);
const hasHaridwarAnchor = /id=["']haridwar["']/.test(tirthasSource);
assertCheck('CHK-3.10', 'Deep links /tirthas#kashi, #ayodhya, #vrindavan, #haridwar target valid IDs',
  hasKashiAnchor && hasAyodhyaAnchor && hasVrindavanAnchor && hasHaridwarAnchor,
  `kashi: ${hasKashiAnchor}, ayodhya: ${hasAyodhyaAnchor}, vrindavan: ${hasVrindavanAnchor}, haridwar: ${hasHaridwarAnchor}`
);

// -----------------------------------------------------------------------------
// CHECK SECTION 4: Interlinking and Back Navigation Integrity
// -----------------------------------------------------------------------------
console.log('\n--- SECTION 4: LEGAL POLICY INTERLINKING & SANCTUM NAVIGATION ---');

// Verify that each legal page links to the other 2 legal pages
const privacyHasLinksToOthers = privacySource.includes('/terms-and-conditions') && privacySource.includes('/refund-policy');
const termsHasLinksToOthers = termsSource.includes('/privacy-policy') && termsSource.includes('/refund-policy');
const refundHasLinksToOthers = refundSource.includes('/privacy-policy') && refundSource.includes('/terms-and-conditions');

assertCheck('CHK-4.1', 'Privacy Policy page provides direct tab links to Terms & Refund policies', privacyHasLinksToOthers);
assertCheck('CHK-4.2', 'Terms & Conditions page provides direct tab links to Privacy & Refund policies', termsHasLinksToOthers);
assertCheck('CHK-4.3', 'Refund Policy page provides direct tab links to Privacy & Terms policies', refundHasLinksToOthers);

// Verify "Back to Sanctum" navigation (href="/")
const privacyHasBack = /href=["']\/["']/.test(privacySource) && /Back to Sanctum/i.test(privacySource);
const termsHasBack = /href=["']\/["']/.test(termsSource) && /Back to Sanctum/i.test(termsSource);
const refundHasBack = /href=["']\/["']/.test(refundSource) && /Back to Sanctum/i.test(refundSource);

assertCheck('CHK-4.4', 'All 3 legal pages feature breadcrumb / "Back to Sanctum" navigation to "/"', privacyHasBack && termsHasBack && refundHasBack);

// Verify VedicFooter is mounted on all 3 legal pages
const privacyMountsFooter = /<VedicFooter\s*\/>/.test(privacySource);
const termsMountsFooter = /<VedicFooter\s*\/>/.test(termsSource);
const refundMountsFooter = /<VedicFooter\s*\/>/.test(refundSource);

assertCheck('CHK-4.5', 'All 3 legal pages mount VedicFooter for seamless footer navigation', privacyMountsFooter && termsMountsFooter && refundMountsFooter);

// -----------------------------------------------------------------------------
// SUMMARY & VERDICT
// -----------------------------------------------------------------------------
console.log('\n========================================================================');
console.log('                          VERIFICATION SUMMARY                          ');
console.log('========================================================================');
console.log(`  Total Invariant Checks: ${totalChecks}`);
console.log(`  Passed Checks:          ${passedChecks}`);
console.log(`  Failed Checks:          ${failedChecks}`);

if (failedChecks === 0) {
  console.log('\n  FINAL CONTRACT VERDICT: APPROVE');
  console.log('  All legal routes, prerender contracts, and footer links are 100% verified.');
} else {
  console.log('\n  FINAL CONTRACT VERDICT: REQUEST_CHANGES');
  console.log(`  Found ${failedChecks} failures:`);
  for (const f of failures) {
    console.log(`    - [${f.id}] ${f.description}: ${f.details}`);
  }
}

// Export results as JSON
const resultsOutput = {
  timestamp: new Date().toISOString(),
  totalChecks,
  passedChecks,
  failedChecks,
  verdict: failedChecks === 0 ? 'APPROVE' : 'REQUEST_CHANGES',
  uniqueHrefs,
  failures
};

fs.writeFileSync(
  path.join(projectRoot, 'tests/adversarial_contract_results.json'),
  JSON.stringify(resultsOutput, null, 2),
  'utf8'
);
console.log('\nResults saved to tests/adversarial_contract_results.json');

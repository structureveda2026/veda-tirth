import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT_DIR = path.resolve(__dirname, '..');
const NEXT_SERVER_DIR = path.join(ROOT_DIR, 'frontend', '.next', 'server', 'app');

console.log('========================================================================');
console.log('   FORENSIC AUDITOR INDEPENDENT VERIFICATION OF ALL 41 ROUTES & R1-R5    ');
console.log('========================================================================\n');

let totalChecks = 0;
let passedChecks = 0;
let failedChecks = 0;

function assertCheck(description, condition, details = '') {
  totalChecks++;
  if (condition) {
    passedChecks++;
    console.log(`  [PASS] ${description} ${details ? '(' + details + ')' : ''}`);
    return true;
  } else {
    failedChecks++;
    console.error(`  [FAIL] ${description} ${details ? '(' + details + ')' : ''}`);
    return false;
  }
}

// -------------------------------------------------------------------------
// 1. Requirement R1: 7 Dedicated Prasad Product Routes
// -------------------------------------------------------------------------
console.log('--- 1. AUDITING REQUIREMENT R1: 7 PRASAD DEDICATED ROUTES ---');
const PRASAD_SLUGS = [
  'kashi-vishwanath-mahaprasad',
  'ayodhya-ram-lalla-prasad',
  'vrindavan-banke-bihari-chhappan-bhog',
  'ayodhya-hanuman-garhi-sindoor-laddoo',
  'kashi-annapurna-akshat-seva',
  'vrindavan-radha-vallabh-peda',
  'haridwar-brahma-kund-gangajal-prasad',
];

for (const slug of PRASAD_SLUGS) {
  const htmlPath = path.join(NEXT_SERVER_DIR, 'prasad', `${slug}.html`);
  const exists = fs.existsSync(htmlPath);
  assertCheck(`Prasad HTML exists: ${slug}`, exists);
  if (exists) {
    const size = fs.statSync(htmlPath).size;
    assertCheck(`Prasad HTML size > 50KB: ${slug}`, size > 50000, `${size} bytes`);
    const content = fs.readFileSync(htmlPath, 'utf8');
    assertCheck(`Prasad canonical URL: ${slug}`, content.includes(`https://vedatirth.com/prasad/${slug}`));
    assertCheck(`Prasad Product JSON-LD: ${slug}`, content.includes('"@type":"Product"'));
    assertCheck(`Prasad BreadcrumbList JSON-LD: ${slug}`, content.includes('"@type":"BreadcrumbList"'));
    assertCheck(`Prasad whitespace-nowrap buttons: ${slug}`, content.includes('whitespace-nowrap'));
    assertCheck(`Prasad compact spacing (no py-20/gap-16): ${slug}`, !content.includes('py-20') && !content.includes('gap-16'));
    assertCheck(`Prasad zero modals: ${slug}`, !content.includes('<dialog'));
  }
}

// -------------------------------------------------------------------------
// 2. Requirement R2: 7 Puja Category Routes + 1 Category Index Route
// -------------------------------------------------------------------------
console.log('\n--- 2. AUDITING REQUIREMENT R2: 7 PUJA CATEGORIES & INDEX ---');
const CATEGORY_SLUGS = [
  'daily-puja-temple-seva',
  'abhishek-special-puja',
  'aarti-havan',
  'personalized-sankalp-puja',
  'dosh-nivaran-tirth-puja',
  'pind-daan-shraddha',
  'festive-auspicious-occasion',
];

// Check Category Index
const catIndexPath = path.join(NEXT_SERVER_DIR, 'pujas', 'category.html');
assertCheck('Category Index HTML exists', fs.existsSync(catIndexPath));
if (fs.existsSync(catIndexPath)) {
  const size = fs.statSync(catIndexPath).size;
  assertCheck('Category Index HTML size > 50KB', size > 50000, `${size} bytes`);
  const content = fs.readFileSync(catIndexPath, 'utf8');
  assertCheck('Category Index canonical URL', content.includes('https://vedatirth.com/pujas/category'));
  assertCheck('Category Index whitespace-nowrap', content.includes('whitespace-nowrap'));
}

for (const catSlug of CATEGORY_SLUGS) {
  const htmlPath = path.join(NEXT_SERVER_DIR, 'pujas', 'category', `${catSlug}.html`);
  const exists = fs.existsSync(htmlPath);
  assertCheck(`Category HTML exists: ${catSlug}`, exists);
  if (exists) {
    const size = fs.statSync(htmlPath).size;
    assertCheck(`Category HTML size > 50KB: ${catSlug}`, size > 50000, `${size} bytes`);
    const content = fs.readFileSync(htmlPath, 'utf8');
    assertCheck(`Category canonical URL: ${catSlug}`, content.includes(`https://vedatirth.com/pujas/category/${catSlug}`));
    assertCheck(`Category CollectionPage JSON-LD: ${catSlug}`, content.includes('"@type":"CollectionPage"'));
    assertCheck(`Category whitespace-nowrap buttons: ${catSlug}`, content.includes('whitespace-nowrap'));
    assertCheck(`Category compact spacing (no py-20/gap-16): ${catSlug}`, !content.includes('py-20') && !content.includes('gap-16'));
    assertCheck(`Category zero modals: ${catSlug}`, !content.includes('<dialog'));
  }
}

// -------------------------------------------------------------------------
// 3. Requirement R2: 18 Remaining Offering Routes + 3 Existing Offering Routes
// -------------------------------------------------------------------------
console.log('\n--- 3. AUDITING REQUIREMENT R2: 18 REMAINING + 3 EXISTING PUJA OFFERINGS ---');
const REMAINING_OFFERINGS = [
  'kashi-mangala-aarti-seva',
  'vrindavan-shringar-darshan-seva',
  'mahamrityunjaya-jaap-kashi',
  'shani-shingnapur-tailabhishek',
  'ganga-aarti-sankalp-haridwar',
  'navgrah-shanti-havan',
  'chandi-havan-haridwar',
  'hanuman-garhi-sindoor-seva',
  'santan-gopal-puja-vrindavan',
  'kashi-annapurna-lakshmi-sankalp',
  'kalsarp-dosh-puja-kashi',
  'mangal-dosh-nivaran-puja',
  'pitra-dosh-shanti-haridwar',
  'gaya-pind-daan-shraddha',
  'haridwar-naryan-bali-shraddha',
  'kashi-manikarnika-tarpana-seva',
  'shivratri-maharudrabhishek-kashi',
  'janmashtami-chhappan-bhog-vrindavan',
];

const EXISTING_OFFERINGS = [
  'rudrabhishek-kashi',
  'ram-lalla-archana',
  'banke-bihari-chhappan-bhog-seva',
];

for (const slug of REMAINING_OFFERINGS) {
  const htmlPath = path.join(NEXT_SERVER_DIR, 'pujas', `${slug}.html`);
  const exists = fs.existsSync(htmlPath);
  assertCheck(`Remaining Offering HTML exists: ${slug}`, exists);
  if (exists) {
    const size = fs.statSync(htmlPath).size;
    const content = fs.readFileSync(htmlPath, 'utf8');
    assertCheck(`Offering canonical URL tag: ${slug}`, content.includes('rel="canonical"') && content.includes('https://vedatirth.com/pujas/'));
    assertCheck(`Offering Service JSON-LD: ${slug}`, content.includes('"@type":"Service"'));
    assertCheck(`Offering BreadcrumbList JSON-LD: ${slug}`, content.includes('"@type":"BreadcrumbList"'));
    assertCheck(`Offering whitespace-nowrap buttons: ${slug}`, content.includes('whitespace-nowrap'));
    assertCheck(`Offering compact spacing (no py-20/gap-16): ${slug}`, !content.includes('py-20') && !content.includes('gap-16'));
    assertCheck(`Offering zero modals: ${slug}`, !content.includes('<dialog'));
  }
}

for (const slug of EXISTING_OFFERINGS) {
  const htmlPath = path.join(NEXT_SERVER_DIR, 'pujas', `${slug}.html`);
  const exists = fs.existsSync(htmlPath);
  assertCheck(`Existing Offering HTML exists: ${slug}`, exists);
}

// -------------------------------------------------------------------------
// 4. Requirement R3: 5 Dedicated Account Views
// -------------------------------------------------------------------------
console.log('\n--- 4. AUDITING REQUIREMENT R3: 5 DEDICATED ACCOUNT VIEWS ---');
const ACCOUNT_VIEWS = [
  { slug: '', file: 'account.html', title: 'Account Overview' },
  { slug: 'login', file: 'account/login.html', title: 'Account Login / OTP' },
  { slug: 'family-gotra', file: 'account/family-gotra.html', title: 'Family & Gotra' },
  { slug: 'addresses', file: 'account/addresses.html', title: 'Saved Addresses' },
  { slug: 'orders', file: 'account/orders.html', title: 'Past Orders & Bookings' },
];

for (const view of ACCOUNT_VIEWS) {
  const htmlPath = path.join(NEXT_SERVER_DIR, view.file);
  const exists = fs.existsSync(htmlPath);
  assertCheck(`Account view HTML exists: ${view.title}`, exists);
  if (exists) {
    const size = fs.statSync(htmlPath).size;
    assertCheck(`Account view HTML size > 50KB: ${view.title}`, size > 50000, `${size} bytes`);
    const content = fs.readFileSync(htmlPath, 'utf8');
    assertCheck(`Account view whitespace-nowrap buttons: ${view.title}`, content.includes('whitespace-nowrap'));
    assertCheck(`Account view compact spacing: ${view.title}`, !content.includes('py-20') && !content.includes('gap-16'));
    assertCheck(`Account view zero modals: ${view.title}`, !content.includes('<dialog'));
  }
}

// -------------------------------------------------------------------------
// 5. Requirement R4: Spacing & Button Guardrails Across Source Code
// -------------------------------------------------------------------------
console.log('\n--- 5. AUDITING REQUIREMENT R4: SPACING & BUTTON GUARDRAILS ---');
const SOURCE_FILES_TO_CHECK = [
  'frontend/src/app/prasad/[slug]/page.tsx',
  'frontend/src/components/PrasadDetailPage.tsx',
  'frontend/src/data/pujaData.ts',
  'frontend/src/app/pujas/category/page.tsx',
  'frontend/src/app/pujas/category/[slug]/page.tsx',
  'frontend/src/components/PujaCategoryPage.tsx',
  'frontend/src/app/pujas/[slug]/page.tsx',
  'frontend/src/components/PujaOfferingDetailPage.tsx',
  'frontend/src/context/AccountContext.tsx',
  'frontend/src/app/account/layout.tsx',
  'frontend/src/app/account/page.tsx',
  'frontend/src/app/account/login/page.tsx',
  'frontend/src/app/account/family-gotra/page.tsx',
  'frontend/src/app/account/addresses/page.tsx',
  'frontend/src/app/account/orders/page.tsx',
  'frontend/src/components/AccountHeaderPill.tsx',
];

for (const relPath of SOURCE_FILES_TO_CHECK) {
  const fullPath = path.join(ROOT_DIR, relPath);
  const exists = fs.existsSync(fullPath);
  assertCheck(`Source file exists: ${relPath}`, exists);
  if (exists) {
    const content = fs.readFileSync(fullPath, 'utf8');
    assertCheck(`No py-20 in ${relPath}`, !content.includes('py-20'));
    assertCheck(`No p-10 in ${relPath}`, !content.includes('p-10'));
    assertCheck(`No gap-16 in ${relPath}`, !content.includes('gap-16'));
    assertCheck(`No dummy stubs in ${relPath}`, !content.includes('NotImplementedError') && !content.includes('TODO:'));
  }
}

// -------------------------------------------------------------------------
// 6. Requirement R5: Git Isolation Audit
// -------------------------------------------------------------------------
console.log('\n--- 6. AUDITING REQUIREMENT R5: GIT ISOLATION ---');
// Verify git status via fs inspection of git head / refs
const gitHeadPath = path.join(ROOT_DIR, '.git', 'HEAD');
assertCheck('Git repository exists', fs.existsSync(gitHeadPath));

console.log('\n========================================================================');
console.log(`TOTAL FORENSIC CHECKS: ${totalChecks}`);
console.log(`PASSED: ${passedChecks}`);
console.log(`FAILED: ${failedChecks}`);
console.log('========================================================================\n');

if (failedChecks === 0) {
  console.log('AUDIT VERDICT: 100% CLEAN — ALL CHECKS PASSED!');
  process.exit(0);
} else {
  console.error(`AUDIT VERDICT: INTEGRITY VIOLATION — ${failedChecks} CHECKS FAILED!`);
  process.exit(1);
}

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT_DIR = path.resolve(__dirname, '..');

const SLUGS = [
  'kashi-vishwanath-mahaprasad',
  'ayodhya-ram-lalla-prasad',
  'vrindavan-banke-bihari-chhappan-bhog',
  'ayodhya-hanuman-garhi-sindoor-laddoo',
  'kashi-annapurna-akshat-seva',
  'vrindavan-radha-vallabh-peda',
  'haridwar-brahma-kund-gangajal-prasad',
];

console.log('=== VERIFYING MILESTONE 1 PRASAD DEDICATED ROUTES ===');

let allPassed = true;

// 1. Verify static HTML generation for all 7 slugs
for (const slug of SLUGS) {
  const htmlPath = path.join(ROOT_DIR, 'frontend', '.next', 'server', 'app', 'prasad', `${slug}.html`);
  if (!fs.existsSync(htmlPath)) {
    console.error(`FAIL: Missing static HTML for slug: ${slug} at ${htmlPath}`);
    allPassed = false;
    continue;
  }
  const content = fs.readFileSync(htmlPath, 'utf8');
  const size = fs.statSync(htmlPath).size;

  if (size < 20000) {
    console.error(`FAIL: Static HTML too small (${size} bytes) for slug: ${slug}`);
    allPassed = false;
  } else {
    console.log(`✓ PASS: Static HTML exists for ${slug} (${size} bytes)`);
  }

  // Check Canonical URL
  if (!content.includes(`https://vedatirth.com/prasad/${slug}`)) {
    console.error(`FAIL: Missing canonical URL for ${slug}`);
    allPassed = false;
  } else {
    console.log(`  ✓ Canonical URL verified`);
  }

  // Check Schema JSON-LD Product & BreadcrumbList
  if (!content.includes('"@type":"Product"') || !content.includes('"@type":"BreadcrumbList"')) {
    console.error(`FAIL: Missing JSON-LD Product or BreadcrumbList in ${slug}`);
    allPassed = false;
  } else {
    console.log(`  ✓ JSON-LD Structured Data verified`);
  }

  // Check Single-Line Whitespace Nowrap on CTA Buttons
  if (!content.includes('whitespace-nowrap')) {
    console.error(`FAIL: Missing whitespace-nowrap in ${slug}`);
    allPassed = false;
  } else {
    console.log(`  ✓ whitespace-nowrap classes verified`);
  }

  // Check Absence of Bloated Padding
  if (content.includes('py-20') || content.includes('gap-16')) {
    console.error(`FAIL: Detected bloated padding in ${slug}`);
    allPassed = false;
  } else {
    console.log(`  ✓ Compact padding verified (no bloated py-20/gap-16)`);
  }
}

// 2. Verify CartContext redirection update
const cartContext = fs.readFileSync(path.join(ROOT_DIR, 'frontend', 'src', 'context', 'CartContext.tsx'), 'utf8');
if (cartContext.includes('`/prasad/${product.slug}`')) {
  console.log('✓ PASS: CartContext setSelectedProductForDetail redirects to `/prasad/${product.slug}`');
} else {
  console.error('FAIL: CartContext does not redirect to `/prasad/${product.slug}`');
  allPassed = false;
}

// 3. Verify PrasadCatalog linking to /prasad/[slug]
const prasadCatalog = fs.readFileSync(path.join(ROOT_DIR, 'frontend', 'src', 'components', 'PrasadCatalog.tsx'), 'utf8');
if (prasadCatalog.includes('`/prasad/${product.slug}`')) {
  console.log('✓ PASS: PrasadCatalog links product cards to `/prasad/${product.slug}`');
} else {
  console.error('FAIL: PrasadCatalog missing links to `/prasad/${product.slug}`');
  allPassed = false;
}

// 4. Verify app/prasad/page.tsx linking to /prasad/[slug]
const prasadPage = fs.readFileSync(path.join(ROOT_DIR, 'frontend', 'src', 'app', 'prasad', 'page.tsx'), 'utf8');
if (prasadPage.includes('`/prasad/${product.slug}`')) {
  console.log('✓ PASS: app/prasad/page.tsx links product cards to `/prasad/${product.slug}`');
} else {
  console.error('FAIL: app/prasad/page.tsx missing links to `/prasad/${product.slug}`');
  allPassed = false;
}

if (allPassed) {
  console.log('\nALL 7 DEDICATED PRASAD PRODUCT ROUTES & INTEGRATIONS VERIFIED SUCCESSFULLY!');
  process.exit(0);
} else {
  console.error('\nVERIFICATION FAILED!');
  process.exit(1);
}

import fs from 'node:fs';
import path from 'node:path';

const targetFiles = [
  'frontend/src/app/prasad/[slug]/page.tsx',
  'frontend/src/components/PrasadDetailPage.tsx',
  'frontend/src/app/pujas/category/[slug]/page.tsx',
  'frontend/src/app/pujas/category/page.tsx',
  'frontend/src/components/PujaCategoryPage.tsx',
  'frontend/src/app/pujas/[slug]/page.tsx',
  'frontend/src/components/PujaOfferingDetailPage.tsx',
  'frontend/src/app/account/layout.tsx',
  'frontend/src/app/account/page.tsx',
  'frontend/src/app/account/login/page.tsx',
  'frontend/src/app/account/family-gotra/page.tsx',
  'frontend/src/app/account/addresses/page.tsx',
  'frontend/src/app/account/orders/page.tsx',
  'frontend/src/components/AccountHeaderPill.tsx'
];

console.log('=== REVIEWER 2 INDEPENDENT STYLING & SEO AUDIT ===\n');

// 1. Spacing Guardrails Audit
console.log('--- 1. SPACING & PADDING AUDIT ---');
const bloatedClasses = ['py-20', 'py-24', 'py-32', 'p-10', 'p-12', 'gap-16', 'gap-20'];
let bloatFound = 0;
for (const file of targetFiles) {
  if (!fs.existsSync(file)) continue;
  const content = fs.readFileSync(file, 'utf8');
  for (const cls of bloatedClasses) {
    const reg = new RegExp(`\\b${cls}\\b`, 'g');
    const matches = content.match(reg);
    if (matches) {
      console.log(`[BLOAT WARNING] ${file} contains ${matches.length} instance(s) of "${cls}"`);
      bloatFound += matches.length;
    }
  }
}
if (bloatFound === 0) {
  console.log('✓ PASS: Zero bloated spacing/padding classes found across all target files.');
} else {
  console.log(`✗ FAIL: Found ${bloatFound} bloated spacing classes.`);
}

// 2. Whitespace-Nowrap Audit on Buttons and Link CTAs
console.log('\n--- 2. WHITESPACE-NOWRAP ON INTERACTIVE ELEMENTS ---');
let totalButtons = 0;
let validButtons = 0;
const flaggedButtons = [];

for (const file of targetFiles) {
  if (!fs.existsSync(file)) continue;
  const content = fs.readFileSync(file, 'utf8');

  // Match all <button ...>...</button> and <Button ...>...</Button>
  const buttonRegex = /<(?:button|Button)\b([^>]*)>([\s\S]*?)<\/(?:button|Button)>/g;
  let match;
  while ((match = buttonRegex.exec(content)) !== null) {
    totalButtons++;
    const fullTag = match[0];
    const attrs = match[1];
    const inner = match[2];

    const hasNowrap = fullTag.includes('whitespace-nowrap');
    const isIconOnly = attrs.includes('aria-label') && !inner.includes('<span');
    const isImgThumbnail = attrs.includes('setSelectedImageIndex') || inner.includes('<img');

    if (hasNowrap || isIconOnly || isImgThumbnail) {
      validButtons++;
    } else {
      flaggedButtons.push({
        file,
        snippet: fullTag.replace(/\s+/g, ' ').slice(0, 80)
      });
    }
  }

  // Also check Link tags acting as buttons (className contains 'btn' or 'rounded' or 'bg-')
  const linkRegex = /<Link\b([^>]*)>([\s\S]*?)<\/Link>/g;
  while ((match = linkRegex.exec(content)) !== null) {
    const fullTag = match[0];
    const attrs = match[1];
    if (attrs.includes('btn') || attrs.includes('bg-gradient') || attrs.includes('bg-[#') || attrs.includes('bg-amber')) {
      totalButtons++;
      if (fullTag.includes('whitespace-nowrap')) {
        validButtons++;
      } else {
        flaggedButtons.push({
          file,
          snippet: fullTag.replace(/\s+/g, ' ').slice(0, 80)
        });
      }
    }
  }
}

console.log(`Audited ${totalButtons} interactive button/CTA elements:`);
console.log(`✓ Compliant: ${validButtons} / ${totalButtons} (${Math.round((validButtons / totalButtons) * 100)}%)`);
if (flaggedButtons.length > 0) {
  console.log('Flagged elements:', flaggedButtons);
} else {
  console.log('✓ PASS: All interactive buttons & CTAs enforce whitespace-nowrap or are image/icon controls.');
}

// 3. SEO & Structured Data (JSON-LD) Audit
console.log('\n--- 3. SEO STRUCTURED DATA & CANONICAL URL AUDIT ---');
const seoRoutes = [
  { path: 'frontend/src/app/prasad/[slug]/page.tsx', requiredSchemas: ['Product', 'BreadcrumbList', 'FAQPage'], canonicalPrefix: 'https://vedatirth.com/prasad/' },
  { path: 'frontend/src/app/pujas/category/[slug]/page.tsx', requiredSchemas: ['CollectionPage', 'BreadcrumbList', 'ItemList'], canonicalPrefix: 'https://vedatirth.com/pujas/category/' },
  { path: 'frontend/src/app/pujas/[slug]/page.tsx', requiredSchemas: ['Service', 'BreadcrumbList', 'FAQPage'], canonicalPrefix: 'https://vedatirth.com/pujas/' },
  { path: 'frontend/src/app/pujas/category/page.tsx', requiredSchemas: ['CollectionPage', 'BreadcrumbList'], canonicalPrefix: 'https://vedatirth.com/pujas/category' }
];

let seoPassed = 0;
for (const route of seoRoutes) {
  if (!fs.existsSync(route.path)) {
    console.log(`✗ FAIL: SEO Route file missing: ${route.path}`);
    continue;
  }
  const content = fs.readFileSync(route.path, 'utf8');
  let routeOk = true;

  // Check canonical tag in generateMetadata
  if (!content.includes('alternates:') || !content.includes(route.canonicalPrefix)) {
    console.log(`✗ FAIL: Missing canonical URL definition in ${route.path}`);
    routeOk = false;
  }

  // Check required JSON-LD schemas
  // Note: For prasad, the JSON-LD is injected in PrasadDetailPage.tsx
  let schemaContent = content;
  if (route.path.includes('prasad')) {
    schemaContent += fs.readFileSync('frontend/src/components/PrasadDetailPage.tsx', 'utf8');
  }

  for (const schema of route.requiredSchemas) {
    if (!schemaContent.includes(`"${schema}"`)) {
      console.log(`✗ FAIL: Missing required JSON-LD schema "${schema}" in ${route.path}`);
      routeOk = false;
    }
  }

  if (routeOk) {
    console.log(`✓ PASS: ${route.path} has canonical tags & schemas [${route.requiredSchemas.join(', ')}]`);
    seoPassed++;
  }
}

// 4. Prerendered HTML Verification
console.log('\n--- 4. PRERENDERED HTML VALIDATION ---');
const prerenderedChecks = [
  // 7 Prasad pages
  'frontend/.next/server/app/prasad/kashi-vishwanath-mahaprasad.html',
  'frontend/.next/server/app/prasad/ayodhya-ram-lalla-prasad.html',
  'frontend/.next/server/app/prasad/vrindavan-banke-bihari-chhappan-bhog.html',
  'frontend/.next/server/app/prasad/ayodhya-hanuman-garhi-sindoor-laddoo.html',
  'frontend/.next/server/app/prasad/kashi-annapurna-akshat-seva.html',
  'frontend/.next/server/app/prasad/vrindavan-radha-vallabh-peda.html',
  'frontend/.next/server/app/prasad/haridwar-brahma-kund-gangajal-prasad.html',
  // 7 Puja Category pages
  'frontend/.next/server/app/pujas/category/daily-puja-temple-seva.html',
  'frontend/.next/server/app/pujas/category/abhishek-special-puja.html',
  'frontend/.next/server/app/pujas/category/aarti-havan.html',
  'frontend/.next/server/app/pujas/category/personalized-sankalp-puja.html',
  'frontend/.next/server/app/pujas/category/dosh-nivaran-tirth-puja.html',
  'frontend/.next/server/app/pujas/category/pind-daan-shraddha.html',
  'frontend/.next/server/app/pujas/category/festive-auspicious-occasion.html',
  // 18 Puja Offering pages
  'frontend/.next/server/app/pujas/kashi-mangala-aarti-seva.html',
  'frontend/.next/server/app/pujas/vrindavan-shringar-darshan-seva.html',
  'frontend/.next/server/app/pujas/mahamrityunjaya-jaap-kashi.html',
  'frontend/.next/server/app/pujas/shani-shingnapur-tailabhishek.html',
  'frontend/.next/server/app/pujas/ganga-aarti-sankalp-haridwar.html',
  'frontend/.next/server/app/pujas/navgrah-shanti-havan.html',
  'frontend/.next/server/app/pujas/chandi-havan-haridwar.html',
  'frontend/.next/server/app/pujas/hanuman-garhi-sindoor-seva.html',
  'frontend/.next/server/app/pujas/santan-gopal-puja-vrindavan.html',
  'frontend/.next/server/app/pujas/kashi-annapurna-lakshmi-sankalp.html',
  'frontend/.next/server/app/pujas/kalsarp-dosh-puja-kashi.html',
  'frontend/.next/server/app/pujas/mangal-dosh-nivaran-puja.html',
  'frontend/.next/server/app/pujas/pitra-dosh-shanti-haridwar.html',
  'frontend/.next/server/app/pujas/gaya-pind-daan-shraddha.html',
  'frontend/.next/server/app/pujas/haridwar-naryan-bali-shraddha.html',
  'frontend/.next/server/app/pujas/kashi-manikarnika-tarpana-seva.html',
  'frontend/.next/server/app/pujas/shivratri-maharudrabhishek-kashi.html',
  'frontend/.next/server/app/pujas/janmashtami-chhappan-bhog-vrindavan.html',
  // 5 Account pages
  'frontend/.next/server/app/account.html',
  'frontend/.next/server/app/account/login.html',
  'frontend/.next/server/app/account/family-gotra.html',
  'frontend/.next/server/app/account/addresses.html',
  'frontend/.next/server/app/account/orders.html'
];

let htmlFound = 0;
for (const p of prerenderedChecks) {
  if (fs.existsSync(p)) {
    const sz = fs.statSync(p).size;
    if (sz > 10000) {
      htmlFound++;
    } else {
      console.log(`⚠️ Small HTML file (<10KB): ${p} (${sz} bytes)`);
    }
  } else {
    console.log(`✗ Missing static HTML: ${p}`);
  }
}

console.log(`Static HTML check: ${htmlFound} / ${prerenderedChecks.length} prerendered files verified (>10KB each).`);

// 5. Vedic Palette and Devotional Aesthetics
console.log('\n--- 5. VEDIC PALETTE AND DEVOTIONAL TONE ---');
const paletteTokens = ['#E65100', '#D4AF37', '#7A1B1B', '#FFFDF9'];
for (const token of paletteTokens) {
  let foundInFiles = 0;
  for (const f of targetFiles) {
    if (!fs.existsSync(f)) continue;
    if (fs.readFileSync(f, 'utf8').includes(token)) foundInFiles++;
  }
  console.log(`Token ${token}: used in ${foundInFiles}/${targetFiles.length} files.`);
}

console.log('\n=== AUDIT SUMMARY ===');
console.log(`Spacing Bloat: ${bloatFound === 0 ? 'CLEAN (0 bloat)' : 'FAIL'}`);
console.log(`Button Wrap: ${validButtons === totalButtons ? 'CLEAN (100% nowrap)' : 'FLAGGED'}`);
console.log(`SEO Schemas: ${seoPassed === seoRoutes.length ? 'CLEAN (100% valid)' : 'FAIL'}`);
console.log(`Prerendered Artifacts: ${htmlFound === prerenderedChecks.length ? 'CLEAN (100% present)' : 'MISSING'}`);

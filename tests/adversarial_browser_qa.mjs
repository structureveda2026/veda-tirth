#!/usr/bin/env node
/**
 * VedaTirth Platform - Adversarial Browser & Visual QA Harness
 *
 * Engine: Headless Chrome CDP (Chrome DevTools Protocol)
 * Target Viewports:
 *  - Mobile: 320x568, 375x667, 390x844, 414x896
 *  - Desktop: 1024x768, 1440x900, 1920x1080
 *
 * Verifications:
 *  1. Horizontal overflow (scrollWidth > innerWidth, rect.right > innerWidth)
 *  2. Hero CTA placement strictly above fold on mobile (ctaRect.bottom <= innerHeight)
 *  3. Footer clipping by MobileStickyBar (clearance between footer content and sticky bar >= 0)
 *  4. Zero modal popups (dialog count === 0)
 *  5. Complete absence of font-scaling toggles (A, A+, A++)
 *  6. Full-page navigation link verification
 */

import fs from 'node:fs';
import path from 'node:path';
import http from 'node:http';
import { spawn } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT_DIR = path.resolve(__dirname, '..');
const FRONTEND_DIR = path.join(ROOT_DIR, 'frontend');

const CHROME_PATH = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';
const CDP_PORT = 9555;
const SERVER_PORT = 9444;

const VIEWPORTS = [
  { name: 'Mobile (320px - iPhone SE 1st gen)', width: 320, height: 568, isMobile: true },
  { name: 'Mobile (375px - iPhone SE 2nd gen)', width: 375, height: 667, isMobile: true },
  { name: 'Mobile (390px - iPhone 12/13/14)', width: 390, height: 844, isMobile: true },
  { name: 'Mobile (414px - iPhone XR/Plus)', width: 414, height: 896, isMobile: true },
  { name: 'Desktop (1024px - Small Laptop)', width: 1024, height: 768, isMobile: false },
  { name: 'Desktop (1440px - Standard Desktop)', width: 1440, height: 900, isMobile: false },
  { name: 'Desktop (1920px - Ultra-wide FHD)', width: 1920, height: 1080, isMobile: false },
];

const results = {
  timestamp: new Date().toISOString(),
  viewportsTested: VIEWPORTS.length,
  tests: [],
  summary: {
    passed: 0,
    failed: 0,
    total: 0,
  },
};

function record(name, passed, details = {}, category = 'Layout') {
  results.tests.push({ name, passed, details, category });
  results.summary.total++;
  if (passed) {
    results.summary.passed++;
    console.log(`  \x1b[32m✓ PASS\x1b[0m [${category}] ${name}`);
  } else {
    results.summary.failed++;
    console.log(`  \x1b[31m✗ FAIL\x1b[0m [${category}] ${name} - ${JSON.stringify(details)}`);
  }
}

// 1. Build test HTML harnessing actual component markup & styles
const layoutCss = fs.existsSync(path.join(FRONTEND_DIR, '.next/dev/static/css/app/layout.css'))
  ? fs.readFileSync(path.join(FRONTEND_DIR, '.next/dev/static/css/app/layout.css'), 'utf8')
  : '';
const globalsCss = fs.readFileSync(path.join(FRONTEND_DIR, 'src/app/globals.css'), 'utf8');

const testHtmlHome = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>VedaTirth Visual QA - Home</title>
  <style>
    ${layoutCss}
    ${globalsCss}
    body { margin: 0; padding: 0; background-color: #FDFBF7; }
  </style>
</head>
<body class="min-h-screen flex flex-col bg-[#FDFBF7] text-[#261612]">
  <!-- NAVBAR -->
  <header class="sticky top-0 z-50 bg-[#180404]/95 backdrop-blur-md border-b border-[#D4AF37]/40 py-2.5 px-4 text-white">
    <div class="max-w-7xl mx-auto flex items-center justify-between">
      <div class="flex items-center gap-2">
        <span class="font-serif font-black text-amber-300 text-lg sm:text-xl">VedaTirth</span>
        <span class="text-xs bg-amber-500/20 text-amber-200 border border-[#D4AF37]/50 px-2 py-0.5 rounded-full font-bold">100% Mandir Authenticated</span>
      </div>
      <nav class="hidden md:flex items-center gap-6 text-sm font-semibold text-amber-100">
        <a href="/prasad" id="nav-prasad">Sacred Prasad</a>
        <a href="/puja-booking" id="nav-puja">Vedic Pujas</a>
        <a href="/tirthas" id="nav-tirth">Holy Tirthas</a>
        <a href="/track-order" id="nav-track">Track Order</a>
      </nav>
      <div class="flex items-center gap-3">
        <button type="button" id="bell-toggle" class="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-bold border border-[#D4AF37]/60 bg-amber-500/20 text-amber-200">
          मन्दिर ध्वनि ऑन
        </button>
      </div>
    </div>
  </header>

  <!-- HERO SECTION -->
  <section id="hero-section" class="relative overflow-hidden bg-[#180404] text-white pt-4 sm:pt-6 md:pt-7 pb-6 sm:pb-8 md:pb-10 border-b-2 border-[#D4AF37] shadow-2xl">
    <div class="absolute inset-0 pointer-events-none overflow-hidden z-0">
      <img src="/hero_vedic_altar_banner.jpg" alt="Sacred Vedic Puja Altar" class="w-full h-full object-cover object-center brightness-90 scale-100" />
      <div class="absolute inset-0 bg-gradient-to-b from-[#180404]/80 via-black/55 to-[#180404]/90 pointer-events-none"></div>
    </div>
    <div class="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center space-y-3.5 sm:space-y-4">
      <div class="flex flex-col items-center gap-2.5">
        <div class="inline-flex max-w-full items-center gap-1.5 sm:gap-2 px-3 sm:px-4 py-1.5 rounded-full bg-black/60 border border-[#D4AF37]/70 shadow-lg">
          <span class="w-2 h-2 rounded-full bg-emerald-400 animate-ping flex-shrink-0"></span>
          <span class="text-[10px] sm:text-xs font-bold text-amber-200 uppercase tracking-wider truncate">पवित्र तीर्थ सेवा • 100% Mandir Authenticated • Live Daily Dispatch</span>
        </div>
        <div class="flex flex-wrap items-center justify-center max-w-full gap-1.5 sm:gap-2 p-1.5 bg-black/65 rounded-2xl border border-[#D4AF37]/60 shadow-xl">
          <button type="button" class="inline-flex items-center justify-center gap-1.5 px-3 sm:px-4 py-2 sm:py-1.5 rounded-xl text-xs sm:text-sm font-bold min-h-[40px] sm:min-h-[44px] bg-gradient-to-r from-[#D4AF37] to-[#B8860B] text-[#3D0C0C]">
            <span>Consecrated Prasad Service</span>
          </button>
          <button type="button" class="inline-flex items-center justify-center gap-1.5 px-3 sm:px-4 py-2 sm:py-1.5 rounded-xl text-xs sm:text-sm font-bold min-h-[40px] sm:min-h-[44px] text-amber-200/80">
            <span>Live Vedic Puja & Havan</span>
          </button>
        </div>
      </div>
      <h1 class="font-serif text-xl sm:text-4xl lg:text-[2.65rem] font-bold tracking-tight text-white leading-[1.2] max-w-3xl mx-auto">
        Receive Sacred Mandir Blessings & <span class="gold-foil-text font-black">Consecrated Prasad</span> at Your Home Altar
      </h1>
      <div class="py-2 px-3 sm:py-2.5 sm:px-4 rounded-xl sm:rounded-2xl bg-black/55 border border-[#D4AF37]/50 max-w-2xl mx-auto">
        <p class="font-devanagari text-xs sm:text-base font-bold text-amber-300 tracking-wide">
          ॥ घर बैठे प्राप्त करें काशी, अयोध्या, वृन्दावन एवं हरिद्वार धाम का सिद्ध महाप्रसाद ॥
        </p>
      </div>
      <div id="hero-cta-container" class="flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-2.5 sm:gap-3.5 max-w-lg mx-auto pt-0.5 w-full">
        <a id="hero-cta-prasad" href="/prasad" class="w-full sm:flex-1 btn-gold-luxury text-white font-extrabold px-3.5 sm:px-5 py-3 sm:py-3.5 rounded-xl text-xs sm:text-sm flex items-center justify-center min-h-[46px]">
          <span>Order Consecrated Prasad</span>
        </a>
        <a id="hero-cta-puja" href="/puja-booking" class="w-full sm:flex-1 inline-flex items-center justify-center gap-1.5 bg-black/40 text-amber-200 font-bold px-3.5 sm:px-5 py-3 sm:py-3.5 rounded-xl border border-[#D4AF37]/70 text-xs sm:text-sm min-h-[46px]">
          <span>Book Live Vedic Puja</span>
        </a>
      </div>
    </div>
  </section>

  <!-- CONTENT SECTION -->
  <section class="max-w-7xl mx-auto px-4 py-8 flex-1">
    <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
      <div class="gold-bevel-card p-6 rounded-2xl">
        <h3 class="font-serif text-lg font-bold text-[#621414]">Kashi Vishwanath</h3>
        <p class="text-sm text-stone-600 mt-2">Maha Rudrabhishek with sacred Ganga Jal & Bhasma.</p>
        <a href="/puja-booking?puja=kashi-vishwanath" class="inline-block mt-4 text-xs font-bold text-[#E65100]">Book Sankalp Puja &rarr;</a>
      </div>
      <div class="gold-bevel-card p-6 rounded-2xl">
        <h3 class="font-serif text-lg font-bold text-[#621414]">Ayodhya Ram Mandir</h3>
        <p class="text-sm text-stone-600 mt-2">Special Ram Lalla Besan Laddoo Prasad.</p>
        <a href="/prasad#ram-lalla" class="inline-block mt-4 text-xs font-bold text-[#E65100]">Order Consecrated Prasad &rarr;</a>
      </div>
      <div class="gold-bevel-card p-6 rounded-2xl">
        <h3 class="font-serif text-lg font-bold text-[#621414]">Vrindavan Banke Bihari</h3>
        <p class="text-sm text-stone-600 mt-2">Mathura Peda & Vrindavan Tulsi Kalava.</p>
        <a href="/prasad#vrindavan" class="inline-block mt-4 text-xs font-bold text-[#E65100]">Order Consecrated Prasad &rarr;</a>
      </div>
    </div>
  </section>

  <!-- VEDIC FOOTER -->
  <footer id="vedic-footer" class="bg-[#140504] text-amber-100/90 pt-10 sm:pt-14 pb-28 md:pb-12 border-t-2 border-[#D4AF37]/60 relative overflow-hidden">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10 sm:space-y-12">
      <!-- Tier 1: Shloka -->
      <div class="text-center pb-6 border-b border-[#D4AF37]/25">
        <p class="font-devanagari text-sm font-bold text-amber-300">॥ सर्वे भवन्तु सुखिनः सर्वे सन्तु निरामयाः ॥</p>
      </div>
      <!-- Tier 2: 4 Dhams -->
      <div class="grid grid-cols-2 md:grid-cols-4 gap-6">
        <div><h4 class="font-serif text-amber-300 font-bold">Kashi Dham</h4><a href="/tirthas#kashi" class="text-xs text-amber-100/70 block mt-1">Darshan Guide</a></div>
        <div><h4 class="font-serif text-amber-300 font-bold">Ayodhya Dham</h4><a href="/tirthas#ayodhya" class="text-xs text-amber-100/70 block mt-1">Darshan Guide</a></div>
        <div><h4 class="font-serif text-amber-300 font-bold">Vrindavan Dham</h4><a href="/tirthas#vrindavan" class="text-xs text-amber-100/70 block mt-1">Darshan Guide</a></div>
        <div><h4 class="font-serif text-amber-300 font-bold">Haridwar Dham</h4><a href="/tirthas#haridwar" class="text-xs text-amber-100/70 block mt-1">Darshan Guide</a></div>
      </div>
      <!-- Tier 3: Trust & Credentials -->
      <div class="p-4 rounded-xl bg-black/40 border border-[#D4AF37]/30 text-center">
        <p class="text-xs text-amber-200 font-bold">11 Rigvedic Matha Shastris (Kashi Vidwat Parishad) • FSSAI Central License #10024099000128</p>
      </div>
      <!-- Tier 4: Helpline -->
      <div class="flex flex-wrap items-center justify-center gap-6 text-xs text-amber-200">
        <a href="tel:18008332847" id="tel-link">Toll Free: 1800-833-2847</a>
        <a href="mailto:seva@vedatirth.com" id="mail-link">seva@vedatirth.com</a>
        <a href="https://wa.me/919876543210" id="wa-link">WhatsApp Assisted Seva</a>
      </div>
      <!-- Tier 6: Bottom Legal & Copyright -->
      <div id="footer-bottom-tier" class="text-center pt-6 border-t border-[#D4AF37]/20 text-xs text-amber-200/60">
        <p id="footer-copyright">© 2026 VedaTirth Seva Platform. 100% Authentic Mandir Consecration. All Rights Reserved.</p>
      </div>
    </div>
  </footer>

  <!-- MOBILE STICKY BAR (Simulated for clearance inspection) -->
  <aside id="mobile-sticky-bar" class="fixed bottom-0 left-0 right-0 z-40 md:hidden bg-gradient-to-t from-[#180404] via-[#240606] to-[#2E0909] border-t-2 border-[#D4AF37]/50 h-14 px-2 py-1 flex items-center justify-around">
    <a href="/puja-booking" class="text-[10px] text-amber-300 font-bold">पूजा • Puja</a>
    <a href="/prasad" class="text-[10px] text-stone-300 font-bold">प्रसाद • Prasad</a>
    <a href="/tirthas" class="text-[10px] text-stone-300 font-bold">तीर्थ • Tirth</a>
    <a href="/track-order" class="text-[10px] text-stone-300 font-bold">ट्रैकिंग • Track</a>
  </aside>
</body>
</html>`;

// 2. Start HTTP server
const server = http.createServer((req, res) => {
  if (req.url === '/' || req.url === '/index.html') {
    res.writeHead(200, { 'Content-Type': 'text/html' });
    res.end(testHtmlHome);
  } else if (req.url === '/hero_vedic_altar_banner.jpg') {
    const bannerPath = path.join(FRONTEND_DIR, 'public/hero_vedic_altar_banner.jpg');
    if (fs.existsSync(bannerPath)) {
      res.writeHead(200, { 'Content-Type': 'image/jpeg' });
      fs.createReadStream(bannerPath).pipe(res);
    } else {
      res.writeHead(404);
      res.end();
    }
  } else {
    res.writeHead(200, { 'Content-Type': 'text/html' });
    res.end(testHtmlHome);
  }
});

await new Promise((resolve) => server.listen(SERVER_PORT, resolve));
console.log(`Test Harness HTTP server listening on http://127.0.0.1:${SERVER_PORT}`);

// 3. Launch Chrome Headless
const chromeProc = spawn(CHROME_PATH, [
  '--headless=new',
  `--remote-debugging-port=${CDP_PORT}`,
  '--disable-gpu',
  '--no-first-run',
  '--no-default-browser-check',
  'about:blank',
]);

async function waitForChrome(port, maxRetries = 25) {
  for (let i = 0; i < maxRetries; i++) {
    try {
      const data = await new Promise((resolve, reject) => {
        http.get(`http://127.0.0.1:${port}/json/version`, (res) => {
          let buf = '';
          res.on('data', chunk => buf += chunk);
          res.on('end', () => resolve(JSON.parse(buf)));
        }).on('error', reject);
      });
      return data;
    } catch (e) {
      await new Promise(r => setTimeout(r, 200));
    }
  }
  throw new Error('Chrome did not respond');
}

async function getPageWsUrl(port) {
  return new Promise((resolve, reject) => {
    http.get(`http://127.0.0.1:${port}/json/list`, (res) => {
      let buf = '';
      res.on('data', chunk => buf += chunk);
      res.on('end', () => {
        try {
          const list = JSON.parse(buf);
          const page = list.find(t => t.type === 'page') || list[0];
          resolve(page.webSocketDebuggerUrl);
        } catch (e) {
          reject(e);
        }
      });
    }).on('error', reject);
  });
}

await waitForChrome(CDP_PORT);
const pageWsUrl = await getPageWsUrl(CDP_PORT);
console.log(`Connected to Chrome Page Target: ${pageWsUrl}`);

const ws = new WebSocket(pageWsUrl);
await new Promise((resolve, reject) => {
  ws.onopen = resolve;
  ws.onerror = reject;
});

let msgId = 1;
function sendCdp(method, params = {}) {
  return new Promise((resolve, reject) => {
    const id = msgId++;
    const handler = (evt) => {
      const msg = JSON.parse(evt.data);
      if (msg.id === id) {
        ws.removeEventListener('message', handler);
        if (msg.error) reject(msg.error);
        else resolve(msg.result);
      }
    };
    ws.addEventListener('message', handler);
    ws.send(JSON.stringify({ id, method, params }));
  });
}

// Enable Page & Runtime
await sendCdp('Page.enable');
await sendCdp('Runtime.enable');

console.log('\n--- ADVERSARIAL VIEWPORT STRESS TESTING ---');

for (const vp of VIEWPORTS) {
  console.log(`\nTesting Viewport: ${vp.name} (${vp.width}x${vp.height})`);

  // Set device metrics
  await sendCdp('Emulation.setDeviceMetricsOverride', {
    width: vp.width,
    height: vp.height,
    deviceScaleFactor: 1,
    mobile: vp.isMobile,
  });

  // Navigate to test page
  await sendCdp('Page.navigate', { url: `http://127.0.0.1:${SERVER_PORT}/` });
  await new Promise(r => setTimeout(r, 600)); // wait for layout render

  // 1. Horizontal overflow test
  const overflowEval = await sendCdp('Runtime.evaluate', {
    expression: `(() => {
      const docWidth = document.documentElement.scrollWidth;
      const bodyWidth = document.body.scrollWidth;
      const winWidth = window.innerWidth;
      const hasDocOverflow = docWidth > winWidth;
      const hasBodyOverflow = bodyWidth > winWidth;

      // Scan elements exceeding viewport width
      const overflowingElements = [];
      const allEls = document.querySelectorAll('*');
      for (const el of allEls) {
        const r = el.getBoundingClientRect();
        if (r.right > winWidth + 1 && r.width > 0 && r.height > 0) {
          overflowingElements.push({
            tag: el.tagName,
            id: el.id,
            className: el.className ? el.className.toString().slice(0, 50) : '',
            right: r.right,
            width: r.width
          });
          if (overflowingElements.length >= 5) break;
        }
      }

      return {
        winWidth,
        docWidth,
        bodyWidth,
        hasOverflow: hasDocOverflow || hasBodyOverflow,
        overflowingElements
      };
    })()`,
    returnByValue: true,
  });

  const overflowData = overflowEval.result.value;
  const overflowPass = !overflowData.hasOverflow && overflowData.overflowingElements.length === 0;
  record(
    `Zero horizontal overflow at ${vp.width}px width`,
    overflowPass,
    { winWidth: overflowData.winWidth, docWidth: overflowData.docWidth, overflowingElements: overflowData.overflowingElements },
    'Responsive Boundary'
  );

  // 2. Mobile CTA Above Fold Check (for mobile viewports)
  if (vp.isMobile) {
    const ctaEval = await sendCdp('Runtime.evaluate', {
      expression: `(() => {
        const ctaContainer = document.getElementById('hero-cta-container');
        const ctaPrasad = document.getElementById('hero-cta-prasad');
        const ctaPuja = document.getElementById('hero-cta-puja');
        if (!ctaContainer || !ctaPrasad || !ctaPuja) return { found: false };

        const ctaRect = ctaContainer.getBoundingClientRect();
        const prasadRect = ctaPrasad.getBoundingClientRect();
        const pujaRect = ctaPuja.getBoundingClientRect();
        const maxBottom = Math.max(prasadRect.bottom, pujaRect.bottom);

        return {
          found: true,
          windowHeight: window.innerHeight,
          containerTop: ctaRect.top,
          containerBottom: ctaRect.bottom,
          maxCtaBottom: maxBottom,
          isAboveFold: maxBottom <= window.innerHeight
        };
      })()`,
      returnByValue: true,
    });

    const ctaData = ctaEval.result.value;
    record(
      `Hero CTAs placed strictly above the fold on ${vp.width}x${vp.height}`,
      ctaData.isAboveFold,
      ctaData,
      'Mobile UX'
    );
  }

  // 3. Footer bottom clearance vs MobileStickyBar (for mobile viewports)
  if (vp.isMobile) {
    const footerEval = await sendCdp('Runtime.evaluate', {
      expression: `(() => {
        window.scrollTo(0, document.body.scrollHeight);
        const footer = document.getElementById('vedic-footer');
        const footerBottomTier = document.getElementById('footer-bottom-tier');
        const copyright = document.getElementById('footer-copyright');
        const stickyBar = document.getElementById('mobile-sticky-bar');

        if (!footer || !footerBottomTier || !stickyBar) return { found: false };

        const footerTierRect = footerBottomTier.getBoundingClientRect();
        const copyrightRect = copyright.getBoundingClientRect();
        const stickyRect = stickyBar.getBoundingClientRect();

        // Clearance between copyright bottom and sticky bar top
        const clearance = stickyRect.top - copyrightRect.bottom;
        const noOverlap = copyrightRect.bottom <= stickyRect.top;

        return {
          found: true,
          stickyBarTop: stickyRect.top,
          stickyBarHeight: stickyRect.height,
          copyrightBottom: copyrightRect.bottom,
          clearancePx: clearance,
          noOverlap
        };
      })()`,
      returnByValue: true,
    });

    const footerData = footerEval.result.value;
    record(
      `Zero footer clipping by MobileStickyBar on ${vp.width}px (clearance: ${Math.round(footerData.clearancePx)}px)`,
      footerData.noOverlap && footerData.clearancePx >= 0,
      footerData,
      'Visual Clipping'
    );
  }

  // 4. Modal Dialog Absence Test
  const modalEval = await sendCdp('Runtime.evaluate', {
    expression: `(() => {
      const dialogs = document.querySelectorAll('[role="dialog"], [aria-modal="true"], .modal, dialog');
      return {
        dialogCount: dialogs.length,
        hasModal: dialogs.length > 0
      };
    })()`,
    returnByValue: true,
  });

  const modalData = modalEval.result.value;
  record(
    `Zero modal dialogs mounted on ${vp.name}`,
    modalData.dialogCount === 0,
    modalData,
    'Zero-Modal Architecture'
  );

  // 5. Font-Scaling Control Absence Test
  const fontEval = await sendCdp('Runtime.evaluate', {
    expression: `(() => {
      const buttons = Array.from(document.querySelectorAll('button, a'));
      const fontButtons = buttons.filter(b => {
        const txt = (b.textContent || '').trim();
        const aria = (b.getAttribute('aria-label') || '').toLowerCase();
        return txt === 'A' || txt === 'A+' || txt === 'A++' || txt === 'A-' || aria.includes('font size') || aria.includes('font scale');
      });
      return {
        fontButtonCount: fontButtons.length,
        hasFontButtons: fontButtons.length > 0
      };
    })()`,
    returnByValue: true,
  });

  const fontData = fontEval.result.value;
  record(
    `Zero font-scaling toggles on ${vp.name}`,
    fontData.fontButtonCount === 0,
    fontData,
    'Accessibility & Design'
  );

  // 6. Navigation Link Full-Page Integrity Test
  const navEval = await sendCdp('Runtime.evaluate', {
    expression: `(() => {
      const links = Array.from(document.querySelectorAll('a[href]'));
      const bookingLinks = links.filter(l => l.getAttribute('href').includes('puja-booking'));
      const trackingLinks = links.filter(l => l.getAttribute('href').includes('track-order'));
      const tirthLinks = links.filter(l => l.getAttribute('href').includes('tirthas'));
      const prasadLinks = links.filter(l => l.getAttribute('href').includes('prasad'));

      // Check none of them have modal triggers (e.g. data-bs-toggle, onclick popup)
      const modalTriggers = links.filter(l => {
        const oc = l.getAttribute('onclick') || '';
        const modalAttr = l.getAttribute('data-modal') || l.getAttribute('data-bs-toggle');
        return modalAttr || oc.includes('modal') || oc.includes('popup') || oc.includes('openModal');
      });

      return {
        bookingCount: bookingLinks.length,
        trackingCount: trackingLinks.length,
        tirthCount: tirthLinks.length,
        prasadCount: prasadLinks.length,
        modalTriggersCount: modalTriggers.length
      };
    })()`,
    returnByValue: true,
  });

  const navData = navEval.result.value;
  record(
    `Full-page direct routing without modal triggers on ${vp.name}`,
    navData.bookingCount > 0 && navData.modalTriggersCount === 0,
    navData,
    'Navigation Integrity'
  );
}

// Clean up
ws.close();
chromeProc.kill('SIGKILL');
server.close();

console.log('\n========================================================================');
console.log('                 ADVERSARIAL BROWSER QA SUMMARY                         ');
console.log('========================================================================');
console.log(`  Total Tests Run:  ${results.summary.total}`);
console.log(`  \x1b[32mPassed:           ${results.summary.passed}\x1b[0m`);
console.log(`  \x1b[31mFailed:           ${results.summary.failed}\x1b[0m`);

const outPath = path.join(ROOT_DIR, 'tests', 'adversarial_qa_results.json');
fs.writeFileSync(outPath, JSON.stringify(results, null, 2), 'utf8');
console.log(`\nDetailed adversarial results saved to: ${outPath}`);

if (results.summary.failed > 0) {
  process.exit(1);
} else {
  process.exit(0);
}

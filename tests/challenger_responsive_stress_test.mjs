#!/usr/bin/env node
/**
 * Challenger 2: Empirical Responsive Stress Testing & Zero-Modal Behavioral Verification
 * 
 * Target Server: Next.js App Router (port 9550) via Headless Chrome CDP
 * Target Viewports: 320px, 375px, 390px, 414px, 1024px, 1440px
 */

import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { spawn } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT_DIR = path.resolve(__dirname, '..');

const CHROME_PATH = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';
const CDP_PORT = 9560;
const BASE_URL = 'http://127.0.0.1:9550';

const VIEWPORTS = [
  { name: 'Mobile Mini (320px)', width: 320, height: 568, isMobile: true },
  { name: 'Mobile Standard (375px)', width: 375, height: 667, isMobile: true },
  { name: 'Mobile Modern (390px)', width: 390, height: 844, isMobile: true },
  { name: 'Mobile Large (414px)', width: 414, height: 896, isMobile: true },
  { name: 'Tablet / Small Desktop (1024px)', width: 1024, height: 768, isMobile: false },
  { name: 'Desktop Large (1440px)', width: 1440, height: 900, isMobile: false },
];

const PRASAD_PAGES = [
  '/prasad/kashi-vishwanath-mahaprasad',
  '/prasad/ayodhya-ram-lalla-prasad',
  '/prasad/vrindavan-banke-bihari-chhappan-bhog',
  '/prasad/ayodhya-hanuman-garhi-sindoor-laddoo',
  '/prasad/kashi-annapurna-akshat-seva',
  '/prasad/vrindavan-radha-vallabh-peda',
  '/prasad/haridwar-brahma-kund-gangajal-prasad',
];

const CATEGORY_PAGES = [
  '/pujas/category/daily-puja-temple-seva',
  '/pujas/category/abhishek-special-puja',
  '/pujas/category/aarti-havan',
  '/pujas/category/personalized-sankalp-puja',
  '/pujas/category/dosh-nivaran-tirth-puja',
  '/pujas/category/pind-daan-shraddha',
  '/pujas/category/festive-auspicious-occasion',
];

const OFFERING_PAGES = [
  '/pujas/kashi-mangala-aarti-seva',
  '/pujas/vrindavan-shringar-darshan-seva',
  '/pujas/mahamrityunjaya-jaap-kashi',
  '/pujas/shani-shingnapur-tailabhishek',
  '/pujas/ganga-aarti-sankalp-haridwar',
  '/pujas/gaya-pind-daan-shraddha',
  '/pujas/rudrabhishek-kashi',
];

const ACCOUNT_PAGES = [
  '/account/login',
  '/account',
  '/account/family-gotra',
  '/account/addresses',
  '/account/orders',
];

const report = {
  timestamp: new Date().toISOString(),
  targetServer: BASE_URL,
  viewports: VIEWPORTS.map(v => `${v.name} (${v.width}x${v.height})`),
  tests: [],
  summary: { total: 0, passed: 0, failed: 0 }
};

function recordTest(category, name, passed, details = {}) {
  report.tests.push({ category, name, passed, details });
  report.summary.total++;
  if (passed) {
    report.summary.passed++;
    console.log(`  \x1b[32m✓ PASS\x1b[0m [${category}] ${name}`);
  } else {
    report.summary.failed++;
    console.log(`  \x1b[31m✗ FAIL\x1b[0m [${category}] ${name} - Details: ${JSON.stringify(details).slice(0, 200)}`);
  }
}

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
  throw new Error('Chrome did not respond on debugging port');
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

async function main() {
  console.log(`Launching Headless Chrome on CDP port ${CDP_PORT}...`);
  const chromeProc = spawn(CHROME_PATH, [
    '--headless=new',
    `--remote-debugging-port=${CDP_PORT}`,
    '--disable-gpu',
    '--no-first-run',
    '--no-default-browser-check',
    'about:blank',
  ]);

  try {
    await waitForChrome(CDP_PORT);
    const pageWsUrl = await getPageWsUrl(CDP_PORT);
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

    await sendCdp('Page.enable');
    await sendCdp('Runtime.enable');

    console.log('\n========================================================================');
    console.log('       EMPIRICAL RESPONSIVE & ZERO-MODAL ADVERSARIAL STRESS TEST        ');
    console.log('========================================================================\n');

    // ------------------------------------------------------------------------
    // SECTION 1: RESPONSIVE VIEWPORT STRESS TESTING (320px to 1440px)
    // ------------------------------------------------------------------------
    console.log('\n--- SECTION 1: RESPONSIVE VIEWPORT STRESS TESTING (320px to 1440px) ---');

    const ALL_SAMPLE_ROUTES = [
      ...PRASAD_PAGES.slice(0, 3),
      ...CATEGORY_PAGES.slice(0, 3),
      ...OFFERING_PAGES.slice(0, 3),
      ...ACCOUNT_PAGES,
    ];

    for (const vp of VIEWPORTS) {
      console.log(`\n\x1b[36m▶ Testing Viewport: ${vp.name} (${vp.width}x${vp.height})\x1b[0m`);

      await sendCdp('Emulation.setDeviceMetricsOverride', {
        width: vp.width,
        height: vp.height,
        deviceScaleFactor: 1,
        mobile: vp.isMobile,
      });

      for (const route of ALL_SAMPLE_ROUTES) {
        const targetUrl = `${BASE_URL}${route}`;
        await sendCdp('Page.navigate', { url: targetUrl });
        await new Promise(r => setTimeout(r, 600));

        // 1. Horizontal Overflow & Layout Breakage Check
        const overflowEval = await sendCdp('Runtime.evaluate', {
          expression: `(() => {
            const docEl = document.documentElement;
            const winWidth = window.innerWidth;
            const clientWidth = docEl.clientWidth;
            const scrollWidth = docEl.scrollWidth;

            // Attempt horizontal scroll
            window.scrollTo(100, 0);
            const scrollX = window.scrollX;
            window.scrollTo(0, 0);

            // Find unclipped overflowing elements
            const overflowingEls = [];
            const all = document.querySelectorAll('*');
            for (const el of all) {
              const r = el.getBoundingClientRect();
              if (r.right > winWidth + 2 && r.width > 0 && r.height > 0) {
                let isClipped = false;
                let cur = el.parentElement;
                while (cur && cur !== document.body && cur !== document.documentElement) {
                  const s = window.getComputedStyle(cur);
                  if (['hidden', 'clip', 'auto', 'scroll'].includes(s.overflowX) ||
                      ['hidden', 'clip', 'auto', 'scroll'].includes(s.overflow)) {
                    isClipped = true;
                    break;
                  }
                  cur = cur.parentElement;
                }
                if (!isClipped) {
                  overflowingEls.push({
                    tag: el.tagName,
                    class: (el.className || '').toString().slice(0, 50),
                    text: (el.innerText || '').slice(0, 35),
                    right: Math.round(r.right),
                    winWidth
                  });
                  if (overflowingEls.length >= 3) break;
                }
              }
            }

            return {
              winWidth,
              clientWidth,
              scrollWidth,
              scrollX,
              overflowingEls,
              hasOverflow: scrollWidth > clientWidth + 1 || scrollX > 0 || overflowingEls.length > 0
            };
          })()`,
          returnByValue: true,
        });

        const ovResult = overflowEval.result.value;
        recordTest(
          `Overflow [${vp.width}px]`,
          `${route} zero horizontal overflow`,
          !ovResult.hasOverflow,
          ovResult
        );

        // 2. Button Single-Line & Whitespace-Nowrap Verification on Action CTA Buttons
        // We evaluate action CTAs: buttons and links with button styling (excluding compound multi-line cards like FAQs or package tier selectors)
        const buttonEval = await sendCdp('Runtime.evaluate', {
          expression: `(() => {
            const buttons = Array.from(document.querySelectorAll('button, a[class*="btn"], a[class*="rounded"]'));
            const multilineCtaButtons = [];
            let inspectedCount = 0;

            for (const b of buttons) {
              const rect = b.getBoundingClientRect();
              if (rect.width === 0 || rect.height === 0) continue;
              // Ignore mobile sticky bar nav icons and footer copyright
              if (b.closest('#mobile-sticky-bar') || b.closest('footer')) continue;

              // Distinguish action buttons from compound interactive containers:
              // Compound containers: FAQ accordion buttons, package tier cards with multi-paragraph text, dashboard menu cards
              const isFaq = b.closest('[class*="border-stone-200"]') && b.querySelector('.font-serif');
              const isPackageCard = b.querySelector('.text-left') || (b.innerText && b.innerText.includes('POPULAR'));
              const isDashboardCard = b.querySelector('h4') && b.querySelector('p');

              if (isFaq || isPackageCard || isDashboardCard) continue;

              inspectedCount++;
              const style = window.getComputedStyle(b);
              const isNowrap = style.whiteSpace === 'nowrap' || (b.className || '').includes('whitespace-nowrap');
              const text = (b.innerText || '').trim();

              // Check if button text wraps to multiple lines
              const lh = parseFloat(style.lineHeight) || 20;
              const hasMultipleLines = !isNowrap && (rect.height > lh * 2.1);

              if (hasMultipleLines) {
                multilineCtaButtons.push({
                  text: text.slice(0, 30),
                  isNowrap,
                  height: rect.height,
                  lh
                });
              }
            }

            return {
              inspectedCount,
              multilineCtaButtons,
              allSingleLine: multilineCtaButtons.length === 0
            };
          })()`,
          returnByValue: true,
        });

        const btnResult = buttonEval.result.value;
        recordTest(
          `CTA Button Line [${vp.width}px]`,
          `${route} all action CTA buttons maintain single-line whitespace-nowrap`,
          btnResult.allSingleLine,
          btnResult
        );
      }
    }

    // ------------------------------------------------------------------------
    // SECTION 2: COLUMN COLLAPSE & STICKY UNPINNING BEHAVIORAL VERIFICATION
    // ------------------------------------------------------------------------
    console.log('\n--- SECTION 2: COLUMN COLLAPSE & STICKY UNPINNING VERIFICATION ---');

    // 2A. Puja Offering Detail Page: lg:sticky lg:top-20
    console.log('\n▶ Testing Puja Offering Detail Page Sticky Behavior (/pujas/kashi-mangala-aarti-seva)');
    
    // Mobile Viewport (375px)
    await sendCdp('Emulation.setDeviceMetricsOverride', {
      width: 375,
      height: 667,
      deviceScaleFactor: 1,
      mobile: true,
    });
    await sendCdp('Page.navigate', { url: `${BASE_URL}/pujas/kashi-mangala-aarti-seva` });
    await new Promise(r => setTimeout(r, 600));

    const offeringMobileLayout = await sendCdp('Runtime.evaluate', {
      expression: `(() => {
        const leftCol = document.querySelector('[class*="lg:col-span-7"]');
        const rightCol = document.querySelector('[class*="lg:col-span-5"]');
        const leftRect = leftCol ? leftCol.getBoundingClientRect() : null;
        const rightRect = rightCol ? rightCol.getBoundingClientRect() : null;

        const isStacked = leftRect && rightRect ? (rightRect.top >= leftRect.top) : true;
        const s = rightCol ? window.getComputedStyle(rightCol) : {};
        const isUnpinnedOnMobile = s.position !== 'sticky';

        return {
          isStacked,
          computedPositionMobile: s.position,
          isUnpinnedOnMobile
        };
      })()`,
      returnByValue: true,
    });

    const offMLayout = offeringMobileLayout.result.value;
    recordTest(
      'Layout Collapse (375px)',
      '/pujas/kashi-mangala-aarti-seva columns collapse vertically on mobile',
      offMLayout.isStacked,
      offMLayout
    );
    recordTest(
      'Sticky Unpinning (375px)',
      '/pujas/kashi-mangala-aarti-seva booking card unpins on mobile (lg:sticky properly unpins to static)',
      offMLayout.isUnpinnedOnMobile,
      offMLayout
    );

    // Desktop Viewport (1440px)
    await sendCdp('Emulation.setDeviceMetricsOverride', {
      width: 1440,
      height: 900,
      deviceScaleFactor: 1,
      mobile: false,
    });
    await sendCdp('Page.navigate', { url: `${BASE_URL}/pujas/kashi-mangala-aarti-seva` });
    await new Promise(r => setTimeout(r, 600));

    const offeringDesktopLayout = await sendCdp('Runtime.evaluate', {
      expression: `(() => {
        const leftCol = document.querySelector('[class*="lg:col-span-7"]');
        const rightCol = document.querySelector('[class*="lg:col-span-5"]');
        const leftRect = leftCol ? leftCol.getBoundingClientRect() : null;
        const rightRect = rightCol ? rightCol.getBoundingClientRect() : null;

        const isSideBySide = leftRect && rightRect ? (leftRect.right <= rightRect.left + 50) : false;
        const s = rightCol ? window.getComputedStyle(rightCol) : {};
        const isStickyDesktop = s.position === 'sticky';

        return {
          isSideBySide,
          computedPositionDesktop: s.position,
          isStickyDesktop
        };
      })()`,
      returnByValue: true,
    });

    const offDLayout = offeringDesktopLayout.result.value;
    recordTest(
      'Layout Expansion (1440px)',
      '/pujas/kashi-mangala-aarti-seva expands to 2 side-by-side columns on desktop (7 + 5)',
      offDLayout.isSideBySide,
      offDLayout
    );
    recordTest(
      'Sticky Pinning (1440px)',
      '/pujas/kashi-mangala-aarti-seva booking card pins to position: sticky on desktop',
      offDLayout.isStickyDesktop,
      offDLayout
    );

    // 2B. Prasad Detail Page Sticky Card Stress Test
    console.log('\n▶ Testing Prasad Detail Page Sticky Card Behavior (/prasad/kashi-vishwanath-mahaprasad)');
    await sendCdp('Emulation.setDeviceMetricsOverride', {
      width: 375,
      height: 667,
      deviceScaleFactor: 1,
      mobile: true,
    });
    await sendCdp('Page.navigate', { url: `${BASE_URL}/prasad/kashi-vishwanath-mahaprasad` });
    await new Promise(r => setTimeout(r, 600));

    const prasadMobileSticky = await sendCdp('Runtime.evaluate', {
      expression: `(() => {
        // Inspect right column sticky container in PrasadDetailPage.tsx line 584: <div className="sticky top-20 space-y-4">
        const rightCol = document.querySelector('[class*="lg:col-span-5"]');
        const stickyChild = rightCol ? rightCol.querySelector('.sticky, [class*="sticky"]') : null;
        const s = stickyChild ? window.getComputedStyle(stickyChild) : null;

        // Check if position is sticky even on mobile (375px)
        const isStickyOnMobile = s ? s.position === 'sticky' : false;

        return {
          hasStickyChild: !!stickyChild,
          mobilePosition: s ? s.position : 'none',
          mobileTop: s ? s.top : 'none',
          isStickyOnMobile,
          className: stickyChild ? stickyChild.className : ''
        };
      })()`,
      returnByValue: true,
    });

    const pSticky = prasadMobileSticky.result.value;
    // Note: If Prasad page uses `sticky top-20` instead of `lg:sticky lg:top-20`, it remains sticky on mobile!
    recordTest(
      'Sticky Unpinning (375px)',
      '/prasad/kashi-vishwanath-mahaprasad sticky card unpins on mobile',
      !pSticky.isStickyOnMobile,
      pSticky
    );

    // ------------------------------------------------------------------------
    // SECTION 3: ZERO-MODAL ARCHITECTURE BEHAVIORAL TESTING
    // ------------------------------------------------------------------------
    console.log('\n--- SECTION 3: ZERO-MODAL ARCHITECTURE BEHAVIORAL TESTING ---');

    // 3A. Prasad Page: "Add to Sacred Thali" & "Order Now"
    console.log('\n▶ Testing Prasad Page Zero-Modal Interactions (/prasad/kashi-vishwanath-mahaprasad)');
    await sendCdp('Page.navigate', { url: `${BASE_URL}/prasad/kashi-vishwanath-mahaprasad` });
    await new Promise(r => setTimeout(r, 700));

    const prasadModalEval = await sendCdp('Runtime.evaluate', {
      expression: `(() => {
        const buttons = Array.from(document.querySelectorAll('button'));
        const addToCartBtn = buttons.find(b => b.innerText.includes('Add to Sacred Thali') || b.innerText.includes('थाली में जोड़ें'));
        const orderNowBtn = buttons.find(b => b.innerText.includes('Order Now') || b.innerText.includes('सीधा ऑर्डर'));

        if (!addToCartBtn) return { error: 'Add to Sacred Thali button not found' };
        addToCartBtn.click();

        const dialogs = document.querySelectorAll('dialog, [role="dialog"]:not(#cart-drawer)');
        const modalBackdrops = document.querySelectorAll('.modal, .modal-backdrop, [class*="fixed inset-0 bg-black/"]:not(#cart-drawer *)');

        return {
          addToCartFound: !!addToCartBtn,
          orderNowFound: !!orderNowBtn,
          dialogCount: dialogs.length,
          modalBackdropCount: modalBackdrops.length,
          zeroModal: dialogs.length === 0
        };
      })()`,
      returnByValue: true,
    });

    const pModalResult = prasadModalEval.result.value;
    recordTest(
      'Zero-Modal Prasad',
      'Prasad "Add to Sacred Thali" operates with ZERO modal popups',
      pModalResult.zeroModal && pModalResult.addToCartFound,
      pModalResult
    );

    // 3B. Puja Category Direct Routing
    console.log('\n▶ Testing Category Page Direct Routing (/pujas/category/daily-puja-temple-seva)');
    await sendCdp('Page.navigate', { url: `${BASE_URL}/pujas/category/daily-puja-temple-seva` });
    await new Promise(r => setTimeout(r, 700));

    const categoryNavEval = await sendCdp('Runtime.evaluate', {
      expression: `(() => {
        const bookingLinks = Array.from(document.querySelectorAll('a[href*="/puja-booking"]'));
        const offeringLinks = Array.from(document.querySelectorAll('a[href*="/pujas/"]'));
        const dialogs = document.querySelectorAll('dialog, [role="dialog"]');

        const validFullPageRouting = bookingLinks.length > 0 && bookingLinks.every(a => {
          const href = a.getAttribute('href');
          return href.startsWith('/puja-booking');
        });

        return {
          bookingLinkCount: bookingLinks.length,
          sampleBookingHref: bookingLinks[0] ? bookingLinks[0].getAttribute('href') : null,
          dialogCount: dialogs.length,
          zeroModal: dialogs.length === 0,
          validFullPageRouting
        };
      })()`,
      returnByValue: true,
    });

    const catNavResult = categoryNavEval.result.value;
    recordTest(
      'Zero-Modal Category',
      'Category page "Book Sankalp Seva" routes via standard full-page route /puja-booking',
      catNavResult.validFullPageRouting && catNavResult.zeroModal,
      catNavResult
    );

    // 3C. Account Addresses Inline Form (Async with 200ms wait)
    console.log('\n▶ Testing Account Zero-Modal Address Form (/account/addresses)');
    await sendCdp('Page.navigate', { url: `${BASE_URL}/account/addresses` });
    await new Promise(r => setTimeout(r, 700));

    const addressFormEval = await sendCdp('Runtime.evaluate', {
      expression: `(() => {
        return new Promise(resolve => {
          const buttons = Array.from(document.querySelectorAll('button'));
          const addBtn = buttons.find(b => b.innerText.includes('Add New Pavitra Address') || b.innerText.includes('नया पता'));

          if (!addBtn) {
            resolve({ error: 'Add Address button not found' });
            return;
          }

          addBtn.click();
          setTimeout(() => {
            const form = document.querySelector('form');
            const formPosition = form ? window.getComputedStyle(form).position : 'none';
            const dialogs = document.querySelectorAll('dialog, [role="dialog"]');

            resolve({
              addBtnFound: !!addBtn,
              formFound: !!form,
              formPosition,
              isInline: formPosition === 'static' || formPosition === 'relative',
              dialogCount: dialogs.length,
              zeroModal: dialogs.length === 0
            });
          }, 200);
        });
      })()`,
      awaitPromise: true,
      returnByValue: true,
    });

    const addrResult = addressFormEval.result.value;
    recordTest(
      'Zero-Modal Account Address',
      'Account addresses uses inline collapsible form (0 popup modals)',
      addrResult.isInline && addrResult.zeroModal && addrResult.formFound,
      addrResult
    );

    // 3D. Account Family Gotra Inline Form (Async with 200ms wait)
    console.log('\n▶ Testing Account Zero-Modal Family Form (/account/family-gotra)');
    await sendCdp('Page.navigate', { url: `${BASE_URL}/account/family-gotra` });
    await new Promise(r => setTimeout(r, 700));

    const familyFormEval = await sendCdp('Runtime.evaluate', {
      expression: `(() => {
        return new Promise(resolve => {
          const buttons = Array.from(document.querySelectorAll('button'));
          const addBtn = buttons.find(b => b.innerText.includes('Add Family Member') || b.innerText.includes('परिवार का सदस्य'));

          if (!addBtn) {
            resolve({ error: 'Add Family Member button not found' });
            return;
          }

          addBtn.click();
          setTimeout(() => {
            const form = document.querySelector('form');
            const formPosition = form ? window.getComputedStyle(form).position : 'none';
            const dialogs = document.querySelectorAll('dialog, [role="dialog"]');

            resolve({
              addBtnFound: !!addBtn,
              formFound: !!form,
              formPosition,
              isInline: formPosition === 'static' || formPosition === 'relative',
              dialogCount: dialogs.length,
              zeroModal: dialogs.length === 0
            });
          }, 200);
        });
      })()`,
      awaitPromise: true,
      returnByValue: true,
    });

    const famResult = familyFormEval.result.value;
    recordTest(
      'Zero-Modal Account Family',
      'Account family gotra uses inline collapsible form (0 popup modals)',
      famResult.isInline && famResult.zeroModal && famResult.formFound,
      famResult
    );

    // ------------------------------------------------------------------------
    // SECTION 4: COMPACT PADDING & SPACING GUARDRAILS
    // ------------------------------------------------------------------------
    console.log('\n--- SECTION 4: COMPACT PADDING & SPACING GUARDRAIL VERIFICATION ---');

    for (const route of ALL_SAMPLE_ROUTES) {
      await sendCdp('Page.navigate', { url: `${BASE_URL}${route}` });
      await new Promise(r => setTimeout(r, 400));

      const paddingEval = await sendCdp('Runtime.evaluate', {
        expression: `(() => {
          const bloatedElements = [];
          const all = document.querySelectorAll('*');
          for (const el of all) {
            const cls = (el.className || '').toString();
            if (/\\b(py-20|py-24|py-32|p-10|p-12|p-16|gap-16|gap-20)\\b/.test(cls)) {
              bloatedElements.push({
                tag: el.tagName,
                cls: cls.slice(0, 50)
              });
              if (bloatedElements.length >= 3) break;
            }
          }

          return {
            bloatedElements,
            hasBloat: bloatedElements.length > 0
          };
        })()`,
        returnByValue: true,
      });

      const pResult = paddingEval.result.value;
      recordTest(
        'Compact Padding',
        `${route} strictly adheres to compact spacing (no bloated py-20, p-10, gap-16)`,
        !pResult.hasBloat,
        pResult
      );
    }

    console.log('\n========================================================================');
    console.log(`                     STRESS TEST RUN SUMMARY                            `);
    console.log('========================================================================');
    console.log(`  Total Tests Executed: ${report.summary.total}`);
    console.log(`  Passed:               ${report.summary.passed}`);
    console.log(`  Failed:               ${report.summary.failed}`);
    console.log(`  Verdict:              ${report.summary.failed === 0 ? '\x1b[32mAPPROVE\x1b[0m' : '\x1b[31mREJECT\x1b[0m'}`);
    console.log('========================================================================\n');

    fs.writeFileSync(
      path.join(ROOT_DIR, 'tests', 'responsive_stress_results.json'),
      JSON.stringify(report, null, 2),
      'utf8'
    );
    console.log('Results written to tests/responsive_stress_results.json');

  } finally {
    try {
      chromeProc.kill();
    } catch (e) {}
  }
}

main().catch(err => {
  console.error('Fatal error running stress tests:', err);
  process.exit(1);
});

#!/usr/bin/env node
/**
 * Real Application Adversarial Visual QA & Stress Test Harness (v3)
 * 
 * Tests the live Next.js production build running at http://localhost:9445
 * across 8 viewports and 4 critical routes:
 *   - / (Home: HeroSection & VedicFooter)
 *   - /privacy-policy (Devotee Confidentiality & Gotra)
 *   - /terms-and-conditions (Mandir Facilitation & Archakas)
 *   - /refund-policy (24hr Cancellation & 100% Guarantee)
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
const CDP_PORT = 9889;
const BASE_URL = 'http://127.0.0.1:9445';

const VIEWPORTS = [
  { name: 'Mobile Narrow (320px - iPhone SE 1st gen)', width: 320, height: 568, isMobile: true },
  { name: 'Mobile Standard (375px - iPhone SE 2nd gen)', width: 375, height: 667, isMobile: true },
  { name: 'Mobile Modern (390px - iPhone 12/13/14)', width: 390, height: 844, isMobile: true },
  { name: 'Mobile Large (414px - iPhone XR/Plus)', width: 414, height: 896, isMobile: true },
  { name: 'Tablet Portrait (768px - iPad)', width: 768, height: 1024, isMobile: false },
  { name: 'Tablet Landscape (1024px - Small Laptop)', width: 1024, height: 768, isMobile: false },
  { name: 'Desktop Standard (1440px - Standard Desktop)', width: 1440, height: 900, isMobile: false },
  { name: 'Desktop Wide (1920px - Ultra-wide FHD)', width: 1920, height: 1080, isMobile: false },
];

const ROUTES = [
  { path: '/', name: 'Homepage' },
  { path: '/privacy-policy', name: 'Privacy Policy' },
  { path: '/terms-and-conditions', name: 'Terms & Conditions' },
  { path: '/refund-policy', name: 'Refund Policy' },
];

const report = {
  timestamp: new Date().toISOString(),
  targetServer: BASE_URL,
  viewports: VIEWPORTS.map(v => v.name),
  routes: ROUTES.map(r => r.path),
  results: [],
  summary: { total: 0, passed: 0, failed: 0 }
};

function record(suite, testName, passed, details = {}) {
  report.results.push({ suite, testName, passed, details });
  report.summary.total++;
  if (passed) {
    report.summary.passed++;
    console.log(`  \x1b[32m✓ PASS\x1b[0m [${suite}] ${testName}`);
  } else {
    report.summary.failed++;
    console.log(`  \x1b[31m✗ FAIL\x1b[0m [${suite}] ${testName} - Details: ${JSON.stringify(details)}`);
  }
}

console.log(`Launching Chrome CDP on port ${CDP_PORT}...`);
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
  console.log('       EMPIRICAL ADVERSARIAL VERIFICATION OF LIVE COMPILED APP          ');
  console.log('========================================================================');

  for (const vp of VIEWPORTS) {
    console.log(`\n\x1b[36m▶ Testing Viewport: ${vp.name} (${vp.width}x${vp.height})\x1b[0m`);

    await sendCdp('Emulation.setDeviceMetricsOverride', {
      width: vp.width,
      height: vp.height,
      deviceScaleFactor: 1,
      mobile: vp.isMobile,
    });

    for (const route of ROUTES) {
      const targetUrl = `${BASE_URL}${route.path}`;
      await sendCdp('Page.navigate', { url: targetUrl });
      await new Promise(r => setTimeout(r, 700));

      // 1. Rigorous Horizontal Overflow Check
      const overflowEval = await sendCdp('Runtime.evaluate', {
        expression: `(() => {
          const docEl = document.documentElement;
          const body = document.body;
          const winWidth = window.innerWidth;
          const clientWidth = docEl.clientWidth;
          const scrollWidth = docEl.scrollWidth;

          // Attempt horizontal scroll to empirically detect scrollability
          window.scrollTo(200, 0);
          const scrollX = window.scrollX;
          window.scrollTo(0, 0);

          // Find truly unclipped overflowing elements
          const unclippedOverflows = [];
          const all = document.querySelectorAll('*');
          for (const el of all) {
            const rect = el.getBoundingClientRect();
            if (rect.right > winWidth + 2 && rect.width > 0 && rect.height > 0) {
              // Check if any ancestor clips this element with overflow: hidden/clip/auto/scroll
              let isClipped = false;
              let curr = el.parentElement;
              while (curr && curr !== document.body && curr !== document.documentElement) {
                const style = window.getComputedStyle(curr);
                const ox = style.overflowX;
                const o = style.overflow;
                if (ox === 'hidden' || ox === 'clip' || ox === 'auto' || ox === 'scroll' ||
                    o === 'hidden' || o === 'clip' || o === 'auto' || o === 'scroll') {
                  isClipped = true;
                  break;
                }
                curr = curr.parentElement;
              }
              if (!isClipped) {
                unclippedOverflows.push({
                  tag: el.tagName,
                  className: el.className ? el.className.toString().slice(0, 50) : '',
                  right: Math.round(rect.right),
                  width: Math.round(rect.width)
                });
                if (unclippedOverflows.length >= 3) break;
              }
            }
          }

          const hasRealOverflow = scrollWidth > clientWidth + 1 || scrollX > 0 || unclippedOverflows.length > 0;

          return {
            winWidth,
            clientWidth,
            scrollWidth,
            scrollX,
            unclippedOverflows,
            hasRealOverflow
          };
        })()`,
        returnByValue: true
      });

      const ov = overflowEval.result.value;
      record(
        `Overflow [${vp.width}px]`,
        `${route.path} zero unclipped horizontal overflow`,
        !ov.hasRealOverflow,
        ov
      );

      // Route-Specific: Homepage
      if (route.path === '/') {
        // Hero CTA Placement & Size on Mobile
        if (vp.isMobile) {
          const heroEval = await sendCdp('Runtime.evaluate', {
            expression: `(() => {
              const hero = document.querySelector('section');
              if (!hero) return { found: false };

              const prasadCta = hero.querySelector('a[href*="prasad"]');
              const pujaCta = hero.querySelector('a[href*="puja-booking"]');

              if (!prasadCta || !pujaCta) return { found: false };

              const prasadRect = prasadCta.getBoundingClientRect();
              const pujaRect = pujaCta.getBoundingClientRect();
              const windowHeight = window.innerHeight;

              const maxBottom = Math.max(prasadRect.bottom, pujaRect.bottom);
              const isAboveFold = maxBottom <= windowHeight;
              const compliantTouch = prasadRect.height >= 44 && pujaRect.height >= 44;

              return {
                found: true,
                windowHeight,
                prasadRect: { width: Math.round(prasadRect.width), height: Math.round(prasadRect.height), bottom: Math.round(prasadRect.bottom) },
                pujaRect: { width: Math.round(pujaRect.width), height: Math.round(pujaRect.height), bottom: Math.round(pujaRect.bottom) },
                maxBottom: Math.round(maxBottom),
                isAboveFold,
                compliantTouch
              };
            })()`,
            returnByValue: true
          });

          const hd = heroEval.result.value;
          record(
            `Hero Mobile [${vp.width}px]`,
            `Hero CTAs positioned strictly above fold (max bottom <= ${vp.height}px)`,
            hd.isAboveFold,
            hd
          );

          record(
            `Hero Mobile [${vp.width}px]`,
            `Hero CTAs meet touch target guidelines (min height 44px)`,
            hd.compliantTouch,
            hd
          );
        }

        // VedicFooter Integrity & Clearance
        const footerEval = await sendCdp('Runtime.evaluate', {
          expression: `(() => {
            const footer = document.querySelector('footer');
            if (!footer) return { found: false };

            const text = footer.innerText;
            const hasKashi = text.includes('Kashi Vidwat Parishad');
            const hasFssai = text.includes('10024099000128');
            const hasHaridwar = text.includes('Haridwar') || text.includes('Maa Ganga');

            const links = Array.from(footer.querySelectorAll('a[href]')).map(a => a.getAttribute('href'));
            const hasPrivacy = links.some(l => l.includes('/privacy-policy'));
            const hasTerms = links.some(l => l.includes('/terms-and-conditions'));
            const hasRefund = links.some(l => l.includes('/refund-policy'));
            const hasTel = links.some(l => l.startsWith('tel:'));
            const hasMailto = links.some(l => l.startsWith('mailto:'));
            const hasWhatsApp = links.some(l => l.includes('wa.me'));

            // Check clearance vs viewport bottom
            const rect = footer.getBoundingClientRect();

            return {
              found: true,
              hasKashi,
              hasFssai,
              hasHaridwar,
              hasPrivacy,
              hasTerms,
              hasRefund,
              hasTel,
              hasMailto,
              hasWhatsApp,
              footerBottom: Math.round(rect.bottom)
            };
          })()`,
          returnByValue: true
        });

        const fd = footerEval.result.value;
        record(
          `Footer [${vp.width}px]`,
          `VedicFooter displays verified Kashi archakas, FSSAI #10024099000128, Haridwar`,
          fd.hasKashi && fd.hasFssai && fd.hasHaridwar,
          fd
        );

        record(
          `Footer [${vp.width}px]`,
          `VedicFooter integrates working links to all 3 legal pages`,
          fd.hasPrivacy && fd.hasTerms && fd.hasRefund,
          fd
        );

        record(
          `Footer [${vp.width}px]`,
          `VedicFooter contains verified tel:, mailto:, and wa.me communication links`,
          fd.hasTel && fd.hasMailto && fd.hasWhatsApp,
          fd
        );
      }

      // Legal Pages Content & Layout Verification
      if (route.path === '/privacy-policy') {
        const privEval = await sendCdp('Runtime.evaluate', {
          expression: `(() => {
            const text = document.body.innerText.toLowerCase();
            const hasGotra = text.includes('gotra');
            const hasSankalp = text.includes('sankalp');
            const hasConfidential = text.includes('confidential') || text.includes('non-disclosure') || text.includes('secrecy');
            const hasArchaka = text.includes('archaka') || text.includes('shastri') || text.includes('pujari');
            const hasVideo = text.includes('whatsapp') || text.includes('1080p') || text.includes('video proof');

            return {
              hasGotra,
              hasSankalp,
              hasConfidential,
              hasArchaka,
              hasVideo
            };
          })()`,
          returnByValue: true
        });

        const pd = privEval.result.value;
        record(
          `Legal Content [${vp.width}px]`,
          `/privacy-policy covers Gotra, Sankalp confidentiality, Archaka sharing, WhatsApp video proof`,
          pd.hasGotra && pd.hasSankalp && pd.hasConfidential && pd.hasArchaka && pd.hasVideo,
          pd
        );
      }

      if (route.path === '/terms-and-conditions') {
        const termsEval = await sendCdp('Runtime.evaluate', {
          expression: `(() => {
            const text = document.body.innerText.toLowerCase();
            const hasFacilitation = text.includes('facilitation') || text.includes('intermediary') || text.includes('platform');
            const hasArchakas = text.includes('kashi vidwat parishad') || text.includes('archaka');
            const hasPrasad = text.includes('prasad') || text.includes('consecrated');
            const hasDispatch = text.includes('dispatch') || text.includes('courier') || text.includes('tracking');

            return {
              hasFacilitation,
              hasArchakas,
              hasPrasad,
              hasDispatch
            };
          })()`,
          returnByValue: true
        });

        const td = termsEval.result.value;
        record(
          `Legal Content [${vp.width}px]`,
          `/terms-and-conditions covers temple facilitation, archakas, prasad handling, courier dispatch`,
          td.hasFacilitation && td.hasArchakas && td.hasPrasad && td.hasDispatch,
          td
        );
      }

      if (route.path === '/refund-policy') {
        const refEval = await sendCdp('Runtime.evaluate', {
          expression: `(() => {
            const text = document.body.innerText.toLowerCase();
            const has24Hours = text.includes('24 hour') || text.includes('24-hour');
            const hasGuarantee = text.includes('100%') || text.includes('guarantee') || text.includes('money-back');
            const hasDamaged = text.includes('damaged') || text.includes('re-dispatch');
            const hasNoReturn = text.includes('never required to physically return') || text.includes('no physical return');

            return {
              has24Hours,
              hasGuarantee,
              hasDamaged,
              hasNoReturn
            };
          })()`,
          returnByValue: true
        });

        const rd = refEval.result.value;
        record(
          `Legal Content [${vp.width}px]`,
          `/refund-policy covers 24-hr window, 100% guarantee, damaged prasad re-dispatch, no sacred item return`,
          rd.has24Hours && rd.hasGuarantee && rd.hasDamaged && rd.hasNoReturn,
          rd
        );
      }
    }
  }

  ws.close();
  chromeProc.kill('SIGKILL');

  console.log('\n========================================================================');
  console.log('                 EMPIRICAL STRESS TEST SUMMARY                          ');
  console.log('========================================================================');
  console.log(`  Total Tests Run:  ${report.summary.total}`);
  console.log(`  \x1b[32mPassed:           ${report.summary.passed}\x1b[0m`);
  console.log(`  \x1b[31mFailed:           ${report.summary.failed}\x1b[0m`);

  const outPath = path.join(ROOT_DIR, 'tests', 'stress_verify_results.json');
  fs.writeFileSync(outPath, JSON.stringify(report, null, 2), 'utf8');
  console.log(`\nDetailed stress test results exported to: ${outPath}`);

  if (report.summary.failed > 0) {
    process.exit(1);
  } else {
    process.exit(0);
  }
} catch (err) {
  console.error('Fatal execution error:', err);
  chromeProc.kill('SIGKILL');
  process.exit(1);
}

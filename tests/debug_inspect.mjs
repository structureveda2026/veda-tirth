import http from 'node:http';
import { spawn } from 'node:child_process';

const CHROME_PATH = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';
const CDP_PORT = 9777;

const chromeProc = spawn(CHROME_PATH, [
  '--headless=new',
  `--remote-debugging-port=${CDP_PORT}`,
  '--disable-gpu',
  '--no-first-run',
  'about:blank',
]);

await new Promise(r => setTimeout(r, 1200));

const data = await new Promise((resolve) => {
  http.get(`http://127.0.0.1:${CDP_PORT}/json/list`, (res) => {
    let buf = '';
    res.on('data', chunk => buf += chunk);
    res.on('end', () => resolve(JSON.parse(buf)));
  });
});

const wsUrl = data[0].webSocketDebuggerUrl;
const ws = new WebSocket(wsUrl);
await new Promise(r => ws.onopen = r);

let id = 1;
function sendCdp(method, params = {}) {
  return new Promise((resolve, reject) => {
    const msgId = id++;
    const handler = (evt) => {
      const msg = JSON.parse(evt.data);
      if (msg.id === msgId) {
        ws.removeEventListener('message', handler);
        resolve(msg.result);
      }
    };
    ws.addEventListener('message', handler);
    ws.send(JSON.stringify({ id: msgId, method, params }));
  });
}

await sendCdp('Page.enable');
await sendCdp('Runtime.enable');

// Emulate 320x568
await sendCdp('Emulation.setDeviceMetricsOverride', {
  width: 320,
  height: 568,
  deviceScaleFactor: 1,
  mobile: true,
});

// 1. Check Homepage Hero CTA
await sendCdp('Page.navigate', { url: 'http://127.0.0.1:9445/' });
await new Promise(r => setTimeout(r, 1000));

const heroCheck = await sendCdp('Runtime.evaluate', {
  expression: `(() => {
    const hero = document.querySelector('section');
    const heroPrasad = hero ? hero.querySelector('a[href*="prasad"]') : null;
    const heroPuja = hero ? hero.querySelector('a[href*="puja-booking"]') : null;
    return {
      heroFound: !!hero,
      prasad: heroPrasad ? {
        text: heroPrasad.innerText,
        rect: heroPrasad.getBoundingClientRect()
      } : null,
      puja: heroPuja ? {
        text: heroPuja.innerText,
        rect: heroPuja.getBoundingClientRect()
      } : null,
      scrollX: window.scrollX,
      docScrollWidth: document.documentElement.scrollWidth,
      clientWidth: document.documentElement.clientWidth
    };
  })()`,
  returnByValue: true
});

console.log('Homepage Hero 320px Check:', JSON.stringify(heroCheck.result.value, null, 2));

// 2. Check Refund Policy Page
await sendCdp('Page.navigate', { url: 'http://127.0.0.1:9445/refund-policy' });
await new Promise(r => setTimeout(r, 1000));

const refundCheck = await sendCdp('Runtime.evaluate', {
  expression: `(() => {
    const text = document.body.innerText;
    return {
      docScrollWidth: document.documentElement.scrollWidth,
      clientWidth: document.documentElement.clientWidth,
      textLength: text.length,
      sample: text.slice(0, 300),
      has24HoursExact: text.includes('24 Hours'),
      has24HoursRegex: /24\s*hours/i.test(text),
      has100Percent: text.includes('100%'),
      hasDamaged: text.includes('damaged') || text.includes('Damaged'),
      hasNoReturn: /never required to physically return/i.test(text)
    };
  })()`,
  returnByValue: true
});

console.log('Refund Policy Check:', JSON.stringify(refundCheck.result.value, null, 2));

// 3. Check actual horizontal scrollability on 320px
const scrollTest = await sendCdp('Runtime.evaluate', {
  expression: `(() => {
    window.scrollTo(100, 0);
    const scrollXAfterScroll = window.scrollX;
    return {
      canScrollHorizontally: scrollXAfterScroll > 0,
      scrollXAfterScroll
    };
  })()`,
  returnByValue: true
});

console.log('Horizontal Scrollability on 320px:', JSON.stringify(scrollTest.result.value, null, 2));

ws.close();
chromeProc.kill('SIGKILL');

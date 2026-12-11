// Browser QA for the built site. Requires `npm run build` first.
// Uses an installed Chrome or Edge through playwright-core (no browser download).
// Usage: node scripts/qa.mjs            → checks + screenshots in qa/screenshots, report in qa/report.json
import { spawn } from 'node:child_process';
import { existsSync, mkdirSync, readdirSync, statSync, writeFileSync } from 'node:fs';
import { join, relative, sep } from 'node:path';
import { fileURLToPath } from 'node:url';
import { chromium } from 'playwright-core';

const ROOT = fileURLToPath(new URL('..', import.meta.url));
const DIST = join(ROOT, 'dist');
const OUT = join(ROOT, 'qa', 'screenshots');
const PORT = 4329;
const BASE = `http://localhost:${PORT}`;
const WIDTHS = [360, 390, 768, 1024, 1440, 1920];

const browserPaths = [
  process.env.QA_BROWSER,
  'C:/Program Files/Google/Chrome/Application/chrome.exe',
  'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe',
  '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
  '/usr/bin/google-chrome',
  '/usr/bin/chromium',
].filter(Boolean);
const executablePath = browserPaths.find((p) => existsSync(p));
if (!executablePath) throw new Error('No Chrome/Edge found. Set QA_BROWSER to a Chromium-based browser executable.');

const routes = [];
(function walk(dir) {
  for (const name of readdirSync(dir)) {
    const p = join(dir, name);
    if (statSync(p).isDirectory()) walk(p);
    else if (name === 'index.html') routes.push('/' + relative(DIST, dir).split(sep).join('/') + (dir === DIST ? '' : '/'));
  }
})(DIST);
routes.sort();

mkdirSync(OUT, { recursive: true });
const server = spawn(process.execPath, [join(ROOT, 'node_modules', 'astro', 'astro.js'), 'preview', '--port', String(PORT)], {
  cwd: ROOT,
  stdio: 'pipe',
});
await new Promise((resolve, reject) => {
  const timer = setTimeout(() => reject(new Error('preview server did not start')), 30000);
  server.stdout.on('data', (d) => {
    if (String(d).includes(String(PORT))) {
      clearTimeout(timer);
      resolve();
    }
  });
});

const report = { browser: executablePath, routes: routes.length, overflow: [], consoleErrors: [], failedRequests: [], interactions: {}, screenshots: [] };
const browser = await chromium.launch({ executablePath, headless: true });

try {
  // 1. Every route at every width: horizontal overflow, console errors, failed same-origin requests.
  for (const width of WIDTHS) {
    const context = await browser.newContext({ viewport: { width, height: 900 }, colorScheme: 'light' });
    const page = await context.newPage();
    page.on('console', (msg) => {
      if (msg.type() === 'error') report.consoleErrors.push({ width, url: page.url(), text: msg.text() });
    });
    page.on('requestfailed', (req) => {
      if (req.url().startsWith(BASE)) report.failedRequests.push({ width, url: req.url(), error: req.failure()?.errorText });
    });
    page.on('response', (res) => {
      if (res.url().startsWith(BASE) && res.status() >= 400 && !res.url().includes('/404')) report.failedRequests.push({ width, url: res.url(), status: res.status() });
    });
    for (const route of routes) {
      await page.goto(BASE + route, { waitUntil: 'networkidle' });
      const overflow = await page.evaluate(() => {
        const doc = document.documentElement;
        const offenders = [];
        if (doc.scrollWidth > doc.clientWidth + 1) {
          for (const el of document.querySelectorAll('body *')) {
            const r = el.getBoundingClientRect();
            if (r.right > doc.clientWidth + 1 && r.width > 0 && getComputedStyle(el).position !== 'fixed') {
              offenders.push(`${el.tagName.toLowerCase()}.${[...el.classList].join('.')} (${Math.round(r.right)}px)`);
              if (offenders.length >= 5) break;
            }
          }
        }
        return { scrollWidth: doc.scrollWidth, clientWidth: doc.clientWidth, offenders };
      });
      if (overflow.scrollWidth > overflow.clientWidth + 1) report.overflow.push({ width, route, ...overflow });
    }
    await context.close();
  }

  // 2. Screenshots for visual review.
  const shots = [
    ['home-desktop', '/', 1440, 'light'],
    ['home-mobile', '/', 390, 'light'],
    ['home-dark', '/', 1440, 'dark'],
    ['home-mobile-dark', '/', 390, 'dark'],
    ['research-index', '/research/', 1440, 'light'],
    ['research-detail', '/research/narrative-similarity/', 1440, 'light'],
    ['research-detail-mobile', '/research/narrative-similarity/', 360, 'light'],
    ['research-childsafe', '/research/child-safe-ads/', 1440, 'light'],
    ['research-childsafe-mobile', '/research/child-safe-ads/', 360, 'dark'],
    ['pub-nllp', '/publications/ai-monitors-childsafeads-nllp-2026/', 1440, 'light'],
    ['publications', '/publications/', 1440, 'light'],
    ['publications-mobile', '/publications/', 390, 'light'],
    ['publication-detail', '/publications/ai-monitors-semeval-2026/', 1440, 'dark'],
    ['engineering-index', '/engineering/', 1440, 'light'],
    ['engineering-case', '/engineering/histoai/', 1440, 'light'],
    ['engineering-case-mobile', '/engineering/hazri/', 390, 'dark'],
    ['lab', '/lab/', 1440, 'light'],
    ['notes', '/notes/', 1440, 'light'],
    ['about', '/about/', 1440, 'light'],
    ['cv', '/cv/', 1440, 'light'],
    ['contact', '/contact/', 1024, 'light'],
    ['tablet-home', '/', 768, 'light'],
  ];
  for (const [name, route, width, scheme] of shots) {
    const context = await browser.newContext({ viewport: { width, height: 900 }, colorScheme: scheme });
    const page = await context.newPage();
    await page.goto(BASE + route, { waitUntil: 'networkidle' });
    const file = join(OUT, `${name}.png`);
    await page.screenshot({ path: file, fullPage: true });
    report.screenshots.push(relative(ROOT, file));
    await context.close();
  }

  // 3. Interactions.
  {
    const context = await browser.newContext({ viewport: { width: 1440, height: 900 }, colorScheme: 'light' });
    await context.grantPermissions(['clipboard-read', 'clipboard-write'], { origin: BASE });
    const page = await context.newPage();

    await page.goto(BASE + '/');
    await page.click('[data-theme-toggle]');
    const afterToggle = await page.getAttribute('html', 'data-theme');
    await page.goto(BASE + '/research/');
    const persisted = await page.getAttribute('html', 'data-theme');
    const label = await page.getAttribute('[data-theme-toggle]', 'aria-label');
    report.interactions.themeToggle = { afterToggle, persistedOnNextPage: persisted, label, pass: afterToggle === 'dark' && persisted === 'dark' };
    await page.click('[data-theme-toggle]');

    await page.goto(BASE + '/publications/');
    const total = await page.locator('[data-pub]').count();
    await page.fill('#pub-search', 'tongue');
    const afterSearch = await page.locator('li:not([hidden]) > [data-pub]').count();
    await page.fill('#pub-search', '');
    await page.selectOption('#pub-type', 'workshop-paper');
    const afterType = await page.locator('li:not([hidden]) > [data-pub]').count();
    await page.selectOption('#pub-type', '');
    await page.fill('#pub-search', 'zzzz-no-match');
    const emptyVisible = await page.isVisible('[data-empty]');
    const countText = await page.textContent('[data-count]');
    report.interactions.publicationFilters = { total, afterSearch, afterType, emptyVisible, countText, pass: total === 4 && afterSearch === 1 && afterType === 2 && emptyVisible };

    await page.goto(BASE + '/publications/ai-monitors-semeval-2026/');
    await page.click('[data-copy]');
    await page.waitForTimeout(300);
    const status = await page.textContent('.copy-status');
    const clip = await page.evaluate(() => navigator.clipboard.readText()).catch(() => '');
    report.interactions.copyBibtex = { status, clipboardStartsWith: clip.slice(0, 30), pass: clip.startsWith('@inproceedings{tripathi-etal-2026-ai') };

    await page.goto(BASE + '/#publications');
    await page.waitForURL('**/publications/');
    report.interactions.legacyAnchorRedirect = { url: page.url(), pass: page.url().endsWith('/publications/') };

    const resumeRes = await page.request.get(BASE + '/Gaurav_Kumar_Resume.pdf');
    const photoRes = await page.request.get(BASE + '/gaurav.png');
    report.interactions.legacyAssets = { resume: resumeRes.status(), photo: photoRes.status(), pass: resumeRes.ok() && photoRes.ok() };
    await context.close();
  }
  {
    const context = await browser.newContext({ viewport: { width: 390, height: 844 } });
    const page = await context.newPage();
    await page.goto(BASE + '/');
    const hiddenBefore = !(await page.isVisible('#primary-menu'));
    await page.click('[data-menu-toggle]');
    const visibleAfter = await page.isVisible('#primary-menu');
    const expanded = await page.getAttribute('[data-menu-toggle]', 'aria-expanded');
    await page.keyboard.press('Escape');
    const closedOnEscape = !(await page.isVisible('#primary-menu'));
    report.interactions.mobileMenu = { hiddenBefore, visibleAfter, expanded, closedOnEscape, pass: hiddenBefore && visibleAfter && expanded === 'true' && closedOnEscape };

    await page.goto(BASE + '/');
    await page.keyboard.press('Tab');
    const firstFocus = await page.evaluate(() => document.activeElement?.textContent?.trim());
    report.interactions.skipLink = { firstFocus, pass: firstFocus === 'Skip to main content' };
    await context.close();
  }
  {
    const context = await browser.newContext({ viewport: { width: 1440, height: 900 }, colorScheme: 'dark' });
    const page = await context.newPage();
    await page.goto(BASE + '/');
    report.interactions.systemDarkPreference = { theme: await page.getAttribute('html', 'data-theme') };
    report.interactions.systemDarkPreference.pass = report.interactions.systemDarkPreference.theme === 'dark';
    await context.close();
  }
} finally {
  await browser.close();
  server.kill();
}

writeFileSync(join(ROOT, 'qa', 'report.json'), JSON.stringify(report, null, 2));
const failedInteractions = Object.entries(report.interactions).filter(([, v]) => !v.pass).map(([k]) => k);
console.log(`Routes: ${report.routes} × widths ${WIDTHS.join(', ')}`);
console.log(`Overflow issues: ${report.overflow.length}`);
console.log(`Console errors: ${report.consoleErrors.length}`);
console.log(`Failed requests: ${report.failedRequests.length}`);
console.log(`Interactions: ${Object.keys(report.interactions).length - failedInteractions.length}/${Object.keys(report.interactions).length} passed${failedInteractions.length ? ` (failed: ${failedInteractions.join(', ')})` : ''}`);
console.log(`Screenshots: ${report.screenshots.length} in qa/screenshots`);
if (report.overflow.length || report.consoleErrors.length || report.failedRequests.length || failedInteractions.length) process.exitCode = 1;

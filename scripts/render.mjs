// Renders cv/cv.html to the downloadable PDF and cv/og.html to the social preview image.
//   npm run render
import puppeteer from 'puppeteer-core';
import { fileURLToPath, pathToFileURL } from 'node:url';
import path from 'node:path';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const chrome = process.env.CHROME || '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';
const browser = await puppeteer.launch({ executablePath: chrome, headless: 'new' });
const page = await browser.newPage();

await page.goto(pathToFileURL(path.join(root, 'cv/cv.html')).href, { waitUntil: 'networkidle0' });
await page.evaluateHandle('document.fonts.ready');
const overflow = await page.evaluate(() => Math.max(...[...document.body.children].filter(e => e.tagName !== 'FOOTER').map(e => e.getBoundingClientRect().bottom)) > document.querySelector('footer').getBoundingClientRect().top - 4 || document.documentElement.scrollHeight > 1123 + 1);
if (overflow) console.warn('warning: the CV is longer than one A4 page');
await page.pdf({ path: path.join(root, 'assets/Mohammad-Saim-Khan-CV.pdf'), format: 'A4', printBackground: true, preferCSSPageSize: true });

await page.setViewport({ width: 1200, height: 630, deviceScaleFactor: 1 });
await page.goto(pathToFileURL(path.join(root, 'cv/og.html')).href, { waitUntil: 'networkidle0' });
await page.evaluateHandle('document.fonts.ready');
await page.screenshot({ path: path.join(root, 'og.png') });

await browser.close();
console.log('wrote assets/Mohammad-Saim-Khan-CV.pdf and og.png');

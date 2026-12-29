// Prints /resume to public/Steven-Watkins-Resume.pdf with installed Chrome/Edge.
// Start the site first, then: npm run resume:pdf -- http://localhost:3000
import { execFileSync } from 'node:child_process';
import { existsSync } from 'node:fs';
import { resolve } from 'node:path';

const base = process.argv[2] || 'http://localhost:3000';
const browser = [
  process.env.CHROME_PATH,
  'C:/Program Files/Google/Chrome/Application/chrome.exe',
  'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe',
  '/usr/bin/google-chrome',
].find((path) => path && existsSync(path));
if (!browser) throw new Error('Chrome or Edge not found. Set CHROME_PATH.');

const out = resolve('public/Steven-Watkins-Resume.pdf');
execFileSync(browser, [
  '--headless=new',
  '--no-pdf-header-footer',
  '--virtual-time-budget=5000',
  `--print-to-pdf=${out}`,
  `${base}/resume/`,
]);
console.log(`Wrote ${out}`);

import fs from 'node:fs';
import path from 'node:path';

const distDir = path.resolve('dist');
if (!fs.existsSync(distDir)) {
  console.error('dist/ directory not found');
  process.exit(1);
}

const htmlFiles = [];
function walk(dir) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) walk(full);
    else if (entry.name.endsWith('.html')) htmlFiles.push(full);
  }
}
walk(distDir);

let missingTitle = 0;
let missingCanonical = 0;
let missingH1 = 0;
let invalidJsonLd = 0;
let brokenLinks = [];
let visibleDomainHits = 0;
const titleMap = new Map();
const duplicateTitles = [];

for (const file of htmlFiles) {
  const html = fs.readFileSync(file, 'utf8');
  const rel = path.relative(distDir, file).replace(/\\/g, '/');
  const isNoindex = /<meta name="robots" content="noindex/i.test(html);

  const titleMatch = html.match(/<title>([^<]+)<\/title>/i);
  if (!titleMatch) {
    missingTitle++;
  } else if (!isNoindex) {
    const t = titleMatch[1].trim();
    if (titleMap.has(t)) duplicateTitles.push(`${rel} == ${titleMap.get(t)}`);
    else titleMap.set(t, rel);
  }

  if (!/<link rel="canonical" href="https:\/\/jichangjingxuan\.top\//i.test(html)) missingCanonical++;
  if (!/<h1[\s>]/i.test(html)) missingH1++;

  const ldMatches = [...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/gi)];
  for (const m of ldMatches) {
    try {
      JSON.parse(m[1]);
    } catch {
      invalidJsonLd++;
    }
  }

  const body = html.split(/<body[^>]*>/i)[1] || '';
  const visible = body.replace(/<script[\s\S]*?<\/script>/gi, '').replace(/<[^>]+>/g, '');
  if (/jichangjingxuan\.top/i.test(visible)) visibleDomainHits++;

  const hrefMatches = [...html.matchAll(/href="(\/[^"#?]*)"/g)];
  for (const m of hrefMatches) {
    const target = m[1];
    if (target.startsWith('/_astro/') || target === '/favicon.svg' || target === '/sitemap-index.xml' || target === '/rss.xml') continue;
    const candidateDir = path.join(distDir, target.replace(/^\//, ''), 'index.html');
    const candidateFile = path.join(distDir, target.replace(/^\//, ''));
    if (!fs.existsSync(candidateDir) && !fs.existsSync(candidateFile)) {
      brokenLinks.push(`${rel} -> ${target}`);
    }
  }
}

const hasSitemap = fs.existsSync(path.join(distDir, 'sitemap-index.xml'));
const hasRobots = fs.existsSync(path.join(distDir, 'robots.txt'));
const hasRss = fs.existsSync(path.join(distDir, 'rss.xml'));

let sitemapHasNoindex = false;
const sm0 = path.join(distDir, 'sitemap-0.xml');
if (fs.existsSync(sm0)) {
  const smXml = fs.readFileSync(sm0, 'utf8');
  if (smXml.includes('/search/') || smXml.includes('/ranking/') || smXml.includes('/404')) {
    sitemapHasNoindex = true;
  }
}

console.log(JSON.stringify({
  htmlPages: htmlFiles.length,
  missingTitle,
  duplicateTitlesCount: duplicateTitles.length,
  missingCanonical,
  missingH1,
  invalidJsonLd,
  brokenLinksCount: brokenLinks.length,
  brokenLinks: brokenLinks.slice(0, 10),
  visibleDomainHits,
  hasSitemap,
  sitemapHasNoindex,
  hasRobots,
  hasRss
}, null, 2));

if (
  missingTitle > 0 ||
  duplicateTitles.length > 0 ||
  missingCanonical > 0 ||
  missingH1 > 0 ||
  invalidJsonLd > 0 ||
  brokenLinks.length > 0 ||
  visibleDomainHits > 0 ||
  !hasSitemap ||
  sitemapHasNoindex ||
  !hasRobots ||
  !hasRss
) {
  process.exit(1);
}

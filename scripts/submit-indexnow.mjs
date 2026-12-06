import fs from 'node:fs';
import path from 'node:path';

const HOST = 'jichangjingxuan.top';
const KEY = 'e8c4f9a2b71d4e6093a5c1f8d2b4e701';
const KEY_LOCATION = `https://${HOST}/${KEY}.txt`;

const sitemapPath = path.resolve('dist', 'sitemap-0.xml');
if (!fs.existsSync(sitemapPath)) {
  console.error('dist/sitemap-0.xml not found. Run `npm run build` first.');
  process.exit(1);
}

const xml = fs.readFileSync(sitemapPath, 'utf8');
const urlList = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1].trim());

if (urlList.length === 0) {
  console.error('No URLs found in dist/sitemap-0.xml');
  process.exit(1);
}

const payload = {
  host: HOST,
  key: KEY,
  keyLocation: KEY_LOCATION,
  urlList
};

console.log(`Submitting ${urlList.length} URLs to IndexNow (${KEY_LOCATION})...`);

const res = await fetch('https://api.indexnow.org/indexnow', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json; charset=utf-8' },
  body: JSON.stringify(payload)
});

console.log('IndexNow HTTP status:', res.status, res.statusText);
if (!res.ok) {
  console.error(await res.text());
  process.exit(1);
}
console.log('IndexNow submission accepted (note: submission does not guarantee immediate indexing).');

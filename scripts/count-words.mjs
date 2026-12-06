import fs from 'node:fs';
import path from 'node:path';

const distDir = path.resolve('dist');

function countChineseInProse(htmlPath) {
  const html = fs.readFileSync(htmlPath, 'utf8');
  const proseMatch = html.match(/<div class="prose[^"]*">([\s\S]*?)<\/div>\s*(?:<\/div>|<aside|<\/article>)/i)
    || html.match(/<div class="prose[^"]*">([\s\S]*)/i);
  const target = proseMatch ? proseMatch[1] : html;
  const cleaned = target
    .replace(/<script[\s\S]*?<\/script>/gi, '')
    .replace(/<style[\s\S]*?<\/style>/gi, '')
    .replace(/<pre[\s\S]*?<\/pre>/gi, '')
    .replace(/<[^>]+>/g, '');
  const zhMatches = cleaned.match(/[\u4e00-\u9fff]/g);
  return zhMatches ? zhMatches.length : 0;
}

const top6 = ['kuaili', 'jilianyun', 'guangnianti', 'dalaoyun', 'guangsuyun', 'muguangjiasu'];
console.log('=== TOP 6 REVIEWS (Target: ~10,000 zh chars) ===');
for (const slug of top6) {
  const f = path.join(distDir, 'reviews', slug, 'index.html');
  if (fs.existsSync(f)) {
    const n = countChineseInProse(f);
    console.log(`${slug.padEnd(16)} : ${n} 汉字 ${n >= 9000 ? 'OK' : 'SHORT'}`);
  }
}

console.log('\n=== 30 WIKI ARTICLES (Target: ~5,000 zh chars) ===');
const wikiDir = path.join(distDir, 'wiki');
let wikiCount = 0;
let wikiShort = 0;
for (const entry of fs.readdirSync(wikiDir, { withFileTypes: true })) {
  if (!entry.isDirectory()) continue;
  const f = path.join(wikiDir, entry.name, 'index.html');
  if (!fs.existsSync(f)) continue;
  wikiCount++;
  const n = countChineseInProse(f);
  if (n < 4300) wikiShort++;
  console.log(`${entry.name.padEnd(44)} : ${n} 汉字 ${n >= 4300 ? 'OK' : 'SHORT'}`);
}
console.log(`\nSummary: Wiki=${wikiCount}, WikiShort(<4300)=${wikiShort}`);

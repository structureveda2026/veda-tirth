import fs from 'node:fs';

const testFiles = [
  { name: 'Prasad', file: 'frontend/.next/server/app/prasad/kashi-vishwanath-mahaprasad.html' },
  { name: 'Category', file: 'frontend/.next/server/app/pujas/category/daily-puja-temple-seva.html' },
  { name: 'Offering', file: 'frontend/.next/server/app/pujas/kashi-mangala-aarti-seva.html' },
  { name: 'Offering (direct)', file: 'frontend/.next/server/app/pujas/rudrabhishek-kashi.html' },
  { name: 'Account', file: 'frontend/.next/server/app/account.html' }
];

for (const t of testFiles) {
  console.log(`\n=================== ${t.name} ===================`);
  const content = fs.readFileSync(t.file, 'utf8');
  const ldMatches = [...content.matchAll(/<script[^>]+type=["']application\/ld\+json["'][^>]*>([\s\S]*?)<\/script>/gi)];
  console.log('Total JSON-LD scripts:', ldMatches.length);
  ldMatches.forEach((m, i) => {
    try {
      const data = JSON.parse(m[1]);
      if (Array.isArray(data)) {
        console.log(`  Script #${i + 1} Array types:`, data.map(d => d['@type']));
      } else if (data['@graph']) {
        console.log(`  Script #${i + 1} @graph types:`, data['@graph'].map(d => d['@type']));
      } else {
        console.log(`  Script #${i + 1} @type:`, data['@type']);
      }
    } catch (e) {
      console.log(`  Script #${i + 1} Parse error:`, e.message);
    }
  });
}

// Reports pages with a new lastmod to IndexNow (Bing and others) after a deploy.
// Usage: node scripts/indexnow.mjs <sitemap that was live before the deploy>
import { readFileSync } from 'node:fs';
import { pathToFileURL } from 'node:url';

// Public by design: IndexNow verifies it against /<key>.txt on the site.
export const key = 'c2f79d6209bd8c4e0df319f5278b6933';

const readEntries = sitemap => new Map(
  [...sitemap.matchAll(/<url>(.*?)<\/url>/gs)].map(([, entry]) => [
    entry.match(/<loc>(.*?)<\/loc>/)[1],
    entry.match(/<lastmod>(.*?)<\/lastmod>/)?.[1],
  ]),
);

export function changedUrls(liveSitemap, newSitemap) {
  const live = readEntries(liveSitemap);
  return [...readEntries(newSitemap)]
    .filter(([url, lastmod]) => !live.has(url) || live.get(url) !== lastmod)
    .map(([url]) => url);
}

async function main() {
  const urlList = changedUrls(
    readFileSync(process.argv[2], 'utf8'),
    readFileSync('public/sitemap.xml', 'utf8'),
  );
  if (urlList.length === 0) {
    console.log('No changed pages to report.');
    return;
  }

  const response = await fetch('https://api.indexnow.org/indexnow', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json; charset=utf-8' },
    body: JSON.stringify({ host: new URL(urlList[0]).host, key, urlList }),
  });
  if (!response.ok) throw new Error(`IndexNow answered ${response.status}: ${await response.text()}`);
  console.log(`IndexNow answered ${response.status} for:\n${urlList.join('\n')}`);
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) await main();

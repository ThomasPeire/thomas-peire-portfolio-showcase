import assert from 'node:assert/strict';
import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs';
import { test } from 'node:test';
import { changedUrls, key } from '../scripts/indexnow.mjs';

const origin = 'https://www.thomaspeire.be';
const read = path => readFileSync('dist' + path, 'utf8');
const pages = [
  { path: '/', lang: 'en', heading: 'Selected projects', role: '.NET developer', locale: 'en_GB' },
  { path: '/nl/', lang: 'nl', heading: 'Uitgelichte projecten', role: '.NET-ontwikkelaar', locale: 'nl_BE' },
];

for (const { path, lang, heading, role, locale } of pages) {
  const html = read(path + 'index.html');
  const url = origin + path;

  test(path + ' exposes the portfolio and public links before JavaScript runs', () => {
    const body = html.split('<body>')[1];
    assert.equal(body.match(/<h1\b/g)?.length, 1);
    assert.ok(body.includes(heading));
    for (const id of ['peerctx', 'peerlab', 'thuis', 'notebook-runner', 'homelab', 'about', 'contact']) {
      assert.ok(body.includes(`id="${id}"`), id);
    }
    for (const href of ['/', '/nl/', 'https://peerctx.thomaspeire.be/', 'https://github.com/ThomasPeire/peerctx']) {
      assert.ok(body.includes(`<a href="${href}"`), href);
    }
    assert.ok(body.includes('href="https://play.google.com/store/apps/details?id=com.thomaspeire.notebookrunner"'));
    assert.doesNotMatch(body, /href="https?:\/\/(?:peerlab|thuis|homelab)\./);
  });

  test(path + ' includes experience and technical details outside the galleries', () => {
    const intro = html.match(/<p class="intro-text">(.*?)<\/p>/s)?.[1];
    assert.match(intro, /2014/);
    assert.match(intro, /technical lead/i);
    const peerlab = html.match(/<li id="peerlab">(.*?)<\/li>/s)?.[1];
    const thuis = html.match(/<li id="thuis">(.*?)<\/li>/s)?.[1];
    assert.match(peerlab, lang === 'nl' ? /storingen/ : /outages/);
    assert.match(thuis, lang === 'nl' ? /schaduw/ : /shadows/);
  });

  test(path + ' has consistent search, social and profile metadata', () => {
    assert.ok(html.includes(`<html lang="${lang}">`));
    assert.ok(html.match(/<title>(.*?)<\/title>/)?.[1].includes(role));
    assert.equal(html.match(/rel="canonical"/g)?.length, 1);
    assert.ok(html.includes(`rel="canonical" href="${url}"`));
    assert.ok(html.includes(`property="og:url" content="${url}"`));
    assert.ok(html.includes(`property="og:locale" content="${locale}"`));
    assert.doesNotMatch(html, /noindex|nosnippet/i);
    const profile = JSON.parse(html.match(/<script type="application\/ld\+json">(.*?)<\/script>/s)[1]);
    assert.equal(profile['@type'], 'ProfilePage');
    assert.equal(profile.url, url);
    assert.equal(profile.inLanguage, lang);
    const image = lang === 'nl' ? '/portfolio-nl.png' : '/portfolio.png';
    assert.ok(existsSync('dist' + image));
    assert.ok(html.includes(`property="og:image" content="${origin + image}"`));
    assert.equal(profile.mainEntity['@id'], origin + '/#thomas-peire');
    assert.ok(html.includes(`name="description" content="${profile.description}"`));
    for (const alternate of [...pages, { lang: 'x-default', path: '/' }]) {
      const expected = `rel="alternate" hreflang="${alternate.lang}" href="${origin + alternate.path}"`;
      assert.ok(html.toLowerCase().includes(expected), expected);
    }
  });
}

test('/nl/computerhulp/ is a findable Dutch page linked from the Dutch portfolio only', () => {
  const path = '/nl/computerhulp/';
  const html = read(path + 'index.html');
  const body = html.split('<body>')[1];
  assert.ok(html.includes('<html lang="nl">'));
  assert.match(html.match(/<title>(.*?)<\/title>/)[1], /Computerhulp.*Kortemark/);
  assert.equal(html.match(/rel="canonical"/g)?.length, 1);
  assert.ok(html.includes(`rel="canonical" href="${origin + path}"`));
  assert.doesNotMatch(html, /noindex|hreflang="x-default"/i);
  assert.equal(body.match(/<h1\b/g)?.length, 1);
  assert.ok(body.includes('West-Vlaanderen'));
  for (const href of ['tel:+32498822026', 'https://wa.me/32498822026', 'mailto:thomas.peire@outlook.com', '/privacy/']) {
    assert.ok(body.includes(`href="${href}`), href);
  }
  const service = JSON.parse(html.match(/<script type="application\/ld\+json">(.*?)<\/script>/s)[1]);
  assert.equal(service.url, origin + path);
  assert.ok(read('/sitemap.xml').includes(`<loc>${origin + path}</loc>`));
  assert.ok(read('/nl/index.html').includes(`href="${path}"`));
  assert.ok(!read('/index.html').includes(`href="${path}"`));
});

test('gallery previews and thumbnails match the published screenshots', () => {
  const files = folder => readdirSync(folder).filter(file => file.endsWith('.webp')).sort();
  const originals = files('dist/screenshots');
  assert.ok(originals.length > 0);
  for (const variant of ['thumbs', 'previews']) {
    assert.deepEqual(files(`dist/${variant}/screenshots`), originals);
  }
  for (const file of originals) {
    const thumbnail = statSync(`dist/thumbs/screenshots/${file}`).size;
    const preview = statSync(`dist/previews/screenshots/${file}`).size;
    const original = statSync(`dist/screenshots/${file}`).size;
    assert.ok(thumbnail > 0 && thumbnail < preview && preview <= original, file);
  }
});

test('robots and sitemap point to real canonical documents', () => {
  const robots = read('/robots.txt');
  assert.match(robots, /^User-agent: \*\s+Allow: \/$/m);
  assert.ok(robots.includes('Sitemap: ' + origin + '/sitemap.xml'));
  const urls = [...read('/sitemap.xml').matchAll(/<loc>(.*?)<\/loc>/g)].map(match => match[1]);
  assert.equal(new Set(urls).size, urls.length);
  for (const { path } of pages) assert.ok(urls.includes(origin + path));
  for (const url of urls) {
    assert.equal(new URL(url).origin, origin);
    const html = read(new URL(url).pathname + 'index.html');
    assert.ok(html.includes(`rel="canonical" href="${url}"`), url);
    assert.doesNotMatch(html, /noindex/i);
  }
});

test('every sitemap page has a valid lastmod that is not in the future', () => {
  const entries = [...read('/sitemap.xml').matchAll(/<url>(.*?)<\/url>/gs)].map(match => match[1]);
  assert.ok(entries.length > 0);
  for (const entry of entries) {
    const date = entry.match(/<lastmod>(\d{4}-\d{2}-\d{2})<\/lastmod>/)?.[1];
    assert.ok(date, entry);
    // One day of slack: the build runs in UTC, the date is written in Belgian time.
    assert.ok(Date.parse(date) <= Date.now() + 24 * 60 * 60 * 1000, entry);
  }
});

test('IndexNow has a public key file and only gets new or changed pages', () => {
  assert.equal(read(`/${key}.txt`), key);
  const entry = (path, date) => `<url><loc>${origin + path}</loc><lastmod>${date}</lastmod></url>`;
  const live = entry('/', '2026-01-01') + entry('/nl/', '2026-01-01');
  const next = entry('/', '2026-01-01') + entry('/nl/', '2026-01-02') + entry('/new/', '2026-01-02');
  assert.deepEqual(changedUrls(live, next), [origin + '/nl/', origin + '/new/']);
  assert.deepEqual(changedUrls(next, next), []);
});

test('the 404 page stands alone and points to both languages', () => {
  const html = read('/404.html');
  assert.match(html, /name="robots" content="noindex"/);
  assert.doesNotMatch(html, /rel="canonical"|ProfilePage/);
  for (const { path } of pages) assert.ok(html.includes(`href="${path}"`));
});

test('all public documents use the same monogram and icon fallbacks', () => {
  for (const path of ['/index.html', '/nl/index.html', '/404.html', '/gemeente-info-vragenlijst.html',
    '/privacy/index.html', '/notebook-runner/privacy/index.html', '/paws-and-pines/privacy/index.html']) {
    const html = read(path);
    for (const icon of ['/favicon.svg', '/favicon.ico', '/apple-touch-icon.png']) {
      assert.ok(html.includes(`href="${icon}"`) && existsSync('dist' + icon), path + ' ' + icon);
    }
  }
  assert.ok(read('/favicon.svg').includes(read('/monogram.svg').match(/<path .*?\/>/)[0]));
});

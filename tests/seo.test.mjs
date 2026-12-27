import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import { test } from 'node:test';

const origin = 'https://www.thomaspeire.be';
const read = path => readFileSync('dist' + path, 'utf8');
const pages = [
  { path: '/', lang: 'en', heading: 'Selected projects', role: '.NET developer', locale: 'en_GB' },
  { path: '/nl/', lang: 'nl', heading: 'Uitgelichte projecten', role: '.NET-ontwikkelaar', locale: 'nl_BE' },
];

const caseStudies = [
  { path: '/projects/peerctx/', home: '/', lang: 'en', image: '/peerctx.png' },
  { path: '/nl/projecten/peerctx/', home: '/nl/', lang: 'nl', image: '/peerctx-nl.png' },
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

for (const { path, home, lang, image } of caseStudies) {
  const html = read(path + 'index.html');
  const url = origin + path;

  test(path + ' is linked in the right language and readable without scripts', () => {
    assert.ok(read(home + 'index.html').includes(`href="${path}"`));
    assert.ok(html.includes(`href="${home}#peerctx"`));
    assert.ok(html.includes(`<html lang="${lang}">`));
    const article = html.match(/<article\b.*?<\/article>/s)[0];
    assert.equal(article.match(/<h1\b/g)?.length, 1);
    for (const phrase of ['Thomas Peire', 'peerctx sync', '~/.codex/AGENTS.md',
      '~/.claude/CLAUDE.md', '~/.gemini/AGENTS.md', 'conflict', 'private']) {
      assert.ok(article.includes(phrase), phrase);
    }
    assert.ok(read('/sitemap.xml').includes(`<loc>${url}</loc>`));
  });

  test(path + ' declares a localized article with its own image and author', () => {
    const data = JSON.parse(html.match(/<script type="application\/ld\+json">(.*?)<\/script>/s)[1]);
    assert.equal(data['@type'], 'TechArticle');
    assert.equal(data.url, url);
    assert.equal(data.inLanguage, lang);
    assert.equal(data.author['@id'], origin + '/#thomas-peire');
    assert.equal(data.about.codeRepository, 'https://github.com/ThomasPeire/peerctx');
    assert.ok(html.includes(`rel="canonical" href="${url}"`));
    assert.ok(html.includes(`property="og:url" content="${url}"`));
    assert.ok(html.includes(`property="og:image" content="${origin + image}"`));
    assert.equal(data.image, origin + image);
    assert.ok(existsSync('dist' + image));
    assert.doesNotMatch(html, /noindex|nosnippet/i);
    for (const alternate of [...caseStudies, { lang: 'x-default', path: caseStudies[0].path }]) {
      const expected = `rel="alternate" hreflang="${alternate.lang}" href="${origin + alternate.path}"`;
      assert.ok(html.toLowerCase().includes(expected), expected);
    }
  });
}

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

test('the 404 page stands alone and points to both languages', () => {
  const html = read('/404.html');
  assert.match(html, /name="robots" content="noindex"/);
  assert.doesNotMatch(html, /rel="canonical"|ProfilePage/);
  for (const { path } of pages) assert.ok(html.includes(`href="${path}"`));
});

test('all public documents use the same monogram and icon fallbacks', () => {
  const documents = [...pages, ...caseStudies].map(({ path }) => path + 'index.html');
  for (const path of [...documents, '/404.html', '/gemeente-info-vragenlijst.html',
    '/privacy/index.html', '/notebook-runner/privacy/index.html', '/paws-and-pines/privacy/index.html']) {
    const html = read(path);
    for (const icon of ['/favicon.svg', '/favicon.ico', '/apple-touch-icon.png']) {
      assert.ok(html.includes(`href="${icon}"`) && existsSync('dist' + icon), path + ' ' + icon);
    }
  }
  assert.ok(read('/favicon.svg').includes(read('/monogram.svg').match(/<path .*?\/>/)[0]));
});

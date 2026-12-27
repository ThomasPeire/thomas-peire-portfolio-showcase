import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { renderToStaticMarkup, renderToString } from 'react-dom/server';
import App from './App';
import { languages, pagePaths, pages, translator, type Language, type Page } from './lib/language';
import { peerctxHeadline, peerctxRepository } from './lib/peerctx';

const origin = 'https://www.thomaspeire.be';
const template = readFileSync('dist/index.html', 'utf8');

if (!template.includes('<div id="root"></div>') || !template.includes('<title>Thomas Peire</title>')) {
  throw new Error('Expected the empty Vite template. Run npm run build to regenerate it.');
}

function homeMetadata(language: Language, url: string) {
  const t = translator(language);
  const image = origin + t('/portfolio.png', '/portfolio-nl.png');
  const title = t(
    'Thomas Peire | .NET developer, DevOps engineer & team lead',
    'Thomas Peire | .NET-ontwikkelaar, DevOps-engineer en teamlead',
  );
  const description = t(
    'Thomas Peire builds .NET applications and Kubernetes infrastructure in Belgium. Explore peerctx, Peerlab, Thuis for Home Assistant and Notebook Runner.',
    'Thomas Peire bouwt .NET-apps en Kubernetes-infrastructuur in België. Ontdek peerctx, Peerlab, Thuis voor Home Assistant en Notebook Runner.',
  );
  const profile = {
    '@context': 'https://schema.org',
    '@type': 'ProfilePage',
    '@id': url + '#profile',
    url,
    name: title,
    description,
    inLanguage: language,
    mainEntity: {
      '@type': 'Person',
      '@id': origin + '/#thomas-peire',
      name: 'Thomas Peire',
      url: origin + '/',
      image,
      sameAs: ['https://github.com/ThomasPeire', 'https://www.linkedin.com/in/thomaspeire/'],
      jobTitle: [
        t('Full-stack developer', 'Fullstackontwikkelaar'),
        t('DevOps engineer', 'DevOps-engineer'),
        t('Team lead', 'Teamlead'),
      ],
      address: { '@type': 'PostalAddress', addressCountry: 'BE' },
      knowsAbout: ['C#', '.NET', 'Angular', 'TypeScript', 'Kubernetes', 'DevOps', 'Rust'],
    },
  };

  return {
    title, description, image, structuredData: profile,
    imageAlt: t(
      'Thomas Peire, full-stack developer and DevOps engineer in Belgium',
      'Thomas Peire, fullstackontwikkelaar en DevOps-engineer in België',
    ),
  };
}

function peerctxMetadata(language: Language, url: string) {
  const t = translator(language);
  const title = `peerctx | ${peerctxHeadline(t)} | Thomas Peire`;
  const image = origin + t('/peerctx.png', '/peerctx-nl.png');
  const description = t(
    'How peerctx syncs a regression test rule across Codex, Claude Code and Antigravity, and what happens when someone edits CLAUDE.md by hand.',
    'Hoe peerctx één testregel deelt met Codex, Claude Code en Antigravity en wat er gebeurt als iemand CLAUDE.md met de hand wijzigt.',
  );
  return {
    title, description, image,
    imageAlt: t('peerctx, illustrated by a retro computer', 'peerctx, met een illustratie van een retrocomputer'),
    structuredData: {
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      '@id': url + '#article',
      url,
      headline: peerctxHeadline(t),
      description,
      image,
      inLanguage: language,
      author: {
        '@type': 'Person',
        '@id': origin + '/#thomas-peire',
        name: 'Thomas Peire',
        url: origin + '/',
      },
      about: {
        '@type': 'SoftwareSourceCode',
        name: 'peerctx',
        codeRepository: peerctxRepository,
        programmingLanguage: 'Rust',
      },
    },
  };
}

function portfolioHead(page: Page, language: Language) {
  const t = translator(language);
  const paths = pagePaths[page];
  const url = origin + paths[language];
  const { title, description, image, imageAlt, structuredData } = page === 'peerctx'
    ? peerctxMetadata(language, url)
    : homeMetadata(language, url);

  return (
    <>
      <title>{title}</title>
      <meta name="description" content={description} />
      <link rel="canonical" href={url} />
      <link rel="alternate" hrefLang="en" href={origin + paths.en} />
      <link rel="alternate" hrefLang="nl" href={origin + paths.nl} />
      <link rel="alternate" hrefLang="x-default" href={origin + paths.en} />
      <meta property="og:type" content={page === 'peerctx' ? 'article' : 'website'} />
      <meta property="og:url" content={url} />
      <meta property="og:locale" content={t('en_GB', 'nl_BE')} />
      <meta property="og:locale:alternate" content={t('nl_BE', 'en_GB')} />
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:image" content={image} />
      <meta property="og:image:width" content="1200" />
      <meta property="og:image:height" content="630" />
      <meta property="og:image:alt" content={imageAlt} />
      <meta name="twitter:card" content="summary_large_image" />
      <script type="application/ld+json" dangerouslySetInnerHTML={{
        __html: JSON.stringify(structuredData).replace(/</g, '\\u003c'),
      }} />
    </>
  );
}

function renderPage(path: string, language: Language, head: React.ReactElement) {
  return template
    .replace('<html lang="en">', `<html lang="${language}">`)
    .replace('<title>Thomas Peire</title>', () => renderToStaticMarkup(head))
    .replace('<div id="root"></div>', () => `<div id="root">${renderToString(<App path={path} />)}</div>`);
}

for (const page of pages) {
  for (const language of languages) {
    const path = pagePaths[page][language];
    const directory = join('dist', path);
    mkdirSync(directory, { recursive: true });
    writeFileSync(join(directory, 'index.html'), renderPage(path, language, portfolioHead(page, language)));
  }
}

writeFileSync('dist/404.html', renderPage('/404.html', 'en', (
  <>
    <title>Page not found | Thomas Peire</title>
    <meta name="robots" content="noindex" />
  </>
)));

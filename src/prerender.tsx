import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { renderToStaticMarkup, renderToString } from 'react-dom/server';
import App from './App';
import { computerHelpPath, portfolioPaths, translator, type Language } from './lib/language';

const origin = 'https://www.thomaspeire.be';
const template = readFileSync('dist/index.html', 'utf8');

if (!template.includes('<div id="root"></div>') || !template.includes('<title>Thomas Peire</title>')) {
  throw new Error('Expected the empty Vite template. Run npm run build to regenerate it.');
}

function portfolioHead(language: Language) {
  const t = translator(language);
  const url = origin + portfolioPaths[language];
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

  return (
    <>
      <title>{title}</title>
      <meta name="description" content={description} />
      <link rel="canonical" href={url} />
      <link rel="alternate" hrefLang="en" href={origin + portfolioPaths.en} />
      <link rel="alternate" hrefLang="nl" href={origin + portfolioPaths.nl} />
      <link rel="alternate" hrefLang="x-default" href={origin + portfolioPaths.en} />
      <meta property="og:type" content="website" />
      <meta property="og:url" content={url} />
      <meta property="og:locale" content={t('en_GB', 'nl_BE')} />
      <meta property="og:locale:alternate" content={t('nl_BE', 'en_GB')} />
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:image" content={image} />
      <meta property="og:image:width" content="1200" />
      <meta property="og:image:height" content="630" />
      <meta property="og:image:alt" content={t(
        'Thomas Peire, full-stack developer and DevOps engineer in Belgium',
        'Thomas Peire, fullstackontwikkelaar en DevOps-engineer in België',
      )} />
      <meta name="twitter:card" content="summary_large_image" />
      <script type="application/ld+json" dangerouslySetInnerHTML={{
        __html: JSON.stringify(profile).replace(/</g, '\\u003c'),
      }} />
    </>
  );
}

function computerHelpHead() {
  const url = origin + computerHelpPath;
  const title = 'Computerhulp en websites in regio Kortemark | Thomas Peire';
  const description = 'Laptop of pc laten herstellen, virussen verwijderen, nieuwe hardware of een website laten maken? Thomas Peire helpt je in Kortemark en heel West-Vlaanderen.';
  const service = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    '@id': url + '#service',
    url,
    name: 'Computerhulp en websites',
    description,
    provider: { '@type': 'Person', '@id': origin + '/#thomas-peire', name: 'Thomas Peire', url: origin + '/' },
    areaServed: { '@type': 'AdministrativeArea', name: 'West-Vlaanderen' },
  };

  return (
    <>
      <title>{title}</title>
      <meta name="description" content={description} />
      <link rel="canonical" href={url} />
      <meta property="og:type" content="website" />
      <meta property="og:url" content={url} />
      <meta property="og:locale" content="nl_BE" />
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:image" content={origin + '/portfolio-nl.png'} />
      <meta name="twitter:card" content="summary_large_image" />
      <script type="application/ld+json" dangerouslySetInnerHTML={{
        __html: JSON.stringify(service).replace(/</g, '\\u003c'),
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

function writePage(path: string, language: Language, head: React.ReactElement) {
  const directory = join('dist', path);
  mkdirSync(directory, { recursive: true });
  writeFileSync(join(directory, 'index.html'), renderPage(path, language, head));
}

for (const language of Object.keys(portfolioPaths) as Language[]) {
  writePage(portfolioPaths[language], language, portfolioHead(language));
}
writePage(computerHelpPath, 'nl', computerHelpHead());

writeFileSync('dist/404.html', renderPage('/404.html', 'en', (
  <>
    <title>Page not found | Thomas Peire</title>
    <meta name="robots" content="noindex" />
  </>
)));

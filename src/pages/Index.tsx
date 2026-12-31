import { ThemeProvider } from 'next-themes';
import { useEffect, useState } from 'react';
import About from '@/components/About';
import Contact from '@/components/Contact';
import Hero from '@/components/Hero';
import Homelab from '@/components/Homelab';
import Projects from '@/components/Projects';
import ThemeToggle from '@/components/ThemeToggle';
import { LanguageContext, portfolioPaths, useTranslate, type Language } from '@/lib/language';

function Header({ language }: { language: Language }) {
  const t = useTranslate();
  const [anchor, setAnchor] = useState('');

  useEffect(() => {
    function syncAnchor() {
      const { hash } = location;
      const target = document.getElementById(hash.slice(1));
      setAnchor(target?.matches('main section, .project-grid li, footer') ? hash : '');
    }

    syncAnchor();
    window.addEventListener('hashchange', syncAnchor);
    return () => window.removeEventListener('hashchange', syncAnchor);
  }, []);

  return (
    <header className="site-header">
      <a className="monogram" href="#top" aria-label={t('Thomas Peire home', 'Thomas Peire, startpagina')}>
        <img src="/monogram.svg" width="64" height="48" alt="" />
      </a>
      <nav aria-label={t('Main', 'Hoofdnavigatie')}>
        <a href="#projects">{t('Projects', 'Projecten')}</a>
        <a href="#homelab">Homelab</a>
        <a href="#about">{t('About', 'Over mij')}</a>
        <a href="#contact">Contact</a>
      </nav>
      <div className="header-controls">
        <div className="language-switch" role="group" aria-label={t('Language', 'Taal')}>
          <a href={portfolioPaths.en + anchor} lang="en" hrefLang="en" aria-label="EN, English"
            aria-current={language === 'en' ? 'page' : undefined}>
            EN
          </a>
          <span aria-hidden="true">/</span>
          <a href={portfolioPaths.nl + anchor} lang="nl" hrefLang="nl" aria-label="NL, Nederlands"
            aria-current={language === 'nl' ? 'page' : undefined}>
            NL
          </a>
        </div>
        <ThemeToggle />
      </div>
    </header>
  );
}

const Index = ({ language }: { language: Language }) => (
  <LanguageContext.Provider value={language}>
    <ThemeProvider enableSystem={false} defaultTheme="light">
      <div id="top" className="portfolio">
        <div className="page-width">
          <Header language={language} />
          <main>
            <Hero />
            <Projects />
            <Homelab />
            <About />
          </main>
          <Contact />
        </div>
      </div>
    </ThemeProvider>
  </LanguageContext.Provider>
);

export default Index;

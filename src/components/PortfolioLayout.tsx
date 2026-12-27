import { useHydrated } from '@/hooks/use-hydrated';
import { Moon, Sun } from 'lucide-react';
import { ThemeProvider, useTheme } from 'next-themes';
import type { ReactNode } from 'react';
import Contact from './Contact';
import { LanguageContext, pagePaths, portfolioPaths, useTranslate, type Language, type Page } from '@/lib/language';

function ThemeToggle() {
  const t = useTranslate();
  const { theme, setTheme } = useTheme();
  const mounted = useHydrated();
  const nextTheme = mounted && theme === 'dark' ? 'light' : 'dark';
  const Icon = nextTheme === 'light' ? Sun : Moon;

  return (
    <button
      className="theme-toggle"
      disabled={!mounted}
      aria-label={nextTheme === 'light'
        ? t('Switch to light mode', 'Licht thema inschakelen')
        : t('Switch to dark mode', 'Donker thema inschakelen')}
      onClick={() => setTheme(nextTheme)}
    >
      <Icon size={21} aria-hidden="true" />
    </button>
  );
}

type Route = { language: Language; page: Page };

function Header({ language, page }: Route) {
  const t = useTranslate();
  const home = page === 'home' ? '' : portfolioPaths[language];
  const paths = pagePaths[page];

  return (
    <header className="site-header">
      <a className="monogram" href={home || '#top'} aria-label={t('Thomas Peire home', 'Thomas Peire, startpagina')}>
        <img src="/monogram.svg" width="64" height="48" alt="" />
      </a>
      <nav aria-label={t('Main', 'Hoofdnavigatie')}>
        <a href={home + '#projects'}>{t('Projects', 'Projecten')}</a>
        <a href={home + '#homelab'}>Homelab</a>
        <a href={home + '#about'}>{t('About', 'Over mij')}</a>
        <a href="#contact">Contact</a>
      </nav>
      <div className="header-controls">
        <div className="language-switch" role="group" aria-label={t('Language', 'Taal')}>
          <a href={paths.en} lang="en" hrefLang="en" aria-label="EN, English"
            aria-current={language === 'en' ? 'page' : undefined}>
            EN
          </a>
          <span aria-hidden="true">/</span>
          <a href={paths.nl} lang="nl" hrefLang="nl" aria-label="NL, Nederlands"
            aria-current={language === 'nl' ? 'page' : undefined}>
            NL
          </a>
        </div>
        <ThemeToggle />
      </div>
    </header>
  );
}

const PortfolioLayout = ({ language, page, children }: Route & { children: ReactNode }) => (
  <LanguageContext.Provider value={language}>
    <ThemeProvider enableSystem={false} defaultTheme="light">
      <div id="top" className="portfolio">
        <div className="page-width">
          <Header language={language} page={page} />
          <main>{children}</main>
          <Contact />
        </div>
      </div>
    </ThemeProvider>
  </LanguageContext.Provider>
);

export default PortfolioLayout;

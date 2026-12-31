import { ArrowUp, ArrowUpRight, Globe2 } from 'lucide-react';
import { ThemeProvider } from 'next-themes';
import Portrait from '@/components/Portrait';
import ThemeToggle from '@/components/ThemeToggle';
import { LanguageContext, portfolioPaths } from '@/lib/language';

const email = 'mailto:thomas.peire@outlook.com?subject=Computerhulp';

const services = [
  ['Start niet op of crasht', 'Ik herstel pc’s en laptops die blijven hangen, spontaan herstarten of niets meer doen.'],
  ['Rare meldingen', 'Ik verwijder virussen, valse alarmen, pop-ups en programma’s die je nooit wilde.'],
  ['Traag of versleten', 'Een traag toestel, een batterij die op is of Windows dat opnieuw geïnstalleerd moet worden.'],
  ['Nieuwe hardware', 'Advies, verkoop en installatie van laptops, pc’s en onderdelen.'],
  ['Websites en software', 'Een website of toepassing laten maken, van het eerste ontwerp tot het onderhoud.'],
];

function trackEmail() {
  window.umami?.track('Email click', { page: 'computerhulp' });
}

const ComputerHelp = () => (
  <LanguageContext.Provider value="nl">
    <ThemeProvider enableSystem={false} defaultTheme="light">
      <div id="top" className="portfolio">
        <div className="page-width help-page">
          <header className="site-header">
            <a className="monogram" href={portfolioPaths.nl} aria-label="Thomas Peire, startpagina">
              <img src="/monogram.svg" width="64" height="48" alt="" />
            </a>
            <nav aria-label="Hoofdnavigatie">
              <a href={portfolioPaths.nl + '#about'}>Over mij</a>
              <a href="#contact">Contact</a>
            </nav>
            <div className="header-controls">
              <ThemeToggle />
            </div>
          </header>
          <main>
            <section className="intro" aria-labelledby="intro-title">
              <div className="intro-copy">
                <div className="location mono">
                  <Globe2 aria-hidden="true" size={18} />
                  Kortemark en wijde omstreken
                </div>
                <h1 id="intro-title">
                  Iets met<br /> computers<span className="period">?</span>
                </h1>
                <p className="intro-text">
                  Van een laptop die niet meer opstart tot een nieuwe pc of een website: ik help je verder.
                </p>
                <div className="intro-links">
                  <a className="project-button" href={email} onClick={trackEmail}>Stuur een mailtje</a>
                </div>
              </div>
              <Portrait label="Een lachende Thomas Peire" />
            </section>
            <section className="portfolio-section" aria-labelledby="help-title">
              <h2 id="help-title">Computerhulp en websites</h2>
              <dl className="help-list">
                {services.map(([name, description]) => (
                  <div key={name}>
                    <dt>{name}</dt>
                    <dd>{description}</dd>
                  </div>
                ))}
              </dl>
              <p className="help-region">
                Ik help mensen in Kortemark, Torhout, Diksmuide, Roeselare en de rest van West-Vlaanderen.
              </p>
            </section>
          </main>
          <footer id="contact">
            <div className="contact-content">
              <h2>Zeg hallo<span className="period">.</span></h2>
              <p className="contact-name">Thomas Peire</p>
              <div className="contact-links">
                <a href="tel:+32498822026" onClick={() => window.umami?.track('Phone click', { page: 'computerhulp' })}>
                  +32 498 82 20 26
                </a>
                <a href="https://wa.me/32498822026" data-umami-event="WhatsApp" data-umami-event-page="computerhulp">
                  WhatsApp <ArrowUpRight aria-hidden="true" />
                </a>
                <a href={email} onClick={trackEmail}>
                  thomas.peire@outlook.com <ArrowUpRight aria-hidden="true" />
                </a>
              </div>
            </div>
            <div className="colophon">
              <span suppressHydrationWarning>© {new Date().getFullYear()} Thomas Peire</span>
              <nav aria-label="Privacyverklaring">
                <a href="/privacy/" hrefLang="en">Privacy website (EN)</a>
              </nav>
              <a href="#top">Naar boven <ArrowUp size={16} aria-hidden="true" /></a>
            </div>
          </footer>
        </div>
      </div>
    </ThemeProvider>
  </LanguageContext.Provider>
);

export default ComputerHelp;

import { Moon, Sun } from 'lucide-react';
import { ThemeProvider, useTheme } from 'next-themes';
import About from '@/components/About';
import Contact from '@/components/Contact';
import Hero from '@/components/Hero';
import Homelab from '@/components/Homelab';
import Projects from '@/components/Projects';

function ThemeToggle() {
  const { theme, setTheme } = useTheme();
  const nextTheme = theme === 'dark' ? 'light' : 'dark';
  const Icon = nextTheme === 'light' ? Sun : Moon;

  return (
    <button
      className="theme-toggle"
      aria-label={`Switch to ${nextTheme} mode`}
      onClick={() => setTheme(nextTheme)}
    >
      <Icon size={21} aria-hidden="true" />
    </button>
  );
}

const Index = () => (
  <ThemeProvider enableSystem={false} defaultTheme="light">
    <div id="top" className="portfolio">
      <div className="page-width">
        <header className="site-header">
          <a className="monogram" href="#top" aria-label="Thomas Peire home">
            <img src="/monogram.svg" width="64" height="48" alt="" />
          </a>
          <nav aria-label="Main">
            <a href="#projects">Projects</a>
            <a href="#homelab">Homelab</a>
            <a href="#about">About</a>
            <a href="#contact">Contact</a>
          </nav>
          <ThemeToggle />
        </header>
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
);

export default Index;

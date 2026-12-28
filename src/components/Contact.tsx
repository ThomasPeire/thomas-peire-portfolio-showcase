import { ArrowUp, ArrowUpRight } from 'lucide-react';
import { useTranslate } from '@/lib/language';
import SocialLinks from './SocialLinks';

const Contact = () => {
  const t = useTranslate();

  return (
    <footer id="contact">
      <div className="contact-content">
        <h2>{t('Let’s talk', 'Zeg hallo')}<span className="period">.</span></h2>
        <div className="contact-links">
          <a href="mailto:thomas.peire@outlook.com" onClick={() => window.umami?.track('Email click', {})}>
            thomas.peire@outlook.com <ArrowUpRight aria-hidden="true" />
          </a>
          <SocialLinks />
        </div>
      </div>
      <div className="colophon">
        <span suppressHydrationWarning>© {new Date().getFullYear()} Thomas Peire</span>
        <nav aria-label={t('Privacy policies', 'Privacyverklaringen')}>
          <a href="/privacy/" hrefLang="en">{t('Website privacy', 'Privacy website (EN)')}</a>
          <a href="/paws-and-pines/privacy/" hrefLang="en">{t('Paws & Pines privacy', 'Privacy Paws & Pines (EN)')}</a>
          <a href="/notebook-runner/privacy/" hrefLang="en">{t('Notebook Runner privacy', 'Privacy Notebook Runner (EN)')}</a>
        </nav>
        <a href="#top">{t('Back to top', 'Naar boven')} <ArrowUp size={16} aria-hidden="true" /></a>
      </div>
    </footer>
  );
};

export default Contact;

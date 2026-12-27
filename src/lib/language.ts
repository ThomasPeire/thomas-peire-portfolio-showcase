import { createContext, useContext, useEffect, useState } from 'react';

export type Language = 'en' | 'nl';
export type Translate = (english: string, dutch: string) => string;

export const LanguageContext = createContext<Language>('en');

export function useTranslate(): Translate {
  const language = useContext(LanguageContext);
  return (english, dutch) => language === 'nl' ? dutch : english;
}

const storageKey = 'portfolio-language';

function readLanguage(): Language {
  try {
    return localStorage.getItem(storageKey) === 'nl' ? 'nl' : 'en';
  } catch {
    return 'en';
  }
}

export function usePortfolioLanguage() {
  const [language, setLanguage] = useState(readLanguage);

  useEffect(() => {
    const html = document.documentElement;
    const previousLanguage = html.lang;
    const previousTitle = document.title;
    const description = document.querySelector<HTMLMetaElement>('meta[name="description"]');
    const previousDescription = description?.content;

    html.lang = language;
    if (language === 'nl') {
      document.title = 'Thomas Peire | Fullstackontwikkelaar en DevOps-engineer';
      if (description) {
        description.content = 'Portfolio van Thomas Peire, .NET-ontwikkelaar en teamlead in België. Ontdek peerctx, Peerlab, Thuis voor Home Assistant, Notebook Runner en een homelab met vier machines.';
      }
    }

    return () => {
      html.lang = previousLanguage;
      document.title = previousTitle;
      if (description) description.content = previousDescription;
    };
  }, [language]);

  function selectLanguage(next: Language) {
    setLanguage(next);
    try {
      localStorage.setItem(storageKey, next);
    } catch {
      // The switch still works when the browser blocks storage.
    }
  }

  return { language, selectLanguage };
}

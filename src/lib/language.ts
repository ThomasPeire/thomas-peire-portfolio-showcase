import { createContext, useContext } from 'react';

export const portfolioPaths = { en: '/', nl: '/nl/' } as const;
export type Language = keyof typeof portfolioPaths;
export type Translate = (english: string, dutch: string) => string;

export function portfolioLanguage(path: string): Language | undefined {
  if (path === portfolioPaths.en || path === '/index.html') return 'en';
  if (path === portfolioPaths.nl || path === '/nl' || path === '/nl/index.html') return 'nl';
}

export const LanguageContext = createContext<Language>('en');

export function translator(language: Language): Translate {
  return (english, dutch) => language === 'nl' ? dutch : english;
}

export function useTranslate(): Translate {
  return translator(useContext(LanguageContext));
}

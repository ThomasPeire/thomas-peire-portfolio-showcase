import { createContext, useContext } from 'react';

export const portfolioPaths = { en: '/', nl: '/nl/' } as const;
export type Language = keyof typeof portfolioPaths;
export type Translate = (english: string, dutch: string) => string;

export const pagePaths = {
  home: portfolioPaths,
  peerctx: { en: '/projects/peerctx/', nl: '/nl/projecten/peerctx/' },
} as const;
export type Page = keyof typeof pagePaths;
export const pages = Object.keys(pagePaths) as Page[];
export const languages = Object.keys(portfolioPaths) as Language[];

export function portfolioRoute(path: string) {
  const clean = path.replace(/\/index\.html$/, '/');
  const normalized = clean.endsWith('/') ? clean : clean + '/';
  for (const page of pages) {
    for (const language of languages) {
      if (pagePaths[page][language] === normalized) return { page, language };
    }
  }
}

export const LanguageContext = createContext<Language>('en');

export function translator(language: Language): Translate {
  return (english, dutch) => language === 'nl' ? dutch : english;
}

export function useTranslate(): Translate {
  return translator(useContext(LanguageContext));
}

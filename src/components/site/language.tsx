import { createContext, useContext, type ReactNode, useEffect } from 'react';
import { useSearch } from '@tanstack/react-router';
import { en, type SiteContent } from '@/content/en';
import { pt } from '@/content/pt';
export type Locale = 'en' | 'pt';
const LanguageContext = createContext<{ locale: Locale; content: SiteContent }>({ locale: 'en', content: en });
export function LanguageProvider({ children }: { children: ReactNode }) {
  const search = useSearch({ from: '__root__' });
  const locale: Locale = search.lang === 'pt' ? 'pt' : 'en';
  useEffect(() => { document.documentElement.lang = locale === 'pt' ? 'pt-BR' : 'en'; }, [locale]);
  return <LanguageContext.Provider value={{ locale, content: locale === 'pt' ? pt : en }}>{children}</LanguageContext.Provider>;
}
export const useLanguage = () => useContext(LanguageContext);

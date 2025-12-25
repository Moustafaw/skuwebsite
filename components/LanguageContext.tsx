
import React, { createContext, useContext, useState, useEffect } from 'react';
import { Language } from '../types';

interface LanguageContextProps {
  lang: Language;
  toggleLanguage: () => void;
}

const LanguageContext = createContext<LanguageContextProps | undefined>(undefined);

const getInitialLang = (): Language => {
  try {
    const stored = localStorage.getItem('sku-lang') as Language | null;
    if (stored) return stored;
    const nav = (navigator.language || (navigator as any).userLanguage || 'en');
    return nav.indexOf('ar') === 0 ? 'ar' : 'en';
  } catch (e) {
    return 'en';
  }
};

export const LanguageProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [lang, setLang] = useState<Language>(() => getInitialLang());

  useEffect(() => {
    try { localStorage.setItem('sku-lang', lang); } catch (e) { /* ignore */ }
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
    document.documentElement.lang = lang;
  }, [lang]);

  const toggleLanguage = () => setLang(prev => prev === 'en' ? 'ar' : 'en');

  return (
    <LanguageContext.Provider value={{ lang, toggleLanguage }}>
      <div className={lang === 'ar' ? 'rtl' : 'ltr'}>
        {children}
      </div>
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (!context) throw new Error('useLanguage must be used within LanguageProvider');
  return context;
};

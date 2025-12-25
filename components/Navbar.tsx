
import React, { useState, useEffect } from 'react';
import { useLanguage } from './LanguageContext';
import { useTheme } from './ThemeContext';
import { translations } from '../translations';
import Logo from './Logo';
import { Globe, Moon, Sun, Menu, X, Search } from 'lucide-react';

const Navbar: React.FC<{ onSearch: () => void; onSectionChange: (section: string) => void }> = ({ onSearch, onSectionChange }) => {
  const { lang, toggleLanguage } = useLanguage();
  const { theme, toggleTheme } = useTheme();
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenu, setMobileMenu] = useState(false);
  
  const t = translations[lang];

  useEffect(() => {
    const handle = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handle);
    return () => window.removeEventListener('scroll', handle);
  }, []);

  return (
    <nav className={`fixed top-0 left-0 right-0 z-[100] transition-all duration-500 ${
      scrolled ? 'bg-white/80 dark:bg-sku-dark/80 backdrop-blur-lg shadow-xl py-3' : 'bg-transparent py-6'
    }`}>
      <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
        <div className="flex items-center gap-8">
          <button onClick={() => onSectionChange('home')} className="focus:outline-none">
            <Logo className="h-24 md:h-32 lg:h-40" />
          </button>
          <div className="hidden lg:flex gap-6">
            {Object.entries(t.nav).map(([key, label]) => (
              <button key={key} onClick={() => onSectionChange(key)} className="text-sm font-bold text-sku-dark dark:text-white tracking-wide hover:text-sku-orange transition-colors">
                {label}
              </button>
            ))}
          </div>
        </div>

        <div className="flex items-center gap-4">
          <button onClick={onSearch} className="p-2 hover:bg-sku-orange/10 rounded-full text-sku-dark dark:text-white transition-colors">
            <Search size={20} />
          </button>
          
          <button
            onClick={toggleLanguage}
            aria-label={lang === 'en' ? 'Switch language to Arabic' : 'Switch language to English'}
            className="hidden sm:flex items-center gap-1 p-2 hover:bg-sku-orange/10 rounded-full text-sku-dark dark:text-white font-bold text-xs"
          >
            <Globe size={18} />
            <span className="sr-only">{lang === 'en' ? 'Switch to Arabic' : 'Switch to English'}</span>
            <span className="ml-1">{lang === 'en' ? 'AR' : 'EN'}</span>
          </button>

          <button
            onClick={toggleTheme}
            aria-label={theme === 'light' ? 'Enable dark mode' : 'Enable light mode'}
            aria-pressed={theme === 'dark'}
            className="p-2 hover:bg-sku-orange/10 rounded-full text-sku-dark dark:text-white transition-colors"
          >
            {theme === 'light' ? <Moon size={20} /> : <Sun size={20} />}
            <span className="sr-only">{theme === 'light' ? 'Enable dark mode' : 'Enable light mode'}</span>
          </button>

          <button className="hidden sm:block bg-sku-orange text-white px-6 py-2 rounded-full font-bold text-sm hover:shadow-lg hover:scale-105 transition-all">
            {t.common.bookNow}
          </button>

          <button onClick={() => setMobileMenu(true)} className="lg:hidden text-sku-dark dark:text-white">
            <Menu size={24} />
          </button>
        </div>
      </div>

      {/* Mobile Menu Overlay */}
      {mobileMenu && (
        <div className="fixed inset-0 bg-white dark:bg-sku-dark z-[110] p-8 flex flex-col items-center justify-center gap-8">
          <button onClick={() => setMobileMenu(false)} className="absolute top-8 right-8 text-sku-dark dark:text-white">
            <X size={32} />
          </button>
          {Object.entries(t.nav).map(([key, label]) => (
            <button key={key} onClick={() => { onSectionChange(key); setMobileMenu(false); }} className="text-3xl font-serif font-bold text-sku-dark dark:text-white">
              {label}
            </button>
          ))}
          <div className="flex gap-4 mt-8">
            <button onClick={() => { toggleLanguage(); setMobileMenu(false); }} className="px-6 py-3 border border-sku-orange rounded-full text-sku-orange font-bold">
              {lang === 'en' ? 'Arabic' : 'English'}
            </button>
            <button onClick={() => { toggleTheme(); setMobileMenu(false); }} className="px-6 py-3 bg-sku-dark dark:bg-white text-white dark:text-sku-dark rounded-full font-bold">
              Toggle Mode
            </button>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;

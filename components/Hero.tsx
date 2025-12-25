
import React from 'react';
import { useLanguage } from './LanguageContext';
import { translations } from '../translations';
import { Compass } from 'lucide-react';

const Hero: React.FC<{ onExplore: () => void }> = ({ onExplore }) => {
  const { lang } = useLanguage();
  const t = translations[lang];

  return (
    <div className="relative h-screen flex items-center overflow-hidden">
      <div className="absolute inset-0 z-0">
        <video 
          autoPlay 
          muted 
          loop 
          playsInline
          className="w-full h-full object-cover opacity-50 dark:opacity-30"
          poster="https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&q=80&w=2000"
        >
          <source src="https://assets.mixkit.co/videos/preview/mixkit-top-aerial-shot-of-seashore-with-rocks-and-crystal-clear-4251-large.mp4" type="video/mp4" />
        </video>
        <div className="absolute inset-0 bg-gradient-to-b dark:from-sku-dark/60 from-transparent via-transparent to-[#EBEAE4] dark:to-sku-dark" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 pt-20">
        <div 
          className="max-w-4xl"
        >
          <div className="inline-flex items-center gap-2 bg-sku-orange/20 text-sku-orange px-4 py-2 rounded-full text-xs font-bold uppercase tracking-widest mb-6 border border-sku-orange/20">
            <Compass size={16} />
            {t.hero.slogan}
          </div>
          <h1 className="text-sku-dark dark:text-white text-6xl md:text-8xl font-serif font-bold leading-tight mb-8">
            {t.hero.title.split(',')[0]} <br />
            <span className="italic text-sku-orange">{t.hero.title.split(',')[1]}</span>
          </h1>
          <p className="text-sku-dark/90 dark:text-white/90 text-xl md:text-2xl mb-12 max-w-2xl font-medium leading-relaxed">
            {t.hero.subtitle}
          </p>
          <div>
            <button 
              onClick={onExplore}
              className="bg-sku-teal hover:bg-sku-orange text-white px-10 py-5 rounded-full font-bold text-lg shadow-2xl transition-all transform hover:scale-105"
            >
              {t.hero.cta}
            </button>
          </div>
        </div>
      </div>
      
      {/* Decorative vertical text */}
      <div className={`absolute bottom-20 ${lang === 'en' ? 'right-10' : 'left-10'} hidden xl:block`}>
        <div className="rotate-90 origin-bottom-right">
          <span className="text-sku-dark/20 dark:text-white/20 text-8xl font-black uppercase tracking-[0.5em] whitespace-nowrap">
            {t.hero.decorative}
          </span>
        </div>
      </div>
    </div>
  );
};

export default Hero;

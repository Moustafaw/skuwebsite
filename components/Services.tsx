
import React from 'react';
import { Plane, Hotel, Globe, ShieldCheck } from 'lucide-react';
import { SERVICES } from '../constants';
import { useLanguage } from './LanguageContext';
import { translations } from '../translations';

const iconMap: any = {
  Plane: <Plane size={32} />,
  Hotel: <Hotel size={32} />,
  Globe: <Globe size={32} />,
  ShieldCheck: <ShieldCheck size={32} />,
};

const Services: React.FC = () => {
  const { lang } = useLanguage();
  const t = translations[lang];

  return (
    <section id="trips" className="pt-40 pb-24 bg-sku-cream text-sku-dark overflow-hidden relative dark:bg-sku-dark dark:text-white">
      {/* Abstract Design Elements */}
      <div className="absolute top-[-10%] right-[-10%] w-[40%] h-[40%] bg-sku-teal rounded-full blur-[120px] opacity-20"></div>
      <div className="absolute bottom-[-10%] left-[-10%] w-[30%] h-[30%] bg-sku-orange rounded-full blur-[120px] opacity-10"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div 
          className="text-center mb-20"
        >
          <h2 className="text-sku-orange font-bold tracking-[0.2em] uppercase text-sm mb-4">
            {t.services.expertise}
          </h2>
          <h3
            className="text-4xl md:text-5xl font-serif font-bold leading-tight"
            dangerouslySetInnerHTML={{ __html: t.services.craftingJourneys }}
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {SERVICES.map((service, index) => (
            <div 
              key={service.id} 
              className="p-8 rounded-[2rem] border border-white/10 hover:border-sku-teal bg-white/5 hover:bg-white/10 transition-all duration-300 flex flex-col items-center text-center group"
            >
              <div className="mb-6 p-4 rounded-2xl bg-sku-teal/20 text-sku-teal group-hover:bg-sku-orange group-hover:text-white transition-all duration-500">
                {iconMap[service.icon]}
              </div>
              <h4 className="text-xl font-bold mb-4">{service.title[lang]}</h4>
              <p className="text-gray-400 text-sm leading-relaxed">
                {service.description[lang]}
              </p>
            </div>
          ))}
        </div>

        <div 
          className="mt-20 p-12 rounded-[3rem] bg-gradient-to-r from-sku-teal/20 to-sku-orange/20 border border-white/10 flex flex-col md:flex-row items-center justify-between gap-8"
        >
          <div className="max-w-xl text-center md:text-left">
            <h4 className="text-2xl font-bold mb-4">{t.services.adventureTitle}</h4>
            <p className="text-gray-300">{t.services.quoteText}</p>
          </div>
          <button className="bg-sku-orange hover:bg-d97d10 text-white px-8 py-4 rounded-full font-bold shadow-xl transition-all hover:scale-105">
            {t.services.getQuote}
          </button>
        </div>
      </div>
    </section>
  );
};

export default Services;


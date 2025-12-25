
import React from 'react';
import { DESTINATIONS } from '../data/mockData';
import { useLanguage } from './LanguageContext';
import { translations } from '../translations';
import { Destination } from '../types';
import { ArrowRight } from 'lucide-react';

const DestinationsGrid: React.FC<{ onSelect: (d: Destination) => void }> = ({ onSelect }) => {
  const { lang } = useLanguage();
  const t = translations[lang];

  return (
    <div className="pt-40 pb-24 max-w-7xl mx-auto px-6">
      <div className="mb-16">
        <h2 className="text-[#007380] font-bold tracking-[0.2em] uppercase text-sm mb-4">
          {t.sections.featuredDestinations}
        </h2>
        <h3 
          className="text-[#112229] dark:text-white text-4xl md:text-5xl font-serif font-bold"
          dangerouslySetInnerHTML={{ __html: t.sections.destinationsSubtitle }}
        />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
        {DESTINATIONS.map((dest) => (
          <div
            key={dest.id}
            className="group relative cursor-pointer"
            onClick={() => onSelect(dest)}
          >
            <div className="relative h-[450px] rounded-[2.5rem] overflow-hidden shadow-2xl">
              <img 
                src={dest.image} 
                alt="" 
                className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t dark:from-sku-dark/80 from-transparent via-transparent to-transparent opacity-60 dark:group-hover:opacity-80 group-hover:opacity-80 transition-opacity" />
              
              <div className="absolute bottom-8 left-8 right-8">
                <div className="text-sku-dark dark:text-white">
                  <span className="text-xs font-bold uppercase tracking-[0.2em] text-sku-orange block mb-2">
                    {dest.country[lang]}
                  </span>
                  <h4 className="text-4xl font-serif font-bold mb-4 text-sku-dark dark:text-white">{dest.name[lang]}</h4>
                  <p className="text-sku-dark/80 dark:text-white/80 text-sm line-clamp-2 mb-6 max-w-md">
                    {dest.description[lang]}
                  </p>
                  <button className="flex items-center gap-2 font-bold group/btn">
                    {t.common.readMore} 
                    <ArrowRight className="group-hover/btn:translate-x-1 transition-transform" />
                  </button>
                </div>
              </div>
            </div>
            {/* Visual Flare */}
            <div className="absolute -top-4 -right-4 w-24 h-24 border-2 border-sku-orange rounded-full -z-10 group-hover:scale-125 transition-transform duration-500 opacity-20" />
          </div>
        ))}
      </div>
    </div>
  );
};

export default DestinationsGrid;

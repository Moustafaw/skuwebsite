
import React from 'react';
import { HOTELS } from '../data/mockData';
import { useLanguage } from './LanguageContext';
import { translations } from '../translations';
import { Star, MapPin } from 'lucide-react';

const HotelStays: React.FC = () => {
  const { lang } = useLanguage();
  const t = translations[lang];

  return (
    <section id="hotels" className="pt-40 pb-24 bg-sku-cream text-sku-dark relative overflow-hidden dark:bg-sku-dark dark:text-white">
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div 
          className="text-center mb-16"
        >
          <h2 className="text-sku-orange font-bold tracking-[0.2em] uppercase text-sm mb-4">
            {t.sections.hotelSubtitle}
          </h2>
          <h3 className="text-4xl md:text-5xl font-serif font-bold">{t.sections.hotelBookings}</h3>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {HOTELS.map((hotel, index) => (
            <div 
              key={hotel.id}
              className="bg-white/5 border border-white/10 rounded-[2rem] overflow-hidden group hover:border-sku-teal transition-all"
            >
              <div className="relative h-64">
                <img src={hotel.image} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" alt={hotel.name[lang]} />
                <div className="absolute top-4 right-4 bg-sku-teal px-3 py-1 rounded-full text-xs font-bold flex items-center gap-1">
                  <Star size={12} fill="white" /> {hotel.rating}
                </div>
              </div>
              <div className="p-8">
                <div className="flex items-center gap-2 text-gray-400 text-xs font-bold mb-2">
                  <MapPin size={14} /> {hotel.location[lang]}
                </div>
                <h4 className="text-2xl font-bold mb-6">{hotel.name[lang]}</h4>
                <div className="flex justify-between items-center">
                  <div>
                    <span className="text-xs text-gray-500 block uppercase">{t.sections.nightly}</span>
                    <span className="text-2xl font-black text-sku-orange">${hotel.price}</span>
                  </div>
                  <button className="bg-sku-teal hover:bg-sku-orange px-6 py-2 rounded-full font-bold transition-colors">
                    {t.common.bookNow}
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HotelStays;

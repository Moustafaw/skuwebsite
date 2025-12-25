
import React from 'react';
import { DESTINATIONS } from '../constants';
import { Star, ArrowRight } from 'lucide-react';
import { useLanguage } from './LanguageContext';

const Destinations: React.FC = () => {
  const { lang } = useLanguage();

  return (
    <section id="destinations" className="py-24 bg-[#EBEAE4]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
          <div className="max-w-2xl">
            <h2 className="text-[#007380] font-bold tracking-[0.2em] uppercase text-sm mb-4">
              Our Curations
            </h2>
            <h3 className="text-[#112229] text-4xl md:text-5xl font-serif font-bold leading-tight">
              Destinations that <span className="text-[#F4911F] italic">Inspire</span> Wonder
            </h3>
          </div>
          <button className="flex items-center gap-2 text-[#112229] font-bold hover:text-[#007380] transition-colors group">
            Explore All <ArrowRight className="group-hover:translate-x-1 transition-transform" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {DESTINATIONS.map((dest) => (
            <div 
              key={dest.id} 
              className="group bg-white rounded-[2rem] overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2"
            >
              <div className="relative h-64 overflow-hidden">
                <img 
                  src={dest.image} 
                  alt={dest.name[lang]} 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-md px-3 py-1 rounded-full flex items-center gap-1">
                  <Star size={14} className="fill-[#F4911F] text-[#F4911F]" />
                  <span className="text-xs font-bold text-[#112229]">{dest.rating}</span>
                </div>
                <div className="absolute bottom-4 left-4 bg-[#007380] text-white text-[10px] font-bold uppercase tracking-wider px-3 py-1 rounded-full">
                  {dest.category}
                </div>
              </div>
              <div className="p-6">
                <p className="text-[#007380] text-xs font-bold uppercase tracking-widest mb-1">{dest.country[lang]}</p>
                <h4 className="text-[#112229] text-xl font-bold mb-3">{dest.name[lang]}</h4>
                <p className="text-gray-500 text-sm mb-6 line-clamp-2 leading-relaxed">
                  {dest.description[lang]}
                </p>
                <div className="flex justify-between items-center pt-4 border-t border-gray-100">
                  <div>
                    <span className="text-[#112229] text-sm font-medium">Starts from</span>
                    <p className="text-[#F4911F] text-xl font-bold">${dest.price}</p>
                  </div>
                  <button className="bg-[#112229] text-white p-3 rounded-xl hover:bg-[#007380] transition-colors">
                    <ArrowRight size={20} />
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

export default Destinations;
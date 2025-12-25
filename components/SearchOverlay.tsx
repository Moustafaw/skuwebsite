
import React, { useState } from 'react';
import { X, Search as SearchIcon, MapPin } from 'lucide-react';
import { useLanguage } from './LanguageContext';
import { translations } from '../translations';
import { DESTINATIONS } from '../data/mockData';
import { Destination } from '../types';

const SearchOverlay: React.FC<{ onClose: () => void; onSelect: (d: Destination) => void }> = ({ onClose, onSelect }) => {
  const { lang } = useLanguage();
  const t = translations[lang];
  const [query, setQuery] = useState('');

  const lowerCaseQuery = query.toLowerCase();
  const filtered = DESTINATIONS.filter(
    (d) =>
      d.name.en.toLowerCase().includes(lowerCaseQuery) ||
      d.name.ar.toLowerCase().includes(lowerCaseQuery) ||
      d.description.en.toLowerCase().includes(lowerCaseQuery) ||
      d.description.ar.toLowerCase().includes(lowerCaseQuery)
  );

  return (
    <div className="fixed inset-0 bg-white/90 dark:bg-sku-dark/95 z-[200] flex flex-col items-center pt-24 px-6 backdrop-blur-md animate-in fade-in duration-300">
      <button onClick={onClose} className="absolute top-10 right-10 text-sku-dark dark:text-white hover:text-sku-orange">
        <X size={40} />
      </button>

      <div className="w-full max-w-3xl">
        <div className="relative mb-12">
          <SearchIcon className="absolute left-6 top-1/2 -translate-y-1/2 text-sku-orange" size={32} />
          <input 
            autoFocus
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={t.search.placeholder}
            className="w-full bg-white/10 border-b-2 border-sku-teal p-8 pl-20 text-3xl font-serif text-sku-dark dark:text-white outline-none focus:bg-white/5 transition-all"
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {filtered.map(dest => (
            <div 
              key={dest.id}
              onClick={() => onSelect(dest)}
              className="flex items-center gap-6 p-4 rounded-2xl hover:bg-white/5 transition-colors cursor-pointer group"
            >
              <img src={dest.image} className="w-24 h-24 rounded-xl object-cover" alt={dest.name[lang]} />
              <div>
                <h5 className="text-sku-dark dark:text-white text-xl font-bold group-hover:text-sku-orange transition-colors">{dest.name[lang]}</h5>
                <div className="flex items-center gap-1 text-gray-400 text-xs mt-1">
                  <MapPin size={12} />
                  {dest.country[lang]}
                </div>
              </div>
            </div>
          ))}
          {query && filtered.length === 0 && (
            <div className="col-span-full text-center text-gray-500 py-20">
              {t.search.noResults.replace('{query}', query)}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default SearchOverlay;

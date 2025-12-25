
import React from 'react';
import { Destination } from '../types';
import { useLanguage } from './LanguageContext';
import { translations } from '../translations';
import { ArrowLeft, MapPin, Wind, Sparkles } from 'lucide-react';

const ArticlePage: React.FC<{ destination: Destination; onBack: () => void }> = ({ destination, onBack }) => {
  const { lang } = useLanguage();
  const t = translations[lang];

  return (
    <div className="bg-white dark:bg-sku-dark min-h-screen pt-40 pb-20 animate-in fade-in duration-700">
      <div className="max-w-5xl mx-auto px-6">
        <button 
          onClick={onBack}
          className="flex items-center gap-2 text-sku-teal mb-8 font-bold group"
        >
          <ArrowLeft size={20} className="group-hover:-translate-x-1 transition-transform" />
          {t.common.back}
        </button>

        <header className="mb-12">
          <div className="flex items-center gap-2 text-sku-orange font-bold uppercase tracking-widest text-sm mb-4">
            <MapPin size={16} />
            {destination.country[lang]}
          </div>
          <h1 className="text-5xl md:text-7xl font-serif font-bold dark:text-white mb-6 leading-tight">
            {destination.name[lang]}
          </h1>
          <div className="flex flex-wrap gap-4">
            <span className="bg-sku-teal/10 text-sku-teal px-4 py-1 rounded-full text-xs font-bold uppercase">
              {destination.vibe[lang]}
            </span>
          </div>
        </header>

        <div className="relative h-[500px] rounded-[3rem] overflow-hidden shadow-2xl mb-16">
          <img src={destination.image} className="w-full h-full object-cover" alt={destination.name[lang]} />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-16">
          <div className="lg:col-span-2">
            <h2 className="text-3xl font-serif font-bold dark:text-white mb-6">{t.article.aboutExperience}</h2>
            <p className="text-lg text-gray-600 dark:text-gray-300 leading-relaxed mb-12">
              {destination.description[lang]}
            </p>

            <h3 className="text-2xl font-serif font-bold dark:text-white mb-6">{t.article.keyHighlights}</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-16">
              {destination.highlights[lang].map((h, i) => (
                <div key={i} className="flex items-center gap-3 p-4 rounded-2xl bg-gray-50 dark:bg-white/5 border border-gray-100 dark:border-white/10">
                  <Sparkles size={18} className="text-sku-orange" />
                  <span className="font-bold text-sm dark:text-white">{h}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="space-y-8">
            <div className="p-8 bg-sku-teal rounded-[2rem] text-white shadow-xl">
              <h4 className="text-xl font-bold mb-6 flex items-center gap-2">
                <Wind size={20} />
                {t.article.recommendedActivities}
              </h4>
              <ul className="space-y-4">
                {destination.activities[lang].map((a, i) => (
                  <li key={i} className="flex items-center gap-2 text-sm border-b border-white/10 pb-2">
                    <span className="w-1.5 h-1.5 bg-sku-orange rounded-full" />
                    {a}
                  </li>
                ))}
              </ul>
              <button className="w-full bg-white text-sku-teal py-3 rounded-full font-bold mt-8 hover:bg-sku-orange hover:text-white transition-all">
                {t.article.planTrip}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ArticlePage;

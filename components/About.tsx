
import React from 'react';
import { useLanguage } from './LanguageContext';
import { translations } from '../translations';

const About: React.FC = () => {
  const { lang } = useLanguage();
  const t = translations[lang];

  return (
    <section id="about" className="pt-40 pb-24 bg-white dark:bg-sku-dark dark:text-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div 
            className="relative"
          >
            <div className="relative rounded-[2rem] overflow-hidden shadow-2xl z-10">
              <img 
                src="https://images.unsplash.com/photo-1516026672322-bc52d61a55d5?auto=format&fit=crop&q=80&w=1000" 
                alt="Travelers exploring" 
                className="w-full aspect-[4/5] object-cover"
              />
            </div>
            {/* Decorative Elements */}
            <div className="absolute top-[-20px] left-[-20px] w-full h-full border-2 border-sku-teal rounded-[2rem] -z-0"></div>
            <div className="absolute -bottom-10 -right-10 bg-cream dark:bg-sku-dark p-8 rounded-3xl shadow-xl z-20 max-w-xs hidden md:block">
              <p className="text-sku-dark dark:text-white font-bold text-lg mb-2">{t.about.vision}</p>
              <p className="text-gray-500 dark:text-gray-400 text-sm italic">{t.about.visionDesc}</p>
            </div>
          </div>

          <div>
            <h2 className="text-sku-orange font-bold tracking-[0.2em] uppercase text-sm mb-4">
              {t.about.mission}
            </h2>
            <h3 className="text-sku-dark dark:text-white text-4xl md:text-5xl font-serif font-bold leading-tight mb-8"
              dangerouslySetInnerHTML={{ __html: t.about.aboutTitle }}
            />
            <p className="text-gray-600 dark:text-gray-300 text-lg leading-relaxed mb-4">
              {t.about.missionDesc1}
            </p>
            <p className="text-gray-600 dark:text-gray-300 text-lg leading-relaxed mb-8">
              {t.about.missionDesc2}
            </p>
            
            <h4 className="text-2xl font-serif font-bold text-sku-dark dark:text-white mb-6">🎯 {t.about.coreFocus}</h4>
            <div className="space-y-6 mb-12">
              <div className="flex gap-4">
                <div className="flex-shrink-0">
                  <span role="img" aria-label="pyramids">🏛️</span>
                </div>
                <div>
                  <h4 className="text-sku-dark dark:text-white font-bold text-lg">{t.about.culturalTourism}</h4>
                  <p className="text-gray-500 dark:text-gray-400 text-sm">{t.about.culturalTourismDesc}</p>
                </div>
              </div>
              <div className="flex gap-4">
                <div className="flex-shrink-0">
                  <span role="img" aria-label="sparkles">✨</span>
                </div>
                <div>
                  <h4 className="text-sku-dark dark:text-white font-bold text-lg">{t.about.entertainmentTourism}</h4>
                  <p className="text-gray-500 dark:text-gray-400 text-sm">{t.about.entertainmentTourismDesc}</p>
                </div>
              </div>
              <div className="flex gap-4">
                <div className="flex-shrink-0">
                  <span role="img" aria-label="gem">💎</span>
                </div>
                <div>
                  <h4 className="text-sku-dark dark:text-white font-bold text-lg">{t.about.hiddenGemsTourism}</h4>
                  <p className="text-gray-500 dark:text-gray-400 text-sm">{t.about.hiddenGemsTourismDesc}</p>
                </div>
              </div>
              <div className="flex gap-4">
                <div className="flex-shrink-0">
                  <span role="img" aria-label="hospital">🏥</span>
                </div>
                <div>
                  <h4 className="text-sku-dark dark:text-white font-bold text-lg">{t.about.medicalTourism}</h4>
                  <p className="text-gray-500 dark:text-gray-400 text-sm">{t.about.medicalTourismDesc}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;

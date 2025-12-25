
import React from 'react';
import { TESTIMONIALS } from '../constants';
import { Quote } from 'lucide-react';
import { useLanguage } from './LanguageContext';
import { translations } from '../translations';

const Testimonials: React.FC = () => {
  const { lang } = useLanguage();
  const t = translations[lang];

  return (
    <section id="blog" className="pt-40 pb-24 bg-[#EBEAE4] dark:bg-sku-dark dark:text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div 
          className="text-center mb-16"
        >
          <h2 className="text-sku-orange font-bold tracking-[0.2em] uppercase text-sm mb-4">
            {t.testimonials.title}
          </h2>
          <h3 className="text-sku-dark dark:text-white text-4xl md:text-5xl font-serif font-bold leading-tight">
            <span dangerouslySetInnerHTML={{ __html: t.testimonials.subtitle }} />
          </h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {TESTIMONIALS.map((testimonial, index) => (
            <div 
              key={testimonial.id} 
              className="bg-white dark:bg-sku-dark p-8 rounded-[2rem] shadow-md hover:shadow-xl transition-all flex flex-col justify-between"
            >
              <div>
                <Quote className="text-sku-orange/20 mb-6" size={48} />
                <p className="text-sku-dark dark:text-gray-300 text-lg italic leading-relaxed mb-8">
                  "{testimonial.content[lang]}"
                </p>
              </div>
              <div className="flex items-center gap-4">
                <img 
                  src={testimonial.avatar} 
                  alt={testimonial.name[lang]} 
                  className="w-12 h-12 rounded-full object-cover ring-2 ring-sku-teal/20"
                />
                <div>
                  <h4 className="text-sku-dark dark:text-white font-bold">{testimonial.name[lang]}</h4>
                  <p className="text-gray-400 text-xs font-medium uppercase tracking-wider">{testimonial.role[lang]}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;

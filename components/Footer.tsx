
import React from 'react';
import Logo from './Logo';
import { Instagram, Facebook, Twitter, Youtube, Mail, Phone, MapPin } from 'lucide-react';
import { useLanguage } from './LanguageContext';
import { translations } from '../translations';

const Footer: React.FC<{ onSectionChange?: (section: string) => void }> = ({ onSectionChange }) => {
  const { lang } = useLanguage();
  const t = translations[lang];

  const quickLinks = [
    { key: 'home', label: t.nav.home, href: '#' },
    { key: 'hotels', label: t.nav.hotels, href: '#hotels' },
    { key: 'trips', label: t.nav.trips, href: '#trips' },
    { key: 'about', label: t.nav.about, href: '#about' },
    { key: 'blog', label: t.nav.blog, href: '#blog' },
  ];

  const legalLinks = [
    { label: t.footer.privacyPolicy, href: '#' },
    { label: t.footer.termsOfService, href: '#' },
    { label: t.footer.bookingPolicy, href: '#' },
    { label: t.footer.refunds, href: '#' },
  ];

  return (
    <footer className="bg-sku-cream text-sku-dark pt-24 pb-12 dark:bg-sku-dark dark:text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-20">
          <div className="space-y-8">
            <Logo className="h-16 brightness-0 invert opacity-90" />
            <p className="text-gray-400 leading-relaxed max-w-xs">
              {t.footer.description}
            </p>
            <div className="flex gap-4">
              {[Instagram, Facebook, Twitter, Youtube].map((Icon, idx) => (
                <a key={idx} href="#" className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center hover:bg-sku-orange hover:border-sku-orange transition-all">
                  <Icon size={18} />
                </a>
              ))}
            </div>
          </div>

          <div>
            <h4 className="text-lg font-bold mb-8">{t.footer.quickLinks}</h4>
            <ul className="space-y-4">
              {quickLinks.map((link) => (
                <li key={link.label}>
                  <button
                    onClick={() => onSectionChange && onSectionChange(link.key)}
                    className="text-gray-400 hover:text-sku-teal transition-colors text-left"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-bold mb-8">{t.footer.legal}</h4>
            <ul className="space-y-4">
              {legalLinks.map((link) => (
                <li key={link.label}>
                  <a href={link.href} className="text-gray-400 hover:text-sku-teal transition-colors">{link.label}</a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-bold mb-8">{t.footer.contactUs}</h4>
            <ul className="space-y-6">
              <li className="flex gap-4 items-start">
                <MapPin className="text-sku-orange shrink-0" size={20} />
                <span className="text-gray-400 text-sm">{t.footer.address}</span>
              </li>
              <li className="flex gap-4 items-center">
                <Phone className="text-sku-orange shrink-0" size={20} />
                <span className="text-gray-400 text-sm">{t.footer.phone}</span>
              </li>
              <li className="flex gap-4 items-center">
                <Mail className="text-sku-orange shrink-0" size={20} />
                <span className="text-gray-400 text-sm">{t.footer.email}</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-12 border-t border-white/10 text-center text-gray-500 text-sm">
          <p>{t.footer.copyright.replace('{year}', new Date().getFullYear().toString())}</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

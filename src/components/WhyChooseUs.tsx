import React from 'react';
import {
  Clock,
  Compass,
  Crown,
  Eye,
  Layers,
  MapPin,
  MessageSquare,
  Palette,
} from 'lucide-react';
import { Language } from '../config/BusinessConfig';
import { translations } from '../i18n/translations';

interface WhyChooseUsProps {
  language: Language;
}

const VALUE_ICONS = [
  Compass,
  Palette,
  Eye,
  Crown,
  Layers,
  MessageSquare,
  MapPin,
  Clock,
];

export const WhyChooseUs: React.FC<WhyChooseUsProps> = ({ language }) => {
  const t = translations[language].whyChooseUs;

  return (
    <section id="why-us" className="bg-[#EDE3D2] text-[#11100E] py-20 sm:py-24 lg:py-28">
      <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto text-center">
          <p className="text-xs font-medium tracking-[0.25em] uppercase text-[#B58A3C]">
            {t.eyebrow}
          </p>
          <h2
            className={`mt-3 text-balance font-display font-medium text-[#11100E] ${
              language === 'ur'
                ? 'font-urdu text-3xl sm:text-4xl lg:text-5xl leading-[1.8]'
                : 'text-3xl sm:text-4xl lg:text-5xl leading-[1.1]'
            }`}
          >
            {t.heading}
          </h2>
          <div className="mt-5 mb-5 flex items-center justify-center gap-3" aria-hidden="true">
            <span className="h-[1px] w-12 bg-[#B58A3C]/70" />
            <span className="h-1.5 w-1.5 rotate-45 bg-[#B58A3C]" />
            <span className="h-[1px] w-12 bg-[#B58A3C]/70" />
          </div>
          <p
            className={`text-[#766B5E] ${
              language === 'ur' ? 'font-urdu text-base' : 'text-sm sm:text-base leading-relaxed'
            }`}
          >
            {t.supporting}
          </p>
        </div>

        <div className="mt-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {t.values.map((item, idx) => {
            const Icon = VALUE_ICONS[idx % VALUE_ICONS.length];
            return (
              <div
                key={item.title}
                className="bg-[#F7F0E5] border border-[#B58A3C]/25 p-6 sm:p-7 flex flex-col transition-colors duration-200 hover:border-[#B58A3C]"
              >
                <div className="w-10 h-10 rounded-sm border border-[#B58A3C]/40 bg-[#FAF6ED] flex items-center justify-center text-[#B58A3C]">
                  <Icon className="w-5 h-5 stroke-[1.5]" aria-hidden="true" />
                </div>
                <h3
                  className={`mt-5 font-display font-semibold text-[#11100E] ${
                    language === 'ur' ? 'font-urdu text-xl leading-[1.7]' : 'text-xl leading-snug'
                  }`}
                >
                  {item.title}
                </h3>
                <p
                  className={`mt-2.5 text-[#766B5E] ${
                    language === 'ur' ? 'font-urdu text-sm' : 'text-sm leading-relaxed'
                  }`}
                >
                  {item.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

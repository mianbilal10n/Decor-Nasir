import React from 'react';
import { Language } from '../config/BusinessConfig';
import { translations } from '../i18n/translations';

interface CelebrationMarqueeProps {
  language: Language;
}

export const CelebrationMarquee: React.FC<CelebrationMarqueeProps> = ({ language }) => {
  const items = translations[language].marquee;

  const renderSequence = (keyPrefix: string) =>
    items.map((word, index) => {
      const isGold = index % 2 === 1;
      return (
        <span key={`${keyPrefix}-${index}`} className="inline-flex items-center shrink-0">
          <span
            className={`font-display text-2xl sm:text-3xl lg:text-4xl tracking-[0.14em] uppercase whitespace-nowrap ${
              isGold ? 'text-[#D6B56D] font-medium' : 'marquee-outline font-semibold'
            } ${language === 'ur' ? 'font-urdu text-xl sm:text-2xl tracking-normal' : ''}`}
          >
            {word}
          </span>
          <span
            className="mx-6 sm:mx-8 text-[#B58A3C]/70 text-sm select-none"
            aria-hidden="true"
          >
            ·
          </span>
        </span>
      );
    });

  return (
    <section
      aria-label="Celebration categories"
      className="bg-[#11100E] border-y border-[#B58A3C]/35 py-5 sm:py-6 overflow-hidden marquee-wrapper"
    >
      <div className="flex w-max animate-dbn-marquee">
        <div className="flex items-center shrink-0">{renderSequence('a')}</div>
        <div className="flex items-center shrink-0" aria-hidden="true">
          {renderSequence('b')}
        </div>
      </div>
    </section>
  );
};

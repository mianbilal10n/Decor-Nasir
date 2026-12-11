import React from 'react';
import { BusinessConfig, Language } from '../config/BusinessConfig';
import { translations } from '../i18n/translations';
import { WhatsAppButton } from './WhatsAppButton';

interface DecorationCollectionsProps {
  language: Language;
}

export const DecorationCollections: React.FC<DecorationCollectionsProps> = ({ language }) => {
  const t = translations[language].collections;

  return (
    <section
      id="collections"
      className="bg-[#11100E] text-[#FAF6ED] py-20 sm:py-24 lg:py-28 border-t border-[#B58A3C]/25"
    >
      <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto text-center">
          <p className="text-xs font-medium tracking-[0.25em] uppercase text-[#D6B56D]">
            {t.eyebrow}
          </p>
          <h2
            className={`mt-3 text-balance font-display font-medium text-[#FAF6ED] ${
              language === 'ur'
                ? 'font-urdu text-3xl sm:text-4xl lg:text-5xl leading-[1.8]'
                : 'text-3xl sm:text-4xl lg:text-5xl leading-[1.1]'
            }`}
          >
            {t.heading}
          </h2>
          <div className="mt-5 mb-5 flex items-center justify-center gap-3" aria-hidden="true">
            <span className="h-[1px] w-12 bg-[#B58A3C]/70" />
            <span className="h-1.5 w-1.5 rotate-45 bg-[#D6B56D]" />
            <span className="h-[1px] w-12 bg-[#B58A3C]/70" />
          </div>
          <p
            className={`text-[#EDE3D2]/80 ${
              language === 'ur' ? 'font-urdu text-base' : 'text-sm sm:text-base leading-relaxed'
            }`}
          >
            {t.supporting}
          </p>
        </div>

        <div className="mt-14 grid grid-cols-1 md:grid-cols-2 gap-8">
          {BusinessConfig.collections.map((collection, index) => (
            <article
              key={collection.id}
              className="group bg-[#090909] border border-[#B58A3C]/30 overflow-hidden flex flex-col transition-colors duration-300 hover:border-[#D6B56D]"
            >
              <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#11100E]">
                <img
                  src={collection.image}
                  alt={collection.imageAlt[language]}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  loading="lazy"
                  decoding="async"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#090909] via-[#090909]/25 to-transparent pointer-events-none" />
                <div className="absolute bottom-4 inset-x-6 flex items-end justify-between">
                  <span className="text-[11px] tracking-[0.22em] uppercase text-[#D6B56D] tabular-nums">
                    0{index + 1} · {collection.subtitle[language]}
                  </span>
                </div>
              </div>

              <div className="p-7 sm:p-8 flex flex-col flex-1 justify-between">
                <div>
                  <h3
                    className={`font-display font-medium text-[#FAF6ED] ${
                      language === 'ur' ? 'font-urdu text-2xl leading-[1.8]' : 'text-2xl sm:text-3xl'
                    }`}
                  >
                    {collection.title[language]}
                  </h3>
                  <p
                    className={`mt-3 text-[#EDE3D2]/80 ${
                      language === 'ur' ? 'font-urdu text-sm sm:text-base' : 'text-sm sm:text-base leading-relaxed'
                    }`}
                  >
                    {collection.description[language]}
                  </p>
                </div>

                <div className="mt-7 pt-5 border-t border-[#D6B56D]/15">
                  <WhatsAppButton
                    language={language}
                    variant="outline"
                    size="sm"
                    label={t.cta}
                    message={collection.whatsappMessage}
                  />
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

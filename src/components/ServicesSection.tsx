import React, { useState } from 'react';
import { ChevronDown, ChevronUp } from 'lucide-react';
import { BusinessConfig, Language } from '../config/BusinessConfig';
import { translations } from '../i18n/translations';
import { WhatsAppButton } from './WhatsAppButton';

interface ServicesSectionProps {
  language: Language;
}

export const ServicesSection: React.FC<ServicesSectionProps> = ({ language }) => {
  const [showAdditional, setShowAdditional] = useState(true);
  const t = translations[language].services;

  const publishedServices = BusinessConfig.services.filter((s) => s.published);
  const featuredServices = publishedServices.filter((s) => s.isFeatured);
  const additionalServices = publishedServices.filter((s) => !s.isFeatured);

  return (
    <section id="services" className="bg-[#EDE3D2] text-[#11100E] py-20 sm:py-24 lg:py-28">
      <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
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

        {/* Featured Visual Service Cards */}
        <div className="mt-14 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
          {featuredServices.map((service, idx) => (
            <article
              key={service.id}
              className="group bg-[#F7F0E5] border border-[#B58A3C]/25 flex flex-col overflow-hidden transition-colors duration-300 hover:border-[#B58A3C]"
            >
              {service.image && (
                <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#11100E]">
                  <img
                    src={service.image}
                    alt={service.imageAlt[language]}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    loading="lazy"
                    decoding="async"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#090909]/45 via-transparent to-transparent pointer-events-none" />
                </div>
              )}

              <div className="p-6 sm:p-7 flex flex-col flex-1">
                <span className="text-[11px] tracking-[0.2em] uppercase text-[#B58A3C] tabular-nums">
                  {String(idx + 1).padStart(2, '0')}
                </span>
                <h3
                  className={`mt-2 font-display font-semibold text-[#11100E] ${
                    language === 'ur' ? 'font-urdu text-xl leading-[1.8]' : 'text-2xl leading-snug'
                  }`}
                >
                  {service.title[language]}
                </h3>
                <p
                  className={`mt-3 text-[#766B5E] flex-1 ${
                    language === 'ur' ? 'font-urdu text-sm' : 'text-sm leading-relaxed'
                  }`}
                >
                  {service.description[language]}
                </p>

                <div className="mt-6 pt-5 border-t border-[#B58A3C]/20">
                  <WhatsAppButton
                    language={language}
                    variant="dark"
                    size="sm"
                    fullWidth
                    label={t.cta}
                    message={service.whatsappMessage}
                  />
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* Additional & Customizable Services */}
        {additionalServices.length > 0 && (
          <div className="mt-16 pt-12 border-t border-[#B58A3C]/30">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
              <div>
                <h3
                  className={`font-display font-medium text-[#11100E] ${
                    language === 'ur' ? 'font-urdu text-2xl' : 'text-2xl sm:text-3xl'
                  }`}
                >
                  {t.additionalTitle}
                </h3>
                <p
                  className={`mt-2 text-[#766B5E] max-w-2xl ${
                    language === 'ur' ? 'font-urdu text-sm' : 'text-sm'
                  }`}
                >
                  {t.additionalSubtitle}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setShowAdditional((prev) => !prev)}
                aria-expanded={showAdditional}
                className="inline-flex items-center gap-2 self-start sm:self-auto px-4 py-2 text-xs tracking-[0.16em] uppercase font-medium text-[#11100E] border border-[#B58A3C]/50 bg-[#F7F0E5] hover:border-[#B58A3C] rounded-sm transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <span>{showAdditional ? t.showLessLabel : t.showAllLabel}</span>
                {showAdditional ? (
                  <ChevronUp className="w-4 h-4 text-[#B58A3C]" />
                ) : (
                  <ChevronDown className="w-4 h-4 text-[#B58A3C]" />
                )}
              </button>
            </div>

            {showAdditional && (
              <div className="mt-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {additionalServices.map((service, idx) => (
                  <article
                    key={service.id}
                    className="bg-[#F7F0E5] border border-[#B58A3C]/25 p-6 flex flex-col justify-between hover:border-[#B58A3C] transition-colors"
                  >
                    <div>
                      <span className="text-[11px] tracking-[0.2em] uppercase text-[#B58A3C] tabular-nums">
                        {String(featuredServices.length + idx + 1).padStart(2, '0')}
                      </span>
                      <h4
                        className={`mt-2 font-display font-semibold text-[#11100E] ${
                          language === 'ur' ? 'font-urdu text-lg leading-[1.8]' : 'text-xl'
                        }`}
                      >
                        {service.title[language]}
                      </h4>
                      <p
                        className={`mt-2.5 text-[#766B5E] ${
                          language === 'ur' ? 'font-urdu text-sm' : 'text-sm leading-relaxed'
                        }`}
                      >
                        {service.description[language]}
                      </p>
                    </div>
                    <div className="mt-5 pt-4 border-t border-[#B58A3C]/20">
                      <WhatsAppButton
                        language={language}
                        variant="ivory"
                        size="sm"
                        fullWidth
                        label={t.cta}
                        message={service.whatsappMessage}
                      />
                    </div>
                  </article>
                ))}
              </div>
            )}
          </div>
        )}
      </div>
    </section>
  );
};

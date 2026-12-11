import React from 'react';
import { BusinessConfig, Language } from '../config/BusinessConfig';
import { translations } from '../i18n/translations';
import { WhatsAppButton } from './WhatsAppButton';

interface AboutSectionProps {
  language: Language;
}

export const AboutSection: React.FC<AboutSectionProps> = ({ language }) => {
  const t = translations[language].about;

  return (
    <section id="about" className="bg-[#FAF6ED] text-[#11100E] py-20 sm:py-24 lg:py-28">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-stretch">
          {/* Editorial Framed Photograph */}
          <div className="lg:col-span-5 flex flex-col">
            <div className="relative flex-1 min-h-[400px] sm:min-h-[500px] bg-[#11100E] p-3 border border-[#B58A3C]/40">
              <div className="relative w-full h-full overflow-hidden">
                <img
                  src={BusinessConfig.aboutImage}
                  alt={
                    language === 'ur'
                      ? 'ملتان میں ڈیکور بائی ناصر کی جانب سے آئیوری اور کرسٹل فانوسوں سے سجایا گیا شادی اسٹیج'
                      : 'Ivory draped wedding stage with tiered crystal chandeliers styled by Decor By Nasir in Multan'
                  }
                  className="w-full h-full object-cover"
                  loading="lazy"
                  decoding="async"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#090909]/60 via-transparent to-transparent pointer-events-none" />
                <div className="absolute bottom-4 inset-x-4 flex items-center justify-between text-[#FAF6ED] text-[11px] tracking-[0.2em] uppercase">
                  <span>{BusinessConfig.businessName}</span>
                  <span className="text-[#D6B56D]">{BusinessConfig.city[language]}</span>
                </div>
              </div>
            </div>
          </div>

          {/* Brand Introduction Text Column */}
          <div className="lg:col-span-7 flex flex-col justify-center">
            <p className="text-xs font-medium tracking-[0.24em] uppercase text-[#B58A3C]">
              {t.eyebrow}
            </p>
            <div className="mt-3 mb-6 h-[1px] w-16 bg-[#B58A3C]" aria-hidden="true" />

            <h2
              className={`text-balance text-[#11100E] font-display font-medium ${
                language === 'ur'
                  ? 'font-urdu text-2xl sm:text-4xl leading-[1.9]'
                  : 'text-3xl sm:text-4xl lg:text-5xl leading-[1.12]'
              }`}
            >
              {t.heading}
            </h2>

            <p
              className={`mt-6 text-[#11100E]/85 ${
                language === 'ur' ? 'font-urdu text-base sm:text-lg' : 'text-base sm:text-lg leading-relaxed'
              }`}
            >
              {t.lead}
            </p>

            <p
              className={`mt-4 text-[#766B5E] ${
                language === 'ur' ? 'font-urdu text-sm sm:text-base' : 'text-sm sm:text-base leading-relaxed'
              }`}
            >
              {t.body}
            </p>

            {/* Grounded Fact Grid (no invented years, counts, or awards) */}
            <dl className="mt-8 pt-8 border-t border-[#B58A3C]/30 grid grid-cols-2 sm:grid-cols-4 gap-6">
              {t.highlights.map((item) => (
                <div key={item.label}>
                  <dt className="text-[11px] tracking-[0.18em] uppercase text-[#766B5E]">
                    {item.label}
                  </dt>
                  <dd className="mt-1.5 font-display text-xl font-semibold text-[#11100E] tabular-nums">
                    {item.value}
                  </dd>
                </div>
              ))}
            </dl>

            <div className="mt-9 flex flex-wrap items-center gap-4">
              <WhatsAppButton
                language={language}
                variant="dark"
                size="md"
                label={t.cta}
                message={BusinessConfig.whatsappPresets.general}
              />
              <a
                href="#inquiry"
                className="px-6 py-3 text-xs sm:text-sm tracking-[0.15em] uppercase font-medium text-[#11100E] border border-[#11100E]/25 hover:border-[#B58A3C] hover:text-[#B58A3C] transition-colors rounded-sm whitespace-nowrap"
              >
                {translations[language].hero.secondaryCta}
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

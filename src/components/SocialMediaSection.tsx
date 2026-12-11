import React from 'react';
import { BusinessConfig, Language } from '../config/BusinessConfig';
import { translations } from '../i18n/translations';

interface SocialMediaSectionProps {
  language: Language;
}

const InstagramIcon: React.FC<{ className?: string }> = ({ className = 'w-4 h-4' }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" className={className} aria-hidden="true">
    <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
    <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
  </svg>
);

const TikTokIcon: React.FC<{ className?: string }> = ({ className = 'w-4 h-4' }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
    <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64c.298 0 .593.057.87.168V9.43a6.33 6.33 0 0 0-.87-.06A6.34 6.34 0 0 0 3 15.71 6.34 6.34 0 0 0 9.34 22a6.34 6.34 0 0 0 6.34-6.34V8.7a8.16 8.16 0 0 0 4.77 1.52V6.76a4.85 4.85 0 0 1-.86-.07z" />
  </svg>
);

const SHOWCASE_IMAGES = [
  BusinessConfig.portfolioItems[0],
  BusinessConfig.portfolioItems[3],
  BusinessConfig.portfolioItems[9],
  BusinessConfig.portfolioItems[10],
];

export const SocialMediaSection: React.FC<SocialMediaSectionProps> = ({ language }) => {
  const t = translations[language].social;

  return (
    <section
      id="social"
      className="bg-[#090909] text-[#FAF6ED] py-20 sm:py-24 border-y border-[#B58A3C]/25"
    >
      <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8">
          <div className="max-w-2xl">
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
            <p
              className={`mt-4 text-[#EDE3D2]/80 ${
                language === 'ur' ? 'font-urdu text-base' : 'text-sm sm:text-base leading-relaxed'
              }`}
            >
              {t.supporting}
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 shrink-0">
            <a
              href={BusinessConfig.social.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2.5 px-6 py-3.5 text-xs sm:text-sm font-medium tracking-[0.14em] uppercase bg-[#D6B56D] text-[#090909] hover:bg-[#B58A3C] hover:text-[#FAF6ED] rounded-sm transition-colors whitespace-nowrap"
            >
              <InstagramIcon className="w-4 h-4" />
              <span>{t.instagramBtn}</span>
            </a>

            <a
              href={BusinessConfig.social.tiktok}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2.5 px-6 py-3.5 text-xs sm:text-sm font-medium tracking-[0.14em] uppercase text-[#FAF6ED] border border-[#B58A3C]/60 hover:border-[#D6B56D] hover:text-[#D6B56D] rounded-sm transition-colors whitespace-nowrap"
            >
              <TikTokIcon className="w-4 h-4" />
              <span>{t.tiktokBtn}</span>
            </a>
          </div>
        </div>

        <div className="mt-12 grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          {SHOWCASE_IMAGES.map((item) => (
            <a
              key={item.id}
              href={BusinessConfig.social.instagram}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${item.title[language]} — ${t.instagramBtn}`}
              className="group relative aspect-[3/4] overflow-hidden border border-[#B58A3C]/25 bg-[#11100E]"
            >
              <img
                src={item.image}
                alt={item.title[language]}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                loading="lazy"
                decoding="async"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#090909]/80 via-transparent to-transparent pointer-events-none" />
              <div className="absolute bottom-3 inset-x-3 text-xs text-[#FAF6ED]/90 font-medium truncate">
                {item.title[language]}
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
};

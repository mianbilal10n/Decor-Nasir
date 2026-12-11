import React from 'react';
import { BusinessConfig, Language } from '../config/BusinessConfig';
import { translations } from '../i18n/translations';
import { DecorByNasirLogo } from './DecorByNasirLogo';
import { WhatsAppButton } from './WhatsAppButton';

interface FooterProps {
  language: Language;
}

export const Footer: React.FC<FooterProps> = ({ language }) => {
  const t = translations[language];
  const featuredServices = BusinessConfig.services.filter((s) => s.published).slice(0, 6);

  return (
    <footer className="bg-[#090909] text-[#FAF6ED] border-t border-[#B58A3C]/35 pt-16 pb-10">
      <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-14 border-b border-[#D6B56D]/20">
          {/* Brand Column */}
          <div className="lg:col-span-4 space-y-5">
            <DecorByNasirLogo variant="primary" theme="dark" />
            <p
              className={`text-sm text-[#EDE3D2]/75 max-w-sm ${
                language === 'ur' ? 'font-urdu text-sm' : 'leading-relaxed'
              }`}
            >
              {t.footer.intro}
            </p>
            <div className="pt-2">
              <WhatsAppButton
                language={language}
                variant="gold"
                size="sm"
                message={BusinessConfig.whatsappPresets.general}
              />
            </div>
          </div>

          {/* Quick Navigation */}
          <div className="lg:col-span-2">
            <h3 className="text-xs font-medium tracking-[0.2em] uppercase text-[#D6B56D]">
              {t.footer.quickNav}
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-[#EDE3D2]/80">
              <li>
                <a href="#home" className="hover:text-[#D6B56D] transition-colors">
                  {t.nav.home}
                </a>
              </li>
              <li>
                <a href="#about" className="hover:text-[#D6B56D] transition-colors">
                  {t.nav.about}
                </a>
              </li>
              <li>
                <a href="#services" className="hover:text-[#D6B56D] transition-colors">
                  {t.nav.services}
                </a>
              </li>
              <li>
                <a href="#portfolio" className="hover:text-[#D6B56D] transition-colors">
                  {t.nav.work}
                </a>
              </li>
              <li>
                <a href="#why-us" className="hover:text-[#D6B56D] transition-colors">
                  {t.nav.whyUs}
                </a>
              </li>
              <li>
                <a href="#faq" className="hover:text-[#D6B56D] transition-colors">
                  {t.nav.faq}
                </a>
              </li>
              <li>
                <a href="#contact" className="hover:text-[#D6B56D] transition-colors">
                  {t.nav.contact}
                </a>
              </li>
            </ul>
          </div>

          {/* Decoration Services */}
          <div className="lg:col-span-3">
            <h3 className="text-xs font-medium tracking-[0.2em] uppercase text-[#D6B56D]">
              {t.footer.servicesTitle}
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-[#EDE3D2]/80">
              {featuredServices.map((srv) => (
                <li key={srv.id}>
                  <a href="#services" className="hover:text-[#D6B56D] transition-colors">
                    {srv.title[language]}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Direct Contact & Service Area */}
          <div className="lg:col-span-3 space-y-3 text-sm text-[#EDE3D2]/80">
            <h3 className="text-xs font-medium tracking-[0.2em] uppercase text-[#D6B56D]">
              {t.footer.contactTitle}
            </h3>
            <p className="pt-1">
              <span className="text-[#766B5E]">{t.contact.ownerLabel}:</span>{' '}
              <span className="text-[#FAF6ED]">{BusinessConfig.ownerName}</span>
            </p>
            <p>
              <span className="text-[#766B5E]">{t.contact.phoneLabel}:</span>{' '}
              <a
                href={BusinessConfig.telUrl}
                dir="ltr"
                className="text-[#FAF6ED] hover:text-[#D6B56D] transition-colors tabular-nums"
              >
                {BusinessConfig.phoneDisplay}
              </a>
            </p>
            <p>
              <span className="text-[#766B5E]">{t.contact.serviceAreaLabel}:</span>{' '}
              <span className="text-[#FAF6ED]">{BusinessConfig.serviceArea[language]}</span>
            </p>
            <p>
              <span className="text-[#766B5E]">{t.contact.hoursLabel}:</span>{' '}
              <span className="text-[#FAF6ED] tabular-nums">
                {BusinessConfig.workingHours[language]}
              </span>
            </p>

            <div className="pt-3 flex items-center gap-4 text-xs tracking-[0.16em] uppercase">
              <a
                href={BusinessConfig.social.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#D6B56D] hover:text-[#FAF6ED] transition-colors"
              >
                Instagram
              </a>
              <span className="text-[#766B5E]" aria-hidden="true">
                ·
              </span>
              <a
                href={BusinessConfig.social.tiktok}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#D6B56D] hover:text-[#FAF6ED] transition-colors"
              >
                TikTok
              </a>
            </div>
          </div>
        </div>

        {/* Closing Signature */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-start">
          <div>
            <p className="font-display text-xl italic text-[#D6B56D]">{t.footer.closing}</p>
            <p dir="rtl" lang="ur" className="font-urdu text-base text-[#EDE3D2]/85 mt-1">
              {t.footer.urduClosing}
            </p>
          </div>
          <p className="text-xs text-[#766B5E] tracking-[0.12em]">
            © {new Date().getFullYear()} {t.footer.rights}
          </p>
        </div>
      </div>
    </footer>
  );
};

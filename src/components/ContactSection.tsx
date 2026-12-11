import React, { useState } from 'react';
import { Check, Clock, Copy, MapPin, Phone, User } from 'lucide-react';
import { BusinessConfig, Language } from '../config/BusinessConfig';
import { translations } from '../i18n/translations';
import { WhatsAppButton } from './WhatsAppButton';

interface ContactSectionProps {
  language: Language;
}

export const ContactSection: React.FC<ContactSectionProps> = ({ language }) => {
  const [copiedPhone, setCopiedPhone] = useState(false);
  const t = translations[language].contact;

  const handleCopyPhone = async () => {
    try {
      await navigator.clipboard.writeText(BusinessConfig.phoneDisplay);
      setCopiedPhone(true);
      window.setTimeout(() => setCopiedPhone(false), 2500);
    } catch {
      // Clipboard fallback
    }
  };

  return (
    <section id="contact" className="bg-[#EDE3D2] text-[#11100E] py-20 sm:py-24 lg:py-28">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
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

        <div className="mt-14 grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Verified Contact Details */}
          <div className="lg:col-span-7 bg-[#F7F0E5] border border-[#B58A3C]/30 p-7 sm:p-10 flex flex-col justify-between">
            <div>
              <h3 className="font-display text-3xl font-semibold text-[#11100E]">
                {BusinessConfig.businessName}
              </h3>
              <p className="mt-1 text-xs tracking-[0.18em] uppercase text-[#B58A3C]">
                {BusinessConfig.category[language]}
              </p>

              <dl className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div className="flex items-start gap-3">
                  <User className="w-5 h-5 text-[#B58A3C] mt-0.5 shrink-0" aria-hidden="true" />
                  <div>
                    <dt className="text-xs tracking-[0.16em] uppercase text-[#766B5E]">
                      {t.ownerLabel}
                    </dt>
                    <dd className="mt-1 font-medium text-base text-[#11100E]">
                      {BusinessConfig.ownerName}
                    </dd>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Phone className="w-5 h-5 text-[#B58A3C] mt-0.5 shrink-0" aria-hidden="true" />
                  <div>
                    <dt className="text-xs tracking-[0.16em] uppercase text-[#766B5E]">
                      {t.phoneLabel}
                    </dt>
                    <dd className="mt-1 font-medium text-base text-[#11100E] tabular-nums" dir="ltr">
                      <a href={BusinessConfig.telUrl} className="hover:text-[#B58A3C] transition-colors">
                        {BusinessConfig.phoneDisplay}
                      </a>
                    </dd>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <MapPin className="w-5 h-5 text-[#B58A3C] mt-0.5 shrink-0" aria-hidden="true" />
                  <div>
                    <dt className="text-xs tracking-[0.16em] uppercase text-[#766B5E]">
                      {t.locationLabel}
                    </dt>
                    <dd className="mt-1 font-medium text-base text-[#11100E]">
                      {BusinessConfig.city[language]}
                    </dd>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Clock className="w-5 h-5 text-[#B58A3C] mt-0.5 shrink-0" aria-hidden="true" />
                  <div>
                    <dt className="text-xs tracking-[0.16em] uppercase text-[#766B5E]">
                      {t.hoursLabel}
                    </dt>
                    <dd className="mt-1 font-medium text-base text-[#11100E] tabular-nums">
                      {BusinessConfig.workingHours[language]}
                    </dd>
                  </div>
                </div>
              </dl>
            </div>

            <div className="mt-9 pt-7 border-t border-[#B58A3C]/25 flex flex-wrap items-center gap-3">
              <WhatsAppButton
                language={language}
                variant="gold"
                size="md"
                message={BusinessConfig.whatsappPresets.general}
              />

              <a
                href={BusinessConfig.telUrl}
                className="inline-flex items-center justify-center gap-2 px-5 py-3 text-xs sm:text-sm tracking-[0.14em] uppercase font-medium bg-[#11100E] text-[#FAF6ED] hover:bg-[#26352D] rounded-sm transition-colors whitespace-nowrap"
              >
                <Phone className="w-4 h-4 text-[#D6B56D]" aria-hidden="true" />
                <span>{t.callNow}</span>
              </a>

              <button
                type="button"
                onClick={handleCopyPhone}
                className="inline-flex items-center justify-center gap-2 px-5 py-3 text-xs sm:text-sm tracking-[0.14em] uppercase font-medium text-[#11100E] border border-[#B58A3C]/50 hover:border-[#11100E] rounded-sm transition-colors whitespace-nowrap cursor-pointer"
              >
                {copiedPhone ? (
                  <Check className="w-4 h-4 text-[#26352D]" aria-hidden="true" />
                ) : (
                  <Copy className="w-4 h-4 text-[#B58A3C]" aria-hidden="true" />
                )}
                <span>{copiedPhone ? t.copiedPhone : t.copyPhone}</span>
              </button>
            </div>
          </div>

          {/* Multan Service Area Card (No fake map or invented address) */}
          <div className="lg:col-span-5 bg-[#11100E] text-[#FAF6ED] border border-[#B58A3C]/35 p-7 sm:p-10 flex flex-col justify-between">
            <div>
              <p className="text-xs tracking-[0.2em] uppercase text-[#D6B56D]">
                {t.serviceAreaLabel}
              </p>
              <h3 className="mt-2 font-display text-3xl text-[#FAF6ED]">
                {BusinessConfig.serviceArea[language]}
              </h3>
              <div className="my-5 h-[1px] w-12 bg-[#B58A3C]/70" aria-hidden="true" />
              <p
                className={`text-[#EDE3D2]/85 ${
                  language === 'ur' ? 'font-urdu text-sm sm:text-base' : 'text-sm sm:text-base leading-relaxed'
                }`}
              >
                {t.serviceAreaNote}
              </p>

              <div className="mt-6 pt-6 border-t border-[#D6B56D]/20 text-sm text-[#EDE3D2]/80 space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-[#D6B56D]">{t.whatsappLabel}</span>
                  <span dir="ltr" className="tabular-nums">
                    {BusinessConfig.whatsappDisplay}
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-[#D6B56D]">{t.hoursLabel}</span>
                  <span className="tabular-nums">{BusinessConfig.workingHours[language]}</span>
                </div>
              </div>
            </div>

            <div className="mt-8 pt-6 border-t border-[#D6B56D]/20 flex flex-wrap gap-3">
              <a
                href={BusinessConfig.social.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="px-4 py-2.5 text-xs tracking-[0.14em] uppercase text-[#D6B56D] border border-[#B58A3C]/50 hover:bg-[#D6B56D] hover:text-[#090909] rounded-sm transition-colors"
              >
                Instagram
              </a>
              <a
                href={BusinessConfig.social.tiktok}
                target="_blank"
                rel="noopener noreferrer"
                className="px-4 py-2.5 text-xs tracking-[0.14em] uppercase text-[#D6B56D] border border-[#B58A3C]/50 hover:bg-[#D6B56D] hover:text-[#090909] rounded-sm transition-colors"
              >
                TikTok
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

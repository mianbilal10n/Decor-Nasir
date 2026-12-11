import React from 'react';
import { Language } from '../config/BusinessConfig';
import { translations } from '../i18n/translations';

interface BookingProcessProps {
  language: Language;
}

export const BookingProcess: React.FC<BookingProcessProps> = ({ language }) => {
  const t = translations[language].booking;

  return (
    <section
      id="booking-process"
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
          <p
            className={`mt-4 text-[#EDE3D2]/80 ${
              language === 'ur' ? 'font-urdu text-base' : 'text-sm sm:text-base leading-relaxed'
            }`}
          >
            {t.supporting}
          </p>
        </div>

        <ol className="mt-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {t.steps.map((step) => (
            <li
              key={step.number}
              className="bg-[#090909] border border-[#B58A3C]/30 p-7 flex flex-col justify-between"
            >
              <div>
                <span className="inline-block text-xs font-medium tracking-[0.22em] uppercase text-[#D6B56D] tabular-nums">
                  {step.number}
                </span>
                <div className="my-4 h-[1px] w-10 bg-[#B58A3C]/60" aria-hidden="true" />
                <h3
                  className={`font-display font-medium text-[#FAF6ED] ${
                    language === 'ur' ? 'font-urdu text-xl leading-[1.8]' : 'text-2xl leading-snug'
                  }`}
                >
                  {step.title}
                </h3>
                <p
                  className={`mt-3 text-[#EDE3D2]/75 ${
                    language === 'ur' ? 'font-urdu text-sm' : 'text-sm leading-relaxed'
                  }`}
                >
                  {step.description}
                </p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
};

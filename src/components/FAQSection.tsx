import React, { useState } from 'react';
import { Minus, Plus } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { BusinessConfig, Language } from '../config/BusinessConfig';
import { translations } from '../i18n/translations';

interface FAQSectionProps {
  language: Language;
}

export const FAQSection: React.FC<FAQSectionProps> = ({ language }) => {
  const [openId, setOpenId] = useState<string | null>(BusinessConfig.faqs[0]?.id ?? null);
  const t = translations[language].faq;

  return (
    <section id="faq" className="bg-[#EDE3D2] text-[#11100E] py-20 sm:py-24 lg:py-28">
      <div className="max-w-[960px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center">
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
              language === 'ur' ? 'font-urdu text-base' : 'text-sm sm:text-base'
            }`}
          >
            {t.supporting}
          </p>
        </div>

        <div className="mt-12 divide-y divide-[#B58A3C]/30 border-y border-[#B58A3C]/30">
          {BusinessConfig.faqs.map((faq, idx) => {
            const isOpen = openId === faq.id;
            const panelId = `faq-panel-${faq.id}`;
            const buttonId = `faq-button-${faq.id}`;

            return (
              <div key={faq.id} className="bg-transparent">
                <h3>
                  <button
                    id={buttonId}
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => setOpenId(isOpen ? null : faq.id)}
                    className="w-full py-5 sm:py-6 flex items-center justify-between gap-4 text-start group cursor-pointer"
                  >
                    <span className="flex items-baseline gap-4">
                      <span className="text-xs font-medium text-[#B58A3C] tabular-nums shrink-0">
                        {String(idx + 1).padStart(2, '0')}
                      </span>
                      <span
                        className={`font-display font-semibold text-[#11100E] group-hover:text-[#B58A3C] transition-colors ${
                          language === 'ur' ? 'font-urdu text-lg sm:text-xl leading-[1.8]' : 'text-lg sm:text-xl'
                        }`}
                      >
                        {faq.question[language]}
                      </span>
                    </span>
                    <span
                      className="w-8 h-8 rounded-sm border border-[#B58A3C]/40 inline-flex items-center justify-center shrink-0 text-[#B58A3C] group-hover:bg-[#11100E] group-hover:text-[#D6B56D] transition-colors"
                      aria-hidden="true"
                    >
                      {isOpen ? <Minus className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
                    </span>
                  </button>
                </h3>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      id={panelId}
                      role="region"
                      aria-labelledby={buttonId}
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      exit={{ opacity: 0, height: 0 }}
                      transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
                      className="overflow-hidden"
                    >
                      <p
                        className={`pb-6 ps-8 sm:ps-10 pe-4 text-[#766B5E] ${
                          language === 'ur'
                            ? 'font-urdu text-sm sm:text-base'
                            : 'text-sm sm:text-base leading-relaxed'
                        }`}
                      >
                        {faq.answer[language]}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

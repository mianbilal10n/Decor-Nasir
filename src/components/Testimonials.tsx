import React, { useState } from 'react';
import { ChevronLeft, ChevronRight, Quote, Star } from 'lucide-react';
import { BusinessConfig, Language, TestimonialItem } from '../config/BusinessConfig';
import { translations } from '../i18n/translations';
import { WhatsAppButton } from './WhatsAppButton';

interface TestimonialsProps {
  language: Language;
}

export const Testimonials: React.FC<TestimonialsProps> = ({ language }) => {
  const items: readonly TestimonialItem[] = BusinessConfig.testimonials;
  const [activeIndex, setActiveIndex] = useState(0);
  const t = translations[language].testimonials;

  const hasReviews = items.length > 0;
  const current = hasReviews ? items[activeIndex % items.length] : null;

  const handlePrev = () => {
    if (!hasReviews) return;
    setActiveIndex((prev) => (prev - 1 + items.length) % items.length);
  };

  const handleNext = () => {
    if (!hasReviews) return;
    setActiveIndex((prev) => (prev + 1) % items.length);
  };

  return (
    <section id="testimonials" className="bg-[#FAF6ED] text-[#11100E] py-20 sm:py-24">
      <div className="max-w-[1100px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mx-auto text-center">
          <p className="text-xs font-medium tracking-[0.25em] uppercase text-[#B58A3C]">
            {t.eyebrow}
          </p>
          <h2
            className={`mt-3 text-balance font-display font-medium text-[#11100E] ${
              language === 'ur'
                ? 'font-urdu text-3xl sm:text-4xl leading-[1.8]'
                : 'text-3xl sm:text-4xl lg:text-5xl leading-[1.1]'
            }`}
          >
            {t.heading}
          </h2>
        </div>

        {!hasReviews || !current ? (
          <div className="mt-12 max-w-2xl mx-auto bg-[#F7F0E5] border border-[#B58A3C]/30 p-8 sm:p-10 text-center">
            <div className="w-11 h-11 mx-auto rounded-sm border border-[#B58A3C]/40 bg-[#FAF6ED] flex items-center justify-center text-[#B58A3C]">
              <Quote className="w-5 h-5 stroke-[1.5]" aria-hidden="true" />
            </div>
            <h3
              className={`mt-5 font-display font-medium text-[#11100E] ${
                language === 'ur' ? 'font-urdu text-2xl' : 'text-2xl sm:text-3xl'
              }`}
            >
              {t.placeholderTitle}
            </h3>
            <p
              className={`mt-3 text-[#766B5E] ${
                language === 'ur' ? 'font-urdu text-sm sm:text-base' : 'text-sm sm:text-base leading-relaxed'
              }`}
            >
              {t.placeholderBody}
            </p>
            <div className="mt-7">
              <WhatsAppButton
                language={language}
                variant="dark"
                size="md"
                label={t.cta}
                message={BusinessConfig.whatsappPresets.general}
              />
            </div>
          </div>
        ) : (
          <div className="mt-12 max-w-3xl mx-auto bg-[#F7F0E5] border border-[#B58A3C]/35 p-8 sm:p-12 text-center">
            <Quote className="w-7 h-7 mx-auto text-[#B58A3C]" aria-hidden="true" />

            {typeof current.rating === 'number' && current.rating > 0 && (
              <div className="mt-4 flex items-center justify-center gap-1 text-[#B58A3C]">
                {Array.from({ length: current.rating }).map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-current" aria-hidden="true" />
                ))}
              </div>
            )}

            <blockquote className="mt-6 font-display text-xl sm:text-2xl text-[#11100E] leading-relaxed">
              &ldquo;{current.review}&rdquo;
            </blockquote>

            <div className="mt-6 flex flex-col items-center">
              {current.photo && (
                <img
                  src={current.photo}
                  alt={current.displayName}
                  className="w-14 h-14 rounded-full object-cover border border-[#B58A3C]/50 mb-3"
                  referrerPolicy="no-referrer"
                />
              )}
              <cite className="not-italic font-medium text-sm tracking-[0.12em] uppercase text-[#11100E]">
                {current.displayName}
              </cite>
              <span className="mt-1 text-xs text-[#766B5E]">{current.eventType[language]}</span>
            </div>

            {items.length > 1 && (
              <div className="mt-8 flex items-center justify-center gap-3">
                <button
                  type="button"
                  onClick={handlePrev}
                  aria-label="Previous testimonial"
                  className="w-10 h-10 inline-flex items-center justify-center border border-[#B58A3C]/40 text-[#11100E] hover:bg-[#11100E] hover:text-[#D6B56D] rounded-sm transition-colors cursor-pointer"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <span className="text-xs text-[#766B5E] tabular-nums">
                  {activeIndex + 1} / {items.length}
                </span>
                <button
                  type="button"
                  onClick={handleNext}
                  aria-label="Next testimonial"
                  className="w-10 h-10 inline-flex items-center justify-center border border-[#B58A3C]/40 text-[#11100E] hover:bg-[#11100E] hover:text-[#D6B56D] rounded-sm transition-colors cursor-pointer"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            )}
          </div>
        )}
      </div>
    </section>
  );
};

import React, { useEffect, useState } from 'react';
import { ChevronDown, ArrowRight } from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';
import { BusinessConfig, Language } from '../config/BusinessConfig';
import { translations } from '../i18n/translations';
import { WhatsAppButton } from './WhatsAppButton';

interface HeroSectionProps {
  language: Language;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ language }) => {
  const [activeSlide, setActiveSlide] = useState(0);
  const prefersReducedMotion = useReducedMotion();
  const t = translations[language].hero;
  const slides = BusinessConfig.heroSlides;

  useEffect(() => {
    if (slides.length <= 1) return;
    const interval = window.setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % slides.length);
    }, 6000);
    return () => window.clearInterval(interval);
  }, [slides.length]);

  return (
    <section
      id="home"
      className="relative min-h-[92vh] sm:min-h-screen w-full bg-[#090909] text-[#FAF6ED] flex flex-col items-center justify-center overflow-hidden pt-24 pb-16 px-4 sm:px-6 lg:px-8"
    >
      {/* Background crossfade photography */}
      <div className="absolute inset-0 z-0" aria-hidden="true">
        {slides.map((slide, idx) => {
          const isActive = idx === activeSlide;
          return (
            <motion.div
              key={slide.id}
              initial={false}
              animate={{
                opacity: isActive ? 1 : 0,
                scale: prefersReducedMotion ? 1 : isActive ? 1.04 : 1,
              }}
              transition={{
                opacity: { duration: 1.6, ease: 'easeInOut' },
                scale: { duration: 7.5, ease: 'easeOut' },
              }}
              className="absolute inset-0"
              style={{ pointerEvents: 'none' }}
            >
              <img
                src={slide.image}
                alt={slide.alt[language]}
                className="w-full h-full object-cover object-center"
                loading={idx === 0 ? 'eager' : 'lazy'}
                decoding="async"
                referrerPolicy="no-referrer"
              />
            </motion.div>
          );
        })}

        {/* Measured multi-stop dark scrim for optimal WCAG AA contrast */}
        <div className="absolute inset-0 bg-[#090909]/62" />
        <div className="absolute inset-0 bg-gradient-to-b from-[#090909]/85 via-[#090909]/45 to-[#090909]/92" />
      </div>

      {/* Subtle architectural champagne-gold hairline frame */}
      <div
        className="pointer-events-none absolute inset-4 sm:inset-8 lg:inset-10 border border-[#D6B56D]/20 z-10"
        aria-hidden="true"
      />

      {/* Strictly CENTER-ALIGNED hero content across all screen sizes */}
      <div className="relative z-20 max-w-4xl mx-auto w-full flex flex-col items-center text-center">
        {/* Eyebrow */}
        <motion.p
          initial={prefersReducedMotion ? false : { opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="text-[11px] sm:text-xs font-medium tracking-[0.28em] uppercase text-[#D6B56D]"
        >
          {t.eyebrow}
        </motion.p>

        {/* Fine gold ornament */}
        <div className="mt-4 mb-6 flex items-center justify-center gap-3" aria-hidden="true">
          <span className="h-[1px] w-10 sm:w-16 bg-[#B58A3C]/70" />
          <span className="h-1.5 w-1.5 rotate-45 bg-[#D6B56D]" />
          <span className="h-[1px] w-10 sm:w-16 bg-[#B58A3C]/70" />
        </div>

        {/* Main Centered Headline */}
        <motion.h1
          initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.85, delay: 0.1 }}
          className={`text-balance text-[#FAF6ED] font-display font-medium tracking-tight ${
            language === 'ur'
              ? 'font-urdu text-3xl sm:text-5xl lg:text-[54px] leading-[1.9]'
              : 'text-4xl sm:text-5xl md:text-6xl lg:text-[68px] leading-[1.08]'
          }`}
        >
          {t.headlineStart}{' '}
          <span className="italic font-normal text-[#D6B56D]">{t.headlineHighlight}</span>
        </motion.h1>

        {/* Centered Supporting Text */}
        <motion.p
          initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.85, delay: 0.2 }}
          className={`mt-6 max-w-2xl mx-auto text-[#EDE3D2]/90 ${
            language === 'ur'
              ? 'font-urdu text-base sm:text-lg'
              : 'text-sm sm:text-base lg:text-lg leading-relaxed font-light'
          }`}
        >
          {t.supporting}
        </motion.p>

        {/* Centered Urdu Accent */}
        <motion.p
          initial={prefersReducedMotion ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.9, delay: 0.3 }}
          dir="rtl"
          lang="ur"
          className="mt-5 font-urdu text-lg sm:text-2xl text-[#D6B56D] tracking-normal"
        >
          {t.urduAccent}
        </motion.p>

        {/* Centered Location Label */}
        <p className="mt-4 text-[11px] sm:text-xs tracking-[0.26em] uppercase text-[#FAF6ED]/75">
          {t.locationLabel}
        </p>

        {/* Centered CTA Buttons */}
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.85, delay: 0.35 }}
          className="mt-8 sm:mt-10 flex flex-col sm:flex-row items-center justify-center gap-4 w-full sm:w-auto"
        >
          <WhatsAppButton
            language={language}
            variant="gold"
            size="lg"
            label={t.primaryCta}
            message={BusinessConfig.whatsappPresets.general}
            className="w-full sm:w-auto"
          />
          <a
            href="#portfolio"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-4 text-sm tracking-[0.16em] uppercase font-medium text-[#FAF6ED] border border-[#D6B56D]/55 hover:border-[#D6B56D] hover:bg-[#D6B56D]/10 transition-colors rounded-sm whitespace-nowrap shrink-0"
          >
            <span>{t.secondaryCta}</span>
            <ArrowRight className={`w-4 h-4 ${language === 'ur' ? 'rotate-180' : ''}`} />
          </a>
        </motion.div>

        {/* Slide dots */}
        <div className="mt-10 flex items-center justify-center gap-2.5" aria-label="Hero showcase slides">
          {slides.map((slide, idx) => (
            <button
              key={slide.id}
              type="button"
              onClick={() => setActiveSlide(idx)}
              aria-label={`View featured setup ${idx + 1}`}
              aria-current={idx === activeSlide ? 'true' : undefined}
              className={`h-1.5 transition-all duration-300 rounded-full cursor-pointer ${
                idx === activeSlide ? 'w-8 bg-[#D6B56D]' : 'w-2 bg-[#FAF6ED]/35 hover:bg-[#FAF6ED]/65'
              }`}
            />
          ))}
        </div>
      </div>

      {/* Scroll Indicator */}
      <a
        href="#about"
        className="relative z-20 mt-8 inline-flex flex-col items-center gap-1.5 text-[10px] tracking-[0.25em] uppercase text-[#EDE3D2]/70 hover:text-[#D6B56D] transition-colors"
      >
        <span>{t.scrollHint}</span>
        <ChevronDown className="w-4 h-4" />
      </a>
    </section>
  );
};

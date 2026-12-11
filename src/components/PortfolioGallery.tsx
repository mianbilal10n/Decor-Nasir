import React, { useCallback, useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, Expand, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { BusinessConfig, Language, PortfolioCategoryKey, PortfolioItem } from '../config/BusinessConfig';
import { translations } from '../i18n/translations';
import { WhatsAppButton } from './WhatsAppButton';

interface PortfolioGalleryProps {
  language: Language;
}

const CATEGORY_ORDER: PortfolioCategoryKey[] = [
  'all',
  'wedding-stages',
  'mehndi-mayun',
  'nikkah',
  'barat-walima',
  'engagement',
  'entrance',
  'floral',
  'birthdays',
  'other',
];

export const PortfolioGallery: React.FC<PortfolioGalleryProps> = ({ language }) => {
  const [activeCategory, setActiveCategory] = useState<PortfolioCategoryKey>('all');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const t = translations[language].portfolio;

  const filteredItems: PortfolioItem[] =
    activeCategory === 'all'
      ? BusinessConfig.portfolioItems
      : BusinessConfig.portfolioItems.filter((item) =>
          item.categories.includes(activeCategory as Exclude<PortfolioCategoryKey, 'all'>)
        );

  const openLightbox = (idx: number) => {
    setLightboxIndex(idx);
  };

  const closeLightbox = useCallback(() => {
    setLightboxIndex(null);
  }, []);

  const showPrev = useCallback(() => {
    setLightboxIndex((prev) => {
      if (prev === null || filteredItems.length === 0) return null;
      return (prev - 1 + filteredItems.length) % filteredItems.length;
    });
  }, [filteredItems.length]);

  const showNext = useCallback(() => {
    setLightboxIndex((prev) => {
      if (prev === null || filteredItems.length === 0) return null;
      return (prev + 1) % filteredItems.length;
    });
  }, [filteredItems.length]);

  useEffect(() => {
    if (lightboxIndex === null) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeLightbox();
      if (e.key === 'ArrowLeft') showPrev();
      if (e.key === 'ArrowRight') showNext();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [lightboxIndex, closeLightbox, showPrev, showNext]);

  const activeLightboxItem =
    lightboxIndex !== null && filteredItems[lightboxIndex] ? filteredItems[lightboxIndex] : null;

  return (
    <section id="portfolio" className="bg-[#FAF6ED] text-[#11100E] py-20 sm:py-24 lg:py-28">
      <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Heading */}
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

        {/* Interactive Category Filter Bar */}
        <div
          role="tablist"
          aria-label="Filter portfolio by event category"
          className="mt-10 flex flex-wrap items-center justify-center gap-2"
        >
          {CATEGORY_ORDER.map((category) => {
            const isActive = activeCategory === category;
            return (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => {
                  setActiveCategory(category);
                  setLightboxIndex(null);
                }}
                className={`px-4 py-2 text-xs tracking-[0.12em] uppercase font-medium rounded-sm border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  isActive
                    ? 'bg-[#11100E] text-[#D6B56D] border-[#11100E]'
                    : 'bg-[#F7F0E5] text-[#766B5E] border-[#B58A3C]/25 hover:border-[#B58A3C] hover:text-[#11100E]'
                }`}
              >
                {t.categories[category]}
              </button>
            );
          })}
        </div>

        {/* Portfolio Grid or Honest Empty Category State */}
        {filteredItems.length === 0 ? (
          <div className="mt-12 max-w-2xl mx-auto bg-[#F7F0E5] border border-[#B58A3C]/30 p-8 sm:p-10 text-center">
            <h3
              className={`font-display font-medium text-[#11100E] ${
                language === 'ur' ? 'font-urdu text-2xl' : 'text-2xl sm:text-3xl'
              }`}
            >
              {t.emptyCategoryTitle}
            </h3>
            <p
              className={`mt-3 text-[#766B5E] ${
                language === 'ur' ? 'font-urdu text-sm sm:text-base' : 'text-sm sm:text-base leading-relaxed'
              }`}
            >
              {t.emptyCategoryBody}
            </p>
            <div className="mt-6">
              <WhatsAppButton
                language={language}
                variant="dark"
                size="md"
                label={t.cta}
                message={`Assalam-o-Alaikum Decor By Nasir! I would like to inquire about ${t.categories[activeCategory]} in Multan.`}
              />
            </div>
          </div>
        ) : (
          <div className="mt-12 columns-1 sm:columns-2 lg:columns-3 gap-6 space-y-6">
            {filteredItems.map((item, idx) => (
              <figure
                key={item.id}
                className="break-inside-avoid group relative bg-[#11100E] border border-[#B58A3C]/25 overflow-hidden"
              >
                <button
                  type="button"
                  onClick={() => openLightbox(idx)}
                  aria-label={`${item.title[language]} — ${t.categories[activeCategory]}`}
                  className="block w-full text-start focus-visible:outline-[#D6B56D] cursor-pointer"
                >
                  <div className="relative overflow-hidden bg-[#090909]">
                    <img
                      src={item.image}
                      alt={item.title[language]}
                      className="w-full h-auto block object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                      loading="lazy"
                      decoding="async"
                      referrerPolicy="no-referrer"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#090909]/85 via-[#090909]/15 to-transparent opacity-80 sm:opacity-0 sm:group-hover:opacity-100 transition-opacity duration-300" />

                    <span
                      className="absolute top-3.5 right-3.5 w-9 h-9 rounded-sm bg-[#090909]/75 border border-[#D6B56D]/40 text-[#D6B56D] inline-flex items-center justify-center opacity-90 sm:opacity-0 sm:group-hover:opacity-100 transition-opacity"
                      aria-hidden="true"
                    >
                      <Expand className="w-4 h-4" />
                    </span>

                    <figcaption className="p-4 sm:p-5 bg-[#11100E] text-[#FAF6ED]">
                      <div className="text-[11px] tracking-[0.16em] uppercase text-[#D6B56D]">
                        {item.categories
                          .map((cat) => t.categories[cat])
                          .join(' · ')}
                      </div>
                      <h3
                        className={`mt-1.5 font-display font-medium text-[#FAF6ED] ${
                          language === 'ur' ? 'font-urdu text-lg leading-[1.7]' : 'text-xl'
                        }`}
                      >
                        {item.title[language]}
                      </h3>
                      <p
                        className={`mt-1.5 text-[#EDE3D2]/75 ${
                          language === 'ur' ? 'font-urdu text-xs' : 'text-xs leading-relaxed'
                        }`}
                      >
                        {item.description[language]}
                      </p>
                    </figcaption>
                  </div>
                </button>
              </figure>
            ))}
          </div>
        )}

        {/* Bottom portfolio inquiry prompt */}
        <div className="mt-14 text-center">
          <WhatsAppButton
            language={language}
            variant="dark"
            size="lg"
            label={t.cta}
            message={BusinessConfig.whatsappPresets.general}
          />
        </div>
      </div>

      {/* Fullscreen Accessible Lightbox */}
      <AnimatePresence>
        {activeLightboxItem && lightboxIndex !== null && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={activeLightboxItem.title[language]}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-50 bg-[#090909]/95 backdrop-blur-md flex flex-col justify-between p-4 sm:p-6"
            onClick={closeLightbox}
          >
            {/* Top Bar */}
            <div
              className="flex items-center justify-between text-[#FAF6ED]"
              onClick={(e) => e.stopPropagation()}
            >
              <span className="text-xs tracking-[0.2em] uppercase text-[#D6B56D] tabular-nums">
                {lightboxIndex + 1} / {filteredItems.length}
              </span>
              <button
                type="button"
                onClick={closeLightbox}
                aria-label={t.lightboxClose}
                className="w-10 h-10 inline-flex items-center justify-center border border-[#D6B56D]/40 text-[#FAF6ED] hover:bg-[#D6B56D] hover:text-[#090909] rounded-sm transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Image Stage */}
            <div
              className="relative flex-1 flex items-center justify-center my-4 min-h-0"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                type="button"
                onClick={showPrev}
                aria-label={t.lightboxPrev}
                className="hidden sm:inline-flex items-center justify-center w-11 h-11 rounded-sm bg-[#11100E]/85 border border-[#D6B56D]/40 text-[#FAF6ED] hover:bg-[#D6B56D] hover:text-[#090909] transition-colors me-4 shrink-0 cursor-pointer"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>

              <div className="max-h-[68vh] max-w-5xl flex items-center justify-center overflow-hidden border border-[#B58A3C]/30 bg-[#090909]">
                <img
                  src={activeLightboxItem.image}
                  alt={activeLightboxItem.title[language]}
                  className="max-h-[68vh] w-auto object-contain"
                  referrerPolicy="no-referrer"
                />
              </div>

              <button
                type="button"
                onClick={showNext}
                aria-label={t.lightboxNext}
                className="hidden sm:inline-flex items-center justify-center w-11 h-11 rounded-sm bg-[#11100E]/85 border border-[#D6B56D]/40 text-[#FAF6ED] hover:bg-[#D6B56D] hover:text-[#090909] transition-colors ms-4 shrink-0 cursor-pointer"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>

            {/* Caption & Controls */}
            <div
              className="max-w-4xl mx-auto w-full flex flex-col sm:flex-row items-center justify-between gap-4 border-t border-[#D6B56D]/20 pt-4 text-[#FAF6ED]"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="text-center sm:text-start">
                <h3
                  className={`font-display text-xl sm:text-2xl text-[#FAF6ED] ${
                    language === 'ur' ? 'font-urdu' : ''
                  }`}
                >
                  {activeLightboxItem.title[language]}
                </h3>
                <p
                  className={`text-xs sm:text-sm text-[#EDE3D2]/75 mt-1 ${
                    language === 'ur' ? 'font-urdu' : ''
                  }`}
                >
                  {activeLightboxItem.description[language]}
                </p>
              </div>

              <div className="flex items-center gap-3 shrink-0">
                <div className="flex sm:hidden items-center gap-2">
                  <button
                    type="button"
                    onClick={showPrev}
                    aria-label={t.lightboxPrev}
                    className="w-10 h-10 inline-flex items-center justify-center border border-[#D6B56D]/40 rounded-sm text-[#FAF6ED] cursor-pointer"
                  >
                    <ChevronLeft className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={showNext}
                    aria-label={t.lightboxNext}
                    className="w-10 h-10 inline-flex items-center justify-center border border-[#D6B56D]/40 rounded-sm text-[#FAF6ED] cursor-pointer"
                  >
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
                <WhatsAppButton
                  language={language}
                  variant="gold"
                  size="sm"
                  label={t.cta}
                  message={`Assalam-o-Alaikum Decor By Nasir! I really liked "${activeLightboxItem.title.en}" from your portfolio and would like to inquire about a similar setup in Multan.`}
                />
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

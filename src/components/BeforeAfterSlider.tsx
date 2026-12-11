import React, { useRef, useState } from 'react';
import { MoveHorizontal } from 'lucide-react';
import { BusinessConfig, Language } from '../config/BusinessConfig';
import { translations } from '../i18n/translations';

interface BeforeAfterSliderProps {
  language: Language;
}

export const BeforeAfterSlider: React.FC<BeforeAfterSliderProps> = ({ language }) => {
  const [sliderPos, setSliderPos] = useState(50);
  const [activeIndex, setActiveIndex] = useState(0);
  const containerRef = useRef<HTMLDivElement | null>(null);
  const draggingRef = useRef(false);

  // Strictly hidden until genuine matching before-and-after photographs are supplied
  if (BusinessConfig.beforeAfterPairs.length === 0) {
    return null;
  }

  const pairs = BusinessConfig.beforeAfterPairs;
  const activePair = pairs[activeIndex];
  const t = translations[language].beforeAfter;

  const updatePosition = (clientX: number) => {
    const el = containerRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const raw = ((clientX - rect.left) / rect.width) * 100;
    setSliderPos(Math.max(0, Math.min(100, raw)));
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'ArrowLeft') {
      e.preventDefault();
      setSliderPos((p) => Math.max(0, p - 4));
    } else if (e.key === 'ArrowRight') {
      e.preventDefault();
      setSliderPos((p) => Math.min(100, p + 4));
    } else if (e.key === 'Home') {
      e.preventDefault();
      setSliderPos(0);
    } else if (e.key === 'End') {
      e.preventDefault();
      setSliderPos(100);
    }
  };

  return (
    <section id="before-after" className="bg-[#EDE3D2] text-[#11100E] py-20 sm:py-24">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mx-auto text-center">
          <p className="text-xs font-medium tracking-[0.25em] uppercase text-[#B58A3C]">
            {t.eyebrow}
          </p>
          <h2 className="mt-3 font-display text-3xl sm:text-4xl lg:text-5xl text-[#11100E]">
            {t.heading}
          </h2>
          <p className="mt-4 text-sm sm:text-base text-[#766B5E]">{t.supporting}</p>
        </div>

        <div
          ref={containerRef}
          className="mt-12 relative aspect-[16/9] w-full overflow-hidden border border-[#B58A3C]/40 select-none touch-none bg-[#11100E]"
          onPointerDown={(e) => {
            draggingRef.current = true;
            (e.currentTarget as HTMLDivElement).setPointerCapture(e.pointerId);
            updatePosition(e.clientX);
          }}
          onPointerMove={(e) => {
            if (draggingRef.current) updatePosition(e.clientX);
          }}
          onPointerUp={() => {
            draggingRef.current = false;
          }}
        >
          <img
            src={activePair.afterImage}
            alt={activePair.afterLabel[language]}
            className="absolute inset-0 w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
          <div
            className="absolute inset-0 overflow-hidden"
            style={{ clipPath: `inset(0 ${100 - sliderPos}% 0 0)` }}
          >
            <img
              src={activePair.beforeImage}
              alt={activePair.beforeLabel[language]}
              className="absolute inset-0 w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
          </div>

          {/* Handle */}
          <div
            role="slider"
            tabIndex={0}
            aria-label={activePair.title[language]}
            aria-valuemin={0}
            aria-valuemax={100}
            aria-valuenow={Math.round(sliderPos)}
            onKeyDown={handleKeyDown}
            style={{ left: `${sliderPos}%` }}
            className="absolute inset-y-0 -translate-x-1/2 w-0.5 bg-[#D6B56D] flex items-center justify-center cursor-ew-resize"
          >
            <span className="w-10 h-10 rounded-full bg-[#11100E] border border-[#D6B56D] text-[#D6B56D] flex items-center justify-center shadow-lg">
              <MoveHorizontal className="w-4 h-4" />
            </span>
          </div>
        </div>

        {pairs.length > 1 && (
          <div className="mt-6 flex items-center justify-center gap-3">
            {pairs.map((pair, idx) => (
              <button
                key={pair.id}
                type="button"
                onClick={() => setActiveIndex(idx)}
                className={`px-4 py-2 text-xs uppercase tracking-[0.12em] border rounded-sm cursor-pointer ${
                  idx === activeIndex
                    ? 'bg-[#11100E] text-[#D6B56D] border-[#11100E]'
                    : 'bg-[#F7F0E5] text-[#766B5E] border-[#B58A3C]/30'
                }`}
              >
                {pair.title[language]}
              </button>
            ))}
          </div>
        )}
      </div>
    </section>
  );
};

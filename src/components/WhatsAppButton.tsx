import React, { useEffect, useState } from 'react';
import { X } from 'lucide-react';
import { buildWhatsAppUrl, Language } from '../config/BusinessConfig';
import { translations } from '../i18n/translations';

const WhatsAppIcon: React.FC<{ className?: string }> = ({ className = 'w-4 h-4' }) => (
  <svg
    viewBox="0 0 24 24"
    fill="currentColor"
    className={className}
    aria-hidden="true"
  >
    <path d="M12.031 2C6.508 2 2.025 6.483 2.025 12.006c0 1.766.462 3.49 1.339 5.012L2 22l5.107-1.339a9.954 9.954 0 0 0 4.924 1.302h.004c5.522 0 10.005-4.483 10.005-10.006C22.04 6.484 17.554 2 12.031 2zm5.822 14.23c-.246.693-1.43 1.324-1.992 1.404-.508.073-1.153.104-1.862-.122-.43-.137-.983-.32-1.693-.627-2.978-1.286-4.922-4.287-5.071-4.485-.148-.198-1.21-1.61-1.21-3.071s.766-2.18 1.038-2.478c.272-.298.594-.372.792-.372.198 0 .396.002.569.01.182.009.427-.07.668.51.247.595.841 2.054.915 2.203.074.149.124.322.025.52-.099.198-.149.322-.297.496-.149.173-.313.387-.446.52-.149.148-.304.31-.131.608.174.297.772 1.274 1.658 2.063 1.139 1.015 2.099 1.33 2.396 1.478.297.149.47.124.644-.074.173-.199.742-.866.94-1.163.198-.298.396-.248.668-.149.273.099 1.733.817 2.03.966.297.149.495.223.569.347.074.124.074.718-.173 1.411z" />
  </svg>
);

interface WhatsAppButtonProps {
  message?: string;
  label?: string;
  language?: Language;
  variant?: 'gold' | 'dark' | 'outline' | 'ivory';
  size?: 'sm' | 'md' | 'lg';
  fullWidth?: boolean;
  className?: string;
}

export const WhatsAppButton: React.FC<WhatsAppButtonProps> = ({
  message,
  label,
  language = 'en',
  variant = 'gold',
  size = 'md',
  fullWidth = false,
  className = '',
}) => {
  const defaultLabel = translations[language].nav.cta;
  const href = buildWhatsAppUrl(message);

  const variantClasses: Record<NonNullable<WhatsAppButtonProps['variant']>, string> = {
    gold: 'bg-[#D6B56D] text-[#090909] hover:bg-[#B58A3C] hover:text-[#FAF6ED] border border-[#D6B56D]',
    dark: 'bg-[#11100E] text-[#FAF6ED] hover:bg-[#26352D] border border-[#B58A3C]/50',
    outline:
      'bg-transparent text-[#D6B56D] border border-[#B58A3C] hover:bg-[#D6B56D] hover:text-[#090909]',
    ivory:
      'bg-[#FAF6ED] text-[#11100E] border border-[#B58A3C]/60 hover:bg-[#D6B56D] hover:text-[#090909]',
  };

  const sizeClasses: Record<NonNullable<WhatsAppButtonProps['size']>, string> = {
    sm: 'px-4 py-2 text-xs tracking-[0.14em]',
    md: 'px-6 py-3 text-xs sm:text-sm tracking-[0.15em]',
    lg: 'px-8 py-4 text-sm tracking-[0.16em]',
  };

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={`inline-flex items-center justify-center gap-2.5 font-medium uppercase whitespace-nowrap shrink-0 transition-all duration-200 rounded-sm cursor-pointer ${
        variantClasses[variant]
      } ${sizeClasses[size]} ${fullWidth ? 'w-full' : ''} ${className}`}
    >
      <WhatsAppIcon className="w-4 h-4 shrink-0" />
      <span>{label || defaultLabel}</span>
    </a>
  );
};

interface FloatingWhatsAppButtonProps {
  language: Language;
}

export const FloatingWhatsAppButton: React.FC<FloatingWhatsAppButtonProps> = ({ language }) => {
  const [showGreeting, setShowGreeting] = useState(false);
  const [dismissed, setDismissed] = useState(false);
  const t = translations[language].floatingWa;

  useEffect(() => {
    const timer = window.setTimeout(() => {
      setShowGreeting(true);
    }, 5500);
    return () => window.clearTimeout(timer);
  }, []);

  return (
    <div
      className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-40 flex flex-col items-end gap-3"
      style={{ paddingBottom: 'env(safe-area-inset-bottom, 0px)' }}
    >
      {showGreeting && !dismissed && (
        <div
          role="status"
          className={`max-w-[270px] sm:max-w-[300px] bg-[#11100E] text-[#FAF6ED] border border-[#B58A3C]/50 shadow-2xl rounded-sm p-3.5 text-xs sm:text-sm relative ${
            language === 'ur' ? 'font-urdu text-right' : 'leading-relaxed'
          }`}
          dir={language === 'ur' ? 'rtl' : 'ltr'}
        >
          <button
            type="button"
            onClick={() => setDismissed(true)}
            aria-label={t.dismiss}
            className="absolute top-2 right-2 p-1 text-[#EDE3D2]/60 hover:text-[#D6B56D] transition-colors cursor-pointer"
          >
            <X className="w-3.5 h-3.5" />
          </button>
          <p className="pe-5 text-[#FAF6ED]/95">{t.greeting}</p>
          <a
            href={buildWhatsAppUrl()}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-2.5 inline-flex items-center gap-1.5 text-[11px] uppercase tracking-[0.14em] text-[#D6B56D] hover:text-[#FAF6ED] font-medium"
          >
            <WhatsAppIcon className="w-3.5 h-3.5" />
            <span>{translations[language].nav.cta}</span>
          </a>
        </div>
      )}

      <a
        href={buildWhatsAppUrl()}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={t.ariaLabel}
        title={translations[language].nav.cta}
        className="w-14 h-14 sm:w-16 sm:h-16 rounded-full bg-[#25D366] text-white flex items-center justify-center shadow-xl hover:scale-105 transition-transform duration-200 wa-float-pulse"
      >
        <WhatsAppIcon className="w-7 h-7 sm:w-8 sm:h-8" />
      </a>
    </div>
  );
};

import React from 'react';
import { Language } from '../config/BusinessConfig';

interface LanguageSwitcherProps {
  language: Language;
  onChange: (lang: Language) => void;
  variant?: 'dark' | 'light';
}

export const LanguageSwitcher: React.FC<LanguageSwitcherProps> = ({
  language,
  onChange,
  variant = 'dark',
}) => {
  const borderClass = variant === 'dark' ? 'border-[#B58A3C]/40 bg-[#090909]/60' : 'border-[#B58A3C]/50 bg-[#F7F0E5]';
  const inactiveClass =
    variant === 'dark'
      ? 'text-[#FAF6ED]/75 hover:text-[#D6B56D]'
      : 'text-[#766B5E] hover:text-[#11100E]';

  return (
    <div
      className={`inline-flex items-center rounded-sm border p-0.5 shrink-0 ${borderClass}`}
      role="group"
      aria-label="Language switcher"
    >
      <button
        type="button"
        onClick={() => onChange('en')}
        aria-pressed={language === 'en'}
        className={`px-2.5 py-1 text-[11px] font-medium tracking-[0.12em] uppercase rounded-[2px] transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
          language === 'en' ? 'bg-[#D6B56D] text-[#090909]' : inactiveClass
        }`}
      >
        EN
      </button>
      <button
        type="button"
        onClick={() => onChange('ur')}
        aria-pressed={language === 'ur'}
        className={`px-2.5 py-1 text-xs font-medium rounded-[2px] transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
          language === 'ur' ? 'bg-[#D6B56D] text-[#090909]' : inactiveClass
        }`}
      >
        اردو
      </button>
    </div>
  );
};

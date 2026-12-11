import React, { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { BusinessConfig, Language } from '../config/BusinessConfig';
import { translations } from '../i18n/translations';
import { DecorByNasirLogo } from './DecorByNasirLogo';
import { LanguageSwitcher } from './LanguageSwitcher';
import { WhatsAppButton } from './WhatsAppButton';

interface NavbarProps {
  language: Language;
  onLanguageChange: (lang: Language) => void;
}

export const Navbar: React.FC<NavbarProps> = ({ language, onLanguageChange }) => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const t = translations[language].nav;

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 36);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { href: '#home', label: t.home },
    { href: '#about', label: t.about },
    { href: '#services', label: t.services },
    { href: '#portfolio', label: t.work },
    { href: '#why-us', label: t.whyUs },
    { href: '#faq', label: t.faq },
    { href: '#contact', label: t.contact },
  ];

  const handleLinkClick = () => {
    setMobileOpen(false);
  };

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-[#11100E]/95 backdrop-blur-md border-b border-[#B58A3C]/35 py-2.5 shadow-lg'
          : 'bg-gradient-to-b from-[#090909]/85 to-transparent border-b border-[#D6B56D]/15 py-3.5'
      }`}
    >
      <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-4 lg:gap-6">
        <a
          href="#home"
          aria-label={BusinessConfig.businessName}
          className="shrink-0 focus-visible:outline-[#D6B56D]"
        >
          <DecorByNasirLogo variant="primary" theme="dark" />
        </a>

        <nav
          aria-label="Primary navigation"
          className="hidden lg:flex items-center gap-5 xl:gap-6 text-[13px] tracking-[0.06em] text-[#FAF6ED]/90"
        >
          {navLinks.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="whitespace-nowrap shrink-0 py-1 hover:text-[#D6B56D] transition-colors relative after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-0 after:h-[1px] after:bg-[#D6B56D] hover:after:w-full after:transition-all after:duration-200"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="hidden lg:flex items-center gap-3 shrink-0">
          <LanguageSwitcher language={language} onChange={onLanguageChange} variant="dark" />
          <WhatsAppButton
            language={language}
            variant="gold"
            size="sm"
            message={BusinessConfig.whatsappPresets.general}
          />
        </div>

        {/* Mobile controls */}
        <div className="flex lg:hidden items-center gap-2.5 shrink-0">
          <LanguageSwitcher language={language} onChange={onLanguageChange} variant="dark" />
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-menu"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="w-10 h-10 inline-flex items-center justify-center border border-[#B58A3C]/45 rounded-sm text-[#FAF6ED] hover:text-[#D6B56D] hover:border-[#D6B56D] transition-colors cursor-pointer"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Hamburger Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            id="mobile-menu"
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
            className="lg:hidden bg-[#11100E] border-b border-[#B58A3C]/35 px-4 sm:px-6 pt-4 pb-6 shadow-2xl"
          >
            <nav aria-label="Mobile navigation" className="flex flex-col divide-y divide-[#D6B56D]/10">
              {navLinks.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={handleLinkClick}
                  className={`py-3 text-sm text-[#FAF6ED]/90 hover:text-[#D6B56D] transition-colors ${
                    language === 'ur' ? 'font-urdu text-base' : 'tracking-[0.08em] uppercase'
                  }`}
                >
                  {item.label}
                </a>
              ))}
            </nav>
            <div className="mt-5 pt-4 border-t border-[#D6B56D]/20 flex flex-col gap-3">
              <WhatsAppButton
                language={language}
                variant="gold"
                size="md"
                fullWidth
                message={BusinessConfig.whatsappPresets.general}
              />
              <a
                href={BusinessConfig.telUrl}
                className="w-full py-2.5 text-center text-xs tracking-[0.14em] uppercase text-[#D6B56D] border border-[#B58A3C]/45 rounded-sm hover:bg-[#D6B56D]/10 transition-colors tabular-nums"
                dir="ltr"
              >
                {BusinessConfig.phoneDisplay}
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};

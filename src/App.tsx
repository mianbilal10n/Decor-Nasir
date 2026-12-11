import { useEffect, useState } from 'react';
import { MotionConfig } from 'motion/react';
import { Language } from './config/BusinessConfig';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { CelebrationMarquee } from './components/CelebrationMarquee';
import { AboutSection } from './components/AboutSection';
import { ServicesSection } from './components/ServicesSection';
import { DecorationCollections } from './components/DecorationCollections';
import { PortfolioGallery } from './components/PortfolioGallery';
import { BeforeAfterSlider } from './components/BeforeAfterSlider';
import { WhyChooseUs } from './components/WhyChooseUs';
import { BookingProcess } from './components/BookingProcess';
import { Testimonials } from './components/Testimonials';
import { FAQSection } from './components/FAQSection';
import { SocialMediaSection } from './components/SocialMediaSection';
import { InquiryPlanner } from './components/InquiryPlanner';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { FloatingWhatsAppButton } from './components/WhatsAppButton';

const STORAGE_KEY = 'dbn_language';

function getInitialLanguage(): Language {
  try {
    const saved = window.localStorage.getItem(STORAGE_KEY);
    if (saved === 'en' || saved === 'ur') return saved;
  } catch {
    // Ignore storage access errors
  }
  return 'en';
}

export default function App() {
  const [language, setLanguage] = useState<Language>(getInitialLanguage);

  useEffect(() => {
    const dir = language === 'ur' ? 'rtl' : 'ltr';
    document.documentElement.lang = language;
    document.documentElement.dir = dir;
    try {
      window.localStorage.setItem(STORAGE_KEY, language);
    } catch {
      // Ignore storage access errors
    }
  }, [language]);

  return (
    <MotionConfig reducedMotion="user">
      <div
        dir={language === 'ur' ? 'rtl' : 'ltr'}
        className="min-h-screen flex flex-col bg-[#FAF6ED] text-[#11100E]"
      >
        <Navbar language={language} onLanguageChange={setLanguage} />

        <main className="flex-1">
          <HeroSection language={language} />
          <CelebrationMarquee language={language} />
          <AboutSection language={language} />
          <ServicesSection language={language} />
          <DecorationCollections language={language} />
          <PortfolioGallery language={language} />
          <BeforeAfterSlider language={language} />
          <WhyChooseUs language={language} />
          <BookingProcess language={language} />
          <Testimonials language={language} />
          <FAQSection language={language} />
          <SocialMediaSection language={language} />
          <InquiryPlanner language={language} />
          <ContactSection language={language} />
        </main>

        <Footer language={language} />
        <FloatingWhatsAppButton language={language} />
      </div>
    </MotionConfig>
  );
}

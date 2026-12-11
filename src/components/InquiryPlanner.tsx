import React, { useMemo, useState } from 'react';
import { Calendar, Check, ChevronLeft, ChevronRight, Copy, MapPin, Users } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { buildWhatsAppUrl, BusinessConfig, Language } from '../config/BusinessConfig';
import { translations } from '../i18n/translations';

interface InquiryPlannerProps {
  language: Language;
}

export const InquiryPlanner: React.FC<InquiryPlannerProps> = ({ language }) => {
  const t = translations[language].planner;
  const [step, setStep] = useState(1);

  const [eventType, setEventType] = useState<string>('');
  const [selectedServices, setSelectedServices] = useState<string[]>([]);
  const [eventDate, setEventDate] = useState<string>('');
  const [venueArea, setVenueArea] = useState<string>('');
  const [locationNotes, setLocationNotes] = useState<string>('');
  const [guestCount, setGuestCount] = useState<string>('100–200');
  const [customerName, setCustomerName] = useState<string>('');
  const [customerPhone, setCustomerPhone] = useState<string>('');
  const [requirements, setRequirements] = useState<string>('');
  const [inspirationLink, setInspirationLink] = useState<string>('');
  const [error, setError] = useState<string>('');
  const [copied, setCopied] = useState<boolean>(false);

  const totalSteps = 5;
  const todayIso = useMemo(() => new Date().toISOString().split('T')[0], []);

  const toggleService = (service: string) => {
    setError('');
    setSelectedServices((prev) =>
      prev.includes(service) ? prev.filter((item) => item !== service) : [...prev, service]
    );
  };

  const validateStep = (targetStep: number): boolean => {
    setError('');
    if (targetStep === 1 && !eventType) {
      setError(t.errors.eventType);
      return false;
    }
    if (targetStep === 2 && selectedServices.length === 0) {
      setError(t.errors.services);
      return false;
    }
    if (targetStep === 3 && !eventDate) {
      setError(t.errors.eventDate);
      return false;
    }
    if (targetStep === 4 && !venueArea.trim()) {
      setError(t.errors.venueArea);
      return false;
    }
    if (targetStep === 5) {
      if (!customerName.trim()) {
        setError(t.errors.customerName);
        return false;
      }
      const digits = customerPhone.replace(/\D/g, '');
      if (digits.length < 7) {
        setError(t.errors.customerPhone);
        return false;
      }
    }
    return true;
  };

  const handleNext = () => {
    if (validateStep(step)) {
      setStep((prev) => Math.min(totalSteps, prev + 1));
    }
  };

  const handlePrev = () => {
    setError('');
    setStep((prev) => Math.max(1, prev - 1));
  };

  const formattedLocation = useMemo(() => {
    const parts = [venueArea.trim(), 'Multan, Pakistan', locationNotes.trim()].filter(Boolean);
    return parts.join(' — ');
  }, [venueArea, locationNotes]);

  const formattedRequirements = useMemo(() => {
    const base = requirements.trim() || 'To be discussed';
    return inspirationLink.trim() ? `${base} (Inspiration: ${inspirationLink.trim()})` : base;
  }, [requirements, inspirationLink]);

  const whatsappMessage = useMemo(() => {
    return [
      'Assalam-o-Alaikum Decor By Nasir!',
      'I would like to inquire about event decoration.',
      '',
      `Name: ${customerName.trim() || '[Customer Name]'}`,
      `Phone: ${customerPhone.trim() || '[Customer Phone]'}`,
      `Event Type: ${eventType || '[Selected Event]'}`,
      `Services: ${selectedServices.length ? selectedServices.join(', ') : '[Selected Services]'}`,
      `Event Date: ${eventDate || '[Selected Date]'}`,
      `Location: ${formattedLocation || 'Multan, Pakistan'}`,
      `Guest Count: ${guestCount}`,
      `Requirements: ${formattedRequirements}`,
      '',
      'Please share the next steps for discussing my event.',
      'Thank you.',
    ].join('\n');
  }, [
    customerName,
    customerPhone,
    eventType,
    selectedServices,
    eventDate,
    formattedLocation,
    guestCount,
    formattedRequirements,
  ]);

  const whatsappHref = useMemo(() => buildWhatsAppUrl(whatsappMessage), [whatsappMessage]);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(whatsappMessage);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2500);
    } catch {
      // Clipboard API unavailable
    }
  };

  const currentStepMeta = t.steps[step - 1];

  return (
    <section id="inquiry" className="bg-[#FAF6ED] text-[#11100E] py-20 sm:py-24 lg:py-28">
      <div className="max-w-[1040px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mx-auto text-center">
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

        {/* Interactive Multi-Step Planner Card */}
        <div className="mt-12 bg-[#F7F0E5] border border-[#B58A3C]/35 p-6 sm:p-10">
          {/* Progress Header */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-[#B58A3C]/25">
            <div>
              <span className="text-xs font-medium tracking-[0.2em] uppercase text-[#B58A3C] tabular-nums">
                {t.stepLabel} {step} {t.ofLabel} {totalSteps}
              </span>
              <h3
                className={`mt-1 font-display font-semibold text-[#11100E] ${
                  language === 'ur' ? 'font-urdu text-2xl' : 'text-2xl sm:text-3xl'
                }`}
              >
                {currentStepMeta.title}
              </h3>
              <p
                className={`text-xs sm:text-sm text-[#766B5E] mt-1 ${
                  language === 'ur' ? 'font-urdu' : ''
                }`}
              >
                {currentStepMeta.subtitle}
              </p>
            </div>

            <div className="flex items-center gap-1.5 shrink-0" aria-label="Form progress">
              {[1, 2, 3, 4, 5].map((s) => (
                <button
                  key={s}
                  type="button"
                  onClick={() => {
                    if (s < step) {
                      setError('');
                      setStep(s);
                    }
                  }}
                  disabled={s > step}
                  aria-label={`${t.stepLabel} ${s}`}
                  className={`h-2 rounded-full transition-all ${
                    s === step
                      ? 'w-8 bg-[#11100E]'
                      : s < step
                        ? 'w-4 bg-[#B58A3C] cursor-pointer'
                        : 'w-4 bg-[#B58A3C]/25 cursor-default'
                  }`}
                />
              ))}
            </div>
          </div>

          {/* Step Body */}
          <div className="py-8 min-h-[260px]">
            <AnimatePresence mode="wait">
              {step === 1 && (
                <motion.div
                  key="step-1"
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.18 }}
                  className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3"
                >
                  {t.eventTypes.map((type) => {
                    const selected = eventType === type;
                    return (
                      <button
                        key={type}
                        type="button"
                        onClick={() => {
                          setEventType(type);
                          setError('');
                        }}
                        aria-pressed={selected}
                        className={`px-4 py-3.5 text-sm font-medium rounded-sm border text-center transition-colors cursor-pointer ${
                          selected
                            ? 'bg-[#11100E] text-[#D6B56D] border-[#11100E]'
                            : 'bg-[#FAF6ED] text-[#11100E] border-[#B58A3C]/30 hover:border-[#B58A3C]'
                        }`}
                      >
                        {type}
                      </button>
                    );
                  })}
                </motion.div>
              )}

              {step === 2 && (
                <motion.div
                  key="step-2"
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.18 }}
                  className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3.5"
                >
                  {t.serviceOptions.map((srv) => {
                    const checked = selectedServices.includes(srv);
                    return (
                      <button
                        key={srv}
                        type="button"
                        onClick={() => toggleService(srv)}
                        aria-pressed={checked}
                        className={`px-4 py-4 rounded-sm border flex items-center justify-between gap-3 text-start transition-colors cursor-pointer ${
                          checked
                            ? 'bg-[#11100E] text-[#FAF6ED] border-[#11100E]'
                            : 'bg-[#FAF6ED] text-[#11100E] border-[#B58A3C]/30 hover:border-[#B58A3C]'
                        }`}
                      >
                        <span className="text-sm font-medium">{srv}</span>
                        <span
                          className={`w-5 h-5 rounded-[2px] border flex items-center justify-center shrink-0 ${
                            checked
                              ? 'bg-[#D6B56D] border-[#D6B56D] text-[#090909]'
                              : 'border-[#B58A3C]/50'
                          }`}
                        >
                          {checked && <Check className="w-3.5 h-3.5 stroke-[2.5]" />}
                        </span>
                      </button>
                    );
                  })}
                </motion.div>
              )}

              {step === 3 && (
                <motion.div
                  key="step-3"
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.18 }}
                  className="max-w-md"
                >
                  <label
                    htmlFor="planner-event-date"
                    className="block text-xs tracking-[0.16em] uppercase text-[#766B5E] mb-2.5"
                  >
                    {t.steps[2].title}
                  </label>
                  <div className="relative">
                    <Calendar
                      className="w-4 h-4 text-[#B58A3C] absolute top-1/2 -translate-y-1/2 start-3.5 pointer-events-none"
                      aria-hidden="true"
                    />
                    <input
                      id="planner-event-date"
                      type="date"
                      min={todayIso}
                      value={eventDate}
                      onChange={(e) => {
                        setEventDate(e.target.value);
                        setError('');
                      }}
                      className="w-full ps-10 pe-4 py-3.5 bg-[#FAF6ED] border border-[#B58A3C]/40 rounded-sm text-sm text-[#11100E] focus:border-[#11100E] outline-none"
                    />
                  </div>
                </motion.div>
              )}

              {step === 4 && (
                <motion.div
                  key="step-4"
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.18 }}
                  className="space-y-5 max-w-2xl"
                >
                  <div>
                    <label className="block text-xs tracking-[0.16em] uppercase text-[#766B5E] mb-2">
                      {t.labels.city}
                    </label>
                    <div className="inline-flex items-center gap-2 px-4 py-2.5 bg-[#EDE3D2] border border-[#B58A3C]/30 rounded-sm text-sm font-medium text-[#11100E]">
                      <MapPin className="w-4 h-4 text-[#B58A3C]" aria-hidden="true" />
                      <span>{BusinessConfig.city[language]}</span>
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="planner-venue-area"
                      className="block text-xs tracking-[0.16em] uppercase text-[#766B5E] mb-2"
                    >
                      {t.labels.venueArea} *
                    </label>
                    <input
                      id="planner-venue-area"
                      type="text"
                      value={venueArea}
                      onChange={(e) => {
                        setVenueArea(e.target.value);
                        setError('');
                      }}
                      placeholder={t.labels.venueAreaPlaceholder}
                      className="w-full px-4 py-3 bg-[#FAF6ED] border border-[#B58A3C]/40 rounded-sm text-sm text-[#11100E] placeholder:text-[#766B5E]/65 focus:border-[#11100E] outline-none"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="planner-location-notes"
                      className="block text-xs tracking-[0.16em] uppercase text-[#766B5E] mb-2"
                    >
                      {t.labels.locationNotes}
                    </label>
                    <input
                      id="planner-location-notes"
                      type="text"
                      value={locationNotes}
                      onChange={(e) => setLocationNotes(e.target.value)}
                      placeholder={t.labels.locationNotesPlaceholder}
                      className="w-full px-4 py-3 bg-[#FAF6ED] border border-[#B58A3C]/40 rounded-sm text-sm text-[#11100E] placeholder:text-[#766B5E]/65 focus:border-[#11100E] outline-none"
                    />
                  </div>
                </motion.div>
              )}

              {step === 5 && (
                <motion.div
                  key="step-5"
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.18 }}
                  className="space-y-6"
                >
                  <div>
                    <span className="flex items-center gap-2 text-xs tracking-[0.16em] uppercase text-[#766B5E] mb-3">
                      <Users className="w-4 h-4 text-[#B58A3C]" aria-hidden="true" />
                      <span>{t.labels.guestCount}</span>
                    </span>
                    <div className="flex flex-wrap gap-2">
                      {t.guestCounts.map((count) => {
                        const selected = guestCount === count;
                        return (
                          <button
                            key={count}
                            type="button"
                            onClick={() => setGuestCount(count)}
                            aria-pressed={selected}
                            className={`px-3.5 py-2 text-xs font-medium rounded-sm border transition-colors tabular-nums cursor-pointer ${
                              selected
                                ? 'bg-[#11100E] text-[#D6B56D] border-[#11100E]'
                                : 'bg-[#FAF6ED] text-[#11100E] border-[#B58A3C]/30 hover:border-[#B58A3C]'
                            }`}
                          >
                            {count}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label
                        htmlFor="planner-name"
                        className="block text-xs tracking-[0.16em] uppercase text-[#766B5E] mb-2"
                      >
                        {t.labels.customerName} *
                      </label>
                      <input
                        id="planner-name"
                        type="text"
                        value={customerName}
                        onChange={(e) => {
                          setCustomerName(e.target.value);
                          setError('');
                        }}
                        placeholder={t.labels.customerNamePlaceholder}
                        className="w-full px-4 py-3 bg-[#FAF6ED] border border-[#B58A3C]/40 rounded-sm text-sm text-[#11100E] placeholder:text-[#766B5E]/65 focus:border-[#11100E] outline-none"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="planner-phone"
                        className="block text-xs tracking-[0.16em] uppercase text-[#766B5E] mb-2"
                      >
                        {t.labels.customerPhone} *
                      </label>
                      <input
                        id="planner-phone"
                        type="tel"
                        dir="ltr"
                        value={customerPhone}
                        onChange={(e) => {
                          setCustomerPhone(e.target.value);
                          setError('');
                        }}
                        placeholder={t.labels.customerPhonePlaceholder}
                        className="w-full px-4 py-3 bg-[#FAF6ED] border border-[#B58A3C]/40 rounded-sm text-sm text-[#11100E] placeholder:text-[#766B5E]/65 focus:border-[#11100E] outline-none tabular-nums"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label
                        htmlFor="planner-requirements"
                        className="block text-xs tracking-[0.16em] uppercase text-[#766B5E] mb-2"
                      >
                        {t.labels.requirements}
                      </label>
                      <textarea
                        id="planner-requirements"
                        rows={3}
                        value={requirements}
                        onChange={(e) => setRequirements(e.target.value)}
                        placeholder={t.labels.requirementsPlaceholder}
                        className="w-full px-4 py-3 bg-[#FAF6ED] border border-[#B58A3C]/40 rounded-sm text-sm text-[#11100E] placeholder:text-[#766B5E]/65 focus:border-[#11100E] outline-none"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="planner-inspiration"
                        className="block text-xs tracking-[0.16em] uppercase text-[#766B5E] mb-2"
                      >
                        {t.labels.inspirationLink}
                      </label>
                      <input
                        id="planner-inspiration"
                        type="url"
                        dir="ltr"
                        value={inspirationLink}
                        onChange={(e) => setInspirationLink(e.target.value)}
                        placeholder={t.labels.inspirationLinkPlaceholder}
                        className="w-full px-4 py-3 bg-[#FAF6ED] border border-[#B58A3C]/40 rounded-sm text-sm text-[#11100E] placeholder:text-[#766B5E]/65 focus:border-[#11100E] outline-none"
                      />
                    </div>
                  </div>

                  {/* Message Summary Preview */}
                  <div className="bg-[#FAF6ED] border border-[#B58A3C]/30 p-4 rounded-sm">
                    <div className="flex items-center justify-between gap-2 mb-2">
                      <span className="text-[11px] font-medium tracking-[0.16em] uppercase text-[#B58A3C]">
                        {t.labels.summaryTitle}
                      </span>
                      <button
                        type="button"
                        onClick={handleCopy}
                        className="inline-flex items-center gap-1.5 text-xs text-[#11100E] hover:text-[#B58A3C] font-medium cursor-pointer"
                      >
                        {copied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                        <span>{copied ? t.labels.copied : t.labels.copyMessage}</span>
                      </button>
                    </div>
                    <pre
                      dir="ltr"
                      className="text-xs text-[#766B5E] whitespace-pre-wrap font-sans-body leading-relaxed"
                    >
                      {whatsappMessage}
                    </pre>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Validation Error */}
          {error && (
            <p role="alert" className="mb-4 text-sm font-medium text-[#8B261D]">
              {error}
            </p>
          )}

          {/* Footer Navigation Controls */}
          <div className="pt-6 border-t border-[#B58A3C]/25 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4">
            <button
              type="button"
              onClick={handlePrev}
              disabled={step === 1}
              className={`inline-flex items-center justify-center gap-2 px-5 py-3 text-xs tracking-[0.15em] uppercase font-medium rounded-sm border transition-colors ${
                step === 1
                  ? 'border-[#B58A3C]/20 text-[#766B5E]/40 cursor-not-allowed'
                  : 'border-[#B58A3C]/50 text-[#11100E] hover:border-[#11100E] cursor-pointer'
              }`}
            >
              <ChevronLeft className={`w-4 h-4 ${language === 'ur' ? 'rotate-180' : ''}`} />
              <span>{t.labels.previous}</span>
            </button>

            {step < totalSteps ? (
              <button
                type="button"
                onClick={handleNext}
                className="inline-flex items-center justify-center gap-2 px-7 py-3 text-xs sm:text-sm tracking-[0.16em] uppercase font-medium bg-[#11100E] text-[#D6B56D] hover:bg-[#26352D] rounded-sm transition-colors cursor-pointer"
              >
                <span>{t.labels.next}</span>
                <ChevronRight className={`w-4 h-4 ${language === 'ur' ? 'rotate-180' : ''}`} />
              </button>
            ) : (
              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                onClick={(e) => {
                  if (!validateStep(5)) {
                    e.preventDefault();
                  }
                }}
                className="inline-flex items-center justify-center gap-2.5 px-8 py-3.5 text-xs sm:text-sm tracking-[0.16em] uppercase font-medium bg-[#D6B56D] text-[#090909] hover:bg-[#B58A3C] hover:text-[#FAF6ED] rounded-sm transition-colors whitespace-nowrap"
              >
                <span>{t.labels.submit}</span>
              </a>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

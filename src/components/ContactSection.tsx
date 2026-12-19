import {useEffect, useState, type FormEvent} from 'react';
import {AnimatePresence, motion, useReducedMotion} from 'framer-motion';
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Home,
  MapPin,
  MessageCircle,
  MessageSquare,
  Navigation,
  Phone,
  RotateCcw,
  User,
} from 'lucide-react';
import {BUSINESS_INFO, IMAGES, PROPERTY_INTEREST_OPTIONS} from '../data/siteData';
import {SafeImage} from './SafeImage';

interface ContactSectionProps {
  prefilledInterest?: string;
  prefilledMessage?: string;
  onClearPrefill?: () => void;
}

interface FormState {
  fullName: string;
  phoneNumber: string;
  propertyInterest: string;
  preferredArea: string;
  message: string;
}

interface FormErrors {
  fullName?: string;
  phoneNumber?: string;
  message?: string;
}

const STEPS = [
  {num: 1 as const, label: 'Personal Info', icon: User},
  {num: 2 as const, label: 'Property Details', icon: Home},
  {num: 3 as const, label: 'Message', icon: MessageSquare},
] as const;

export function ContactSection({
  prefilledInterest,
  prefilledMessage,
  onClearPrefill,
}: ContactSectionProps) {
  const prefersReducedMotion = useReducedMotion();
  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [formState, setFormState] = useState<FormState>({
    fullName: '',
    phoneNumber: '',
    propertyInterest: PROPERTY_INTEREST_OPTIONS[0],
    preferredArea: 'DHA Phase 8, Lahore',
    message: '',
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [submittedSnapshot, setSubmittedSnapshot] = useState<FormState | null>(
    null,
  );

  useEffect(() => {
    if (prefilledInterest || prefilledMessage) {
      setSubmittedSnapshot(null);
      setStep(1);
      setFormState((prev) => ({
        ...prev,
        propertyInterest: prefilledInterest || prev.propertyInterest,
        message: prefilledMessage || prev.message,
      }));
      onClearPrefill?.();
    }
  }, [prefilledInterest, prefilledMessage, onClearPrefill]);

  const validateStep1 = () => {
    const nextErrors: FormErrors = {};
    if (!formState.fullName.trim() || formState.fullName.trim().length < 2) {
      nextErrors.fullName = 'Please enter your name.';
    }
    const digitsOnly = formState.phoneNumber.replace(/\D/g, '');
    if (digitsOnly.length < 7) {
      nextErrors.phoneNumber = 'Please enter a valid phone number.';
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleNext = () => {
    if (step === 1) {
      if (!validateStep1()) return;
      setStep(2);
    } else if (step === 2) {
      setStep(3);
    }
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (step < 3) {
      handleNext();
      return;
    }
    if (!formState.message.trim() || formState.message.trim().length < 8) {
      setErrors({message: 'Please share a brief note about your requirement.'});
      return;
    }
    setErrors({});
    setSubmittedSnapshot({...formState});
  };

  const handleReset = () => {
    setSubmittedSnapshot(null);
    setStep(1);
    setFormState({
      fullName: '',
      phoneNumber: '',
      propertyInterest: PROPERTY_INTEREST_OPTIONS[0],
      preferredArea: 'DHA Phase 8, Lahore',
      message: '',
    });
    setErrors({});
  };

  return (
    <section
      id="contact"
      className="relative overflow-hidden bg-[#FAF8F4] pt-12 pb-20 sm:pt-16 sm:pb-24 md:pt-20 md:pb-28 lg:pt-24 lg:pb-32"
    >
      {/* Panoramic Minar-e-Pakistan Left + Bright Villa Interior & Palm Plant Right Backdrop */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <SafeImage
          src={IMAGES.bgContactMinar}
          alt=""
          loading="lazy"
          className="h-full w-full object-cover object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#FAF8F4]/35 via-transparent to-[#FAF8F4]/40" />
      </div>

      {/* Bottom Dark Curved Transition Crest Into Footer with Gold Trim */}
      <svg
        aria-hidden="true"
        viewBox="0 0 1440 100"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-16 w-full md:h-20"
        preserveAspectRatio="none"
      >
        <path
          d="M0 58C280 8 560 94 860 54C1120 18 1310 22 1440 48V100H0V58Z"
          fill="#110F0B"
        />
        <path
          d="M0 58C280 8 560 94 860 54C1120 18 1310 22 1440 48"
          stroke="url(#contactBottomGold)"
          strokeWidth="2"
        />
        <defs>
          <linearGradient id="contactBottomGold" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#A68240" />
            <stop offset="50%" stopColor="#F0D79A" />
            <stop offset="100%" stopColor="#A68240" />
          </linearGradient>
        </defs>
      </svg>

      <div className="relative z-10 mx-auto max-w-[1380px] px-4 sm:px-6 md:px-10">
        <div className="grid grid-cols-1 items-center gap-7 lg:grid-cols-12 lg:gap-8">
          {/* Left Editorial Contact Info (Positioned Right Next to Minar-e-Pakistan) */}
          <div
            className="rounded-2xl bg-[#FAF8F4]/92 p-4 sm:rounded-3xl sm:p-6 lg:col-span-5 lg:bg-transparent lg:p-0 lg:pl-28 xl:pl-36"
          >
            <p className="flex items-center gap-3 text-[10.5px] font-semibold tracking-[0.2em] text-[#A88444] uppercase sm:text-[11px]">
              <span>Get In Touch</span>
              <span aria-hidden="true" className="h-[1px] w-10 bg-[#C6A66B]/75 sm:w-14" />
            </p>

            <h2 className="font-display mt-3 text-[1.95rem] leading-[1.09] font-normal text-[#111111] sm:mt-3.5 sm:text-[2.5rem] lg:text-[clamp(2.35rem,3.6vw,3.35rem)] lg:leading-[1.07]">
              <span className="block">Connect With</span>
              <span className="block">Azam Real Estate</span>
            </h2>

            <p className="mt-3 max-w-sm text-[13px] leading-[1.6] text-[#353535] sm:mt-4 sm:text-[14px] sm:leading-[1.7]">
              Visit our office in DHA Phase 8 Lahore or reach out directly to discuss residential properties, plots, or commercial opportunities.
            </p>

            {/* Clean Contact Info Row */}
            <div className="mt-5 space-y-2.5 text-[12.5px] text-[#222222] sm:mt-7 sm:space-y-3 sm:text-[13px]">
              <p className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#C6A66B]" aria-hidden="true" />
                <span>
                  14 Agora Commercial,
                  <br />
                  DHA Phase 8, Lahore
                </span>
              </p>

              <a
                href={BUSINESS_INFO.phoneHref}
                className="flex items-center gap-2.5 font-medium text-[#111111] tabular-nums transition-colors hover:text-[#A88444]"
              >
                <Phone className="h-4 w-4 shrink-0 text-[#C6A66B]" aria-hidden="true" />
                <span>{BUSINESS_INFO.phoneDisplay}</span>
              </a>

              <a
                href={BUSINESS_INFO.mapsDirectionsHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 pt-1 text-[11.5px] font-medium tracking-[0.06em] text-[#A88444] uppercase transition-colors hover:text-[#111111] sm:text-xs"
              >
                <Navigation className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Get Directions</span>
              </a>
            </div>
          </div>

          {/* Right Rounded Frosted Multi-Step Consultation Form Card */}
          <div
            className="rounded-[20px] border border-white/90 bg-white/95 p-4 shadow-[0_22px_56px_rgba(17,17,17,0.1)] sm:rounded-[26px] sm:p-8 lg:col-span-6 lg:col-start-6 xl:col-span-6 xl:col-start-6"
          >
            <AnimatePresence mode="wait">
              {submittedSnapshot ? (
                <motion.div
                  key="submitted"
                  initial={{opacity: 0, scale: 0.97}}
                  animate={{opacity: 1, scale: 1}}
                  exit={{opacity: 0}}
                  transition={{duration: 0.35}}
                  className="py-6 text-center"
                >
                  <CheckCircle2
                    className="mx-auto h-11 w-11 stroke-[1.4] text-[#C6A66B]"
                    aria-hidden="true"
                  />
                  <p className="mt-4 text-[11px] font-semibold tracking-[0.18em] text-[#A88444] uppercase">
                    Demo Preview Confirmed
                  </p>
                  <h3 className="font-display mt-2 text-3xl font-normal text-[#111111]">
                    Thank You, {submittedSnapshot.fullName}
                  </h3>
                  <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-[#555555]">
                    Because this is a frontend-only demonstration website, your message was not delivered to a live inbox. Please use <strong>Call Now</strong> or <strong>WhatsApp Us</strong> below to contact Azam Real Estate directly.
                  </p>

                  <div className="mt-6 flex flex-wrap justify-center gap-3 text-xs text-[#666666]">
                    <span className="rounded-full bg-[#F5F1E8] px-4 py-1.5">
                      {submittedSnapshot.propertyInterest}
                    </span>
                    <span className="rounded-full bg-[#F5F1E8] px-4 py-1.5 tabular-nums">
                      {submittedSnapshot.phoneNumber}
                    </span>
                  </div>

                  <button
                    type="button"
                    onClick={handleReset}
                    className="mt-7 inline-flex items-center gap-2 rounded-full border border-[#111111]/20 px-6 py-2.5 text-xs font-medium text-[#111111] transition-colors hover:border-[#A88444] hover:text-[#A88444]"
                  >
                    <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Start New Preview</span>
                  </button>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} noValidate>
                  {/* Pill-Style 3-Step Tabs Matching Screenshot */}
                  <div className="flex flex-nowrap items-center gap-1.5 rounded-full border border-[#111111]/[0.05] bg-[#FAF8F4]/85 p-1 sm:gap-2 sm:p-1.5">
                    {STEPS.map((item) => {
                      const Icon = item.icon;
                      const isCurrent = step === item.num;
                      return (
                        <button
                          key={item.num}
                          type="button"
                          onClick={() => {
                            if (item.num < step || (item.num === 2 && validateStep1())) {
                              setStep(item.num);
                            }
                          }}
                          className={`relative flex flex-1 items-center justify-center gap-2 rounded-full px-2 py-1.5 text-xs font-medium whitespace-nowrap transition-all duration-300 sm:px-3 sm:py-2 ${
                            isCurrent
                              ? 'border border-[#DFBE7D]/70 bg-gradient-to-r from-[#2D2415] via-[#1B160E] to-[#110F0B] text-white shadow-[0_0_20px_rgba(200,158,76,0.38)]'
                              : 'text-[#333333] hover:bg-white/75'
                          }`}
                        >
                          <span
                            className={`inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full ${
                              isCurrent
                                ? 'bg-gradient-to-br from-[#F0D590] to-[#B08335] text-[#111111]'
                                : 'bg-[#EFE9DC] text-[#2B251B]'
                            }`}
                          >
                            <Icon className="h-3.5 w-3.5 stroke-[2]" aria-hidden="true" />
                          </span>
                          <span className="hidden sm:inline">{item.label}</span>
                        </button>
                      );
                    })}
                  </div>

                  {/* Step Content */}
                  <div className="mt-4 min-h-[152px] sm:mt-6 sm:min-h-[168px]">
                    <AnimatePresence mode="wait">
                      {step === 1 && (
                        <motion.div
                          key="step1"
                          initial={{opacity: 0, x: 18}}
                          animate={{opacity: 1, x: 0}}
                          exit={{opacity: 0, x: -18}}
                          transition={{duration: 0.3, ease: [0.16, 1, 0.3, 1]}}
                          className="space-y-4"
                        >
                          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                            <div>
                              <label
                                htmlFor="contact-full-name"
                                className="mb-1.5 block text-xs font-medium text-[#222222]"
                              >
                                Your Name <span className="text-[#B88933]">*</span>
                              </label>
                              <div className="relative flex items-center">
                                <User
                                  className="pointer-events-none absolute left-3.5 h-4 w-4 text-[#A88444]"
                                  aria-hidden="true"
                                />
                                <input
                                  id="contact-full-name"
                                  type="text"
                                  value={formState.fullName}
                                  onChange={(e) => {
                                    setFormState((p) => ({...p, fullName: e.target.value}));
                                    if (errors.fullName) setErrors((p) => ({...p, fullName: undefined}));
                                  }}
                                  placeholder="Enter your name"
                                  className={`w-full rounded-xl border bg-[#FAF9F6]/90 py-2.5 pr-4 pl-10 text-[13px] text-[#111111] placeholder:text-[#999999] focus:border-[#C6A66B] focus:bg-white focus:outline-none sm:py-3 sm:text-sm ${
                                    errors.fullName ? 'border-red-600' : 'border-[#111111]/10'
                                  }`}
                                />
                              </div>
                              {errors.fullName && (
                                <p role="alert" className="mt-1 text-[11px] text-red-700">
                                  {errors.fullName}
                                </p>
                              )}
                            </div>

                            <div>
                              <label
                                htmlFor="contact-phone"
                                className="mb-1.5 block text-xs font-medium text-[#222222]"
                              >
                                Phone Number <span className="text-[#B88933]">*</span>
                              </label>
                              <div className="relative flex items-center">
                                <Phone
                                  className="pointer-events-none absolute left-3.5 h-4 w-4 text-[#A88444]"
                                  aria-hidden="true"
                                />
                                <input
                                  id="contact-phone"
                                  type="tel"
                                  value={formState.phoneNumber}
                                  onChange={(e) => {
                                    setFormState((p) => ({...p, phoneNumber: e.target.value}));
                                    if (errors.phoneNumber) setErrors((p) => ({...p, phoneNumber: undefined}));
                                  }}
                                  placeholder="Enter phone number"
                                  className={`w-full rounded-xl border bg-[#FAF9F6]/90 py-2.5 pr-4 pl-10 text-[13px] text-[#111111] tabular-nums placeholder:text-[#999999] focus:border-[#C6A66B] focus:bg-white focus:outline-none sm:py-3 sm:text-sm ${
                                    errors.phoneNumber ? 'border-red-600' : 'border-[#111111]/10'
                                  }`}
                                />
                              </div>
                              {errors.phoneNumber && (
                                <p role="alert" className="mt-1 text-[11px] text-red-700">
                                  {errors.phoneNumber}
                                </p>
                              )}
                            </div>
                          </div>

                          <div className="grid grid-cols-1 items-end gap-4 sm:grid-cols-12">
                            <div className="sm:col-span-8">
                              <label
                                htmlFor="contact-interest"
                                className="mb-1.5 block text-xs font-medium text-[#222222]"
                              >
                                Property Requirement
                              </label>
                              <div className="relative flex items-center">
                                <Home
                                  className="pointer-events-none absolute left-3.5 h-4 w-4 text-[#A88444]"
                                  aria-hidden="true"
                                />
                                <select
                                  id="contact-interest"
                                  value={formState.propertyInterest}
                                  onChange={(e) =>
                                    setFormState((p) => ({
                                      ...p,
                                      propertyInterest: e.target.value,
                                    }))
                                  }
                                  className="w-full rounded-xl border border-[#111111]/10 bg-[#FAF9F6]/90 py-2.5 pr-4 pl-10 text-[13px] text-[#111111] focus:border-[#C6A66B] focus:bg-white focus:outline-none sm:py-3 sm:text-sm"
                                >
                                  {PROPERTY_INTEREST_OPTIONS.map((opt) => (
                                    <option key={opt} value={opt}>
                                      {opt}
                                    </option>
                                  ))}
                                </select>
                              </div>
                            </div>

                            <div className="sm:col-span-4">
                              <button
                                type="button"
                                onClick={handleNext}
                                className="group inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#C89E4C] via-[#AC8030] to-[#8F651D] px-6 py-3 text-xs font-medium text-white shadow-[0_10px_22px_rgba(172,128,48,0.34)] transition-all hover:shadow-[0_14px_28px_rgba(172,128,48,0.46)]"
                              >
                                <span>Next Step</span>
                                <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" aria-hidden="true" />
                              </button>
                            </div>
                          </div>
                        </motion.div>
                      )}

                      {step === 2 && (
                        <motion.div
                          key="step2"
                          initial={{opacity: 0, x: 18}}
                          animate={{opacity: 1, x: 0}}
                          exit={{opacity: 0, x: -18}}
                          transition={{duration: 0.3, ease: [0.16, 1, 0.3, 1]}}
                          className="space-y-5"
                        >
                          <div>
                            <p className="mb-2.5 text-xs font-medium text-[#222222]">
                              Select Your Focus Area
                            </p>
                            <div className="flex flex-wrap gap-2">
                              {PROPERTY_INTEREST_OPTIONS.map((option) => {
                                const selected = formState.propertyInterest === option;
                                return (
                                  <button
                                    key={option}
                                    type="button"
                                    onClick={() =>
                                      setFormState((p) => ({...p, propertyInterest: option}))
                                    }
                                    className={`rounded-full px-4 py-2 text-xs font-medium transition-all ${
                                      selected
                                        ? 'bg-[#111111] text-[#F0D28B] ring-1 ring-[#DFBE7D]'
                                        : 'bg-[#F5F1E8] text-[#444444] hover:bg-[#EAE1CE]'
                                    }`}
                                  >
                                    {option}
                                  </button>
                                );
                              })}
                            </div>
                          </div>

                          <div>
                            <label
                              htmlFor="contact-area"
                              className="mb-1.5 block text-xs font-medium text-[#222222]"
                            >
                              Preferred Sector / Area
                            </label>
                            <input
                              id="contact-area"
                              type="text"
                              value={formState.preferredArea}
                              onChange={(e) =>
                                setFormState((p) => ({...p, preferredArea: e.target.value}))
                              }
                              className="w-full rounded-xl border border-[#111111]/10 bg-[#FAF9F6] px-4 py-2.5 text-[13px] text-[#111111] focus:border-[#C6A66B] focus:bg-white focus:outline-none sm:py-3 sm:text-sm"
                            />
                          </div>

                          <div className="flex items-center justify-between gap-3">
                            <button
                              type="button"
                              onClick={() => setStep(1)}
                              className="inline-flex min-h-[44px] items-center gap-1.5 rounded-full border border-[#111111]/15 px-5 py-2.5 text-xs font-medium text-[#333333] hover:border-[#111111]"
                            >
                              <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
                              <span>Back</span>
                            </button>
                            <button
                              type="button"
                              onClick={handleNext}
                              className="group inline-flex min-h-[44px] items-center gap-2 rounded-full bg-gradient-to-r from-[#C89E4C] via-[#AC8030] to-[#8F651D] px-6 py-2.5 text-xs font-medium text-white shadow-[0_10px_22px_rgba(172,128,48,0.3)]"
                            >
                              <span>Next Step</span>
                              <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" aria-hidden="true" />
                            </button>
                          </div>
                        </motion.div>
                      )}

                      {step === 3 && (
                        <motion.div
                          key="step3"
                          initial={{opacity: 0, x: 18}}
                          animate={{opacity: 1, x: 0}}
                          exit={{opacity: 0, x: -18}}
                          transition={{duration: 0.3, ease: [0.16, 1, 0.3, 1]}}
                          className="space-y-4"
                        >
                          <div>
                            <label
                              htmlFor="contact-message"
                              className="mb-1.5 block text-xs font-medium text-[#222222]"
                            >
                              Your Message <span className="text-[#B88933]">*</span>
                            </label>
                            <textarea
                              id="contact-message"
                              rows={4}
                              value={formState.message}
                              onChange={(e) => {
                                setFormState((p) => ({...p, message: e.target.value}));
                                if (errors.message) setErrors((p) => ({...p, message: undefined}));
                              }}
                              placeholder="Tell us about your preferred property category, timeline, or questions about DHA Phase 8 Lahore."
                              className={`w-full resize-none rounded-xl border bg-[#FAF9F6] px-4 py-3 text-sm leading-relaxed text-[#111111] placeholder:text-[#999999] focus:border-[#C6A66B] focus:bg-white focus:outline-none ${
                                errors.message ? 'border-red-600' : 'border-[#111111]/10'
                              }`}
                            />
                            {errors.message && (
                              <p role="alert" className="mt-1 text-[11px] text-red-700">
                                {errors.message}
                              </p>
                            )}
                          </div>

                          <div className="flex flex-wrap items-center justify-between gap-3">
                            <button
                              type="button"
                              onClick={() => setStep(2)}
                              className="inline-flex min-h-[44px] items-center gap-1.5 rounded-full border border-[#111111]/15 px-5 py-2.5 text-xs font-medium text-[#333333] hover:border-[#111111]"
                            >
                              <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
                              <span>Back</span>
                            </button>

                            <button
                              type="submit"
                              className="group inline-flex min-h-[44px] items-center gap-2 rounded-full bg-gradient-to-r from-[#C89E4C] via-[#AC8030] to-[#8F651D] px-7 py-2.5 text-xs font-medium text-white shadow-[0_10px_22px_rgba(172,128,48,0.3)]"
                            >
                              <span>Send Inquiry</span>
                              <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" aria-hidden="true" />
                            </button>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>

                  {/* Dual Pill Action Buttons Matching Screenshot */}
                  <div className="mt-5 grid grid-cols-2 gap-2.5 border-t border-[#111111]/8 pt-4 sm:mt-6 sm:gap-3 sm:pt-5">
                    <a
                      href={BUSINESS_INFO.phoneHref}
                      className="inline-flex min-h-[42px] items-center justify-center gap-1.5 rounded-full border border-[#DFBE7D]/55 bg-[#111111] px-3 py-2.5 text-[12.5px] font-medium text-white shadow-[0_8px_22px_rgba(0,0,0,0.16)] transition-colors hover:bg-[#232018] sm:min-h-[48px] sm:gap-2 sm:px-6 sm:py-3 sm:text-[13.5px]"
                    >
                      <Phone className="h-3.5 w-3.5 text-[#DFBE7D] sm:h-4 sm:w-4" aria-hidden="true" />
                      <span>Call Now</span>
                    </a>

                    <a
                      href={BUSINESS_INFO.whatsappHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[42px] items-center justify-center gap-1.5 rounded-full border border-[#1E7E4E]/35 bg-white px-3 py-2.5 text-[12.5px] font-medium text-[#111111] shadow-[0_8px_22px_rgba(17,17,17,0.06)] transition-colors hover:border-[#1E7E4E] hover:bg-[#1E7E4E] hover:text-white sm:min-h-[48px] sm:gap-2 sm:px-6 sm:py-3 sm:text-[13.5px]"
                    >
                      <MessageCircle className="h-3.5 w-3.5 text-[#1E7E4E] sm:h-4 sm:w-4" aria-hidden="true" />
                      <span className="whitespace-nowrap">WhatsApp Us</span>
                    </a>
                  </div>

                  <p className="mt-3 text-center text-[11px] text-[#777777]">
                    Frontend demonstration form — submissions display a local preview confirmation rather than sending externally.
                  </p>
                </form>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}

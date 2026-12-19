import {useEffect, useState} from 'react';
import {AnimatePresence, motion, useReducedMotion} from 'framer-motion';
import {
  ArrowRight,
  Building2,
  ChevronDown,
  ChevronUp,
  Handshake,
  Home,
  KeyRound,
  MessageCircle,
  Phone,
  X,
} from 'lucide-react';
import {BUSINESS_INFO, IMAGES} from '../data/siteData';
import {SafeImage} from './SafeImage';

interface ServiceCardItem {
  id: string;
  title: string;
  shortTagline: string;
  cardSummary: string;
  description: string;
  steps: string[];
  image: string;
  imageAlt: string;
  interestValue: string;
  icon: typeof Home;
}

const SERVICE_CARDS: ServiceCardItem[] = [
  {
    id: 'buy-properties',
    title: 'Buy Properties',
    shortTagline: 'Residential Homes & Plots',
    cardSummary: 'Find your dream home in the best locations across Lahore.',
    description:
      'Guidance for finding luxury houses and residential plots in DHA Phase 8 Lahore matched to your lifestyle, location preference, and budget.',
    steps: [
      'Share your preferred property type and sector priorities',
      'Review curated options with arranged site visits',
      'Clear coordination through negotiation and transfer steps',
    ],
    image: IMAGES.houseGrand,
    imageAlt: 'Contemporary luxury residence representing Buy Properties services in DHA Phase 8 Lahore',
    interestValue: 'Luxury House',
    icon: Home,
  },
  {
    id: 'sell-properties',
    title: 'Sell Properties',
    shortTagline: 'Transparent Seller Representation',
    cardSummary: 'Get the best value for your property with our expert support.',
    description:
      'Structured support for property owners looking to sell houses, residential plots, or commercial assets in DHA Phase 8 with clear communication.',
    steps: [
      'Honest discussion around positioning your property in the market',
      'Coordinated viewing appointments with qualified inquiries',
      'Organized follow-through to a smooth closing process',
    ],
    image: IMAGES.aboutInterior,
    imageAlt: 'Refined architectural living salon representing Sell Properties services',
    interestValue: 'Buying or Selling Consultation',
    icon: Handshake,
  },
  {
    id: 'rent-properties',
    title: 'Rent Properties',
    shortTagline: 'Offices & Residential Leasing',
    cardSummary: 'Premium rental options for homes, offices and commercial spaces.',
    description:
      'Practical assistance for renting offices, commercial spaces, and family residences across DHA Lahore with dependable local coordination.',
    steps: [
      'Understand your occupancy timeline, space, and location needs',
      'Shortlist suitable rental options for direct inspection',
      'Straightforward lease coordination between both parties',
    ],
    image: IMAGES.commercialTower,
    imageAlt: 'Modern glass office plaza representing Rent Properties services in DHA Lahore',
    interestValue: 'Office / Commercial Rental',
    icon: KeyRound,
  },
  {
    id: 'commercial-real-estate',
    title: 'Commercial Real Estate',
    shortTagline: 'Commercial Plots & Advisory',
    cardSummary: 'Invest in prime commercial spaces with expert advice.',
    description:
      'Dedicated advisory for commercial plots, boutique retail premises, and office investments in prime DHA Phase 8 corridors including Agora Commercial.',
    steps: [
      'Evaluate commercial corridor visibility and long-term goals',
      'Compare plot, retail, and office leasing or purchase avenues',
      'Receive transparent local guidance throughout your decision',
    ],
    image: IMAGES.heroVilla,
    imageAlt: 'Modern architectural glass building illuminated at blue hour representing Commercial Real Estate',
    interestValue: 'Commercial Property',
    icon: Building2,
  },
];

interface ServicesSectionProps {
  onSelectServiceInquiry?: (interest: string, message: string) => void;
}

export function ServicesSection({onSelectServiceInquiry}: ServicesSectionProps) {
  const prefersReducedMotion = useReducedMotion();
  const [selectedService, setSelectedService] =
    useState<ServiceCardItem | null>(null);
  const [isAllServicesOpen, setIsAllServicesOpen] = useState(false);
  const [showServicesMobile, setShowServicesMobile] = useState(false);

  useEffect(() => {
    if (!selectedService && !isAllServicesOpen) {
      return;
    }
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setSelectedService(null);
        setIsAllServicesOpen(false);
      }
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [selectedService, isAllServicesOpen]);

  const handleRequestConsultation = (service: ServiceCardItem) => {
    setSelectedService(null);
    setIsAllServicesOpen(false);
    if (onSelectServiceInquiry) {
      onSelectServiceInquiry(
        service.interestValue,
        `I would like to consult with Azam Real Estate regarding ${service.title.toLowerCase()} in DHA Phase 8, Lahore.`,
      );
      return;
    }
    const contactEl = document.getElementById('contact');
    contactEl?.scrollIntoView({behavior: 'smooth', block: 'start'});
  };

  return (
    <section
      id="services"
      className="relative overflow-hidden border-b border-[#DFBE7D]/40 bg-[#FAF8F4] py-12 sm:py-16 md:py-24 lg:py-28"
    >
      {/* Full-Bleed Golden Foliage Left + Sunlit Luxury Villa Right Backdrop */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <SafeImage
          src={IMAGES.bgServicesSilk}
          alt=""
          loading="lazy"
          className="h-full w-full object-cover object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#FAF8F4]/72 via-[#FAF8F4]/35 to-transparent" />
      </div>

      {/* Delicate Translucent Sweeping Brushed-Gold Bottom Ribbon Accents */}
      <svg
        aria-hidden="true"
        viewBox="0 0 1440 110"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-16 w-full md:h-24"
        preserveAspectRatio="none"
      >
        <defs>
          <linearGradient id="servicesGoldLeft" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#9A722E" stopOpacity="0.65" />
            <stop offset="55%" stopColor="#E6C987" stopOpacity="0.35" />
            <stop offset="100%" stopColor="#C89E4C" stopOpacity="0" />
          </linearGradient>
          <linearGradient id="servicesGoldRight" x1="100%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#A67D35" stopOpacity="0.65" />
            <stop offset="55%" stopColor="#F0D89F" stopOpacity="0.35" />
            <stop offset="100%" stopColor="#C89E4C" stopOpacity="0" />
          </linearGradient>
        </defs>
        <path
          d="M-20 34C120 82 260 102 460 108"
          stroke="url(#servicesGoldLeft)"
          strokeWidth="4"
          strokeLinecap="round"
        />
        <path
          d="M1460 28C1330 80 1190 102 980 108"
          stroke="url(#servicesGoldRight)"
          strokeWidth="4"
          strokeLinecap="round"
        />
      </svg>

      <div className="relative z-10 mx-auto max-w-[1380px] px-4 sm:px-6 md:px-10">
        {/* Asymmetric Split Layout Matching Reference */}
        <div className="grid grid-cols-1 items-center gap-6 sm:gap-10 lg:grid-cols-12 lg:gap-10 xl:gap-12">
          {/* Left Intro Column */}
          <div className="lg:col-span-4">
            <p className="flex items-center gap-3 text-[10.5px] font-semibold tracking-[0.18em] text-[#A88444] uppercase sm:text-[11px]">
              <span>Our Services</span>
              <span aria-hidden="true" className="h-[1px] w-10 bg-[#C6A66B]/75 sm:w-12" />
            </p>

            <h2 className="font-display mt-3 text-[1.95rem] leading-[1.1] font-normal tracking-[-0.015em] text-[#111111] [text-wrap:balance] sm:mt-4 sm:text-[2.4rem] lg:text-[clamp(2.35rem,3.4vw,3.15rem)] lg:leading-[1.09]">
              End-to-End Real Estate Advisory
            </h2>

            <p className="mt-3 max-w-[320px] text-[13px] leading-[1.6] text-[#3F3B34] sm:mt-5 sm:text-[14.5px] sm:leading-[1.7]">
              From property search to final deal, we provide complete guidance and support at every step.
            </p>

            <div className="mt-5 flex flex-wrap items-center gap-2.5 sm:mt-8 sm:block">
              <motion.button
                type="button"
                onClick={() => setIsAllServicesOpen(true)}
                whileHover={prefersReducedMotion ? undefined : {scale: 1.03}}
                whileTap={prefersReducedMotion ? undefined : {scale: 0.98}}
                className="group inline-flex min-h-[42px] items-center justify-center gap-2 rounded-full border border-[#DFBE7D]/85 bg-gradient-to-r from-[#211A0E] via-[#110F0B] to-[#1D160B] px-6 py-2.5 text-[12.5px] font-medium text-white shadow-[0_0_24px_rgba(200,158,76,0.32),0_10px_24px_rgba(0,0,0,0.2)] transition-all duration-200 hover:shadow-[0_0_30px_rgba(223,190,125,0.5),0_12px_28px_rgba(0,0,0,0.25)] sm:min-h-[48px] sm:gap-2.5 sm:px-8 sm:py-3 sm:text-[13px]"
              >
                <span className="whitespace-nowrap">Learn More</span>
                <ArrowRight
                  className="h-3.5 w-3.5 stroke-[1.75] text-[#F0D28B] transition-transform duration-200 group-hover:translate-x-1 sm:h-4 sm:w-4"
                  aria-hidden="true"
                />
              </motion.button>

              <button
                type="button"
                onClick={() => setShowServicesMobile((prev) => !prev)}
                aria-expanded={showServicesMobile}
                className={`inline-flex min-h-[42px] items-center justify-center gap-2 rounded-full border px-5 py-2.5 text-[12.5px] font-medium transition-all duration-200 sm:hidden ${
                  showServicesMobile
                    ? 'border-[#111111] bg-[#111111] text-[#F0D28B]'
                    : 'border-[#C6A66B] bg-white/95 text-[#111111] shadow-[0_6px_16px_rgba(168,132,68,0.18)]'
                }`}
              >
                <span className="whitespace-nowrap">
                  {showServicesMobile ? 'Hide Services' : 'Find Services'}
                </span>
                {showServicesMobile ? (
                  <ChevronUp className="h-3.5 w-3.5" aria-hidden="true" />
                ) : (
                  <ChevronDown className="h-3.5 w-3.5" aria-hidden="true" />
                )}
              </button>
            </div>
          </div>

          {/* Right 2×2 Frosted Luxury Advisory Cards (Collapsible on Mobile, Always Open on sm+) */}
          <div
            className={
              showServicesMobile
                ? 'grid grid-cols-2 gap-2.5 sm:gap-5 lg:col-span-8'
                : 'hidden grid-cols-2 gap-2.5 sm:grid sm:gap-5 lg:col-span-8'
            }
          >
            {SERVICE_CARDS.map((service) => {
              const Icon = service.icon;
              return (
                <motion.button
                  key={service.id}
                  type="button"
                  onClick={() => setSelectedService(service)}
                  whileHover={
                    prefersReducedMotion
                      ? undefined
                      : {y: -4, transition: {duration: 0.2, ease: [0.16, 1, 0.3, 1]}}
                  }
                  className="group relative flex h-full flex-col justify-between rounded-[14px] border border-white/90 bg-white/93 p-3.5 text-left shadow-[0_10px_24px_rgba(17,17,17,0.07)] transition-shadow duration-200 hover:border-[#DFBE7D]/80 hover:shadow-[0_22px_46px_rgba(168,132,68,0.18)] sm:rounded-[22px] sm:p-6 sm:shadow-[0_14px_34px_rgba(17,17,17,0.08)]"
                >
                  <div className="flex flex-col items-start gap-2 sm:flex-row sm:items-start sm:gap-4">
                    {/* Circular Brushed-Gold Medallion Icon */}
                    <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-[#FAF0D7] via-[#EAD29A] to-[#D4B06A] text-[#1A140B] shadow-[0_6px_14px_rgba(184,142,68,0.24)] ring-1 ring-white/80 transition-transform duration-300 group-hover:scale-105 sm:h-14 sm:w-14 sm:shadow-[0_8px_20px_rgba(184,142,68,0.28)]">
                      <Icon className="h-[18px] w-[18px] stroke-[1.7] sm:h-6 sm:w-6" aria-hidden="true" />
                    </span>

                    <div className="min-w-0 flex-1 sm:pt-0.5">
                      <h3 className="text-[13.5px] leading-tight font-semibold tracking-[-0.01em] text-[#111111] transition-colors group-hover:text-[#96702D] sm:text-[19px] sm:leading-snug">
                        {service.title}
                      </h3>
                      <p className="mt-0.5 text-[10px] leading-snug font-medium text-[#8C7040] sm:text-[12.5px]">
                        {service.shortTagline}
                      </p>
                    </div>
                  </div>

                  <div className="mt-2.5 flex items-end justify-between gap-2 sm:mt-4 sm:gap-4">
                    <p className="max-w-[260px] text-[10.5px] leading-[1.45] text-[#45413A] sm:text-[13px] sm:leading-[1.55]">
                      {service.cardSummary}
                    </p>

                    <span
                      aria-hidden="true"
                      className="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-[#E4C278] to-[#C1933F] text-white shadow-[0_3px_8px_rgba(193,147,63,0.34)] transition-transform duration-200 group-hover:translate-x-1 sm:h-8 sm:w-8 sm:shadow-[0_4px_12px_rgba(193,147,63,0.36)]"
                    >
                      <ArrowRight className="h-3 w-3 stroke-[2.2] sm:h-3.5 sm:w-3.5" />
                    </span>
                  </div>
                </motion.button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Single Service Detail Modal */}
      <AnimatePresence>
        {selectedService && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="service-modal-title"
            initial={{opacity: 0}}
            animate={{opacity: 1}}
            exit={{opacity: 0}}
            transition={{duration: 0.25}}
            onClick={() => setSelectedService(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm md:p-8"
          >
            <motion.div
              initial={{opacity: 0, y: 22, scale: 0.97}}
              animate={{opacity: 1, y: 0, scale: 1}}
              exit={{opacity: 0, y: 14, scale: 0.97}}
              transition={{duration: 0.35, ease: [0.16, 1, 0.3, 1]}}
              onClick={(event) => event.stopPropagation()}
              className="relative max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-[24px] bg-white text-[#111111] shadow-2xl"
            >
              <button
                type="button"
                onClick={() => setSelectedService(null)}
                aria-label="Close service details"
                className="absolute top-4 right-4 z-10 inline-flex h-10 w-10 items-center justify-center rounded-full bg-[#111111]/80 text-white backdrop-blur-sm transition-colors hover:bg-[#A88854]"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>

              <div className="grid grid-cols-1 md:grid-cols-12">
                <div className="relative aspect-[4/3] w-full bg-[#111111] md:col-span-5 md:aspect-auto md:min-h-[380px]">
                  <SafeImage
                    src={selectedService.image}
                    alt={selectedService.imageAlt}
                    className="h-full w-full object-cover"
                  />
                </div>

                <div className="flex flex-col justify-between p-5 md:col-span-7 md:p-9">
                  <div>
                    <p className="text-[11px] font-semibold tracking-[0.16em] text-[#A88854] uppercase">
                      {selectedService.shortTagline}
                    </p>
                    <h3
                      id="service-modal-title"
                      className="font-display mt-2 text-3xl font-normal text-[#111111] md:text-4xl"
                    >
                      {selectedService.title}
                    </h3>
                    <p className="mt-4 text-sm leading-relaxed text-[#444444]">
                      {selectedService.description}
                    </p>

                    <div className="mt-6 border-t border-[#111111]/10 pt-5">
                      <p className="text-xs font-medium tracking-[0.12em] text-[#111111] uppercase">
                        How We Assist
                      </p>
                      <ul className="mt-3.5 space-y-2.5 text-sm text-[#4A4A4A]">
                        {selectedService.steps.map((step, i) => (
                          <li key={step} className="flex items-start gap-3">
                            <span className="font-display text-base leading-none font-medium text-[#A88854] tabular-nums">
                              0{i + 1}.
                            </span>
                            <span>{step}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  <div className="mt-8 space-y-3 border-t border-[#111111]/10 pt-5">
                    <button
                      type="button"
                      onClick={() => handleRequestConsultation(selectedService)}
                      className="group inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-full bg-[#111111] px-6 py-3 text-xs font-medium tracking-[0.12em] text-white uppercase transition-colors hover:bg-[#A88854]"
                    >
                      <span>Request Consultation</span>
                      <ArrowRight
                        className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                        aria-hidden="true"
                      />
                    </button>

                    <div className="grid grid-cols-2 gap-3">
                      <a
                        href={BUSINESS_INFO.phoneHref}
                        className="inline-flex min-h-[42px] items-center justify-center gap-2 rounded-full border border-[#111111]/20 px-4 py-2 text-xs font-medium text-[#111111] transition-colors hover:border-[#111111]"
                      >
                        <Phone className="h-3.5 w-3.5 text-[#A88854]" aria-hidden="true" />
                        <span>Call Now</span>
                      </a>
                      <a
                        href={BUSINESS_INFO.whatsappHref}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-[42px] items-center justify-center gap-2 rounded-full border border-[#111111]/20 px-4 py-2 text-xs font-medium text-[#111111] transition-colors hover:border-[#111111]"
                      >
                        <MessageCircle
                          className="h-3.5 w-3.5 text-[#A88854]"
                          aria-hidden="true"
                        />
                        <span>WhatsApp</span>
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Explore All Services Overview Modal */}
      <AnimatePresence>
        {isAllServicesOpen && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="all-services-title"
            initial={{opacity: 0}}
            animate={{opacity: 1}}
            exit={{opacity: 0}}
            transition={{duration: 0.25}}
            onClick={() => setIsAllServicesOpen(false)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm md:p-8"
          >
            <motion.div
              initial={{opacity: 0, y: 24, scale: 0.97}}
              animate={{opacity: 1, y: 0, scale: 1}}
              exit={{opacity: 0, y: 16, scale: 0.97}}
              transition={{duration: 0.35, ease: [0.16, 1, 0.3, 1]}}
              onClick={(event) => event.stopPropagation()}
              className="relative max-h-[90vh] w-full max-w-5xl overflow-y-auto rounded-[20px] bg-[#FAF8F4] p-5 text-[#111111] shadow-2xl sm:rounded-[24px] md:p-10"
            >
              <button
                type="button"
                onClick={() => setIsAllServicesOpen(false)}
                aria-label="Close services overview"
                className="absolute top-5 right-5 inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#111111]/12 bg-white text-[#111111] transition-colors hover:bg-[#111111] hover:text-white"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>

              <p className="flex items-center gap-3 text-[11px] font-semibold tracking-[0.18em] text-[#A88854] uppercase">
                <span>Our Services</span>
                <span aria-hidden="true" className="h-[1px] w-8 bg-[#A88854]/60" />
              </p>
              <h3
                id="all-services-title"
                className="font-display mt-2 text-3xl font-normal text-[#111111] md:text-4xl"
              >
                End-to-End Real Estate Advisory
              </h3>

              <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2">
                {SERVICE_CARDS.map((service) => {
                  const Icon = service.icon;
                  return (
                    <div
                      key={service.id}
                      className="flex flex-col justify-between rounded-[20px] border border-[#111111]/6 bg-white p-6 shadow-[0_8px_24px_rgba(17,17,17,0.04)]"
                    >
                      <div>
                        <div className="flex items-center gap-3.5">
                          <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#F1ECE2] text-[#A88854]">
                            <Icon className="h-5 w-5 stroke-[1.6]" aria-hidden="true" />
                          </span>
                          <div>
                            <h4 className="font-display text-2xl font-normal text-[#111111]">
                              {service.title}
                            </h4>
                            <p className="text-[11px] font-medium tracking-[0.1em] text-[#A88854] uppercase">
                              {service.shortTagline}
                            </p>
                          </div>
                        </div>
                        <p className="mt-4 text-sm leading-relaxed text-[#555555]">
                          {service.description}
                        </p>
                      </div>

                      <div className="mt-6 flex items-center justify-between border-t border-[#111111]/8 pt-4">
                        <button
                          type="button"
                          onClick={() => handleRequestConsultation(service)}
                          className="inline-flex items-center gap-2 text-xs font-medium text-[#111111] transition-colors hover:text-[#A88854]"
                        >
                          <span>Request Consultation</span>
                          <ArrowRight className="h-3.5 w-3.5 text-[#A88854]" aria-hidden="true" />
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}

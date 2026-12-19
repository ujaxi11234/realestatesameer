import {useState} from 'react';
import {AnimatePresence, motion, useReducedMotion} from 'framer-motion';
import {
  ArrowLeft,
  ArrowRight,
  ChevronDown,
  ChevronUp,
  Handshake,
  Home,
  Image as ImageIcon,
  Play,
  ShieldCheck,
  TrendingUp,
  Users,
} from 'lucide-react';
import {IMAGES} from '../data/siteData';
import {SafeImage} from './SafeImage';
import {ShowcaseReelModal} from './ShowcaseReelModal';

const GALLERY_SLIDES = [
  {
    src: IMAGES.whyChooseColonnade,
    alt: 'Architectural stone colonnade illuminated at dusk beside a reflecting water channel',
    badgeLabel: 'Luxury House',
  },
  {
    src: IMAGES.heroLightVilla,
    alt: 'Modern glass and steel cantilevered villa reflecting in infinity pool',
    badgeLabel: 'Modern Villa',
  },
  {
    src: IMAGES.houseGrand,
    alt: 'Contemporary travertine residence surrounded by manicured lawn at golden hour',
    badgeLabel: 'Prime Residence',
  },
  {
    src: IMAGES.aboutInterior,
    alt: 'Double-height luxury architectural living salon with travertine fireplace',
    badgeLabel: 'Signature Interior',
  },
  {
    src: IMAGES.heroVilla,
    alt: 'Luxury estate illuminated warmly at twilight overlooking reflecting pool',
    badgeLabel: 'Evening Estate',
  },
] as const;

const PILLARS = [
  {
    id: 'guidance',
    title: 'Professional Property Guidance',
    description:
      'Thoughtful, well-organized assistance from your initial conversation through site visits and final documentation.',
    icon: ShieldCheck,
    slideIndex: 0,
  },
  {
    id: 'customer',
    title: 'Customer-Focused Approach',
    description:
      'We listen carefully to your requirements first, matching options to your actual residential, commercial, or investment goals.',
    icon: Users,
    slideIndex: 1,
  },
  {
    id: 'knowledge',
    title: 'DHA Phase 8 Market Knowledge',
    description:
      'Located directly at 14 Agora Commercial, our team stays closely connected with neighborhood developments and local demand.',
    icon: TrendingUp,
    slideIndex: 2,
  },
  {
    id: 'communication',
    title: 'Transparent Communication',
    description:
      'Straightforward conversations, clear updates, and honest expectations at every step of buying, selling, or leasing.',
    icon: Handshake,
    slideIndex: 3,
  },
] as const;

export function WhyChooseUsSection() {
  const prefersReducedMotion = useReducedMotion();
  const [activeSlideIndex, setActiveSlideIndex] = useState(0);
  const [slideDir, setSlideDir] = useState<1 | -1>(1);
  const [isStoryOpen, setIsStoryOpen] = useState(false);
  const [showPillarsMobile, setShowPillarsMobile] = useState(false);

  const activeSlide = GALLERY_SLIDES[activeSlideIndex];

  const handleNext = () => {
    setSlideDir(1);
    setActiveSlideIndex((prev) => (prev + 1) % GALLERY_SLIDES.length);
  };

  const handlePrev = () => {
    setSlideDir(-1);
    setActiveSlideIndex(
      (prev) => (prev - 1 + GALLERY_SLIDES.length) % GALLERY_SLIDES.length,
    );
  };

  const handleSelectPillar = (slideIndex: number) => {
    setSlideDir(slideIndex >= activeSlideIndex ? 1 : -1);
    setActiveSlideIndex(slideIndex);
  };

  return (
    <section
      id="why-us"
      className="relative overflow-hidden border-b border-[#DFBE7D]/40 bg-[#FAF8F4] py-12 sm:py-16 md:py-24 lg:py-28"
    >
      {/* Full-Bleed Golden Foliage & Tower Left + Faded Luxury Villa Right */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <SafeImage
          src={IMAGES.bgWhyChoose}
          alt=""
          loading="lazy"
          className="h-full w-full object-cover object-center"
        />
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
          <linearGradient id="whyGoldLeft" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#9A722E" stopOpacity="0.65" />
            <stop offset="55%" stopColor="#E6C987" stopOpacity="0.35" />
            <stop offset="100%" stopColor="#C89E4C" stopOpacity="0" />
          </linearGradient>
          <linearGradient id="whyGoldRight" x1="100%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#A67D35" stopOpacity="0.65" />
            <stop offset="55%" stopColor="#F0D89F" stopOpacity="0.35" />
            <stop offset="100%" stopColor="#C89E4C" stopOpacity="0" />
          </linearGradient>
        </defs>
        <path
          d="M-20 34C120 82 260 102 460 108"
          stroke="url(#whyGoldLeft)"
          strokeWidth="4"
          strokeLinecap="round"
        />
        <path
          d="M1460 28C1330 80 1190 102 980 108"
          stroke="url(#whyGoldRight)"
          strokeWidth="4"
          strokeLinecap="round"
        />
      </svg>

      <div className="relative z-10 mx-auto max-w-[1380px] px-4 sm:px-6 md:px-10">
        <div className="grid grid-cols-1 items-stretch gap-5 lg:grid-cols-12 lg:gap-10">
          {/* Left Column: Interactive 5-Photo Architectural Gallery Card */}
          <div className="lg:col-span-6">
            <div className="relative flex aspect-[4/3] w-full flex-col justify-between overflow-hidden rounded-[18px] bg-[#141414] shadow-[0_24px_60px_rgba(17,17,17,0.14)] ring-1 ring-white/70 sm:aspect-[4/3.6] sm:rounded-[24px] lg:h-full lg:aspect-auto lg:min-h-[600px]">
              {/* Crossfading Main Slide Image (Snappy 280ms) */}
              <AnimatePresence mode="wait" initial={false}>
                <motion.div
                  key={activeSlide.src}
                  initial={{
                    opacity: 0.4,
                    x: prefersReducedMotion ? 0 : slideDir * 28,
                  }}
                  animate={{opacity: 1, x: 0}}
                  exit={{
                    opacity: 0.35,
                    x: prefersReducedMotion ? 0 : slideDir * -28,
                  }}
                  transition={{duration: 0.28, ease: [0.16, 1, 0.3, 1]}}
                  className="absolute inset-0"
                >
                  <SafeImage
                    src={activeSlide.src}
                    alt={activeSlide.alt}
                    loading="eager"
                    className="h-full w-full object-cover"
                  />
                </motion.div>
              </AnimatePresence>

              {/* Soft Bottom Gradient Scrim */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-black/82 via-black/32 to-transparent"
              />

              {/* Top-Left Category Pill Badge */}
              <div className="relative z-10 p-3 sm:p-6">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-white/55 bg-[#11100D]/72 px-2.5 py-1 text-[10.5px] font-medium tracking-[0.04em] text-white sm:gap-2 sm:px-4 sm:py-2 sm:text-xs">
                  <Home className="h-3 w-3 text-[#F0D28B] sm:h-3.5 sm:w-3.5" aria-hidden="true" />
                  <span>{activeSlide.badgeLabel}</span>
                </span>
              </div>

              {/* Left & Right Circular Arrow Navigation */}
              <button
                type="button"
                onClick={handlePrev}
                aria-label="Previous architectural slide"
                className="absolute top-1/2 left-2.5 z-20 inline-flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full border border-white/65 bg-[#11100D]/68 text-white transition-all duration-200 hover:scale-105 hover:border-[#DFBE7D] hover:bg-[#DFBE7D] hover:text-[#111111] sm:left-4 sm:h-11 sm:w-11"
              >
                <ArrowLeft className="h-3.5 w-3.5 stroke-[1.8] sm:h-4 sm:w-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={handleNext}
                aria-label="Next architectural slide"
                className="absolute top-1/2 right-2.5 z-20 inline-flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full border border-white/65 bg-[#11100D]/68 text-white transition-all duration-200 hover:scale-105 hover:border-[#DFBE7D] hover:bg-[#DFBE7D] hover:text-[#111111] sm:right-4 sm:h-11 sm:w-11"
              >
                <ArrowRight className="h-3.5 w-3.5 stroke-[1.8] sm:h-4 sm:w-4" aria-hidden="true" />
              </button>

              {/* Bottom Counter Pill + 5 Interactive Thumbnails */}
              <div className="relative z-10 p-3 sm:p-5">
                <div className="mb-2 inline-flex items-center gap-1.5 rounded-full border border-white/45 bg-[#11100D]/76 px-2.5 py-1 text-[10.5px] font-medium text-white tabular-nums sm:mb-3 sm:gap-2 sm:px-3.5 sm:py-1.5 sm:text-xs">
                  <ImageIcon className="h-3 w-3 text-[#F0D28B] sm:h-3.5 sm:w-3.5" aria-hidden="true" />
                  <span>
                    {activeSlideIndex + 1} / {GALLERY_SLIDES.length}
                  </span>
                </div>

                <div className="grid grid-cols-5 gap-1.5 sm:gap-2.5">
                  {GALLERY_SLIDES.map((slide, idx) => {
                    const isActive = idx === activeSlideIndex;
                    return (
                      <button
                        key={slide.src}
                        type="button"
                        onClick={() => handleSelectPillar(idx)}
                        aria-label={`Select gallery slide ${idx + 1}: ${slide.badgeLabel}`}
                        className={`group relative aspect-[16/10] w-full overflow-hidden rounded-[7px] transition-all duration-200 sm:rounded-[10px] ${
                          isActive
                            ? 'ring-2 ring-[#DFBE7D] shadow-[0_0_16px_rgba(223,190,125,0.65)] opacity-100'
                            : 'border border-white/30 opacity-80 hover:opacity-100'
                        }`}
                      >
                        <SafeImage
                          src={slide.src}
                          alt={slide.alt}
                          className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                        />
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Crisp Frosted White Luxury Info Card (Zero GPU Blur Lag) */}
          <div className="flex flex-col justify-between rounded-[20px] border border-white/90 bg-white/93 p-5 shadow-[0_20px_55px_rgba(17,17,17,0.08)] sm:rounded-[26px] sm:p-10 lg:col-span-6 lg:p-11">
            <div>
              {/* Kicker + Gold Dot Hairline */}
              <p className="flex items-center gap-3 text-[10.5px] font-semibold tracking-[0.18em] text-[#A88444] uppercase sm:text-[11px]">
                <span>Why Choose Us</span>
                <span className="flex items-center">
                  <span
                    aria-hidden="true"
                    className="h-[1px] w-10 bg-[#C6A66B]/65 sm:w-14"
                  />
                  <span
                    aria-hidden="true"
                    className="h-1.5 w-1.5 rounded-full bg-[#C6A66B]"
                  />
                </span>
              </p>

              {/* Two-Tone Display Serif Headline */}
              <h2 className="font-display mt-3 text-[1.75rem] leading-[1.14] font-normal tracking-[-0.015em] sm:mt-4 sm:text-[2.4rem] lg:text-[clamp(2.2rem,3.4vw,3.15rem)] lg:leading-[1.1]">
                <span className="block text-[#111111]">
                  Built on Local Insight and
                </span>
                <span className="block text-[#A88444]">
                  Straightforward Dealing.
                </span>
              </h2>

              {/* Mobile Find / Hide Toggle Button for Pillars */}
              <div className="mt-4 lg:hidden">
                <button
                  type="button"
                  onClick={() => setShowPillarsMobile((prev) => !prev)}
                  aria-expanded={showPillarsMobile}
                  className={`inline-flex min-h-[40px] items-center justify-center gap-2 rounded-full border px-5 py-2 text-[12px] font-medium transition-all duration-200 ${
                    showPillarsMobile
                      ? 'border-[#111111] bg-[#111111] text-[#F0D28B]'
                      : 'border-[#C6A66B] bg-[#FAF4E8] text-[#111111] shadow-[0_4px_14px_rgba(168,132,68,0.16)]'
                  }`}
                >
                  <span>{showPillarsMobile ? 'Hide Details' : 'Find Details'}</span>
                  {showPillarsMobile ? (
                    <ChevronUp className="h-3.5 w-3.5" aria-hidden="true" />
                  ) : (
                    <ChevronDown className="h-3.5 w-3.5" aria-hidden="true" />
                  )}
                </button>
              </div>

              {/* Interactive 4 Pillars List Syncing Left Gallery (Collapsible on Mobile, Always Open on Desktop) */}
              <div
                className={
                  showPillarsMobile
                    ? 'mt-4 block divide-y divide-[#111111]/8 sm:mt-6 lg:mt-8'
                    : 'hidden divide-y divide-[#111111]/8 lg:mt-8 lg:block'
                }
              >
                {PILLARS.map((pillar) => {
                  const Icon = pillar.icon;
                  const isActive = activeSlideIndex === pillar.slideIndex;
                  return (
                    <button
                      key={pillar.id}
                      type="button"
                      onClick={() => handleSelectPillar(pillar.slideIndex)}
                      className={`group grid w-full grid-cols-1 gap-2 rounded-xl px-2 py-3.5 text-left transition-colors duration-200 sm:grid-cols-12 sm:items-center sm:gap-4 sm:py-5 ${
                        isActive ? 'bg-[#FAF4E8]/90' : 'hover:bg-[#FAF8F4]'
                      }`}
                    >
                      <div className="flex items-center gap-3 sm:col-span-5 sm:gap-3.5">
                        <span
                          className={`inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full transition-all duration-200 sm:h-12 sm:w-12 ${
                            isActive
                              ? 'bg-gradient-to-br from-[#F0D590] to-[#C0913D] text-[#111111] shadow-[0_6px_18px_rgba(192,145,61,0.38)]'
                              : 'bg-gradient-to-br from-[#F8ECD0] to-[#E6CE97] text-[#1D1912] group-hover:scale-105'
                          }`}
                        >
                          <Icon className="h-[18px] w-[18px] stroke-[1.7] sm:h-5 sm:w-5" aria-hidden="true" />
                        </span>
                        <span className="text-[13.5px] leading-snug font-medium text-[#111111] sm:text-[14.5px]">
                          {pillar.title}
                        </span>
                      </div>

                      <div className="pl-[52px] sm:col-span-7 sm:border-l sm:border-[#111111]/10 sm:pl-4">
                        <p className="text-[12px] leading-[1.55] text-[#4A4640] sm:text-[13px] sm:leading-[1.6]">
                          {pillar.description}
                        </p>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Bottom Action Buttons Row */}
            <div className="mt-6 grid grid-cols-1 gap-2.5 pt-2 sm:mt-8 sm:flex sm:flex-wrap sm:items-center sm:gap-4">
              <motion.a
                href="#properties"
                whileHover={prefersReducedMotion ? undefined : {scale: 1.03}}
                whileTap={prefersReducedMotion ? undefined : {scale: 0.97}}
                className="group inline-flex min-h-[44px] items-center justify-center gap-2 rounded-full border border-[#DFBE7D]/85 bg-gradient-to-r from-[#211A0E] via-[#110F0B] to-[#1D160B] px-5 py-2.5 text-[12.5px] font-medium text-white shadow-[0_0_24px_rgba(200,158,76,0.3),0_10px_24px_rgba(0,0,0,0.2)] transition-shadow duration-200 hover:shadow-[0_0_32px_rgba(223,190,125,0.48),0_12px_28px_rgba(0,0,0,0.24)] sm:min-h-[50px] sm:gap-2.5 sm:px-8 sm:py-3 sm:text-[13.5px]"
              >
                <span className="whitespace-nowrap">Explore Properties</span>
                <ArrowRight
                  className="h-3.5 w-3.5 stroke-[1.75] text-[#F0D28B] transition-transform duration-200 group-hover:translate-x-1 sm:h-4 sm:w-4"
                  aria-hidden="true"
                />
              </motion.a>

              <motion.button
                type="button"
                onClick={() => setIsStoryOpen(true)}
                whileHover={prefersReducedMotion ? undefined : {scale: 1.03}}
                whileTap={prefersReducedMotion ? undefined : {scale: 0.97}}
                className="group inline-flex min-h-[44px] items-center justify-center gap-2.5 rounded-full border border-[#C6A66B]/65 bg-white py-1.5 pr-5 pl-2 text-[12.5px] font-medium text-[#111111] shadow-[0_8px_20px_rgba(17,17,17,0.06)] transition-colors duration-200 hover:border-[#A88444] sm:min-h-[50px] sm:gap-3 sm:py-2 sm:pr-7 sm:pl-2.5 sm:text-[13.5px]"
              >
                <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-[#F3E7CC] text-[#111111] transition-colors duration-200 group-hover:bg-[#A88444] group-hover:text-white sm:h-9 sm:w-9">
                  <Play
                    className="h-3 w-3 translate-x-[1px] fill-current sm:h-3.5 sm:w-3.5"
                    aria-hidden="true"
                  />
                </span>
                <span className="whitespace-nowrap">Watch Our Story</span>
              </motion.button>
            </div>
          </div>
        </div>
      </div>

      <ShowcaseReelModal isOpen={isStoryOpen} onClose={() => setIsStoryOpen(false)} />
    </section>
  );
}

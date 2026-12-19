import {useEffect, useState} from 'react';
import {AnimatePresence, motion, useReducedMotion} from 'framer-motion';
import {
  ArrowRight,
  ExternalLink,
  MapPin,
  MessageCircle,
  Navigation,
  Phone,
  Star,
  X,
} from 'lucide-react';
import {
  BUSINESS_INFO,
  FOCUS_AREAS,
  IMAGES,
  SUPPLIED_REVIEW,
} from '../data/siteData';
import {SafeImage} from './SafeImage';

export function AboutSection() {
  const prefersReducedMotion = useReducedMotion();
  const [isModalOpen, setIsModalOpen] = useState(false);

  useEffect(() => {
    if (!isModalOpen) {
      return;
    }
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setIsModalOpen(false);
      }
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isModalOpen]);

  return (
    <section
      id="about"
      className="relative overflow-hidden border-b border-[#DFBE7D]/40 bg-[#FAF8F4] py-10 sm:py-16 md:py-24 lg:py-28"
    >
      {/* Full-Bleed Minar-e-Pakistan Left + Bright Ivory Silk Center + Golden Foliage Top-Right */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <SafeImage
          src={IMAGES.bgAboutMinar}
          alt=""
          loading="eager"
          className="h-full w-full object-cover object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-[#FAF8F4]/30 to-[#FAF8F4]/20" />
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
          <linearGradient id="aboutGoldLeft" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#9A722E" stopOpacity="0.65" />
            <stop offset="55%" stopColor="#E6C987" stopOpacity="0.35" />
            <stop offset="100%" stopColor="#C89E4C" stopOpacity="0" />
          </linearGradient>
          <linearGradient id="aboutGoldRight" x1="100%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#A67D35" stopOpacity="0.65" />
            <stop offset="55%" stopColor="#F0D89F" stopOpacity="0.35" />
            <stop offset="100%" stopColor="#C89E4C" stopOpacity="0" />
          </linearGradient>
        </defs>
        <path
          d="M-20 34C120 82 260 102 460 108"
          stroke="url(#aboutGoldLeft)"
          strokeWidth="4"
          strokeLinecap="round"
        />
        <path
          d="M1460 28C1330 80 1190 102 980 108"
          stroke="url(#aboutGoldRight)"
          strokeWidth="4"
          strokeLinecap="round"
        />
      </svg>

      <div className="relative z-10 mx-auto max-w-[1380px] px-4 sm:px-6 md:px-10">
        <div className="grid grid-cols-1 items-center gap-3.5 sm:gap-8 lg:grid-cols-12 lg:gap-8 xl:gap-10">
          {/* Left Column: Positioned Cleanly Beside Minar-e-Pakistan */}
          <div
            className="rounded-2xl bg-[#FAF8F4]/92 p-3.5 sm:rounded-3xl sm:p-6 lg:col-span-5 lg:bg-transparent lg:p-0 lg:pl-24 xl:pl-32"
          >
            <p className="flex items-center gap-2 text-[9.5px] font-semibold tracking-[0.16em] text-[#A88444] uppercase sm:gap-3 sm:text-xs sm:tracking-[0.18em]">
              <span>About Azam Real Estate</span>
              <span aria-hidden="true" className="h-[1px] w-6 bg-[#C6A66B]/75 sm:w-10" />
            </p>

            <h2 className="font-display mt-1.5 text-[1.6rem] leading-[1.12] font-normal tracking-[-0.01em] text-[#111111] sm:mt-4 sm:text-[2.45rem] lg:text-[clamp(2.2rem,3.3vw,3.15rem)] lg:leading-[1.09]">
              <span className="block">Building Trust</span>
              <span className="block">Through Every Property.</span>
            </h2>

            <p className="mt-2 max-w-[360px] text-[12.5px] leading-[1.5] text-[#3F3B34] sm:mt-4 sm:text-[14px] sm:leading-[1.7] md:text-[14.5px]">
              At Azam Real Estate, we help clients discover the right property opportunities in DHA Phase 8 Lahore.
            </p>

            <div className="mt-3.5 sm:mt-7">
              <motion.button
                type="button"
                onClick={() => setIsModalOpen(true)}
                whileHover={prefersReducedMotion ? undefined : {scale: 1.03}}
                whileTap={prefersReducedMotion ? undefined : {scale: 0.98}}
                className="group inline-flex min-h-[38px] items-center justify-center gap-2 rounded-full border border-[#DFBE7D]/85 bg-gradient-to-r from-[#211A0E] via-[#110F0B] to-[#1D160B] px-5 py-2 text-[12px] font-medium text-white shadow-[0_0_18px_rgba(200,158,76,0.28),0_6px_16px_rgba(0,0,0,0.18)] transition-all duration-200 hover:shadow-[0_0_30px_rgba(223,190,125,0.5),0_12px_28px_rgba(0,0,0,0.25)] sm:min-h-[48px] sm:gap-2.5 sm:px-8 sm:py-3 sm:text-[13px]"
              >
                <span className="whitespace-nowrap">Learn More</span>
                <ArrowRight
                  className="h-3.5 w-3.5 stroke-[1.75] text-[#F0D28B] transition-transform duration-200 group-hover:translate-x-1 sm:h-4 sm:w-4"
                  aria-hidden="true"
                />
              </motion.button>
            </div>
          </div>

          {/* Center Column: Pure-White Floating Review Quote Card (Muhammad Azeem Only) */}
          <div className="lg:col-span-4">
            <article className="rounded-[16px] border border-white/90 bg-white/96 p-3.5 shadow-[0_12px_30px_rgba(17,17,17,0.08)] sm:rounded-[24px] sm:p-7">
              <div className="flex items-center gap-1" aria-label="5 out of 5 stars">
                {[1, 2, 3, 4, 5].map((star) => (
                  <Star
                    key={star}
                    className="h-3 w-3 fill-[#E5A32E] text-[#E5A32E] sm:h-4 sm:w-4"
                    aria-hidden="true"
                  />
                ))}
              </div>

              <blockquote className="font-display mt-2 text-[15.5px] leading-[1.38] font-normal italic text-[#181612] sm:mt-4 sm:text-[24px] sm:leading-[1.35]">
                &ldquo;{SUPPLIED_REVIEW.quote}&rdquo;
              </blockquote>

              <div className="mt-3 flex items-center justify-between gap-2.5 pt-0.5 sm:mt-6 sm:gap-3 sm:pt-1">
                <div className="flex items-center gap-2 sm:gap-3">
                  <span
                    aria-hidden="true"
                    className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-[#231E15] to-[#11100D] text-[10px] font-semibold tracking-[0.06em] text-[#F0D28B] ring-1 ring-[#DFBE7D] sm:h-11 sm:w-11 sm:text-xs"
                  >
                    MA
                  </span>
                  <div>
                    <p className="text-[12px] font-semibold text-[#111111] sm:text-[13.5px]">
                      {SUPPLIED_REVIEW.author}
                    </p>
                    <p className="text-[10px] text-[#666055] sm:text-[11px]">
                      Google Review / Client Example
                    </p>
                  </div>
                </div>

                <span className="shrink-0 text-[9px] font-semibold tracking-[0.1em] text-[#A88444] uppercase sm:text-[10px] sm:tracking-[0.12em]">
                  DHA Lahore
                </span>
              </div>
            </article>
          </div>

          {/* Right Column: Compact Horizontal Rating Bar on Mobile, Vertical Column on Desktop */}
          <div
            className="flex flex-row items-center justify-between gap-3 rounded-[16px] border border-[#DFBE7D]/45 bg-white/94 px-3.5 py-2.5 text-left shadow-[0_8px_20px_rgba(17,17,17,0.06)] lg:col-span-3 lg:flex-col lg:items-center lg:justify-center lg:gap-0 lg:rounded-none lg:border-0 lg:border-l lg:border-[#C6A66B]/30 lg:bg-transparent lg:px-0 lg:py-0 lg:pl-6 lg:text-center lg:shadow-none"
          >
            <div className="flex flex-col items-start lg:items-center">
              <div className="flex items-baseline gap-1 lg:justify-center lg:gap-1.5">
                <span className="font-display text-[32px] leading-none font-normal text-[#111111] tabular-nums sm:text-[44px] lg:text-[58px]">
                  {BUSINESS_INFO.rating.toFixed(1)}
                </span>
                <span className="font-display text-[15px] text-[#111111]/55 tabular-nums sm:text-[19px] lg:text-[22px]">
                  / {BUSINESS_INFO.ratingMax}
                </span>
              </div>

              <div className="mt-1 flex items-center gap-1.5 lg:mt-2.5 lg:flex-col lg:gap-1">
                <div
                  className="flex items-center gap-0.5 lg:justify-center lg:gap-1"
                  aria-label={`Rated ${BUSINESS_INFO.rating} out of ${BUSINESS_INFO.ratingMax} stars`}
                >
                  {[1, 2, 3, 4, 5].map((star) => (
                    <Star
                      key={star}
                      className="h-3 w-3 fill-[#E5A32E] text-[#E5A32E] lg:h-4 lg:w-4"
                      aria-hidden="true"
                    />
                  ))}
                </div>
                <p className="text-[10.5px] font-medium text-[#2A2620] tabular-nums lg:mt-1 lg:text-[13px]">
                  {BUSINESS_INFO.reviewCount} Reviews
                </p>
              </div>
            </div>

            <a
              href={BUSINESS_INFO.googleReviewsHref}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex min-h-[36px] shrink-0 items-center justify-center gap-1.5 rounded-full border border-[#C6A66B] bg-white px-3.5 py-1.5 text-[11px] font-medium text-[#111111] shadow-[0_4px_12px_rgba(168,132,68,0.12)] transition-all duration-200 hover:bg-[#111111] hover:text-white hover:border-[#111111] lg:mt-6 lg:min-h-[44px] lg:gap-2 lg:px-6 lg:py-2.5 lg:text-[12.5px]"
            >
              <span className="whitespace-nowrap lg:hidden">Google Reviews</span>
              <span className="hidden whitespace-nowrap lg:inline">View Google Reviews</span>
              <ExternalLink
                className="h-3 w-3 text-[#A88444] transition-colors group-hover:text-[#F0D28B] lg:h-3.5 lg:w-3.5"
                aria-hidden="true"
              />
            </a>
          </div>
        </div>
      </div>

      {/* Interactive "Learn More" Company Profile Modal */}
      <AnimatePresence>
        {isModalOpen && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="about-modal-title"
            initial={{opacity: 0}}
            animate={{opacity: 1}}
            exit={{opacity: 0}}
            transition={{duration: 0.25}}
            onClick={() => setIsModalOpen(false)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm md:p-8"
          >
            <motion.div
              initial={{opacity: 0, y: 20, scale: 0.97}}
              animate={{opacity: 1, y: 0, scale: 1}}
              exit={{opacity: 0, y: 12, scale: 0.97}}
              transition={{duration: 0.35, ease: [0.16, 1, 0.3, 1]}}
              onClick={(event) => event.stopPropagation()}
              className="relative max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-[24px] bg-white p-7 text-[#111111] shadow-2xl md:p-11"
            >
              <button
                type="button"
                onClick={() => setIsModalOpen(false)}
                aria-label="Close about Azam Real Estate dialog"
                className="absolute top-5 right-5 inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#111111]/12 text-[#111111] transition-colors hover:bg-[#111111] hover:text-white"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>

              <p className="flex items-center gap-3 text-[11px] font-medium tracking-[0.18em] text-[#A88854] uppercase">
                <span>About Azam Real Estate</span>
                <span aria-hidden="true" className="h-[1px] w-8 bg-[#A88854]/60" />
              </p>

              <h3
                id="about-modal-title"
                className="font-display mt-3 text-3xl leading-tight font-normal text-[#111111] md:text-4xl"
              >
                Your Trusted Partner in DHA Phase 8 Lahore
              </h3>

              <p className="mt-4 text-sm leading-[1.8] text-[#444444] md:text-[15px]">
                At Azam Real Estate, we help clients discover the right property opportunities in DHA Phase 8 Lahore. With a focus on professional guidance, transparent dealing and customer satisfaction, we make property buying and selling easier.
              </p>

              {/* Verified Google Rating Row */}
              <div className="mt-7 flex flex-wrap items-center gap-6 rounded-2xl bg-[#F8F6F1] px-6 py-4">
                <div className="flex items-center gap-2">
                  <span className="font-display text-3xl font-normal text-[#111111] tabular-nums">
                    {BUSINESS_INFO.rating.toFixed(1)}/5
                  </span>
                  <div className="flex items-center gap-0.5" aria-hidden="true">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <Star
                        key={star}
                        className="h-3.5 w-3.5 fill-[#A88854] text-[#A88854]"
                      />
                    ))}
                  </div>
                </div>
                <span className="text-xs font-medium text-[#555555] tabular-nums">
                  {BUSINESS_INFO.reviewCount} Google Reviews
                </span>
                <span className="flex items-center gap-1.5 text-xs text-[#555555]">
                  <MapPin className="h-3.5 w-3.5 text-[#A88854]" aria-hidden="true" />
                  14 Agora Commercial, Phase 8, Lahore
                </span>
              </div>

              {/* Focus Areas */}
              <div className="mt-8">
                <p className="text-xs font-medium tracking-[0.14em] text-[#111111] uppercase">
                  Primary Property Focus
                </p>
                <div className="mt-4 grid grid-cols-1 gap-x-8 gap-y-2.5 sm:grid-cols-2">
                  {FOCUS_AREAS.map((area) => (
                    <div
                      key={area}
                      className="flex items-center gap-3 text-sm text-[#3A3A3A]"
                    >
                      <span
                        aria-hidden="true"
                        className="h-[1.5px] w-3.5 shrink-0 bg-[#A88854]"
                      />
                      <span>{area}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Action Buttons */}
              <div className="mt-9 flex flex-wrap gap-3 border-t border-[#111111]/10 pt-7">
                <a
                  href={BUSINESS_INFO.phoneHref}
                  className="inline-flex min-h-[46px] flex-1 items-center justify-center gap-2 rounded-full bg-[#111111] px-6 py-3 text-xs font-medium tracking-[0.1em] text-white uppercase transition-colors hover:bg-[#A88854]"
                >
                  <Phone className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Call Now</span>
                </a>
                <a
                  href={BUSINESS_INFO.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[46px] flex-1 items-center justify-center gap-2 rounded-full border border-[#111111]/25 px-6 py-3 text-xs font-medium tracking-[0.1em] text-[#111111] uppercase transition-colors hover:border-[#111111]"
                >
                  <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>WhatsApp Us</span>
                </a>
                <a
                  href={BUSINESS_INFO.mapsDirectionsHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[46px] flex-1 items-center justify-center gap-2 rounded-full border border-[#A88854]/50 px-6 py-3 text-xs font-medium tracking-[0.1em] text-[#A88854] uppercase transition-colors hover:bg-[#A88854] hover:text-white"
                >
                  <Navigation className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Directions</span>
                </a>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}

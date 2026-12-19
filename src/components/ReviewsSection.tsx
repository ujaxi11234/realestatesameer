import {useRef, useState} from 'react';
import {motion, useReducedMotion} from 'framer-motion';
import {ArrowLeft, ArrowRight, ExternalLink, Star} from 'lucide-react';
import {BUSINESS_INFO, IMAGES, SUPPLIED_REVIEW} from '../data/siteData';
import {SafeImage} from './SafeImage';

function GoogleGMark({className = 'h-5 w-5'}: {className?: string}) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
      <path
        fill="#4285F4"
        d="M23.49 12.27c0-.85-.08-1.68-.22-2.48H12v4.69h6.44a5.5 5.5 0 0 1-2.39 3.61v3h3.87c2.26-2.08 3.57-5.15 3.57-8.82Z"
      />
      <path
        fill="#34A853"
        d="M12 24c3.24 0 5.95-1.07 7.93-2.91l-3.87-3c-1.07.72-2.45 1.15-4.06 1.15-3.12 0-5.77-2.11-6.72-4.95H1.28v3.11A12 12 0 0 0 12 24Z"
      />
      <path
        fill="#FBBC05"
        d="M5.28 14.29a7.2 7.2 0 0 1 0-4.58V6.6H1.28a12 12 0 0 0 0 10.8l4-3.11Z"
      />
      <path
        fill="#EA4335"
        d="M12 4.77c1.76 0 3.34.61 4.58 1.8l3.44-3.44C17.95 1.19 15.24 0 12 0A12 12 0 0 0 1.28 6.6l4 3.11c.95-2.84 3.6-4.94 6.72-4.94Z"
      />
    </svg>
  );
}

interface ReviewSlide {
  id: string;
  body: string;
  authorTitle: string;
  authorSubtitle: string;
  initials: string;
  isFeaturedQuote?: boolean;
  actionHref?: string;
  actionLabel?: string;
}

const REVIEW_SLIDES: ReviewSlide[] = [
  {
    id: 'google-summary',
    body: 'Rated 4.9 out of 5 across 465 Google reviews by clients exploring homes, plots, and commercial rentals in DHA Phase 8 Lahore.',
    authorTitle: `${BUSINESS_INFO.rating.toFixed(1)} / 5 Rating`,
    authorSubtitle: `${BUSINESS_INFO.reviewCount} Google Reviews`,
    initials: '4.9',
    actionHref: BUSINESS_INFO.googleReviewsHref,
    actionLabel: 'Browse Reviews',
  },
  {
    id: 'muhammad-azeem',
    body: `“${SUPPLIED_REVIEW.quote}”`,
    authorTitle: SUPPLIED_REVIEW.author,
    authorSubtitle: 'Verified Google Review Example',
    initials: 'MA',
    isFeaturedQuote: true,
  },
  {
    id: 'share-feedback',
    body: 'Visited Azam Real Estate at 14 Agora Commercial? Read more client experiences or share your own feedback directly on Google.',
    authorTitle: 'Google Profile',
    authorSubtitle: 'DHA Phase 8, Lahore',
    initials: 'AR',
    actionHref: BUSINESS_INFO.googleReviewsHref,
    actionLabel: 'Open on Google',
  },
];

export function ReviewsSection() {
  const prefersReducedMotion = useReducedMotion();
  const [activeIndex, setActiveIndex] = useState(1);
  const touchStartX = useRef<number | null>(null);

  const handlePrev = () => {
    setActiveIndex((prev) => (prev - 1 + REVIEW_SLIDES.length) % REVIEW_SLIDES.length);
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % REVIEW_SLIDES.length);
  };

  const handleTouchStart = (e: React.TouchEvent<HTMLDivElement>) => {
    touchStartX.current = e.touches[0].clientX;
  };

  const handleTouchEnd = (e: React.TouchEvent<HTMLDivElement>) => {
    if (touchStartX.current === null) return;
    const delta = e.changedTouches[0].clientX - touchStartX.current;
    if (delta > 40) handlePrev();
    else if (delta < -40) handleNext();
    touchStartX.current = null;
  };

  return (
    <section
      id="reviews"
      className="relative overflow-hidden border-b border-[#DFBE7D]/40 bg-[#FAF8F4] py-10 sm:py-16 md:py-24 lg:py-28"
    >
      {/* Full-Bleed Golden Foliage Left + Modern Twilight Glass Villa Right Backdrop */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <SafeImage
          src={IMAGES.bgReviewsSky}
          alt=""
          loading="lazy"
          className="h-full w-full object-cover object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#FAF8F4]/62 via-[#FAF8F4]/45 to-transparent" />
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
          <linearGradient id="reviewsGoldLeft" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#9A722E" stopOpacity="0.65" />
            <stop offset="55%" stopColor="#E6C987" stopOpacity="0.35" />
            <stop offset="100%" stopColor="#C89E4C" stopOpacity="0" />
          </linearGradient>
          <linearGradient id="reviewsGoldRight" x1="100%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#A67D35" stopOpacity="0.65" />
            <stop offset="55%" stopColor="#F0D89F" stopOpacity="0.35" />
            <stop offset="100%" stopColor="#C89E4C" stopOpacity="0" />
          </linearGradient>
        </defs>
        <path
          d="M-20 34C120 82 260 102 460 108"
          stroke="url(#reviewsGoldLeft)"
          strokeWidth="4"
          strokeLinecap="round"
        />
        <path
          d="M1460 28C1330 80 1190 102 980 108"
          stroke="url(#reviewsGoldRight)"
          strokeWidth="4"
          strokeLinecap="round"
        />
      </svg>

      <div className="relative z-10 mx-auto max-w-[1380px] px-4 sm:px-6 md:px-10">
        <div className="grid grid-cols-1 items-center gap-7 lg:grid-cols-12 lg:gap-8">
          {/* Left Rating Summary Column */}
          <div className="text-center lg:col-span-4 lg:pr-6 lg:text-left">
            <p className="flex items-center justify-center gap-3 text-[10.5px] font-semibold tracking-[0.2em] text-[#A88444] uppercase sm:text-[11px] lg:justify-start">
              <span>Google Reviews</span>
              <span aria-hidden="true" className="h-[1px] w-10 bg-[#C6A66B]/75 sm:w-14" />
            </p>

            <h2 className="font-display mt-3 text-[1.9rem] leading-[1.1] font-normal text-[#111111] [text-wrap:balance] sm:mt-4 sm:text-[2.4rem] lg:text-[clamp(2.25rem,3.3vw,3.15rem)] lg:leading-[1.08]">
              Recognized for Client Trust in DHA Lahore
            </h2>

            <div className="mt-4 flex items-baseline justify-center gap-1.5 sm:mt-6 lg:justify-start">
              <span className="font-display text-5xl leading-none font-normal text-[#111111] tabular-nums sm:text-6xl">
                {BUSINESS_INFO.rating.toFixed(1)}
              </span>
              <span className="font-display text-xl text-[#111111]/45 tabular-nums sm:text-2xl">
                / {BUSINESS_INFO.ratingMax}
              </span>
            </div>

            <div
              className="mt-2 flex items-center justify-center gap-1 sm:mt-2.5 lg:justify-start"
              aria-label={`Rated ${BUSINESS_INFO.rating} out of ${BUSINESS_INFO.ratingMax} stars`}
            >
              {[1, 2, 3, 4, 5].map((star) => (
                <Star
                  key={star}
                  className="h-3.5 w-3.5 fill-[#E5A32E] text-[#E5A32E] sm:h-4 sm:w-4"
                  aria-hidden="true"
                />
              ))}
            </div>

            <p className="mt-1.5 text-[13px] font-medium text-[#2A2A2A] tabular-nums sm:mt-2 sm:text-sm">
              Based on {BUSINESS_INFO.reviewCount} Google Reviews
            </p>

            <div className="mt-5 sm:mt-7">
              <a
                href={BUSINESS_INFO.googleReviewsHref}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex min-h-[42px] items-center gap-2 rounded-full border border-[#DFBE7D] bg-white/95 px-5 py-2 text-xs font-medium text-[#111111] shadow-[0_8px_22px_rgba(17,17,17,0.08)] transition-all duration-200 hover:border-[#A88444] hover:shadow-[0_12px_28px_rgba(168,132,68,0.24)] sm:min-h-[46px] sm:gap-2.5 sm:px-6 sm:py-2.5"
              >
                <GoogleGMark className="h-4 w-4" />
                <span>View Google Reviews</span>
                <ArrowRight
                  className="h-3.5 w-3.5 text-[#A88444] transition-transform duration-200 group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </a>
            </div>
          </div>

          {/* Right Review Cards: Horizontal Slider on Mobile, 3-Column Grid on md+ */}
          <div className="lg:col-span-8">
            {/* Mobile Single-Card Swipeable Slider */}
            <div
              className="overflow-hidden md:hidden"
              onTouchStart={handleTouchStart}
              onTouchEnd={handleTouchEnd}
            >
              <div
                className="flex transition-transform duration-300 ease-out"
                style={{transform: `translateX(-${activeIndex * 100}%)`}}
              >
                {REVIEW_SLIDES.map((slide) => (
                  <div key={slide.id} className="w-full shrink-0 px-0.5">
                    <article className="relative flex min-h-[168px] flex-col justify-between rounded-[16px] border-2 border-[#DFBE7D] bg-white/96 p-4 shadow-[0_10px_28px_rgba(17,17,17,0.08)]">
                      <div>
                        <div className="flex items-center justify-between">
                          <span
                            aria-hidden="true"
                            className="font-display text-3xl leading-none font-bold text-[#D9B468]"
                          >
                            &ldquo;
                          </span>
                          <GoogleGMark className="h-4 w-4" />
                        </div>

                        <p
                          className={`mt-1 text-[13px] leading-[1.55] text-[#222222] ${
                            slide.isFeaturedQuote ? 'font-medium' : ''
                          }`}
                        >
                          {slide.body}
                        </p>
                      </div>

                      <div className="mt-4 flex items-center justify-between gap-3">
                        <div className="flex items-center gap-2.5">
                          <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-[#231E15] to-[#11100D] text-[11px] font-semibold text-[#F0D28B] ring-1 ring-[#DFBE7D] tabular-nums">
                            {slide.initials}
                          </span>
                          <div>
                            <p className="text-[12.5px] font-semibold text-[#111111]">
                              {slide.authorTitle}
                            </p>
                            <p className="text-[10.5px] text-[#5F5F5F]">
                              {slide.authorSubtitle}
                            </p>
                          </div>
                        </div>

                        {slide.actionHref && (
                          <a
                            href={slide.actionHref}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label={slide.actionLabel}
                            className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#F5EFE2] text-[#A88444]"
                          >
                            <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                          </a>
                        )}
                      </div>
                    </article>
                  </div>
                ))}
              </div>
            </div>

            {/* Desktop 3-Column Strip (Unchanged) */}
            <div className="hidden gap-5 md:grid md:grid-cols-3">
              {REVIEW_SLIDES.map((slide, index) => {
                const isActive = index === activeIndex;
                return (
                  <motion.article
                    key={slide.id}
                    onClick={() => setActiveIndex(index)}
                    animate={
                      prefersReducedMotion
                        ? undefined
                        : {
                            scale: isActive ? 1.02 : 0.99,
                            y: isActive ? -3 : 0,
                          }
                    }
                    transition={{duration: 0.25, ease: [0.16, 1, 0.3, 1]}}
                    className={`relative flex cursor-pointer flex-col justify-between rounded-[20px] bg-white/94 p-6 transition-shadow duration-200 ${
                      isActive
                        ? 'border-2 border-[#DFBE7D] shadow-[0_0_24px_rgba(223,190,125,0.42),0_14px_32px_rgba(17,17,17,0.1)]'
                        : 'border border-white/80 opacity-94 shadow-[0_10px_28px_rgba(17,17,17,0.08)] hover:opacity-100'
                    }`}
                  >
                    <div>
                      <div className="flex items-center justify-between">
                        <span
                          aria-hidden="true"
                          className="font-display text-4xl leading-none font-bold text-[#D9B468]"
                        >
                          &ldquo;
                        </span>
                        <GoogleGMark className="h-5 w-5" />
                      </div>

                      <p
                        className={`mt-2 text-[13.5px] leading-[1.65] text-[#222222] ${
                          slide.isFeaturedQuote ? 'font-medium' : ''
                        }`}
                      >
                        {slide.body}
                      </p>
                    </div>

                    <div className="mt-6 flex items-center justify-between gap-3 pt-2">
                      <div className="flex items-center gap-3">
                        <span
                          className={`inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-xs font-semibold tabular-nums ${
                            isActive
                              ? 'bg-gradient-to-br from-[#231E15] to-[#11100D] text-[#F0D28B] ring-1 ring-[#DFBE7D]'
                              : 'bg-[#F2ECE0] text-[#7A6132]'
                          }`}
                        >
                          {slide.initials}
                        </span>
                        <div>
                          <p className="text-[13px] font-semibold text-[#111111]">
                            {slide.authorTitle}
                          </p>
                          <p className="text-[11px] text-[#5F5F5F]">
                            {slide.authorSubtitle}
                          </p>
                        </div>
                      </div>

                      {slide.actionHref && (
                        <a
                          href={slide.actionHref}
                          target="_blank"
                          rel="noopener noreferrer"
                          onClick={(e) => e.stopPropagation()}
                          aria-label={slide.actionLabel}
                          className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#F5EFE2] text-[#A88444] transition-colors hover:bg-[#A88444] hover:text-white"
                        >
                          <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                        </a>
                      )}
                    </div>
                  </motion.article>
                );
              })}
            </div>

            {/* Dots Centered + Circular Arrows Right-Aligned (Matches Mockup) */}
            <div className="mt-5 flex items-center justify-between gap-4 sm:mt-7">
              <div className="hidden w-24 sm:block" aria-hidden="true" />

              <div className="flex items-center gap-2">
                {REVIEW_SLIDES.map((slide, idx) => (
                  <button
                    key={slide.id}
                    type="button"
                    onClick={() => setActiveIndex(idx)}
                    aria-label={`Highlight card ${idx + 1}`}
                    className={`h-2 rounded-full transition-all duration-300 ${
                      idx === activeIndex
                        ? 'w-7 bg-gradient-to-r from-[#C89E4C] to-[#E8C57B] shadow-[0_0_10px_rgba(223,190,125,0.75)]'
                        : 'w-2 bg-white/80 ring-1 ring-[#A88444]/35 hover:bg-[#DFBE7D]/60'
                    }`}
                  />
                ))}
              </div>

              <div className="flex items-center gap-2 sm:gap-2.5">
                <motion.button
                  type="button"
                  onClick={handlePrev}
                  aria-label="Previous review highlight"
                  whileHover={prefersReducedMotion ? undefined : {scale: 1.08}}
                  whileTap={prefersReducedMotion ? undefined : {scale: 0.94}}
                  className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#111111]/10 bg-white text-[#111111] shadow-[0_8px_22px_rgba(17,17,17,0.12)] transition-colors hover:border-[#C6A66B] hover:text-[#A88444] sm:h-10 sm:w-10"
                >
                  <ArrowLeft className="h-3.5 w-3.5 stroke-[1.8] sm:h-4 sm:w-4" aria-hidden="true" />
                </motion.button>
                <motion.button
                  type="button"
                  onClick={handleNext}
                  aria-label="Next review highlight"
                  whileHover={prefersReducedMotion ? undefined : {scale: 1.08}}
                  whileTap={prefersReducedMotion ? undefined : {scale: 0.94}}
                  className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#111111]/10 bg-white text-[#111111] shadow-[0_8px_22px_rgba(17,17,17,0.12)] transition-colors hover:border-[#C6A66B] hover:text-[#A88444] sm:h-10 sm:w-10"
                >
                  <ArrowRight className="h-3.5 w-3.5 stroke-[1.8] sm:h-4 sm:w-4" aria-hidden="true" />
                </motion.button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

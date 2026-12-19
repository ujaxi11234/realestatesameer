import {motion, useReducedMotion} from 'framer-motion';
import {Handshake, MapPin, Star, Users} from 'lucide-react';
import {BUSINESS_INFO, IMAGES} from '../data/siteData';
import {AnimatedCounter} from './AnimatedCounter';
import {SafeImage} from './SafeImage';

export function TrustSection() {
  const prefersReducedMotion = useReducedMotion();

  const stats = [
    {
      id: 'rating',
      icon: Star,
      fillIcon: true,
      headline: (
        <span className="flex items-baseline justify-center gap-0.5 sm:justify-start">
          <AnimatedCounter target={BUSINESS_INFO.rating} decimals={1} />
          <span className="text-[1.05rem] text-[#111111]/75 sm:text-[1.45rem] md:text-[1.7rem]">/5</span>
        </span>
      ),
      showStars: true,
      label: 'Google Rating',
      detail: 'Verified customer rating profile',
    },
    {
      id: 'reviews',
      icon: Users,
      fillIcon: true,
      headline: <AnimatedCounter target={BUSINESS_INFO.reviewCount} suffix="+" />,
      showStars: false,
      label: 'Google Reviews',
      detail: 'Based on 465 client reviews',
    },
    {
      id: 'location',
      icon: MapPin,
      fillIcon: true,
      headline: <span className="text-[1.2rem] leading-tight sm:text-[1.75rem] md:text-[2.05rem]">DHA Phase 8</span>,
      showStars: false,
      label: 'Lahore, Pakistan',
      detail: '14 Agora Commercial',
    },
    {
      id: 'services',
      icon: Handshake,
      fillIcon: false,
      headline: <span className="text-[1.2rem] leading-tight sm:text-[1.75rem] md:text-[2rem]">Trusted Services</span>,
      showStars: false,
      label: 'Property Advisory',
      detail: 'Residential & Commercial focus',
    },
  ];

  return (
    <section
      id="credibility"
      aria-label="Our trust and experience"
      className="relative overflow-hidden border-b border-[#DFBE7D]/40 bg-[#FAF8F4] py-12 sm:py-16 md:py-24 lg:py-28"
    >
      {/* Full-Bleed Sunlit Foliage & City Skyline Left + Glowing Modern Villa Right */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <SafeImage
          src={IMAGES.bgTrustPartner}
          alt=""
          loading="lazy"
          className="h-full w-full object-cover object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#FAF8F4]/35 via-transparent to-[#FAF8F4]/25" />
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
          <linearGradient id="trustGoldLeft" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#9A722E" stopOpacity="0.65" />
            <stop offset="55%" stopColor="#E6C987" stopOpacity="0.35" />
            <stop offset="100%" stopColor="#C89E4C" stopOpacity="0" />
          </linearGradient>
          <linearGradient id="trustGoldRight" x1="100%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#A67D35" stopOpacity="0.65" />
            <stop offset="55%" stopColor="#F0D89F" stopOpacity="0.35" />
            <stop offset="100%" stopColor="#C89E4C" stopOpacity="0" />
          </linearGradient>
        </defs>
        <path
          d="M-20 34C120 82 260 102 460 108"
          stroke="url(#trustGoldLeft)"
          strokeWidth="4"
          strokeLinecap="round"
        />
        <path
          d="M1460 28C1330 80 1190 102 980 108"
          stroke="url(#trustGoldRight)"
          strokeWidth="4"
          strokeLinecap="round"
        />
      </svg>

      <div className="relative z-10 mx-auto max-w-[1320px] px-4 sm:px-6 md:px-10">
        {/* Centered Editorial Header (Immediately Visible on Scroll) */}
        <div className="mx-auto max-w-2xl text-center">
          <p className="flex items-center justify-center gap-2.5 text-[10.5px] font-semibold tracking-[0.2em] text-[#9A7431] uppercase sm:gap-4 sm:text-xs sm:tracking-[0.22em]">
            <span aria-hidden="true" className="h-[1px] w-7 bg-[#C6A66B]/80 sm:w-12 md:w-20" />
            <span>Our Trust &amp; Experience</span>
            <span aria-hidden="true" className="h-[1px] w-7 bg-[#C6A66B]/80 sm:w-12 md:w-20" />
          </p>

          <h2 className="font-display mt-3 text-[2rem] leading-[1.1] font-normal tracking-[-0.015em] [text-wrap:balance] sm:mt-4 sm:text-[2.6rem] lg:text-[clamp(2.45rem,4.4vw,3.9rem)] lg:leading-[1.08]">
            <span className="text-[#111111]">Trusted </span>
            <span className="text-[#A88035]">Real Estate Partner</span>
          </h2>

          <p className="mx-auto mt-3 max-w-lg text-[13px] leading-[1.6] text-[#2F2C27] sm:mt-4 sm:text-[14.5px] sm:leading-[1.68] md:text-[15.5px]">
            With dedicated local insight and a commitment to excellence, we help you find the perfect property in Lahore.
          </p>
        </div>

        {/* Glowing White Rounded-3xl Stats Card (Zero GPU Blur Lag) */}
        <div className="relative mt-8 overflow-hidden rounded-[20px] border border-[#E6CA90]/75 bg-white/93 px-4 py-6 shadow-[0_20px_52px_rgba(17,17,17,0.09),0_0_28px_rgba(220,178,94,0.24)] sm:mt-12 sm:rounded-[28px] sm:px-6 sm:py-9 md:px-10 md:py-11">
          {/* Glowing Gold Top & Bottom Accent Shimmer Lines */}
          <span
            aria-hidden="true"
            className="pointer-events-none absolute top-0 left-1/4 h-[2px] w-1/2 bg-gradient-to-r from-transparent via-[#F0D38E] to-transparent"
          />
          <span
            aria-hidden="true"
            className="pointer-events-none absolute bottom-0 left-1/4 h-[2px] w-1/2 bg-gradient-to-r from-transparent via-[#E5BE70] to-transparent"
          />

          <div className="grid grid-cols-2 gap-x-3 gap-y-6 sm:gap-8 lg:grid-cols-4 lg:gap-0 lg:divide-x lg:divide-[#C6A66B]/35">
            {stats.map((stat) => {
              const Icon = stat.icon;
              return (
                <motion.div
                  key={stat.id}
                  whileHover={
                    prefersReducedMotion
                      ? undefined
                      : {y: -3, transition: {duration: 0.2}}
                  }
                  className="group flex flex-col items-center px-1.5 text-center sm:px-4 lg:px-6"
                >
                  <div className="flex flex-col items-center justify-center gap-2 sm:flex-row sm:gap-3.5">
                    {/* Black & Gold Glowing Circular Medallion */}
                    <span className="relative inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-[#231E15] via-[#11100D] to-[#080706] text-[#F0D28B] ring-2 ring-[#DFBE7D] shadow-[0_0_18px_rgba(223,190,125,0.48),0_8px_16px_rgba(0,0,0,0.16)] transition-transform duration-200 group-hover:scale-105 sm:h-[62px] sm:w-[62px] sm:shadow-[0_0_22px_rgba(223,190,125,0.52),0_10px_20px_rgba(0,0,0,0.18)]">
                      <Icon
                        className={`h-5 w-5 stroke-[1.6] sm:h-7 sm:w-7 ${
                          stat.fillIcon ? 'fill-[#E8C57B] text-[#E8C57B]' : 'text-[#F0D28B]'
                        }`}
                        aria-hidden="true"
                      />
                    </span>

                    <div className="text-center sm:text-left">
                      <div className="font-display text-[1.5rem] leading-none font-normal tracking-tight text-[#111111] tabular-nums sm:text-[2.2rem] md:text-[2.65rem]">
                        {stat.headline}
                      </div>
                      {stat.showStars && (
                        <div
                          className="mt-1 flex items-center justify-center gap-0.5 sm:mt-1.5 sm:justify-start"
                          aria-label={`Rated ${BUSINESS_INFO.rating} out of ${BUSINESS_INFO.ratingMax} stars`}
                        >
                          {[1, 2, 3, 4, 5].map((s) => (
                            <Star
                              key={s}
                              className="h-3 w-3 fill-[#E5A32E] text-[#E5A32E] sm:h-3.5 sm:w-3.5"
                              aria-hidden="true"
                            />
                          ))}
                        </div>
                      )}
                    </div>
                  </div>

                  <p className="mt-2 text-[12px] font-semibold text-[#111111] sm:mt-4 sm:text-[13.5px]">
                    {stat.label}
                  </p>
                  <p className="mt-0.5 text-[10.5px] leading-snug text-[#555047] sm:text-[12px]">
                    {stat.detail}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

import {useEffect, useRef, useState, type FormEvent} from 'react';
import {motion, useReducedMotion} from 'framer-motion';
import {
  ArrowRight,
  Gem,
  Handshake,
  Home,
  MapPin,
  Search,
} from 'lucide-react';
import {
  SEARCH_BUDGET_OPTIONS,
  SEARCH_BUY_RENT_OPTIONS,
  SEARCH_LOCATIONS,
  type PropertyCategory,
} from '../data/siteData';
import {
  GoldHouseIcon,
  GoldKeyIcon,
  GoldLayersIcon,
  GoldPinIcon,
  GoldTrendIcon,
  GoldWalletIcon,
  LuxurySearchDropdown,
  type DropdownOption,
} from './LuxurySearchDropdown';

export interface HeroSearchCriteria {
  location: string;
  propertyType: PropertyCategory;
  buyOrRent: string;
  budget: string;
}

interface HeroSectionProps {
  onSearch: (criteria: HeroSearchCriteria) => void;
}

const PROPERTY_TYPE_OPTIONS: DropdownOption<PropertyCategory>[] = [
  {label: 'All Types', value: 'All', icon: <GoldLayersIcon className="h-5 w-5" />},
  {
    label: 'Luxury Houses',
    value: 'Luxury Houses',
    icon: <GoldHouseIcon className="h-5 w-5" allGold />,
  },
  {
    label: 'Residential Plots',
    value: 'Residential Plots',
    icon: <GoldPinIcon className="h-5 w-5" />,
  },
  {
    label: 'Commercial Properties',
    value: 'Commercial Properties',
    icon: <GoldTrendIcon className="h-5 w-5" />,
  },
];

const BUY_RENT_DROPDOWN_OPTIONS: DropdownOption<string>[] = [
  {
    label: 'Buy',
    value: 'Buy',
    icon: <GoldHouseIcon className="h-5 w-5" allGold />,
  },
  {
    label: 'Rent',
    value: 'Rent',
    icon: <GoldKeyIcon className="h-5 w-5" />,
  },
  {
    label: 'Investment Guidance',
    value: 'Investment Guidance',
    icon: <GoldTrendIcon className="h-5 w-5" />,
  },
];

const LOCATION_DROPDOWN_OPTIONS: DropdownOption<string>[] = SEARCH_LOCATIONS.slice(
  1,
).map((loc) => ({
  label: loc,
  value: loc,
  icon: <GoldPinIcon className="h-5 w-5" />,
}));

const BUDGET_DROPDOWN_OPTIONS: DropdownOption<string>[] = SEARCH_BUDGET_OPTIONS.map(
  (opt) => ({
    label: opt,
    value: opt,
    icon: <GoldWalletIcon className="h-5 w-5" />,
  }),
);

const HERO_HIGHLIGHTS = [
  {icon: Home, line1: 'Premium', line2: 'Properties'},
  {icon: Handshake, line1: 'Trusted', line2: 'Service'},
  {icon: Gem, line1: 'Real Value', line2: 'Investment'},
  {icon: MapPin, line1: 'Lahore', line2: 'Pakistan'},
] as const;

type OpenDropdownKey = 'location' | 'buyRent' | 'propertyType' | 'budget' | null;

export function HeroSection({onSearch}: HeroSectionProps) {
  const heroRef = useRef<HTMLElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const prefersReducedMotion = useReducedMotion();

  const [location, setLocation] = useState<string>(SEARCH_LOCATIONS[0]);
  const [buyOrRent, setBuyOrRent] = useState<string>(SEARCH_BUY_RENT_OPTIONS[0]);
  const [propertyType, setPropertyType] = useState<PropertyCategory>('All');
  const [budget, setBudget] = useState<string>(SEARCH_BUDGET_OPTIONS[0]);
  const [openDropdown, setOpenDropdown] = useState<OpenDropdownKey>(null);

  useEffect(() => {
    const videoEl = videoRef.current;
    if (!videoEl) return;
    videoEl.muted = true;
    const playPromise = videoEl.play();
    if (playPromise !== undefined) {
      playPromise.catch(() => {
        // Autoplay fallback handled silently if blocked by browser policy
      });
    }
  }, []);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setOpenDropdown(null);
    onSearch({location, propertyType, buyOrRent, budget});
  };

  const propertyTypeDisplay =
    propertyType === 'All' ? 'Select Type' : propertyType;

  return (
    <section
      id="home"
      ref={heroRef}
      className="relative w-full bg-[#F5F4F1] pb-8 sm:pb-12 lg:pb-0"
    >
      {/* Main Hero Canvas */}
      <div className="relative overflow-hidden lg:min-h-[690px] xl:min-h-[760px]">
        {/* Mobile Dedicated Top Video Frame (Sharp & Unobscured on Phones) */}
        <div className="relative mt-[54px] aspect-[16/10] w-full overflow-hidden bg-[#0B1220] sm:mt-[64px] sm:aspect-[16/9] lg:hidden">
          <video
            src="/assets/hero-earth-opt.mp4"
            poster="/assets/hero-poster.jpg"
            autoPlay
            loop
            muted
            playsInline
            preload="auto"
            aria-label="Earth zoom-in video showcasing Azam Real Estate in DHA Phase 8 Lahore"
            className="h-full w-full object-cover object-center"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-0 h-14 bg-gradient-to-t from-[#F5F4F1] via-[#F5F4F1]/45 to-transparent"
          />
        </div>

        {/* Desktop Auto-Playing Looping Hero Video (Right-Weighted on Desktop so Globe + Azam Building Stay Centered) */}
        <div className="pointer-events-none absolute inset-0 hidden bg-[#0B1220] lg:left-[24%] lg:block lg:w-[76%]">
          <video
            ref={videoRef}
            src="/assets/hero-earth-opt.mp4"
            poster="/assets/hero-poster.jpg"
            autoPlay
            loop
            muted
            playsInline
            preload="auto"
            aria-label="Earth zoom-in video showcasing Azam Real Estate in DHA Phase 8 Lahore"
            className="h-full w-full object-cover object-center"
          />
        </div>

        {/* Desktop Seamless Soft Off-White Left Fade Blending Video Into Typography Column */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 hidden bg-gradient-to-r from-[#F6F5F2] via-[#F6F5F2] via-[26%] to-transparent to-[52%] lg:block"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 hidden h-28 bg-gradient-to-b from-[#F5F4F1]/82 to-transparent lg:block"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 hidden h-24 bg-gradient-to-t from-[#F5F4F1]/60 via-[#F5F4F1]/18 to-transparent lg:block"
        />

        {/* Hero Foreground Container */}
        <div className="relative z-10 mx-auto flex max-w-[1380px] flex-col justify-center px-4 pt-3 pb-6 sm:px-6 sm:pt-6 sm:pb-10 md:px-10 lg:min-h-[690px] lg:pt-32 lg:pb-24 xl:min-h-[760px]">
          <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-10">
            {/* Left Copy & Highlights Column */}
            <div className="max-w-[600px] lg:col-span-7">
              <p className="flex items-center gap-2.5 text-[10px] font-medium tracking-[0.16em] text-[#A88854] uppercase sm:gap-3.5 sm:text-xs sm:tracking-[0.18em]">
                <span>Premium Real Estate Services</span>
                <span aria-hidden="true" className="h-[1px] w-7 bg-[#A88854]/65 sm:w-10" />
              </p>

              <h1 className="font-display mt-2.5 text-[2.1rem] leading-[1.08] font-normal tracking-[-0.015em] sm:mt-4 sm:text-[3.1rem] lg:mt-5 lg:text-[clamp(2.85rem,5vw,4.65rem)] lg:leading-[1.06]">
                <span className="block text-[#111111]">Your Dream Property.</span>
                <span className="block text-[#A88854]">Our Commitment.</span>
              </h1>

              <p className="mt-3 max-w-[440px] text-[13px] leading-[1.6] text-[#3B3B3B] sm:mt-5 sm:text-[15px] sm:leading-[1.7] md:text-[16px]">
                Discover exceptional properties, trusted real estate services and opportunities that move you forward.
              </p>

              {/* Rounded-Full Dual CTA Buttons */}
              <div className="mt-5 grid grid-cols-2 gap-2.5 sm:mt-8 sm:flex sm:flex-wrap sm:items-center sm:gap-4 lg:mt-9">
                <a
                  href="#properties"
                  className="group inline-flex min-h-[42px] items-center justify-center gap-1.5 rounded-full bg-[#111111] px-4 py-2.5 text-[12px] font-medium text-white shadow-[0_8px_22px_rgba(0,0,0,0.14)] transition-all duration-200 hover:bg-[#242424] sm:min-h-[48px] sm:gap-2.5 sm:px-8 sm:py-3 sm:text-[13.5px]"
                >
                  <span className="whitespace-nowrap">Explore Properties</span>
                  <ArrowRight
                    className="h-3.5 w-3.5 shrink-0 stroke-[1.75] transition-transform duration-200 group-hover:translate-x-1 sm:h-4 sm:w-4"
                    aria-hidden="true"
                  />
                </a>

                <a
                  href="#contact"
                  className="inline-flex min-h-[42px] items-center justify-center rounded-full border border-[#111111]/30 bg-white/90 px-4 py-2.5 text-[12px] font-medium text-[#111111] transition-all duration-200 hover:border-[#111111] hover:bg-white sm:min-h-[48px] sm:px-8 sm:py-3 sm:text-[13.5px]"
                >
                  <span className="whitespace-nowrap">Contact Us</span>
                </a>
              </div>

              {/* 4 Inline Trust Highlights Row (Compact 2×2 on Mobile, 1 Straight Line on Desktop) */}
              <div className="mt-6 grid grid-cols-2 gap-x-3 gap-y-3 sm:mt-10 sm:flex sm:flex-nowrap sm:items-center sm:gap-0 lg:mt-16">
                {HERO_HIGHLIGHTS.map(({icon: Icon, line1, line2}, idx) => (
                  <div
                    key={line1}
                    className={`flex shrink-0 items-center gap-2 whitespace-nowrap sm:gap-2.5 ${
                      idx > 0
                        ? 'sm:border-l sm:border-[#111111]/12 sm:pl-3.5 md:pl-4 xl:pl-6'
                        : ''
                    } ${idx < HERO_HIGHLIGHTS.length - 1 ? 'sm:pr-3.5 md:pr-4 xl:pr-6' : ''}`}
                  >
                    <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#ECE7DD]/95 text-[#A88854] sm:h-9 sm:w-9 md:h-10 md:w-10 xl:h-11 xl:w-11">
                      <Icon className="h-[14px] w-[14px] stroke-[1.6] sm:h-[17px] sm:w-[17px]" aria-hidden="true" />
                    </span>
                    <span className="text-[11px] leading-[1.28] font-medium text-[#2A2A2A] sm:text-[11.5px] md:text-[12px] xl:text-[12.5px]">
                      <span className="block">{line1}</span>
                      <span className="block">{line2}</span>
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Right Column Open Window Showing Continuous Auto-Playing Video */}
            <div className="hidden lg:col-span-5 lg:block" aria-hidden="true" />
          </div>
        </div>
      </div>

      {/* Floating Rounded Luxury Search Bar with Swirling Golden Mist Dropdowns */}
      <div className="relative z-30 mx-auto mt-1 max-w-[1260px] px-4 sm:-mt-8 sm:px-6 lg:-mt-12 lg:px-8">
        <form
          onSubmit={handleSubmit}
          aria-label="Property showcase filter bar"
          className="relative rounded-[20px] border border-[#E5C98E]/45 bg-[#FFFFFF]/97 p-2.5 shadow-[0_16px_40px_rgba(17,17,17,0.09)] sm:rounded-[30px] sm:p-4 lg:flex lg:items-center lg:gap-2 lg:rounded-[48px] lg:py-3 lg:pr-3 lg:pl-5"
        >
          <div className="grid flex-1 grid-cols-1 divide-y divide-[#111111]/8 sm:grid-cols-2 sm:divide-y-0 lg:grid-cols-4 lg:divide-x lg:divide-[#A88854]/22">
            <LuxurySearchDropdown
              id="search-location"
              label="Location"
              displayValue={location}
              value={location}
              options={LOCATION_DROPDOWN_OPTIONS}
              icon={<GoldPinIcon className="h-5 w-5" />}
              isOpen={openDropdown === 'location'}
              onToggle={() =>
                setOpenDropdown((prev) => (prev === 'location' ? null : 'location'))
              }
              onClose={() => setOpenDropdown(null)}
              onChange={(val) => setLocation(val)}
            />

            <LuxurySearchDropdown
              id="search-buy-rent"
              label="Buy / Rent"
              displayValue={buyOrRent}
              value={buyOrRent}
              options={BUY_RENT_DROPDOWN_OPTIONS}
              icon={<GoldHouseIcon className="h-6 w-6" />}
              isOpen={openDropdown === 'buyRent'}
              onToggle={() =>
                setOpenDropdown((prev) => (prev === 'buyRent' ? null : 'buyRent'))
              }
              onClose={() => setOpenDropdown(null)}
              onChange={(val) => setBuyOrRent(val)}
            />

            <LuxurySearchDropdown
              id="search-property-type"
              label="Property Type"
              displayValue={propertyTypeDisplay}
              value={propertyType}
              options={PROPERTY_TYPE_OPTIONS}
              icon={<GoldLayersIcon className="h-6 w-6" />}
              isOpen={openDropdown === 'propertyType'}
              onToggle={() =>
                setOpenDropdown((prev) =>
                  prev === 'propertyType' ? null : 'propertyType',
                )
              }
              onClose={() => setOpenDropdown(null)}
              onChange={(val) => setPropertyType(val)}
            />

            <LuxurySearchDropdown
              id="search-budget"
              label="Budget"
              displayValue={budget}
              value={budget}
              options={BUDGET_DROPDOWN_OPTIONS}
              icon={<GoldWalletIcon className="h-6 w-6" />}
              isOpen={openDropdown === 'budget'}
              onToggle={() =>
                setOpenDropdown((prev) => (prev === 'budget' ? null : 'budget'))
              }
              onClose={() => setOpenDropdown(null)}
              onChange={(val) => setBudget(val)}
              align="right"
            />
          </div>

          {/* Rich Antique Gold Gradient Search Button */}
          <motion.button
            type="submit"
            whileHover={prefersReducedMotion ? undefined : {scale: 1.03}}
            whileTap={prefersReducedMotion ? undefined : {scale: 0.97}}
            className="group relative mt-3 inline-flex min-h-[56px] w-full shrink-0 items-center justify-center gap-2.5 overflow-hidden rounded-full bg-gradient-to-r from-[#C89D4C] via-[#AC8030] to-[#8F651D] px-10 py-3.5 text-[15px] font-medium text-white shadow-[0_12px_28px_rgba(172,128,48,0.36)] transition-shadow duration-300 hover:shadow-[0_16px_36px_rgba(172,128,48,0.5)] lg:mt-0 lg:w-auto lg:min-w-[172px]"
          >
            <span
              aria-hidden="true"
              className="pointer-events-none absolute inset-y-0 -left-full w-1/2 -skew-x-12 bg-gradient-to-r from-transparent via-white/30 to-transparent transition-all duration-700 group-hover:left-[150%]"
            />
            <Search className="relative z-10 h-4 w-4 stroke-[2.2]" aria-hidden="true" />
            <span className="font-display relative z-10 text-[18px] tracking-[0.02em]">
              Search
            </span>
          </motion.button>
        </form>
      </div>
    </section>
  );
}

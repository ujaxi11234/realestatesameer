import {useEffect, useMemo, useRef, useState} from 'react';
import {AnimatePresence, motion, useReducedMotion} from 'framer-motion';
import {
  ArrowRight,
  Building2,
  ChevronLeft,
  ChevronRight,
  Home,
  MapPin,
  Search,
  SlidersHorizontal,
  X,
} from 'lucide-react';
import {
  DEMO_PROPERTIES,
  IMAGES,
  PROPERTY_CATEGORIES,
  type DemoProperty,
  type PropertyCategory,
} from '../data/siteData';
import {SafeImage} from './SafeImage';
import {PropertyDetailModal} from './PropertyDetailModal';

interface FeaturedPropertiesProps {
  onSelectPropertyInquiry: (interest: string, message: string) => void;
  externalCategory?: PropertyCategory;
  searchSummary?: string | null;
  onClearSearchSummary?: () => void;
}

const CARD_SHORT_TITLES: Record<string, string> = {
  'contemporary-travertine-residence': 'Luxury Houses',
  'boulevard-residential-plot': 'Residential Plots',
  'agora-commercial-plaza': 'Commercial Properties',
  'double-height-villa-salon': 'Double-Height Villas',
  'courtyard-estate-land': 'Estate Land Parcels',
  'executive-corner-office': 'Executive Offices',
};

function CategoryIcon({
  category,
  className = 'h-6 w-6',
}: {
  category: DemoProperty['category'];
  className?: string;
}) {
  if (category === 'Residential Plots') {
    return <MapPin className={className} aria-hidden="true" />;
  }
  if (category === 'Commercial Properties') {
    return <Building2 className={className} aria-hidden="true" />;
  }
  return <Home className={className} aria-hidden="true" />;
}

export function FeaturedProperties({
  onSelectPropertyInquiry,
  externalCategory,
  searchSummary,
  onClearSearchSummary,
}: FeaturedPropertiesProps) {
  const prefersReducedMotion = useReducedMotion();
  const [startIndex, setStartIndex] = useState(0);
  const [slideDirection, setSlideDirection] = useState<1 | -1>(1);
  const [selectedProperty, setSelectedProperty] = useState<DemoProperty | null>(
    null,
  );
  const [isCatalogOpen, setIsCatalogOpen] = useState(false);
  const [catalogCategory, setCatalogCategory] = useState<PropertyCategory>('All');
  const [catalogQuery, setCatalogQuery] = useState('');
  const [activeFilterCategory, setActiveFilterCategory] =
    useState<PropertyCategory>('All');
  const touchStartX = useRef<number | null>(null);

  useEffect(() => {
    if (externalCategory) {
      setActiveFilterCategory(externalCategory);
      setCatalogCategory(externalCategory);
      setStartIndex(0);
    }
  }, [externalCategory]);

  useEffect(() => {
    if (!isCatalogOpen) {
      return;
    }
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setIsCatalogOpen(false);
      }
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isCatalogOpen]);

  const carouselPool = useMemo(() => {
    if (activeFilterCategory === 'All') {
      return DEMO_PROPERTIES;
    }
    return DEMO_PROPERTIES.filter(
      (item) => item.category === activeFilterCategory,
    );
  }, [activeFilterCategory]);

  const visibleCount = Math.min(3, carouselPool.length);

  const visibleCards = useMemo(() => {
    const cards: DemoProperty[] = [];
    for (let i = 0; i < visibleCount; i++) {
      cards.push(carouselPool[(startIndex + i) % carouselPool.length]);
    }
    return cards;
  }, [carouselPool, startIndex, visibleCount]);

  const filteredCatalog = useMemo(() => {
    const q = catalogQuery.trim().toLowerCase();
    return DEMO_PROPERTIES.filter((item) => {
      const matchesCat =
        catalogCategory === 'All' || item.category === catalogCategory;
      const matchesQuery =
        !q ||
        item.title.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q) ||
        item.location.toLowerCase().includes(q) ||
        item.shortDescription.toLowerCase().includes(q);
      return matchesCat && matchesQuery;
    });
  }, [catalogCategory, catalogQuery]);

  const handleNext = () => {
    if (carouselPool.length <= 1) {
      return;
    }
    setSlideDirection(1);
    setStartIndex((prev) => (prev + 1) % carouselPool.length);
  };

  const handlePrev = () => {
    if (carouselPool.length <= 1) {
      return;
    }
    setSlideDirection(-1);
    setStartIndex(
      (prev) => (prev - 1 + carouselPool.length) % carouselPool.length,
    );
  };

  const handleTouchStart = (e: React.TouchEvent<HTMLDivElement>) => {
    touchStartX.current = e.touches[0].clientX;
  };

  const handleTouchEnd = (e: React.TouchEvent<HTMLDivElement>) => {
    if (touchStartX.current === null || carouselPool.length <= 1) return;
    const delta = e.changedTouches[0].clientX - touchStartX.current;
    if (delta > 40) handlePrev();
    else if (delta < -40) handleNext();
    touchStartX.current = null;
  };

  const handleInquire = (property: DemoProperty) => {
    setSelectedProperty(null);
    setIsCatalogOpen(false);
    onSelectPropertyInquiry(
      property.inquiryInterestValue,
      `I would like to learn more about current ${property.category.toLowerCase()} opportunities similar to "${property.title}" in DHA Phase 8, Lahore.`,
    );
  };

  const handleOpenCatalog = () => {
    setCatalogCategory(activeFilterCategory);
    setIsCatalogOpen(true);
  };

  const handleResetFilters = () => {
    setActiveFilterCategory('All');
    setStartIndex(0);
    onClearSearchSummary?.();
  };

  const currentRangeLabel = `${String((startIndex % carouselPool.length) + 1).padStart(
    2,
    '0',
  )} / ${String(carouselPool.length).padStart(2, '0')}`;

  return (
    <section
      id="properties"
      className="relative overflow-hidden border-b border-[#DFBE7D]/40 bg-[#FAF8F4] py-10 sm:py-16 md:py-24 lg:py-28"
    >
      {/* Full-Bleed Golden Olive Foliage Left + Airy Cream Silk + Faded Villa Right Backdrop */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <SafeImage
          src={IMAGES.bgPropertiesSilk}
          alt=""
          loading="eager"
          className="h-full w-full object-cover object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#FAF8F4]/55 via-transparent to-transparent" />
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
          <linearGradient id="propsGoldLeft" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#9A722E" stopOpacity="0.65" />
            <stop offset="55%" stopColor="#E6C987" stopOpacity="0.35" />
            <stop offset="100%" stopColor="#C89E4C" stopOpacity="0" />
          </linearGradient>
          <linearGradient id="propsGoldRight" x1="100%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#A67D35" stopOpacity="0.65" />
            <stop offset="55%" stopColor="#F0D89F" stopOpacity="0.35" />
            <stop offset="100%" stopColor="#C89E4C" stopOpacity="0" />
          </linearGradient>
        </defs>
        <path
          d="M-20 34C120 82 260 102 460 108"
          stroke="url(#propsGoldLeft)"
          strokeWidth="4"
          strokeLinecap="round"
        />
        <path
          d="M1460 28C1330 80 1190 102 980 108"
          stroke="url(#propsGoldRight)"
          strokeWidth="4"
          strokeLinecap="round"
        />
      </svg>

      <div className="relative z-10 mx-auto max-w-[1380px] px-4 sm:px-6 md:px-10">
        {/* Active Hero Search Bar Summary */}
        <AnimatePresence>
          {searchSummary && (
            <motion.div
              initial={{opacity: 0, y: -10}}
              animate={{opacity: 1, y: 0}}
              exit={{opacity: 0, y: -8}}
              transition={{duration: 0.3}}
              className="mb-6 flex flex-wrap items-center justify-between gap-2 rounded-xl border border-[#A88854]/25 bg-white/95 px-4 py-2.5 text-[11.5px] text-[#444444] shadow-[0_6px_20px_rgba(17,17,17,0.04)] sm:mb-10 sm:gap-3 sm:rounded-2xl sm:px-5 sm:py-3.5 sm:text-xs"
            >
              <p className="flex items-center gap-2">
                <SlidersHorizontal
                  className="h-3.5 w-3.5 text-[#A88854]"
                  aria-hidden="true"
                />
                <span className="font-medium text-[#111111]">
                  Filtered results:
                </span>
                <span>{searchSummary}</span>
              </p>
              <button
                type="button"
                onClick={handleResetFilters}
                className="inline-flex items-center gap-1.5 font-medium text-[#A88854] transition-colors hover:text-[#111111]"
              >
                <X className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Reset</span>
              </button>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Asymmetric Split Matching Reference */}
        <div className="grid grid-cols-1 items-center gap-6 sm:gap-10 lg:grid-cols-12 lg:gap-10 xl:gap-12">
          {/* Left Editorial Intro Column */}
          <div className="lg:col-span-3">
            <p className="flex items-center gap-2 text-[10px] font-semibold tracking-[0.15em] text-[#A88444] uppercase sm:gap-2.5 sm:text-[11px]">
              <span>Featured Property Categories</span>
              <span aria-hidden="true" className="hidden h-[1px] w-8 bg-[#C6A66B]/75 xl:block" />
            </p>

            <h2 className="font-display mt-2.5 text-[1.95rem] leading-[1.1] font-normal tracking-[-0.015em] text-[#111111] sm:mt-3.5 sm:text-[2.4rem] lg:text-[clamp(2.3rem,3.3vw,3.1rem)] lg:leading-[1.08]">
              <span className="block">Discover Our</span>
              <span className="block">Premium Listings</span>
            </h2>

            <p className="mt-3 max-w-[295px] text-[13px] leading-[1.6] text-[#3F3B34] sm:mt-5 sm:text-[14px] sm:leading-[1.7]">
              Explore a curated selection of luxury residential and commercial properties in Lahore and beyond.
            </p>

            {/* Obsidian Gold-Rimmed Pill CTA */}
            <motion.button
              type="button"
              onClick={handleOpenCatalog}
              whileHover={prefersReducedMotion ? undefined : {scale: 1.03}}
              whileTap={prefersReducedMotion ? undefined : {scale: 0.98}}
              className="group relative mt-5 inline-flex min-h-[42px] items-center justify-center gap-2 overflow-hidden rounded-full border border-[#DFBE7D]/85 bg-gradient-to-r from-[#211A0E] via-[#110F0B] to-[#1D160B] px-6 py-2.5 text-[12.5px] font-medium text-white shadow-[0_0_20px_rgba(200,158,76,0.3),0_8px_20px_rgba(0,0,0,0.2)] transition-shadow duration-300 hover:shadow-[0_0_32px_rgba(223,190,125,0.5),0_12px_28px_rgba(0,0,0,0.25)] sm:mt-8 sm:min-h-[48px] sm:gap-2.5 sm:px-7 sm:py-3 sm:text-[13px]"
            >
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-y-0 -left-full w-1/2 -skew-x-12 bg-gradient-to-r from-transparent via-white/25 to-transparent transition-all duration-700 group-hover:left-[150%]"
              />
              <span className="relative z-10 whitespace-nowrap">
                View All Properties
              </span>
              <ArrowRight
                className="relative z-10 h-4 w-4 stroke-[1.75] text-[#F0D28B] transition-transform duration-200 group-hover:translate-x-1"
                aria-hidden="true"
              />
            </motion.button>
          </div>

          {/* Right Animated 3-Card Full-Bleed Photo Showcase */}
          <div className="relative lg:col-span-9">
            {/* Clean Right-Aligned Prev / Next Controls Above Cards */}
            {carouselPool.length > 1 && (
              <div className="mb-2 flex items-center justify-end gap-2 pr-0.5 sm:mb-3 sm:gap-2.5 sm:pr-1">
                <motion.button
                  type="button"
                  onClick={handlePrev}
                  aria-label="Previous property categories"
                  whileHover={prefersReducedMotion ? undefined : {scale: 1.08}}
                  whileTap={prefersReducedMotion ? undefined : {scale: 0.94}}
                  className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#111111]/10 bg-white/95 text-[#2A2A2A] shadow-[0_6px_16px_rgba(17,17,17,0.08)] transition-colors hover:border-[#A88854] hover:text-[#A88854] sm:h-10 sm:w-10"
                >
                  <ChevronLeft className="h-4 w-4 stroke-[2]" aria-hidden="true" />
                </motion.button>
                <motion.button
                  type="button"
                  onClick={handleNext}
                  aria-label="Next property categories"
                  whileHover={prefersReducedMotion ? undefined : {scale: 1.08}}
                  whileTap={prefersReducedMotion ? undefined : {scale: 0.94}}
                  className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#111111]/10 bg-white/95 text-[#2A2A2A] shadow-[0_6px_16px_rgba(17,17,17,0.08)] transition-colors hover:border-[#A88854] hover:text-[#A88854] sm:h-10 sm:w-10"
                >
                  <ChevronRight className="h-4 w-4 stroke-[2]" aria-hidden="true" />
                </motion.button>
              </div>
            )}

            {/* Mobile Single-Card Swipeable Slider (Matches Arrows & Dots) */}
            <div
              className="overflow-hidden py-1 sm:hidden"
              onTouchStart={handleTouchStart}
              onTouchEnd={handleTouchEnd}
            >
              <div
                className="flex transition-transform duration-300 ease-out"
                style={{transform: `translateX(-${startIndex * 100}%)`}}
              >
                {carouselPool.map((property) => (
                  <div key={property.id} className="w-full shrink-0 px-0.5">
                    <button
                      type="button"
                      onClick={() => setSelectedProperty(property)}
                      aria-label={`View details for ${CARD_SHORT_TITLES[property.id] ?? property.title}`}
                      className="group relative flex aspect-[16/10] w-full flex-col justify-end overflow-hidden rounded-[18px] bg-[#161411] text-left shadow-[0_12px_28px_rgba(17,17,17,0.16)] ring-1 ring-white/50"
                    >
                      <SafeImage
                        src={property.image}
                        alt={property.imageAlt}
                        loading="eager"
                        className="absolute inset-0 h-full w-full object-cover"
                      />
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0D0B08]/92 via-[#0D0B08]/32 to-transparent"
                      />
                      <div className="relative z-10 flex w-full items-center justify-between gap-2.5 px-4 pt-8 pb-3.5">
                        <div className="flex min-w-0 items-center gap-2.5">
                          <span className="shrink-0 text-[#E5C17A]">
                            <CategoryIcon
                              category={property.category}
                              className="h-5 w-5 fill-[#E5C17A]/20 stroke-[1.75]"
                            />
                          </span>
                          <div className="min-w-0">
                            <h3 className="truncate text-[15.5px] leading-tight font-semibold text-white">
                              {CARD_SHORT_TITLES[property.id] ?? property.title}
                            </h3>
                            <p className="mt-0.5 truncate text-[11px] text-[#E6DDD0]">
                              {property.location}
                            </p>
                          </div>
                        </div>
                        <span
                          aria-hidden="true"
                          className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-[#E5C17A]/80 bg-[#120F0A]/85 text-white"
                        >
                          <ArrowRight className="h-3.5 w-3.5 stroke-[2]" />
                        </span>
                      </div>
                    </button>
                  </div>
                ))}
              </div>
            </div>

            {/* Tablet & Desktop Animated 3-Card Photo Strip (Unchanged) */}
            <div className="relative hidden overflow-hidden py-2 sm:block">
              <AnimatePresence mode="wait" initial={false}>
                <motion.div
                  key={`${activeFilterCategory}-${startIndex}`}
                  initial={{
                    opacity: 0,
                    x: prefersReducedMotion ? 0 : slideDirection * 48,
                  }}
                  animate={{opacity: 1, x: 0}}
                  exit={{
                    opacity: 0,
                    x: prefersReducedMotion ? 0 : slideDirection * -48,
                  }}
                  transition={{duration: 0.28, ease: [0.16, 1, 0.3, 1]}}
                  className={`grid grid-cols-1 gap-4 sm:gap-5 ${
                    visibleCards.length === 1
                      ? 'md:grid-cols-1 lg:max-w-md'
                      : visibleCards.length === 2
                        ? 'sm:grid-cols-2'
                        : 'sm:grid-cols-2 xl:grid-cols-3'
                  }`}
                >
                  {visibleCards.map((property) => (
                    <motion.button
                      key={property.id}
                      type="button"
                      onClick={() => setSelectedProperty(property)}
                      aria-label={`View details for ${CARD_SHORT_TITLES[property.id] ?? property.title}`}
                      whileHover={
                        prefersReducedMotion
                          ? undefined
                          : {y: -5, transition: {duration: 0.2, ease: [0.16, 1, 0.3, 1]}}
                      }
                      className="group relative flex aspect-[4/2.65] w-full flex-col justify-end overflow-hidden rounded-[16px] bg-[#161411] text-left shadow-[0_12px_30px_rgba(17,17,17,0.14)] ring-1 ring-white/50 transition-shadow duration-200 hover:shadow-[0_26px_54px_rgba(17,17,17,0.22)] sm:aspect-[4/3.15] sm:rounded-[22px]"
                    >
                      <SafeImage
                        src={property.image}
                        alt={property.imageAlt}
                        loading="eager"
                        className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.07]"
                      />

                      {/* Diagonal Sheen on Hover */}
                      <span
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-y-0 -left-full w-2/3 -skew-x-12 bg-gradient-to-r from-transparent via-white/25 to-transparent transition-all duration-700 ease-out group-hover:left-[145%]"
                      />

                      {/* Rich Bottom Dark Gradient Scrim */}
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0D0B08]/92 via-[#0D0B08]/35 to-transparent"
                      />

                      {/* Overlay Footer: Gold Icon + Title/Location + Circular Gold-Rimmed Arrow */}
                      <div className="relative z-10 flex w-full items-center justify-between gap-2.5 px-4 pt-8 pb-3 sm:gap-3 sm:px-5 sm:pt-10 sm:pb-4">
                        <div className="flex min-w-0 items-center gap-2.5 sm:gap-3">
                          <span className="shrink-0 text-[#E5C17A]">
                            <CategoryIcon
                              category={property.category}
                              className="h-5 w-5 fill-[#E5C17A]/20 stroke-[1.75] sm:h-6 sm:w-6"
                            />
                          </span>
                          <div className="min-w-0">
                            <h3 className="truncate text-[15px] leading-tight font-semibold text-white sm:text-[17px]">
                              {CARD_SHORT_TITLES[property.id] ?? property.title}
                            </h3>
                            <p className="mt-0.5 truncate text-[11px] text-[#E6DDD0] sm:text-[12px]">
                              {property.location}
                            </p>
                          </div>
                        </div>

                        <span
                          aria-hidden="true"
                          className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-[#E5C17A]/80 bg-[#120F0A]/85 text-white transition-all duration-200 group-hover:border-[#F5DC9B] group-hover:bg-[#E5C17A] group-hover:text-[#111111] sm:h-10 sm:w-10"
                        >
                          <ArrowRight className="h-3.5 w-3.5 stroke-[2] transition-transform duration-200 group-hover:translate-x-0.5 sm:h-4 sm:w-4" />
                        </span>
                      </div>
                    </motion.button>
                  ))}
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Progress Dots & Demonstration Caption */}
            <div className="mt-3 flex flex-wrap items-center justify-between gap-2 px-1 sm:mt-5 sm:gap-4">
              <div className="flex items-center gap-3">
                <div className="flex items-center gap-1.5">
                  {carouselPool.map((item, idx) => (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => {
                        setSlideDirection(idx >= startIndex ? 1 : -1);
                        setStartIndex(idx);
                      }}
                      aria-label={`Jump to ${CARD_SHORT_TITLES[item.id] ?? item.title}`}
                      className={`h-1.5 rounded-full transition-all duration-300 ${
                        idx === startIndex
                          ? 'w-8 bg-[#A88854]'
                          : 'w-2 bg-[#111111]/15 hover:bg-[#A88854]/60'
                      }`}
                    />
                  ))}
                </div>
                <span className="text-[11px] font-medium tracking-[0.1em] text-[#666666] tabular-nums">
                  {currentRangeLabel}
                </span>
              </div>

              <p className="text-[11.5px] text-[#666055]">
                Sample demonstration previews — contact office for active listings.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Full "View All Properties" Interactive Catalog Modal */}
      <AnimatePresence>
        {isCatalogOpen && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="catalog-modal-title"
            initial={{opacity: 0}}
            animate={{opacity: 1}}
            exit={{opacity: 0}}
            transition={{duration: 0.25}}
            onClick={() => setIsCatalogOpen(false)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#0d0d0d]/75 p-4 backdrop-blur-sm md:p-8"
          >
            <motion.div
              initial={{opacity: 0, y: 26, scale: 0.97}}
              animate={{opacity: 1, y: 0, scale: 1}}
              exit={{opacity: 0, y: 18, scale: 0.97}}
              transition={{duration: 0.38, ease: [0.16, 1, 0.3, 1]}}
              onClick={(event) => event.stopPropagation()}
              className="relative flex max-h-[90vh] w-full max-w-6xl flex-col overflow-hidden rounded-[24px] bg-[#FAF8F4] text-[#111111] shadow-2xl"
            >
              {/* Modal Header */}
              <div className="flex flex-col gap-5 border-b border-[#111111]/10 bg-white px-6 py-6 md:px-10">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <p className="text-[11px] font-semibold tracking-[0.18em] text-[#A88854] uppercase">
                      Demonstration Portfolio
                    </p>
                    <h3
                      id="catalog-modal-title"
                      className="font-display mt-1 text-3xl font-normal text-[#111111] md:text-4xl"
                    >
                      Explore All Property Categories
                    </h3>
                  </div>

                  <button
                    type="button"
                    onClick={() => setIsCatalogOpen(false)}
                    aria-label="Close all properties catalog"
                    className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#111111]/12 text-[#111111] transition-colors hover:bg-[#111111] hover:text-white"
                  >
                    <X className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>

                {/* Live Filter Tabs + Search Input */}
                <div className="flex flex-col justify-between gap-4 md:flex-row md:items-center">
                  <div className="flex flex-wrap items-center gap-2">
                    {PROPERTY_CATEGORIES.map((category) => {
                      const active = catalogCategory === category;
                      return (
                        <button
                          key={category}
                          type="button"
                          onClick={() => setCatalogCategory(category)}
                          className={`rounded-full px-4 py-2 text-xs font-medium transition-all ${
                            active
                              ? 'bg-[#111111] text-white'
                              : 'bg-[#F4F1EB] text-[#444444] hover:bg-[#E9E2D4] hover:text-[#111111]'
                          }`}
                        >
                          {category}
                        </button>
                      );
                    })}
                  </div>

                  <label className="relative flex w-full items-center md:w-64">
                    <Search
                      className="pointer-events-none absolute left-3.5 h-3.5 w-3.5 text-[#777777]"
                      aria-hidden="true"
                    />
                    <input
                      type="text"
                      value={catalogQuery}
                      onChange={(event) => setCatalogQuery(event.target.value)}
                      placeholder="Search categories..."
                      className="w-full rounded-full border border-[#111111]/12 bg-[#FAF8F4] py-2 pr-4 pl-9 text-xs text-[#111111] placeholder:text-[#888888] focus:border-[#A88854] focus:bg-white focus:outline-none"
                    />
                  </label>
                </div>
              </div>

              {/* Scrollable Grid */}
              <div className="overflow-y-auto p-6 md:p-10">
                {filteredCatalog.length === 0 ? (
                  <div className="py-16 text-center">
                    <p className="text-sm text-[#666666]">
                      No sample concepts match your filter.
                    </p>
                    <button
                      type="button"
                      onClick={() => {
                        setCatalogCategory('All');
                        setCatalogQuery('');
                      }}
                      className="mt-4 rounded-full border border-[#111111]/20 px-5 py-2 text-xs font-medium text-[#111111] hover:border-[#A88854] hover:text-[#A88854]"
                    >
                      Show All Sample Concepts
                    </button>
                  </div>
                ) : (
                  <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
                    {filteredCatalog.map((property) => (
                      <motion.article
                        key={property.id}
                        layout
                        initial={{opacity: 0, y: 12}}
                        animate={{opacity: 1, y: 0}}
                        className="group flex flex-col overflow-hidden rounded-[18px] border border-[#111111]/[0.05] bg-white shadow-[0_8px_24px_rgba(17,17,17,0.05)]"
                      >
                        <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#1a1a1a]">
                          <SafeImage
                            src={property.image}
                            alt={property.imageAlt}
                            className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.06]"
                          />
                        </div>
                        <div className="flex flex-1 flex-col justify-between p-5">
                          <div>
                            <p className="text-[11px] font-medium tracking-[0.12em] text-[#A88854] uppercase">
                              {property.category} · Sample Preview
                            </p>
                            <h4 className="font-display mt-1.5 text-2xl font-normal text-[#111111]">
                              {property.title}
                            </h4>
                            <p className="mt-1.5 flex items-center gap-1.5 text-xs text-[#666666]">
                              <MapPin
                                className="h-3.5 w-3.5 text-[#A88854]"
                                aria-hidden="true"
                              />
                              <span>{property.location}</span>
                            </p>
                            <p className="mt-3 text-xs leading-relaxed text-[#666666]">
                              {property.shortDescription}
                            </p>
                          </div>

                          <div className="mt-5 flex items-center justify-between border-t border-[#111111]/8 pt-4">
                            <button
                              type="button"
                              onClick={() => {
                                setIsCatalogOpen(false);
                                setSelectedProperty(property);
                              }}
                              className="inline-flex items-center gap-1.5 text-xs font-medium text-[#111111] transition-colors hover:text-[#A88854]"
                            >
                              <span>View Details</span>
                              <ArrowRight
                                className="h-3.5 w-3.5 text-[#A88854]"
                                aria-hidden="true"
                              />
                            </button>
                            <button
                              type="button"
                              onClick={() => handleInquire(property)}
                              className="text-xs font-medium text-[#A88854] hover:text-[#111111]"
                            >
                              Inquire
                            </button>
                          </div>
                        </div>
                      </motion.article>
                    ))}
                  </div>
                )}

                <p className="mt-8 text-center text-xs text-[#777777]">
                  Demonstration showcase only. No pricing, availability, or verified live listing is implied.
                </p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <PropertyDetailModal
        property={selectedProperty}
        onClose={() => setSelectedProperty(null)}
        onInquire={handleInquire}
      />
    </section>
  );
}

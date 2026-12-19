import {useEffect, useMemo, useState} from 'react';
import {AnimatePresence, motion, useReducedMotion} from 'framer-motion';
import {
  ArrowLeft,
  ArrowRight,
  Building2,
  Flame,
  Gem,
  Home,
  Image as ImageIcon,
  Layers,
  MapPin,
  MessageCircle,
  Phone,
  ShieldCheck,
  Trees,
  X,
} from 'lucide-react';
import {BUSINESS_INFO, IMAGES, type DemoProperty} from '../data/siteData';
import {SafeImage} from './SafeImage';

interface PropertyDetailModalProps {
  property: DemoProperty | null;
  onClose: () => void;
  onInquire: (property: DemoProperty) => void;
}

const ALL_GALLERY_IMAGES = [
  {src: IMAGES.aboutInterior, alt: 'Double-height luxury architectural living salon with travertine fireplace'},
  {src: IMAGES.houseGrand, alt: 'Contemporary travertine residence exterior at golden hour'},
  {src: IMAGES.heroLightVilla, alt: 'Modern cantilevered glass villa over infinity reflecting pool'},
  {src: IMAGES.whyChooseColonnade, alt: 'Stone colonnade courtyard illuminated warmly at twilight'},
  {src: IMAGES.heroVilla, alt: 'Luxury architectural mansion reflecting on tranquil pool at blue hour'},
  {src: IMAGES.residentialPlot, alt: 'Wide tree-lined residential boulevard and corner plot at golden hour'},
  {src: IMAGES.commercialTower, alt: 'Boutique dark bronze commercial plaza glowing warmly at dusk'},
];

function getCategoryIcon(category: DemoProperty['category']) {
  if (category === 'Commercial Properties') return Building2;
  if (category === 'Residential Plots') return Trees;
  return Home;
}

function getHighlightIcon(index: number, category: DemoProperty['category']) {
  if (category === 'Residential Plots') {
    return [Trees, Layers, ShieldCheck, Gem][index % 4];
  }
  if (category === 'Commercial Properties') {
    return [Building2, Layers, ShieldCheck, Gem][index % 4];
  }
  return [Home, Flame, Layers, Gem][index % 4];
}

function getBadgeLabel(category: DemoProperty['category']) {
  if (category === 'Luxury Houses') return 'Luxury House';
  if (category === 'Residential Plots') return 'Residential Plot';
  return 'Commercial Property';
}

export function PropertyDetailModal({
  property,
  onClose,
  onInquire,
}: PropertyDetailModalProps) {
  const prefersReducedMotion = useReducedMotion();
  const [activeImageIndex, setActiveImageIndex] = useState(0);
  const [slideDir, setSlideDir] = useState<1 | -1>(1);

  const galleryImages = useMemo(() => {
    if (!property) return [];
    const primary = {src: property.image, alt: property.imageAlt};
    const extras = ALL_GALLERY_IMAGES.filter((img) => img.src !== property.image).slice(0, 4);
    return [primary, ...extras];
  }, [property]);

  useEffect(() => {
    if (!property) {
      return;
    }

    setActiveImageIndex(0);
    setSlideDir(1);

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      } else if (event.key === 'ArrowRight') {
        setSlideDir(1);
        setActiveImageIndex((prev) => (prev + 1) % galleryImages.length);
      } else if (event.key === 'ArrowLeft') {
        setSlideDir(-1);
        setActiveImageIndex(
          (prev) => (prev - 1 + galleryImages.length) % galleryImages.length,
        );
      }
    };

    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [property, onClose, galleryImages.length]);

  const handleNext = () => {
    if (galleryImages.length <= 1) return;
    setSlideDir(1);
    setActiveImageIndex((prev) => (prev + 1) % galleryImages.length);
  };

  const handlePrev = () => {
    if (galleryImages.length <= 1) return;
    setSlideDir(-1);
    setActiveImageIndex(
      (prev) => (prev - 1 + galleryImages.length) % galleryImages.length,
    );
  };

  const currentImage = galleryImages[activeImageIndex];
  const CategoryIcon = property ? getCategoryIcon(property.category) : Home;

  return (
    <AnimatePresence>
      {property && currentImage && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-labelledby="property-detail-title"
          initial={{opacity: 0}}
          animate={{opacity: 1}}
          exit={{opacity: 0}}
          transition={{duration: 0.25}}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-3 backdrop-blur-md sm:p-5 md:p-8"
        >
          {/* Outer Luminous Gold-Bordered Modal Shell */}
          <motion.div
            initial={{opacity: 0, y: 24, scale: 0.96}}
            animate={{opacity: 1, y: 0, scale: 1}}
            exit={{opacity: 0, y: 16, scale: 0.96}}
            transition={{duration: 0.38, ease: [0.16, 1, 0.3, 1]}}
            onClick={(event) => event.stopPropagation()}
            className="relative max-h-[92vh] w-full max-w-[1120px] overflow-y-auto rounded-[22px] border border-[#DFBE7D]/80 bg-[#FAF8F4] text-[#111111] shadow-[0_0_42px_rgba(212,175,106,0.3),0_32px_90px_rgba(0,0,0,0.6)] lg:overflow-hidden"
          >
            {/* Glowing Dark + Gold Close Button */}
            <button
              type="button"
              onClick={onClose}
              aria-label="Close property preview"
              className="absolute top-4 right-4 z-30 inline-flex h-11 w-11 items-center justify-center rounded-full border border-[#DFBE7D]/80 bg-[#111111] text-white shadow-[0_0_18px_rgba(212,175,106,0.45)] transition-all duration-200 hover:scale-105 hover:bg-[#C6A66B] hover:text-[#111111]"
            >
              <X className="h-5 w-5 stroke-[1.75]" aria-hidden="true" />
            </button>

            <div className="grid grid-cols-1 lg:grid-cols-12">
              {/* Left Gallery Column with Arrows, Counter & 5-Thumb Strip */}
              <div className="relative flex aspect-[4/3] w-full flex-col justify-between overflow-hidden bg-[#141414] lg:col-span-7 lg:aspect-auto lg:min-h-[600px]">
                <AnimatePresence mode="wait" initial={false}>
                  <motion.div
                    key={currentImage.src}
                    initial={{
                      opacity: 0.3,
                      x: prefersReducedMotion ? 0 : slideDir * 30,
                      scale: prefersReducedMotion ? 1 : 1.03,
                    }}
                    animate={{opacity: 1, x: 0, scale: 1}}
                    exit={{
                      opacity: 0.25,
                      x: prefersReducedMotion ? 0 : slideDir * -30,
                    }}
                    transition={{duration: 0.42, ease: [0.16, 1, 0.3, 1]}}
                    className="absolute inset-0"
                  >
                    <SafeImage
                      src={currentImage.src}
                      alt={currentImage.alt}
                      className="h-full w-full object-cover"
                    />
                  </motion.div>
                </AnimatePresence>

                {/* Subtle Bottom Scrim for Thumbnails */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 bottom-0 h-36 bg-gradient-to-t from-black/80 via-black/35 to-transparent"
                />

                {/* Top-Left Category Pill Badge */}
                <div className="relative z-10 p-5">
                  <span className="inline-flex items-center gap-2 rounded-full border border-[#DFBE7D]/35 bg-[#151513]/82 px-4 py-2 text-xs font-medium tracking-[0.04em] text-white backdrop-blur-md">
                    <CategoryIcon
                      className="h-3.5 w-3.5 text-[#DFBE7D]"
                      aria-hidden="true"
                    />
                    <span>{getBadgeLabel(property.category)}</span>
                  </span>
                </div>

                {/* Centered Prev / Next Gallery Arrows */}
                <button
                  type="button"
                  onClick={handlePrev}
                  aria-label="Previous gallery image"
                  className="absolute top-1/2 left-4 z-20 inline-flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-[#DFBE7D]/60 bg-[#111111]/72 text-white backdrop-blur-sm transition-all duration-200 hover:scale-105 hover:bg-[#C6A66B] hover:text-[#111111]"
                >
                  <ArrowLeft className="h-4 w-4 stroke-[1.75]" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={handleNext}
                  aria-label="Next gallery image"
                  className="absolute top-1/2 right-4 z-20 inline-flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-[#DFBE7D]/60 bg-[#111111]/72 text-white backdrop-blur-sm transition-all duration-200 hover:scale-105 hover:bg-[#C6A66B] hover:text-[#111111]"
                >
                  <ArrowRight className="h-4 w-4 stroke-[1.75]" aria-hidden="true" />
                </button>

                {/* Bottom Counter Pill + 5 Thumbnail Filmstrip */}
                <div className="relative z-10 p-4 sm:p-5">
                  <div className="mb-3 inline-flex items-center gap-2 rounded-lg border border-white/15 bg-[#151513]/82 px-3 py-1.5 text-xs font-medium text-white tabular-nums backdrop-blur-md">
                    <ImageIcon className="h-3.5 w-3.5 text-[#DFBE7D]" aria-hidden="true" />
                    <span>
                      {activeImageIndex + 1} / {galleryImages.length}
                    </span>
                  </div>

                  <div className="grid grid-cols-5 gap-2.5 sm:gap-3">
                    {galleryImages.map((img, idx) => {
                      const isActive = idx === activeImageIndex;
                      return (
                        <button
                          key={img.src}
                          type="button"
                          onClick={() => {
                            setSlideDir(idx >= activeImageIndex ? 1 : -1);
                            setActiveImageIndex(idx);
                          }}
                          aria-label={`View gallery photo ${idx + 1}`}
                          className={`group relative aspect-[16/10] w-full overflow-hidden rounded-[10px] transition-all duration-200 ${
                            isActive
                              ? 'ring-2 ring-[#DFBE7D] shadow-[0_0_16px_rgba(223,190,125,0.6)] opacity-100'
                              : 'border border-white/25 opacity-72 hover:opacity-100'
                          }`}
                        >
                          <SafeImage
                            src={img.src}
                            alt={img.alt}
                            className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                          />
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>

              {/* Right Warm Ivory Editorial Details Column */}
              <div className="flex flex-col justify-between bg-gradient-to-b from-[#FFFFFF] via-[#FAF8F4] to-[#F5EFE2] p-6 sm:p-8 lg:col-span-5 lg:p-10">
                <div>
                  {/* Category Kicker + Gold Fade Rule */}
                  <div className="flex items-center gap-3 pr-10">
                    <span className="text-[11px] font-semibold tracking-[0.18em] text-[#A88854] uppercase">
                      {property.category}
                    </span>
                    <span
                      aria-hidden="true"
                      className="h-[1px] w-16 bg-gradient-to-r from-[#C6A66B] to-transparent"
                    />
                  </div>

                  {/* Display Serif Title */}
                  <h3
                    id="property-detail-title"
                    className="font-display mt-3.5 pr-6 text-[clamp(2rem,3vw,2.6rem)] leading-[1.1] font-normal tracking-[-0.01em] text-[#111111]"
                  >
                    {property.title}
                  </h3>

                  {/* Location */}
                  <p className="mt-3.5 flex items-center gap-2 text-[14.5px] font-medium text-[#222222]">
                    <MapPin
                      className="h-4 w-4 shrink-0 fill-[#3B2E1A] text-[#3B2E1A]"
                      aria-hidden="true"
                    />
                    <span>{property.location}</span>
                  </p>

                  {/* Overview Copy */}
                  <p className="mt-5 text-[14px] leading-[1.7] text-[#444444]">
                    {property.overview}
                  </p>

                  {/* Concept Highlights 2x2 Grid */}
                  <div className="mt-7 border-t border-[#111111]/10 pt-6">
                    <p className="text-[11px] font-semibold tracking-[0.18em] text-[#A88854] uppercase">
                      Concept Highlights
                    </p>

                    <div className="mt-4 grid grid-cols-1 gap-x-5 gap-y-4 sm:grid-cols-2">
                      {property.highlights.slice(0, 4).map((item, idx) => {
                        const Icon = getHighlightIcon(idx, property.category);
                        return (
                          <div key={item} className="flex items-start gap-3">
                            <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#DFBE7D]/45 bg-[#EFE6D4]/80 text-[#1F1B14]">
                              <Icon className="h-[18px] w-[18px] stroke-[1.5]" aria-hidden="true" />
                            </span>
                            <span className="pt-0.5 text-[12.5px] leading-[1.45] text-[#2F2F2F]">
                              {item}
                            </span>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                </div>

                {/* Bottom Champagne Gold Price / Call / WhatsApp Strip */}
                <div className="mt-8 space-y-2.5">
                  <div className="flex flex-col items-center justify-between gap-3 rounded-[16px] border border-[#DFBE7D]/70 bg-gradient-to-r from-[#E6CA93] via-[#EFE0C1] to-[#F7F1E4] px-4 py-3 shadow-[inset_0_1px_0_rgba(255,255,255,0.7)] sm:flex-row sm:px-5">
                    <span className="whitespace-nowrap text-[11px] font-semibold tracking-[0.12em] text-[#1C1812] uppercase">
                      Price on Request
                    </span>

                    <span
                      aria-hidden="true"
                      className="hidden h-5 w-[1px] bg-[#1C1812]/18 sm:block"
                    />

                    <div className="flex w-full items-center gap-2 sm:w-auto">
                      <a
                        href={BUSINESS_INFO.phoneHref}
                        className="inline-flex min-h-[40px] flex-1 items-center justify-center gap-1.5 whitespace-nowrap rounded-full bg-[#111111] px-4 py-2 text-xs font-medium text-white transition-colors hover:bg-[#2A2A2A] sm:flex-initial sm:px-5"
                      >
                        <Phone className="h-3.5 w-3.5 text-[#DFBE7D]" aria-hidden="true" />
                        <span>Call Now</span>
                      </a>

                      <a
                        href={BUSINESS_INFO.whatsappHref}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-[40px] flex-1 items-center justify-center gap-1.5 whitespace-nowrap rounded-full border border-[#111111]/35 bg-white/45 px-4 py-2 text-xs font-medium text-[#111111] transition-colors hover:border-[#111111] hover:bg-white sm:flex-initial sm:px-5"
                      >
                        <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>WhatsApp</span>
                      </a>
                    </div>
                  </div>

                  <div className="flex items-center justify-between gap-2 px-1">
                    <p className="text-[11px] text-[#6A6A6A]">
                      Demo preview — no live availability implied.
                    </p>
                    <button
                      type="button"
                      onClick={() => onInquire(property)}
                      className="inline-flex shrink-0 items-center gap-1 text-[11px] font-medium text-[#A88854] transition-colors hover:text-[#111111]"
                    >
                      <span>Ask Advisory</span>
                      <ArrowRight className="h-3 w-3" aria-hidden="true" />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

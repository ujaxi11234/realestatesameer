import {useEffect, useState} from 'react';
import {AnimatePresence, motion} from 'framer-motion';
import {ChevronLeft, ChevronRight, Pause, Play, X} from 'lucide-react';
import {IMAGES} from '../data/siteData';
import {SafeImage} from './SafeImage';

interface ShowcaseReelModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const SLIDES = [
  {
    src: IMAGES.heroLightVilla,
    caption: 'Modern Glass & Steel Villa Architecture',
    detail: 'DHA Phase 8 · Demonstration Showcase',
  },
  {
    src: IMAGES.houseGrand,
    caption: 'Contemporary Travertine Residence',
    detail: 'Luxury Houses · Sample Preview',
  },
  {
    src: IMAGES.aboutInterior,
    caption: 'Double-Height Architectural Living Salon',
    detail: 'Interior Design Inspiration · Sample Preview',
  },
  {
    src: IMAGES.residentialPlot,
    caption: 'Wide Boulevard Residential Plots',
    detail: 'Residential Plots · Sample Preview',
  },
  {
    src: IMAGES.commercialTower,
    caption: 'Boutique Commercial Plaza & Offices',
    detail: 'Commercial Properties · Sample Preview',
  },
];

export function ShowcaseReelModal({isOpen, onClose}: ShowcaseReelModalProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);

  useEffect(() => {
    if (!isOpen) {
      return;
    }

    setCurrentIndex(0);
    setIsPlaying(true);

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      } else if (event.key === 'ArrowRight') {
        setCurrentIndex((prev) => (prev + 1) % SLIDES.length);
      } else if (event.key === 'ArrowLeft') {
        setCurrentIndex((prev) => (prev - 1 + SLIDES.length) % SLIDES.length);
      }
    };

    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  useEffect(() => {
    if (!isOpen || !isPlaying) {
      return;
    }
    const timer = window.setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % SLIDES.length);
    }, 3800);
    return () => window.clearInterval(timer);
  }, [isOpen, isPlaying]);

  const activeSlide = SLIDES[currentIndex];

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label="Azam Real Estate Architectural Showcase Reel"
          initial={{opacity: 0}}
          animate={{opacity: 1}}
          exit={{opacity: 0}}
          transition={{duration: 0.25}}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#0d0d0d]/90 p-4 backdrop-blur-md md:p-8"
        >
          <motion.div
            initial={{opacity: 0, scale: 0.96, y: 16}}
            animate={{opacity: 1, scale: 1, y: 0}}
            exit={{opacity: 0, scale: 0.96, y: 12}}
            transition={{duration: 0.35, ease: [0.16, 1, 0.3, 1]}}
            onClick={(event) => event.stopPropagation()}
            className="relative w-full max-w-5xl overflow-hidden rounded-2xl bg-[#111111] shadow-2xl"
          >
            <div className="relative aspect-[16/9] w-full overflow-hidden bg-black">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeSlide.src}
                  initial={{opacity: 0, scale: 1.04}}
                  animate={{opacity: 1, scale: 1}}
                  exit={{opacity: 0}}
                  transition={{duration: 0.65, ease: [0.16, 1, 0.3, 1]}}
                  className="absolute inset-0"
                >
                  <SafeImage
                    src={activeSlide.src}
                    alt={activeSlide.caption}
                    className="h-full w-full object-cover"
                  />
                </motion.div>
              </AnimatePresence>

              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/35"
              />

              <button
                type="button"
                onClick={onClose}
                aria-label="Close showcase preview"
                className="absolute top-4 right-4 inline-flex h-10 w-10 items-center justify-center rounded-full bg-black/55 text-white backdrop-blur-sm transition-colors hover:bg-[#A88854]"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>

              <button
                type="button"
                onClick={() =>
                  setCurrentIndex((prev) => (prev - 1 + SLIDES.length) % SLIDES.length)
                }
                aria-label="Previous slide"
                className="absolute top-1/2 left-4 inline-flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-black/45 text-white backdrop-blur-sm transition-colors hover:bg-white hover:text-[#111111]"
              >
                <ChevronLeft className="h-5 w-5" aria-hidden="true" />
              </button>

              <button
                type="button"
                onClick={() => setCurrentIndex((prev) => (prev + 1) % SLIDES.length)}
                aria-label="Next slide"
                className="absolute top-1/2 right-4 inline-flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-black/45 text-white backdrop-blur-sm transition-colors hover:bg-white hover:text-[#111111]"
              >
                <ChevronRight className="h-5 w-5" aria-hidden="true" />
              </button>

              <div className="absolute right-0 bottom-0 left-0 flex flex-col justify-between gap-4 p-6 sm:flex-row sm:items-end md:p-8">
                <div>
                  <p className="text-xs font-medium tracking-[0.16em] text-[#C6A66B] uppercase">
                    {activeSlide.detail}
                  </p>
                  <p className="font-display mt-1.5 text-2xl font-normal text-white md:text-3xl">
                    {activeSlide.caption}
                  </p>
                </div>

                <div className="flex items-center gap-4">
                  <div className="flex items-center gap-2">
                    {SLIDES.map((slide, idx) => (
                      <button
                        key={slide.src}
                        type="button"
                        onClick={() => setCurrentIndex(idx)}
                        aria-label={`View slide ${idx + 1}`}
                        className={`h-1.5 rounded-full transition-all duration-300 ${
                          idx === currentIndex
                            ? 'w-7 bg-[#C6A66B]'
                            : 'w-2 bg-white/40 hover:bg-white/75'
                        }`}
                      />
                    ))}
                  </div>

                  <button
                    type="button"
                    onClick={() => setIsPlaying((prev) => !prev)}
                    aria-label={isPlaying ? 'Pause showcase' : 'Play showcase'}
                    className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/25 bg-black/40 text-white backdrop-blur-sm transition-colors hover:border-[#C6A66B] hover:text-[#C6A66B]"
                  >
                    {isPlaying ? (
                      <Pause className="h-4 w-4" aria-hidden="true" />
                    ) : (
                      <Play className="h-4 w-4 translate-x-[1px]" aria-hidden="true" />
                    )}
                  </button>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

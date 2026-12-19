import {useEffect, useRef, type ReactNode} from 'react';
import {AnimatePresence, motion, useReducedMotion} from 'framer-motion';
import {Check, ChevronDown} from 'lucide-react';

export interface DropdownOption<T extends string = string> {
  label: string;
  value: T;
  icon: ReactNode;
}

interface LuxurySearchDropdownProps<T extends string = string> {
  id: string;
  label: string;
  displayValue: string;
  value: T;
  options: DropdownOption<T>[];
  icon: ReactNode;
  isOpen: boolean;
  onToggle: () => void;
  onClose: () => void;
  onChange: (value: T) => void;
  align?: 'left' | 'right';
}

/* Custom Dual-Tone Black & Metallic Antique Gold Icons Matching Reference */
export function GoldPinIcon({className = 'h-6 w-6'}: {className?: string}) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      <defs>
        <linearGradient id="goldPinGrad" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#F0D79A" />
          <stop offset="55%" stopColor="#C89E4C" />
          <stop offset="100%" stopColor="#8C6423" />
        </linearGradient>
      </defs>
      <path
        d="M12 2.5C7.86 2.5 4.5 5.86 4.5 10C4.5 15.6 12 21.8 12 21.8C12 21.8 19.5 15.6 19.5 10C19.5 5.86 16.14 2.5 12 2.5Z"
        fill="#161513"
      />
      <path
        d="M12 2.5C16.14 2.5 19.5 5.86 19.5 10C19.5 15.6 12 21.8 12 21.8V2.5Z"
        fill="url(#goldPinGrad)"
      />
      <circle cx="12" cy="9.8" r="3" fill="#FAF8F4" />
    </svg>
  );
}

export function GoldHouseIcon({
  className = 'h-6 w-6',
  allGold = false,
}: {
  className?: string;
  allGold?: boolean;
}) {
  return (
    <svg viewBox="0 0 28 28" fill="none" className={className} aria-hidden="true">
      <defs>
        <linearGradient id="goldHouseGrad" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#F4DC9F" />
          <stop offset="50%" stopColor="#C89E4C" />
          <stop offset="100%" stopColor="#8E6726" />
        </linearGradient>
      </defs>
      <path
        d="M3.5 13L14 4.5L24.5 13"
        stroke={allGold ? 'url(#goldHouseGrad)' : '#171512'}
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M14 4.5L24.5 13"
        stroke="url(#goldHouseGrad)"
        strokeWidth="2.2"
        strokeLinecap="round"
      />
      <path
        d="M6.5 11.8V22.5C6.5 23.05 6.95 23.5 7.5 23.5H11.5V17.5C11.5 16.95 11.95 16.5 12.5 16.5H15.5C16.05 16.5 16.5 16.95 16.5 17.5V23.5H20.5C21.05 23.5 21.5 23.05 21.5 22.5V11.8L14 5.8L6.5 11.8Z"
        fill={allGold ? 'url(#goldHouseGrad)' : '#171512'}
      />
      {!allGold && (
        <path
          d="M14 5.8L6.5 11.8V22.5C6.5 23.05 6.95 23.5 7.5 23.5H11.5V17.5C11.5 16.95 11.95 16.5 12.5 16.5H14V5.8Z"
          fill="url(#goldHouseGrad)"
        />
      )}
    </svg>
  );
}

export function GoldLayersIcon({className = 'h-6 w-6'}: {className?: string}) {
  return (
    <svg viewBox="0 0 28 28" fill="none" className={className} aria-hidden="true">
      <defs>
        <linearGradient id="goldLayersGrad" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#F2DA9C" />
          <stop offset="55%" stopColor="#C9A04F" />
          <stop offset="100%" stopColor="#8F6927" />
        </linearGradient>
      </defs>
      <path
        d="M14 4.5L23.5 9.5L14 14.5L4.5 9.5L14 4.5Z"
        stroke="url(#goldLayersGrad)"
        strokeWidth="2.1"
        strokeLinejoin="round"
        fill="url(#goldLayersGrad)"
        fillOpacity="0.18"
      />
      <path
        d="M4.5 14.3L14 19.3L23.5 14.3"
        stroke="#1B1915"
        strokeWidth="2.1"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M4.5 19L14 24L23.5 19"
        stroke="#1B1915"
        strokeWidth="2.1"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function GoldWalletIcon({className = 'h-6 w-6'}: {className?: string}) {
  return (
    <svg viewBox="0 0 28 28" fill="none" className={className} aria-hidden="true">
      <defs>
        <linearGradient id="goldWalletGrad" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#F0D79A" />
          <stop offset="100%" stopColor="#A67C35" />
        </linearGradient>
      </defs>
      <path
        d="M6 8.5V6.5C6 5.67 6.67 5 7.5 5H20.5C21.33 5 22 5.67 22 6.5V8.5"
        stroke="url(#goldWalletGrad)"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <rect
        x="4"
        y="8.5"
        width="20"
        height="14.5"
        rx="3"
        fill="#FAF6EC"
        stroke="#171512"
        strokeWidth="2.1"
      />
      <path
        d="M17.5 13.5H24V18H17.5C16.26 18 15.25 16.99 15.25 15.75C15.25 14.51 16.26 13.5 17.5 13.5Z"
        fill="#171512"
      />
      <circle cx="18.2" cy="15.75" r="1.25" fill="url(#goldWalletGrad)" />
    </svg>
  );
}

export function GoldKeyIcon({className = 'h-5 w-5'}: {className?: string}) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      <defs>
        <linearGradient id="goldKeyGrad" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#F0D79A" />
          <stop offset="55%" stopColor="#B88E3F" />
          <stop offset="100%" stopColor="#2A2419" />
        </linearGradient>
      </defs>
      <circle cx="15.5" cy="8.5" r="4.5" fill="url(#goldKeyGrad)" />
      <circle cx="16.2" cy="7.8" r="1.4" fill="#FAF8F4" />
      <path
        d="M12.2 11.8L4 20M6.8 17.2L9.2 19.6M9.2 14.8L11.4 17"
        stroke="#2B251B"
        strokeWidth="2.2"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function GoldTrendIcon({className = 'h-5 w-5'}: {className?: string}) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      <defs>
        <linearGradient id="goldTrendGrad" x1="0" y1="1" x2="1" y2="0">
          <stop offset="0%" stopColor="#3B311E" />
          <stop offset="50%" stopColor="#C49B4B" />
          <stop offset="100%" stopColor="#F0D79A" />
        </linearGradient>
      </defs>
      <rect x="4" y="14" width="3.2" height="6" rx="1" fill="#8C6828" />
      <rect x="9.5" y="10.5" width="3.2" height="9.5" rx="1" fill="#B58A3C" />
      <rect x="15" y="7" width="3.2" height="13" rx="1" fill="url(#goldTrendGrad)" />
      <path
        d="M4 11.5L9.5 7.5L13.5 9.5L19.5 4M19.5 4H15.8M19.5 4V7.5"
        stroke="url(#goldTrendGrad)"
        strokeWidth="1.9"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function LuxurySearchDropdown<T extends string = string>({
  id,
  label,
  displayValue,
  value,
  options,
  icon,
  isOpen,
  onToggle,
  onClose,
  onChange,
  align = 'left',
}: LuxurySearchDropdownProps<T>) {
  const containerRef = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    if (!isOpen) return;

    const handleClickOutside = (event: MouseEvent) => {
      if (
        containerRef.current &&
        !containerRef.current.contains(event.target as Node)
      ) {
        onClose();
      }
    };
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  return (
    <div ref={containerRef} className="relative">
      <button
        id={id}
        type="button"
        onClick={onToggle}
        aria-haspopup="listbox"
        aria-expanded={isOpen}
        className="group flex w-full cursor-pointer items-center gap-2.5 px-2 py-2.5 text-left sm:gap-3.5 sm:px-3 sm:py-3 lg:px-4 lg:py-2"
      >
        <span
          className={`inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full transition-all duration-300 sm:h-11 sm:w-11 ${
            isOpen
              ? 'scale-105 bg-[#F4ECE0] shadow-[0_0_20px_rgba(200,158,76,0.38)]'
              : 'bg-[#F5F2EC] group-hover:bg-[#EFE8DA]'
          }`}
        >
          {icon}
        </span>

        <span className="flex min-w-0 flex-1 flex-col">
          <span className="text-[10px] font-normal tracking-[0.01em] text-[#6B6B6B] sm:text-[11px]">
            {label}
          </span>
          <span className="mt-0.5 flex items-center justify-between gap-2">
            <span className="font-display truncate text-[14.5px] leading-tight font-medium text-[#111111] sm:text-[16.5px]">
              {displayValue}
            </span>
            <ChevronDown
              className={`h-3.5 w-3.5 shrink-0 text-[#555555] transition-transform duration-300 ${
                isOpen ? 'rotate-180 text-[#A88854]' : ''
              }`}
              aria-hidden="true"
            />
          </span>
        </span>
      </button>

      {/* Swirling Golden Mist & Frosted Luxury Dropdown Popup */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            role="listbox"
            aria-label={label}
            initial={{
              opacity: 0,
              y: prefersReducedMotion ? 0 : -12,
              scale: prefersReducedMotion ? 1 : 0.94,
              rotateX: prefersReducedMotion ? 0 : -12,
            }}
            animate={{
              opacity: 1,
              y: 0,
              scale: 1,
              rotateX: 0,
            }}
            exit={{
              opacity: 0,
              y: prefersReducedMotion ? 0 : -8,
              scale: prefersReducedMotion ? 1 : 0.95,
            }}
            transition={{duration: 0.36, ease: [0.16, 1, 0.3, 1]}}
            style={{transformOrigin: 'top center'}}
            className={`absolute top-[calc(100%+8px)] z-50 w-full max-w-[300px] sm:w-[300px] ${
              align === 'right'
                ? 'right-0 left-auto'
                : 'left-0 right-auto'
            }`}
          >
            {/* Swirling Golden Orbital Smoke Aura ("Ghom Kar Dhowy Wali Animation") */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -inset-7 -z-10 overflow-visible"
            >
              {/* Soft drifting golden smoke plumes */}
              <div className="animate-gold-smoke absolute inset-0 rounded-full bg-[radial-gradient(ellipse_at_25%_30%,rgba(232,193,108,0.42),transparent_62%),radial-gradient(ellipse_at_80%_75%,rgba(218,175,85,0.38),transparent_60%)] blur-xl" />

              {/* Rotating thin orbital golden light rings */}
              <svg
                viewBox="0 0 360 280"
                fill="none"
                className="animate-gold-orbit absolute -inset-3 h-[calc(100%+24px)] w-[calc(100%+24px)]"
              >
                <defs>
                  <linearGradient id="orbitGold1" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="rgba(255,235,175,0)" />
                    <stop offset="35%" stopColor="rgba(245,204,116,0.95)" />
                    <stop offset="65%" stopColor="rgba(212,162,72,0.5)" />
                    <stop offset="100%" stopColor="rgba(255,235,175,0)" />
                  </linearGradient>
                </defs>
                <ellipse
                  cx="180"
                  cy="140"
                  rx="168"
                  ry="88"
                  transform="rotate(-14 180 140)"
                  stroke="url(#orbitGold1)"
                  strokeWidth="1.8"
                  style={{filter: 'drop-shadow(0 0 8px rgba(240,196,105,0.85))'}}
                />
              </svg>

              <svg
                viewBox="0 0 360 280"
                fill="none"
                className="animate-gold-orbit-reverse absolute -inset-2 h-[calc(100%+16px)] w-[calc(100%+16px)]"
              >
                <ellipse
                  cx="180"
                  cy="140"
                  rx="154"
                  ry="74"
                  transform="rotate(16 180 140)"
                  stroke="url(#orbitGold1)"
                  strokeWidth="1.2"
                  strokeOpacity="0.8"
                  style={{filter: 'drop-shadow(0 0 6px rgba(240,196,105,0.65))'}}
                />
              </svg>
            </div>

            {/* Frosted Warm Ivory Menu Card */}
            <div className="relative overflow-hidden rounded-[22px] border border-[#E5C682]/65 bg-[#FCFBF8]/95 p-2.5 shadow-[0_22px_55px_rgba(17,17,17,0.18),0_0_28px_rgba(220,178,94,0.28)] backdrop-blur-xl">
              {/* Top subtle shimmer accent line */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-8 top-0 h-[1.5px] bg-gradient-to-r from-transparent via-[#F0D38E] to-transparent"
              />

              <div className="space-y-1.5">
                {options.map((option, idx) => {
                  const isSelected = option.value === value;
                  return (
                    <motion.button
                      key={option.value}
                      type="button"
                      role="option"
                      aria-selected={isSelected}
                      initial={{
                        opacity: 0,
                        x: prefersReducedMotion ? 0 : -10,
                      }}
                      animate={{opacity: 1, x: 0}}
                      transition={{
                        delay: idx * 0.04,
                        duration: 0.28,
                        ease: [0.16, 1, 0.3, 1],
                      }}
                      onClick={() => {
                        onChange(option.value);
                        onClose();
                      }}
                      className={`group flex w-full items-center justify-between gap-3 rounded-[14px] px-3.5 py-3 text-left transition-all duration-250 ${
                        isSelected
                          ? 'border border-[#E5C375]/75 bg-gradient-to-r from-[#171510] via-[#262014] to-[#14120E] text-white shadow-[0_0_22px_rgba(220,178,94,0.42)]'
                          : 'text-[#1C1A16] hover:bg-[#F3ECE0]/85 hover:text-[#111111]'
                      }`}
                    >
                      <span className="flex items-center gap-3">
                        <span
                          className={`inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg transition-transform duration-200 group-hover:scale-110 ${
                            isSelected ? 'text-[#F0D48C]' : ''
                          }`}
                        >
                          {option.icon}
                        </span>
                        <span className="text-[14px] font-medium tracking-[0.01em]">
                          {option.label}
                        </span>
                      </span>

                      {isSelected && (
                        <motion.span
                          initial={{scale: 0}}
                          animate={{scale: 1}}
                          transition={{type: 'spring', stiffness: 420, damping: 22}}
                          className="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-[#F0D590] to-[#B6893B] text-[#111111] shadow-[0_0_12px_rgba(240,213,144,0.75)]"
                        >
                          <Check className="h-3.5 w-3.5 stroke-[2.8]" aria-hidden="true" />
                        </motion.span>
                      )}
                    </motion.button>
                  );
                })}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

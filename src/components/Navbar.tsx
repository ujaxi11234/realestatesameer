import {useEffect, useState} from 'react';
import {AnimatePresence, motion} from 'framer-motion';
import {ArrowRight, Menu, Phone, X} from 'lucide-react';
import {BUSINESS_INFO, NAV_LINKS} from '../data/siteData';

function BrandMark({className = 'h-9 w-11'}: {className?: string}) {
  return (
    <svg
      viewBox="0 0 64 46"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      {/* Left charcoal roofline & outer wall */}
      <path
        d="M5 24L25 8L37 18"
        stroke="#111111"
        strokeWidth="2.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M5 24V42H18V29"
        stroke="#111111"
        strokeWidth="2.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M12 18V42"
        stroke="#111111"
        strokeWidth="2.2"
        strokeLinecap="round"
      />
      {/* Right antique gold layered roofline */}
      <path
        d="M27 12L37 4L59 22V42H46V27"
        stroke="#A88854"
        strokeWidth="2.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M23 24L37 12L52 24V42"
        stroke="#A88854"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* Central arched doorway */}
      <path
        d="M27 42V30C27 26.6863 29.6863 24 33 24C36.3137 24 39 26.6863 39 30V42"
        stroke="#111111"
        strokeWidth="2.3"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* Inner door vertical accent */}
      <path
        d="M33 31V42"
        stroke="#A88854"
        strokeWidth="2.1"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState<string>('#home');

  useEffect(() => {
    const onScroll = () => {
      setIsScrolled(window.scrollY > 36);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, {passive: true});
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const sections = NAV_LINKS.map((link) =>
      document.querySelector<HTMLElement>(link.href),
    ).filter((el): el is HTMLElement => el !== null);

    if (sections.length === 0) {
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target.id) {
          setActiveSection(`#${visible[0].target.id}`);
        }
      },
      {rootMargin: '-35% 0px -50% 0px', threshold: [0.1, 0.25, 0.5]},
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!mobileMenuOpen) {
      return;
    }
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMobileMenuOpen(false);
      }
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [mobileMenuOpen]);

  const handleNavClick = (href: string) => {
    setMobileMenuOpen(false);
    setActiveSection(href);
  };

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
          isScrolled
            ? 'border-b border-[#111111]/8 bg-white/95 py-2.5 shadow-[0_6px_30px_rgba(0,0,0,0.05)] backdrop-blur-md sm:py-3'
            : 'bg-gradient-to-b from-[#F5F4F1]/92 via-[#F5F4F1]/60 to-transparent py-3 sm:py-5'
        }`}
      >
        <div className="mx-auto flex max-w-[1380px] items-center justify-between gap-4 px-4 sm:gap-6 sm:px-5 md:px-10">
          {/* Brand Emblem + Stacked Wordmark */}
          <a
            href="#home"
            onClick={() => handleNavClick('#home')}
            className="group flex shrink-0 items-center gap-2 whitespace-nowrap sm:gap-3"
          >
            <BrandMark className="h-7 w-9 transition-transform duration-300 group-hover:scale-[1.03] sm:h-9 sm:w-12" />
            <span className="flex flex-col leading-none">
              <span className="font-display text-[1.15rem] font-semibold tracking-[0.06em] text-[#111111] sm:text-[1.45rem]">
                AZAM
              </span>
              <span className="font-display mt-0.5 text-[0.58rem] font-semibold tracking-[0.14em] text-[#222222] sm:text-[0.72rem]">
                REAL ESTATE
              </span>
            </span>
          </a>

          {/* Center Navigation Links */}
          <nav
            aria-label="Primary Navigation"
            className="hidden items-center gap-7 lg:flex xl:gap-9"
          >
            {NAV_LINKS.map((link) => {
              const isActive = activeSection === link.href;
              return (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => handleNavClick(link.href)}
                  className={`group relative shrink-0 whitespace-nowrap py-1.5 text-[14px] font-medium transition-colors ${
                    isActive
                      ? 'text-[#111111]'
                      : 'text-[#2C2C2C]/85 hover:text-[#111111]'
                  }`}
                >
                  {link.label}
                  <span
                    aria-hidden="true"
                    className={`absolute right-0 bottom-0 left-0 h-[1.5px] origin-left bg-[#111111] transition-transform duration-300 ease-out ${
                      isActive
                        ? 'scale-x-100'
                        : 'scale-x-0 group-hover:scale-x-100'
                    }`}
                  />
                </a>
              );
            })}
          </nav>

          {/* Right Pill Actions */}
          <div className="flex shrink-0 items-center gap-3">
            <a
              href={BUSINESS_INFO.phoneHref}
              className="hidden shrink-0 items-center gap-2 whitespace-nowrap rounded-full border border-white/80 bg-white/92 px-5 py-2.5 text-[13px] font-medium text-[#111111] tabular-nums shadow-[0_6px_22px_rgba(0,0,0,0.06)] transition-all duration-200 hover:bg-white hover:shadow-[0_8px_28px_rgba(0,0,0,0.1)] xl:inline-flex"
            >
              <Phone
                className="h-3.5 w-3.5 stroke-[2] text-[#A88854]"
                aria-hidden="true"
              />
              <span>{BUSINESS_INFO.phoneDisplaySpaced}</span>
            </a>

            <a
              href={BUSINESS_INFO.phoneHref}
              className="group hidden shrink-0 items-center gap-2 whitespace-nowrap rounded-full bg-[#111111] px-6 py-2.5 text-[13px] font-medium text-white shadow-[0_8px_24px_rgba(0,0,0,0.12)] transition-all duration-200 hover:bg-[#242424] lg:inline-flex"
            >
              <span>Call Now</span>
              <ArrowRight
                className="h-3.5 w-3.5 stroke-[2] transition-transform duration-200 group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </a>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((open) => !open)}
              aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileMenuOpen}
              aria-controls="mobile-navigation-drawer"
              className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#111111]/15 bg-white/90 text-[#111111] transition-colors hover:border-[#A88854] hover:text-[#A88854] sm:h-11 sm:w-11 lg:hidden"
            >
              {mobileMenuOpen ? (
                <X className="h-4 w-4 stroke-[1.8] sm:h-5 sm:w-5" aria-hidden="true" />
              ) : (
                <Menu className="h-4 w-4 stroke-[1.8] sm:h-5 sm:w-5" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            id="mobile-navigation-drawer"
            role="dialog"
            aria-modal="true"
            aria-label="Mobile Navigation"
            initial={{opacity: 0}}
            animate={{opacity: 1}}
            exit={{opacity: 0}}
            transition={{duration: 0.25}}
            className="fixed inset-0 z-40 bg-[#F8F7F4]/98 backdrop-blur-lg lg:hidden"
          >
            <motion.nav
              initial={{y: 24, opacity: 0}}
              animate={{y: 0, opacity: 1}}
              exit={{y: 16, opacity: 0}}
              transition={{duration: 0.35, ease: [0.16, 1, 0.3, 1]}}
              className="flex h-full flex-col justify-between px-6 pt-22 pb-8 sm:px-8 sm:pt-28 sm:pb-12"
            >
              <div className="flex flex-col divide-y divide-[#111111]/10 border-t border-b border-[#111111]/10">
                {NAV_LINKS.map((link, index) => (
                  <motion.a
                    key={link.href}
                    href={link.href}
                    onClick={() => handleNavClick(link.href)}
                    initial={{opacity: 0, x: -12}}
                    animate={{opacity: 1, x: 0}}
                    transition={{
                      delay: 0.04 + index * 0.03,
                      duration: 0.25,
                      ease: [0.16, 1, 0.3, 1],
                    }}
                    className={`font-display flex items-center justify-between py-3 text-2xl font-normal tracking-wide transition-colors sm:py-4 sm:text-3xl ${
                      activeSection === link.href
                        ? 'text-[#A88854]'
                        : 'text-[#111111] hover:text-[#A88854]'
                    }`}
                  >
                    <span>{link.label}</span>
                    <span className="font-sans text-[11px] tracking-[0.14em] text-[#111111]/40 tabular-nums sm:text-xs">
                      0{index + 1}
                    </span>
                  </motion.a>
                ))}
              </div>

              <div className="space-y-4">
                <p className="text-xs leading-relaxed text-[#111111]/65">
                  {BUSINESS_INFO.fullAddress}
                </p>
                <div className="flex flex-col gap-3 sm:flex-row">
                  <a
                    href={BUSINESS_INFO.phoneHref}
                    className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-full bg-[#111111] px-6 py-3 text-xs font-medium tracking-[0.08em] text-white transition-colors hover:bg-[#A88854]"
                  >
                    <Phone className="h-3.5 w-3.5" aria-hidden="true" />
                    Call {BUSINESS_INFO.phoneDisplaySpaced}
                  </a>
                  <a
                    href={BUSINESS_INFO.whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[46px] items-center justify-center rounded-full border border-[#111111]/25 px-6 py-3 text-xs font-medium tracking-[0.08em] text-[#111111] transition-colors hover:border-[#111111]"
                  >
                    WhatsApp Us
                  </a>
                </div>
              </div>
            </motion.nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

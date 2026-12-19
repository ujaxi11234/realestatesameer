import {useState} from 'react';
import {
  ArrowUp,
  ChevronRight,
  Facebook,
  Instagram,
  Linkedin,
  MapPin,
  Phone,
  Youtube,
} from 'lucide-react';
import {BUSINESS_INFO, IMAGES, NAV_LINKS} from '../data/siteData';
import {SafeImage} from './SafeImage';

function FooterLogoMark() {
  return (
    <svg
      viewBox="0 0 64 46"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="h-9 w-11 shrink-0 sm:h-11 sm:w-14"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="footerGoldMark" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#F5DC9B" />
          <stop offset="55%" stopColor="#C89E4C" />
          <stop offset="100%" stopColor="#8F6722" />
        </linearGradient>
      </defs>
      <path
        d="M5 25L27 7L49 25V42H10V25"
        stroke="url(#footerGoldMark)"
        strokeWidth="2.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M27 12L40 4L59 22V42H49"
        stroke="url(#footerGoldMark)"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <rect x="20" y="25" width="6" height="6" rx="1" fill="url(#footerGoldMark)" />
      <rect x="29" y="25" width="6" height="6" rx="1" fill="url(#footerGoldMark)" />
      <rect x="20" y="33" width="6" height="6" rx="1" fill="url(#footerGoldMark)" />
      <rect x="29" y="33" width="6" height="6" rx="1" fill="url(#footerGoldMark)" />
    </svg>
  );
}

const FOOTER_SERVICES = [
  'Buy Properties',
  'Sell Properties',
  'Rent Properties',
  'Commercial Real Estate',
];

const FOOTER_CATEGORIES = [
  'Luxury Houses',
  'Residential Plots',
  'Commercial Properties',
  'Investment Guidance',
];

export function Footer() {
  const [socialNotice, setSocialNotice] = useState<string | null>(null);

  const handleSocialPlaceholder = (platform: string) => {
    setSocialNotice(
      `${platform} profile placeholder — ready to connect to Azam Real Estate's official page.`,
    );
  };

  const scrollToTop = () => {
    window.scrollTo({top: 0, behavior: 'smooth'});
  };

  const socialItems = [
    {name: 'Facebook', icon: Facebook},
    {name: 'Instagram', icon: Instagram},
    {name: 'YouTube', icon: Youtube},
    {name: 'LinkedIn', icon: Linkedin},
  ];

  return (
    <footer className="relative overflow-hidden bg-[#110F0B] text-white">
      {/* Subtle Background Architectural Glow Texture + Right Villa Corner */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <SafeImage
          src={IMAGES.houseGrand}
          alt=""
          className="h-full w-full object-cover object-right-bottom opacity-22"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#0E0D0A] via-[#110F0B]/92 to-[#110F0B]/58" />
        <div className="absolute inset-0 bg-gradient-to-b from-[#110F0B] via-[#110F0B]/70 to-[#0B0A08]/90" />
      </div>

      <div className="relative z-10 mx-auto max-w-[1380px] px-4 pt-10 pb-8 sm:px-6 sm:pt-14 sm:pb-10 md:px-10 md:pt-16">
        <div className="grid grid-cols-2 gap-x-6 gap-y-8 border-b border-[#DFBE7D]/20 pb-10 sm:pb-12 lg:grid-cols-12 lg:gap-6">
          {/* Brand Column */}
          <div className="col-span-2 lg:col-span-3 lg:pr-4">
            <a href="#home" className="flex items-center gap-3 sm:gap-3.5">
              <FooterLogoMark />
              <span className="flex flex-col leading-none">
                <span className="font-display text-xl font-medium tracking-[0.12em] text-white sm:text-2xl">
                  AZAM
                </span>
                <span className="font-display mt-1 text-[10.5px] font-medium tracking-[0.18em] text-[#E6D6B4] sm:text-xs">
                  REAL ESTATE
                </span>
              </span>
            </a>

            <p className="mt-4 max-w-xs text-[13px] leading-relaxed text-white/75">
              {BUSINESS_INFO.tagline}
            </p>

            {/* Social Media Placeholders */}
            <div className="mt-6 flex items-center gap-2.5">
              {socialItems.map(({name, icon: Icon}) => (
                <button
                  key={name}
                  type="button"
                  onClick={() => handleSocialPlaceholder(name)}
                  aria-label={`${name} placeholder link`}
                  className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#DFBE7D]/45 text-white/80 transition-all hover:border-[#DFBE7D] hover:bg-[#DFBE7D] hover:text-[#111111]"
                >
                  <Icon className="h-4 w-4 stroke-[1.6]" aria-hidden="true" />
                </button>
              ))}
            </div>

            {socialNotice && (
              <p role="status" className="mt-3 max-w-xs text-[11px] text-[#DFBE7D]">
                {socialNotice}
              </p>
            )}
          </div>

          {/* Quick Links */}
          <div className="col-span-1 lg:col-span-2 lg:border-l lg:border-white/10 lg:pl-6">
            <p className="text-[13px] font-semibold tracking-[0.06em] text-[#E6C479]">
              Quick Links
            </p>
            <ul className="mt-4 space-y-2.5">
              {NAV_LINKS.slice(0, 5).map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="group flex items-center justify-between text-[13px] text-white/75 transition-colors hover:text-[#F0D28B]"
                  >
                    <span>{link.label}</span>
                    <ChevronRight
                      className="h-3.5 w-3.5 text-[#DFBE7D]/60 transition-transform group-hover:translate-x-0.5 group-hover:text-[#DFBE7D]"
                      aria-hidden="true"
                    />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Our Services */}
          <div className="col-span-1 lg:col-span-2 lg:border-l lg:border-white/10 lg:pl-6">
            <p className="text-[13px] font-semibold tracking-[0.06em] text-[#E6C479]">
              Our Services
            </p>
            <ul className="mt-4 space-y-2.5">
              {FOOTER_SERVICES.map((item) => (
                <li key={item}>
                  <a
                    href="#services"
                    className="group flex items-center gap-2 text-[13px] text-white/75 transition-colors hover:text-[#F0D28B]"
                  >
                    <ChevronRight
                      className="h-3.5 w-3.5 text-[#DFBE7D]/70 transition-transform group-hover:translate-x-0.5"
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Property Categories */}
          <div className="col-span-2 sm:col-span-1 lg:col-span-2 lg:border-l lg:border-white/10 lg:pl-6">
            <p className="text-[13px] font-semibold tracking-[0.06em] text-[#E6C479]">
              Property Categories
            </p>
            <ul className="mt-4 grid grid-cols-2 gap-x-4 gap-y-2.5 sm:block sm:space-y-2.5">
              {FOOTER_CATEGORIES.map((item) => (
                <li key={item}>
                  <a
                    href="#properties"
                    className="text-[13px] text-white/75 transition-colors hover:text-[#F0D28B]"
                  >
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info + Back to Top Pill */}
          <div className="col-span-2 flex flex-col justify-between gap-5 sm:col-span-1 sm:gap-6 lg:col-span-3 lg:border-l lg:border-white/10 lg:pl-6">
            <div>
              <p className="text-[13px] font-semibold tracking-[0.06em] text-[#E6C479]">
                Contact Information
              </p>
              <div className="mt-4 space-y-3 text-[13px] text-white/78">
                <p className="flex items-start gap-2.5 leading-relaxed">
                  <MapPin
                    className="mt-0.5 h-4 w-4 shrink-0 text-[#E6C479]"
                    aria-hidden="true"
                  />
                  <span>
                    14 Agora Commercial, Phase 8,
                    <br />
                    DHA Phase 8, Lahore
                  </span>
                </p>
                <a
                  href={BUSINESS_INFO.phoneHref}
                  className="flex items-center gap-2.5 tabular-nums transition-colors hover:text-[#F0D28B]"
                >
                  <Phone className="h-4 w-4 shrink-0 text-[#E6C479]" aria-hidden="true" />
                  <span>{BUSINESS_INFO.phoneDisplay}</span>
                </a>
              </div>
            </div>

            <div>
              <button
                type="button"
                onClick={scrollToTop}
                className="group inline-flex items-center gap-2 rounded-full border border-[#DFBE7D]/70 bg-[#1A1610]/80 px-5 py-2 text-xs font-medium text-white shadow-[0_0_20px_rgba(223,190,125,0.22)] transition-all hover:bg-[#DFBE7D] hover:text-[#111111]"
              >
                <span>Back to Top</span>
                <ArrowUp
                  className="h-3.5 w-3.5 transition-transform group-hover:-translate-y-0.5"
                  aria-hidden="true"
                />
              </button>
            </div>
          </div>
        </div>

        {/* Bottom Copyright Row */}
        <div className="flex flex-col items-start justify-between gap-3 pt-6 text-xs text-white/58 sm:flex-row sm:items-center">
          <p>© 2026 Azam Real Estate. All Rights Reserved.</p>
          <p>Client demonstration showcase — DHA Phase 8, Lahore.</p>
        </div>
      </div>
    </footer>
  );
}

import {useCallback, useState} from 'react';
import {MotionConfig} from 'framer-motion';
import {Navbar} from './components/Navbar';
import {HeroSection, type HeroSearchCriteria} from './components/HeroSection';
import {TrustSection} from './components/TrustSection';
import {FeaturedProperties} from './components/FeaturedProperties';
import {AboutSection} from './components/AboutSection';
import {ServicesSection} from './components/ServicesSection';
import {WhyChooseUsSection} from './components/WhyChooseUsSection';
import {ReviewsSection} from './components/ReviewsSection';
import {ContactSection} from './components/ContactSection';
import {Footer} from './components/Footer';
import {
  SEARCH_BUDGET_OPTIONS,
  SEARCH_BUY_RENT_OPTIONS,
  SEARCH_LOCATIONS,
  type PropertyCategory,
} from './data/siteData';

export default function App() {
  const [inquiryPrefill, setInquiryPrefill] = useState<{
    interest?: string;
    message?: string;
  }>({});
  const [selectedCategory, setSelectedCategory] = useState<PropertyCategory>('All');
  const [searchSummary, setSearchSummary] = useState<string | null>(null);

  const handleSelectPropertyInquiry = useCallback(
    (interest: string, message: string) => {
      setInquiryPrefill({interest, message});
      const contactEl = document.getElementById('contact');
      if (contactEl) {
        contactEl.scrollIntoView({behavior: 'smooth', block: 'start'});
      }
    },
    [],
  );

  const handleClearPrefill = useCallback(() => {
    setInquiryPrefill({});
  }, []);

  const handleHeroSearch = useCallback((criteria: HeroSearchCriteria) => {
    setSelectedCategory(criteria.propertyType);

    const parts: string[] = [];
    if (criteria.location !== SEARCH_LOCATIONS[0]) {
      parts.push(criteria.location);
    }
    if (criteria.propertyType !== 'All') {
      parts.push(criteria.propertyType);
    }
    if (criteria.buyOrRent !== SEARCH_BUY_RENT_OPTIONS[0]) {
      parts.push(criteria.buyOrRent);
    }
    if (criteria.budget !== SEARCH_BUDGET_OPTIONS[0]) {
      parts.push(criteria.budget);
    }

    setSearchSummary(parts.length > 0 ? parts.join(' · ') : 'Showing all featured categories');

    const propertiesEl = document.getElementById('properties');
    if (propertiesEl) {
      propertiesEl.scrollIntoView({behavior: 'smooth', block: 'start'});
    }
  }, []);

  const handleClearSearchSummary = useCallback(() => {
    setSearchSummary(null);
    setSelectedCategory('All');
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[#FFFFFF] text-[#111111]">
        <Navbar />
        <main>
          <HeroSection onSearch={handleHeroSearch} />
          <AboutSection />
          <FeaturedProperties
            onSelectPropertyInquiry={handleSelectPropertyInquiry}
            externalCategory={selectedCategory}
            searchSummary={searchSummary}
            onClearSearchSummary={handleClearSearchSummary}
          />
          <TrustSection />
          <ServicesSection
            onSelectServiceInquiry={handleSelectPropertyInquiry}
          />
          <WhyChooseUsSection />
          <ReviewsSection />
          <ContactSection
            prefilledInterest={inquiryPrefill.interest}
            prefilledMessage={inquiryPrefill.message}
            onClearPrefill={handleClearPrefill}
          />
        </main>
        <Footer />
      </div>
    </MotionConfig>
  );
}

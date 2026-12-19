export const IMAGES = {
  heroVilla: '/src/assets/images/hero_luxury_villa_1797615507405.jpg',
  heroLightVilla: '/src/assets/images/hero_modern_glass_villa_light_1797617310575.jpg',
  houseGrand: '/src/assets/images/property_house_grand_1797615506827.jpg',
  residentialPlot: '/src/assets/images/property_residential_plot_1797615509551.jpg',
  commercialTower: '/src/assets/images/property_commercial_tower_1797615508674.jpg',
  aboutInterior: '/src/assets/images/about_architecture_interior_1797615510145.jpg',
  whyChooseColonnade: '/src/assets/images/why_choose_architectural_1797615509032.jpg',
  bgReviewsSky: '/src/assets/images/bg_reviews_villa_sky_1797619658966.jpg',
  bgContactMinar: '/src/assets/images/bg_contact_lahore_minar_1797619659136.jpg',
  bgServicesSilk: '/src/assets/images/bg_services_villa_silk_1797653158230.jpg',
  bgPropertiesSilk: '/src/assets/images/bg_properties_gold_silk_1797653158478.jpg',
  bgAboutMinar: '/src/assets/images/bg_about_minar_gold_silk_1797653158974.jpg',
  bgTrustPartner: '/src/assets/images/bg_trust_partner_silk_1797653797497.jpg',
  bgWhyChoose: '/src/assets/images/bg_why_choose_silk_1797653796403.jpg',
} as const;

export const BUSINESS_INFO = {
  name: 'Azam Real Estate',
  tagline: 'Your Trusted Property Partner in DHA Phase 8 Lahore.',
  category: 'Real Estate Agency',
  addressLine1: '14 Agora Commercial, Phase 8',
  addressLine2: 'DHA Phase 8, Lahore, Pakistan',
  fullAddress: '14 Agora Commercial, Phase 8, DHA Phase 8, Lahore, Pakistan',
  phoneDisplay: '+92 300 8039311',
  phoneDisplaySpaced: '+92 300 8039 311',
  phoneHref: 'tel:+923008039311',
  whatsappHref: 'https://wa.me/923008039311',
  mapsDirectionsHref:
    'https://www.google.com/maps/dir/?api=1&destination=14+Agora+Commercial+Phase+8+DHA+Phase+8+Lahore+Pakistan',
  googleReviewsHref:
    'https://www.google.com/maps/search/?api=1&query=Azam+Real+Estate+14+Agora+Commercial+DHA+Phase+8+Lahore+Pakistan',
  rating: 4.9,
  ratingMax: 5,
  reviewCount: 465,
} as const;

export const NAV_LINKS = [
  {label: 'Home', href: '#home'},
  {label: 'Properties', href: '#properties'},
  {label: 'About Us', href: '#about'},
  {label: 'Services', href: '#services'},
  {label: 'Reviews', href: '#reviews'},
  {label: 'Contact', href: '#contact'},
] as const;

export const SEARCH_LOCATIONS = [
  'Choose Location',
  'DHA Phase 8, Lahore',
  'Agora Commercial, Phase 8',
  'Residential Sectors, Phase 8',
  'Commercial Broadway, Phase 8',
] as const;

export const SEARCH_BUY_RENT_OPTIONS = [
  'Select Option',
  'Buy',
  'Rent',
  'Investment Guidance',
] as const;

export const SEARCH_BUDGET_OPTIONS = [
  'Any Budget',
  'Discuss With Advisor',
  'Residential Range',
  'Commercial Range',
] as const;

export type PropertyCategory =
  | 'All'
  | 'Luxury Houses'
  | 'Residential Plots'
  | 'Commercial Properties';

export interface DemoProperty {
  id: string;
  category: Exclude<PropertyCategory, 'All'>;
  title: string;
  location: string;
  shortDescription: string;
  overview: string;
  highlights: string[];
  image: string;
  imageAlt: string;
  featuredInDefaultView: boolean;
  inquiryInterestValue: string;
}

export const PROPERTY_CATEGORIES: PropertyCategory[] = [
  'All',
  'Luxury Houses',
  'Residential Plots',
  'Commercial Properties',
];

export const DEMO_PROPERTIES: DemoProperty[] = [
  {
    id: 'contemporary-travertine-residence',
    category: 'Luxury Houses',
    title: 'Contemporary Travertine Residence',
    location: 'DHA Phase 8, Lahore',
    shortDescription:
      'An illustrative example of modern residential architecture combining natural limestone facades, shaded louvers, and landscaped outdoor space.',
    overview:
      'This demonstration listing represents the style of contemporary family homes our clients typically explore in DHA Phase 8 Lahore. Actual availability, specifications, and pricing are discussed directly with our advisory team.',
    highlights: [
      'Architectural stone and dark bronze exterior language',
      'Landscaped private lawn and recessed garden lighting concept',
      'Open-plan living areas suited to modern family life',
      'Demonstration concept — contact office for active opportunities',
    ],
    image: IMAGES.houseGrand,
    imageAlt: 'Contemporary luxury residence with travertine walls, dark louvers, and manicured lawn at golden hour',
    featuredInDefaultView: true,
    inquiryInterestValue: 'Luxury House',
  },
  {
    id: 'boulevard-residential-plot',
    category: 'Residential Plots',
    title: 'Corner Boulevard Residential Plot',
    location: 'DHA Phase 8, Lahore',
    shortDescription:
      'A demonstration showcase highlighting level residential land opportunities positioned along wide, tree-lined boulevards in planned sectors.',
    overview:
      'Shown as a representative example for buyers planning a bespoke residence or long-term land acquisition in DHA Phase 8 Lahore. Please reach out to Azam Real Estate for verified plot details and current sector guidance.',
    highlights: [
      'Planned wide-avenue urban infrastructure concept',
      'Corner orientation illustrated for architectural flexibility',
      'Suited for custom residential builds or holding strategies',
      'Demonstration concept — contact office for current plot options',
    ],
    image: IMAGES.residentialPlot,
    imageAlt: 'Elevated golden-hour view of a wide tree-lined residential boulevard and open corner plot',
    featuredInDefaultView: true,
    inquiryInterestValue: 'Residential Plot',
  },
  {
    id: 'agora-commercial-plaza',
    category: 'Commercial Properties',
    title: 'Boutique Commercial Plaza',
    location: 'DHA Phase 8, Lahore',
    shortDescription:
      'An illustrative commercial property concept reflecting double-height glass frontage and contemporary office environments.',
    overview:
      'This sample showcase reflects the caliber of commercial plots, retail spaces, and office floors we assist businesses and investors in evaluating within DHA Phase 8 Lahore.',
    highlights: [
      'Ground-floor glazed showroom and retail frontage concept',
      'Upper-level executive office floor layouts',
      'Pedestrian-friendly stone forecourt atmosphere',
      'Demonstration concept — contact office for active commercial listings',
    ],
    image: IMAGES.commercialTower,
    imageAlt: 'Modern dark bronze commercial plaza and glass office suites glowing warmly at dusk',
    featuredInDefaultView: true,
    inquiryInterestValue: 'Commercial Property',
  },
  {
    id: 'double-height-villa-salon',
    category: 'Luxury Houses',
    title: 'Architectural Double-Height Villa',
    location: 'DHA Phase 8, Lahore',
    shortDescription:
      'An interior-focused demonstration preview emphasizing tall natural-light volumes, honed stone surfaces, and bespoke woodwork.',
    overview:
      'Presented to demonstrate refined interior craftsmanship sought by discerning buyers in Lahore. Reach out to discuss available residential homes that match your design preferences.',
    highlights: [
      'Double-height main living volume with full-height drapery',
      'Honed travertine fireplace focal wall concept',
      'Warm smoked walnut built-in joinery aesthetic',
      'Demonstration concept — not a live listing or price offer',
    ],
    image: IMAGES.aboutInterior,
    imageAlt: 'Double-height luxury villa salon with travertine fireplace and floor-to-ceiling sheer curtains',
    featuredInDefaultView: false,
    inquiryInterestValue: 'Luxury House',
  },
  {
    id: 'courtyard-estate-land',
    category: 'Residential Plots',
    title: 'Park-Facing Custom Build Parcel',
    location: 'DHA Phase 8, Lahore',
    shortDescription:
      'An illustrative residential plot concept suited to private courtyard architecture and serene twilight outdoor living.',
    overview:
      'Ideal as a visual reference for clients envisioning custom architectural estates in DHA Phase 8 Lahore. Our advisors guide buyers through plot selection and documentation steps.',
    highlights: [
      'Designed around indoor-outdoor courtyard living',
      'Privacy-oriented estate footprint inspiration',
      'Advisory support from shortlisting to transfer',
      'Demonstration concept — verify live options with our team',
    ],
    image: IMAGES.whyChooseColonnade,
    imageAlt: 'Luxury villa stone colonnade courtyard beside a tranquil reflecting water channel at dusk',
    featuredInDefaultView: false,
    inquiryInterestValue: 'Residential Plot',
  },
  {
    id: 'executive-corner-office',
    category: 'Commercial Properties',
    title: 'Executive Office & Retail Suite',
    location: 'DHA Phase 8, Lahore',
    shortDescription:
      'A sample commercial showcase tailored to companies seeking prestigious office addresses or investment-grade commercial space.',
    overview:
      'This demonstration preview highlights commercial leasing and acquisition guidance offered by Azam Real Estate for offices, studios, and commercial premises in DHA Lahore.',
    highlights: [
      'Clean architectural glass grid and executive entry presence',
      'Suitable for corporate offices and client-facing firms',
      'Location consultation near Agora Commercial corridor',
      'Demonstration concept — inquire for current commercial options',
    ],
    image: IMAGES.heroVilla,
    imageAlt: 'Modern architectural glass structure illuminated warmly at blue hour reflecting on still water',
    featuredInDefaultView: false,
    inquiryInterestValue: 'Commercial Property',
  },
];

export const FOCUS_AREAS = [
  'Houses for Sale',
  'Residential Plots',
  'Commercial Plots',
  'Luxury Properties',
  'Property Buying and Selling',
  'DHA Phase 8 Lahore Real Estate',
] as const;

export const SERVICES = [
  {
    number: '01',
    title: 'Residential Properties',
    description:
      'Guided discovery of luxury houses, family residences, and residential plots across DHA Phase 8 Lahore tailored to your lifestyle and timeline.',
    iconKey: 'home' as const,
  },
  {
    number: '02',
    title: 'Commercial Properties',
    description:
      'Dedicated assistance for commercial plots, retail spaces, and office rentals designed to help businesses establish a strong presence in DHA Lahore.',
    iconKey: 'building' as const,
  },
  {
    number: '03',
    title: 'Property Buying & Selling',
    description:
      'Structured support for buyers and sellers alike, ensuring clear communication, practical coordination, and smooth transaction progress.',
    iconKey: 'handshake' as const,
  },
  {
    number: '04',
    title: 'Real Estate Investment Guidance',
    description:
      'Grounded local perspective on DHA Phase 8 sectors and property types so you can evaluate real estate decisions with confidence.',
    iconKey: 'compass' as const,
  },
] as const;

export const WHY_CHOOSE_ITEMS = [
  {
    number: '01',
    title: 'Professional Property Guidance',
    description:
      'Thoughtful, well-organized assistance from your initial conversation through site visits and final documentation.',
  },
  {
    number: '02',
    title: 'Customer-Focused Approach',
    description:
      'We listen carefully to your requirements first, matching options to your actual residential, commercial, or investment goals.',
  },
  {
    number: '03',
    title: 'DHA Phase 8 Market Knowledge',
    description:
      'Located directly at 14 Agora Commercial, our team stays closely connected with neighborhood developments and local demand.',
  },
  {
    number: '04',
    title: 'Transparent Communication',
    description:
      'Straightforward conversations, clear updates, and honest expectations at every step of buying, selling, or leasing.',
  },
] as const;

export const SUPPLIED_REVIEW = {
  author: 'Muhammad Azeem',
  quote: 'Had a great experience with Azam Real Estate while renting our new office in DHA.',
  source: 'Google Review',
} as const;

export const PROPERTY_INTEREST_OPTIONS = [
  'Luxury House',
  'Residential Plot',
  'Commercial Property',
  'Buying or Selling Consultation',
  'Real Estate Investment Guidance',
  'Office / Commercial Rental',
] as const;

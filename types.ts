
export type Language = 'en' | 'ar';
export type Theme = 'light' | 'dark';

export interface Destination {
  id: string;
  slug: string;
  name: { en: string; ar: string };
  country: { en: string; ar: string };
  image: string;
  gallery: string[];
  description: { en: string; ar: string };
  highlights: { en: string[]; ar: string[] };
  vibe: { en: string; ar: string };
  activities: { en: string[]; ar: string[] };
  // Fields used in constants.tsx and Destinations.tsx
  price?: number;
  rating?: number;
  category?: string;
}

export interface Hotel {
  id: string;
  name: { en: string; ar: string };
  location: { en: string; ar: string };
  price: number;
  rating: number;
  image: string;
}

// Added missing Service and Testimonial interfaces
export interface Service {
  id: number;
  title: { en: string; ar: string };
  description: { en: string; ar: string };
  icon: string;
}

export interface Testimonial {
  id: number;
  name: { en: string; ar: string };
  role: { en: string; ar: string };
  content: { en: string; ar: string };
  avatar: string;
}

export interface TranslationSchema {
  nav: {
    home: string;
    hotels: string;
    trips: string;
    about: string;
    blog: string;
  };
  hero: {
    title: string;
    subtitle: string;
    cta: string;
    searchPlaceholder: string;
    slogan: string;
    decorative: string;
  };
  search: {
    placeholder: string;
    noResults: string;
  };
  sections: {
    featuredDestinations: string;
    destinationsSubtitle: string;
    hotelBookings: string;
    hotelSubtitle: string;
    nightly: string;
    upcomingTrips: string;
  };
  about: {
    mission: string;
    vision: string;
    visionDesc: string;
    aboutTitle: string;
    missionDesc1: string;
    missionDesc2: string;
    coreFocus: string;
    culturalTourism: string;
    culturalTourismDesc: string;
    entertainmentTourism: string;
    entertainmentTourismDesc: string;
    hiddenGemsTourism: string;
    hiddenGemsTourismDesc: string;
    medicalTourism: string;
    medicalTourismDesc: string;
  };
  services: {
    expertise: string;
    craftingJourneys: string;
    getQuote: string;
    quoteText: string;
    adventureTitle: string;
  };
  testimonials: {
    title: string;
    subtitle: string;
  };
  footer: {
    description: string;
    quickLinks: string;
    legal: string;
    contactUs: string;
    home: string;
    tourPackages: string;
    aboutUs: string;
    contact: string;
    privacyPolicy: string;
    termsOfService: string;
    bookingPolicy: string;
    refunds: string;
    copyright: string;
    address: string;
    phone: string;
    email: string;
  };
  common: {
    readMore: string;
    bookNow: string;
    back: string;
  };
  article: {
    aboutExperience: string;
    keyHighlights: string;
    recommendedActivities: string;
    planTrip: string;
  };
}

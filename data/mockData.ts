
import { Destination, Hotel } from '../types';

export const DESTINATIONS: Destination[] = [
  {
    id: '1',
    slug: 'dahab',
    name: { en: 'Dahab', ar: 'دهب' },
    country: { en: 'Egypt', ar: 'مصر' },
    image: '/images/destinations/dahab.png',
    gallery: [
      '/images/destinations/dahab.png',
      '/images/destinations/dahab.png'
    ],
    description: { 
      en: 'A bohemian paradise where the mountains meet the sea. Dahab is world-renowned for its diving spots and relaxed atmosphere.', 
      ar: 'جنة بوهيمية حيث تلتقي الجبال بالبحر. تشتهر دهب عالمياً بمواقع الغوص وأجوائها المريحة.' 
    },
    highlights: {
      en: ['Blue Hole Diving', 'Bedouin Dinners', 'Lighthouse Area', 'Windsurfing'],
      ar: ['الغوص في البلو هول', 'عشاء بدوي', 'منطقة اللايت هاوس', 'ركوب الأمواج']
    },
    vibe: { en: 'Bohemian & Adventurous', ar: 'بوهيمي ومغامر' },
    activities: {
      en: ['Snorkeling', 'Rock Climbing', 'Desert Safaris', 'Yoga Retreats'],
      ar: ['السنوركلينج', 'تسلق الصخور', 'سفاري الصحراء', 'خلوات اليوجا']
    }
  },
  {
    id: '2',
    slug: 'siwa',
    name: { en: 'Siwa Oasis', ar: 'واحة سيوة' },
    country: { en: 'Egypt', ar: 'مصر' },
    image: '/images/destinations/siwa.png',
    gallery: [
      '/images/destinations/siwa.png',
      '/images/destinations/siwa.png'
    ],
    description: { 
      en: 'The legendary oasis of Alexander the Great. Siwa offers salt lakes, ancient mud-brick fortresses, and a culture preserved for centuries.',
      ar: 'واحة الإسكندر الأكبر الأسطورية. تقدم سيوة بحيرات ملحية، وقلاعاً قديمة من الطوب اللبن، وثقافة محفوظة لقرون.'
    },
    highlights: {
      en: ['Cleopatra\'s Bath', 'Salt Lakes', 'Shali Fortress', 'Sunset at Fatnas'],
      ar: ['حمام كليوباترا', 'بحيرات الملح', 'قلعة شالي', 'غروب الشمس في فطناس']
    },
    vibe: { en: 'Mystical & Ancient', ar: 'روحاني وقديم' },
    activities: {
      en: ['Mud Baths', 'Sand Boarding', 'Cultural Tours', 'Traditional Dining'],
      ar: ['حمامات الطين', 'التزلج على الرمال', 'جولات ثقافية', 'عشاء تقليدي']
    }
  }
];

export const HOTELS: Hotel[] = [
  {
    id: 'h1',
    name: { en: 'The Bedouin Moon', ar: 'قمر البدو' },
    location: { en: 'Dahab', ar: 'دهب' },
    price: 85,
    rating: 4.8,
    image: '/images/destinations/dahsab.png'
  },
  {
    id: 'h2',
    name: { en: 'Taziry Ecovillage', ar: 'قرية تاذيري البيئية' },
    location: { en: 'Siwa', ar: 'سيوة' },
    price: 150,
    rating: 4.9,
    image: '/images/destinations/siswa.png'
  }
];

// Site-level assets and settings (local logo path should be placed in /public)
export const SITE = {
  logo: '/logo-sku.png'
};

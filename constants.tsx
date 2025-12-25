
import React from 'react';
import { Plane, Hotel, Globe, Map, Compass, ShieldCheck } from 'lucide-react';
import { Destination, Testimonial, Service } from './types';

export const COLORS = {
  orange: '#F4911F',
  dark: '#112229',
  teal: '#007380',
  cream: '#EBEAE4',
  white: '#FFFFFF',
};

// Updated DESTINATIONS to match the Destination interface in types.ts
export const DESTINATIONS: Destination[] = [
  {
    id: '1',
    slug: 'santorini',
    name: { en: 'Santorini', ar: 'سانتوريني' },
    country: { en: 'Greece', ar: 'اليونان' },
    image: 'https://images.unsplash.com/photo-1570077188670-e3a8d69ac5ff?auto=format&fit=crop&q=80&w=800',
    price: 1200,
    rating: 4.9,
    category: 'Luxury',
    description: { 
      en: 'Breathtaking sunsets and iconic blue domes overlooking the Aegean Sea.',
      ar: 'غروب الشمس الخلاب والقباب الزرقاء الشهيرة المطلة على بحر إيجه.'
    },
    gallery: [],
    highlights: { en: ['Oia Sunset'], ar: ['غروب شمس أويا'] },
    vibe: { en: 'Romantic', ar: 'رومانسي' },
    activities: { en: ['Boat Tours'], ar: ['جولات القوارب'] }
  },
  {
    id: '2',
    slug: 'kyoto',
    name: { en: 'Kyoto', ar: 'كيوتو' },
    country: { en: 'Japan', ar: 'اليابان' },
    image: 'https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?auto=format&fit=crop&q=80&w=800',
    price: 1500,
    rating: 4.8,
    category: 'Culture',
    description: {
      en: 'Traditional tea houses, majestic shrines, and the serenity of cherry blossoms.',
      ar: 'بيوت الشاي التقليدية، الأضرحة المهيبة، وهدوء أزهار الكرز.'
    },
    gallery: [],
    highlights: { en: ['Gion District'], ar: ['حي جيون'] },
    vibe: { en: 'Cultural', ar: 'ثقافي' },
    activities: { en: ['Tea Ceremony'], ar: ['مراسم الشاي'] }
  },
  {
    id: '3',
    slug: 'banff',
    name: { en: 'Banff National Park', ar: 'حديقة بانف الوطنية' },
    country: { en: 'Canada', ar: 'كندا' },
    image: 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&q=80&w=800',
    price: 900,
    rating: 4.7,
    category: 'Nature',
    description: {
      en: 'Emerald lakes, soaring peaks, and untamed wilderness in the heart of the Rockies.',
      ar: 'بحيرات الزمرد، القمم الشاهقة، والبرية البكر في قلب جبال الروكي.'
    },
    gallery: [],
    highlights: { en: ['Lake Louise'], ar: ['بحيرة لويز'] },
    vibe: { en: 'Natural', ar: 'طبيعي' },
    activities: { en: ['Hiking'], ar: ['التنزه'] }
  },
  {
    id: '4',
    slug: 'marrakech',
    name: { en: 'Marrakech', ar: 'مراكش' },
    country: { en: 'Morocco', ar: 'المغرب' },
    image: 'https://images.unsplash.com/photo-1597212618440-806262de4f6b?auto=format&fit=crop&q=80&w=800',
    price: 850,
    rating: 4.6,
    category: 'Adventure',
    description: {
      en: 'Vibrant souks, intricate architecture, and the alluring scent of spices.',
      ar: 'الأسواق النابضة بالحياة، العمارة المعقدة، ورائحة التوابل الجذابة.'
    },
    gallery: [],
    highlights: { en: ['Jemaa el-Fnaa'], ar: ['ساحة جامع الفنا'] },
    vibe: { en: 'Vibrant', ar: 'نابض بالحياة' },
    activities: { en: ['Souk Tour'], ar: ['جولة في الأسواق'] }
  },
];

export const SERVICES: Service[] = [
  {
    id: 1,
    title: { en: 'Customized Tours', ar: 'رحلات مخصصة' },
    description: { en: 'Tailor-made experiences designed around your specific interests and pace.', ar: 'تجارب مصممة خصيصاً حول اهتماماتك ووتيرتك المحددة.' },
    icon: 'Globe',
  },
  {
    id: 2,
    title: { en: 'Luxury Stays', ar: 'إقامات فاخرة' },
    description: { en: 'Hand-picked boutique hotels and world-class resorts for maximum comfort.', ar: 'فنادق بوتيك مختارة بعناية ومنتجعات عالمية المستوى لأقصى راحة.' },
    icon: 'Hotel',
  },
  {
    id: 3,
    title: { en: 'Flight Booking', ar: 'حجز الطيران' },
    description: { en: 'Hassle-free flight arrangements with competitive rates and global coverage.', ar: 'ترتيبات طيران خالية من المتاعب مع أسعار تنافسية وتغطية عالمية.' },
    icon: 'Plane',
  },
  {
    id: 4,
    title: { en: 'Travel Insurance', ar: 'تأمين السفر' },
    description: { en: 'Comprehensive protection for a worry-free journey across borders.', ar: 'حماية شاملة لراحة البال أثناء الرحلة عبر الحدود.' },
    icon: 'ShieldCheck',
  },
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 1,
    name: { en: 'Sarah Johnson', ar: 'سارة جونسون' },
    role: { en: 'World Traveler', ar: 'رحالة عالمية' },
    content: {
      en: 'SKU transformed my trip to Kyoto into a spiritual journey. The cultural depth was unmatched.',
      ar: 'لقد حولت SKU رحلتي إلى كيوتو إلى رحلة روحية. كان العمق الثقافي لا مثيل له.',
    },
    avatar: 'https://picsum.photos/id/64/150/150',
  },
  {
    id: 2,
    name: { en: 'Michael Chen', ar: 'مايكل تشين' },
    role: { en: 'Photography Enthusiast', ar: 'عاشق للتصوير الفوتوغرافي' },
    content: {
      en: 'The guides provided by SKU knew the best hidden spots for landscape photography in Banff.',
      ar: 'كان المرشدون الذين قدمتهم SKU يعرفون أفضل المواقع المخفية لتصوير المناظر الطبيعية في بانف.',
    },
    avatar: 'https://picsum.photos/id/91/150/150',
  },
  {
    id: 3,
    name: { en: 'Elena Rodriguez', ar: 'إيلينا رودريغيز' },
    role: { en: 'Solo Adventurer', ar: 'مغامرة منفردة' },
    content: {
      en: 'Feeling safe while exploring Morocco was my priority, and SKU made it happen effortlessly.',
      ar: 'كان الشعور بالأمان أثناء استكشاف المغرب من أولوياتي، وقد حققت SKU ذلك دون عناء.',
    },
    avatar: 'https://picsum.photos/id/45/150/150',
  },
];
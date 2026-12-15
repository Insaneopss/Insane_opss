import { xmasPrice } from './christmas';

export type PlatformId = 'ios' | 'android';

export interface Platform {
  id: PlatformId;
  name: string;
  short: string;
  price: number;
  regularPrice: number; // price before the Christmas discount
  originalPrice: number;
  image: string;
  color: string; // main accent hex
  rgb: string; // same accent as r,g,b
  tagline: string;
  points: string[];
  features: string[];
  supportTitle: string;
  supportText: string;
  chips: string[];
}

const COMMON_POINTS = [
  'Boosted headshot accuracy with tuned drag sensitivity',
  'Smooth, lag-free mobile performance',
  'Better gameplay with a stable, comfortable setup',
];

const COMMON_FEATURES = [
  'Custom General, Red Dot, 2x, 4x & Sniper values',
  'Fire button size & position setup',
  'Headshot drag tutorial guide',
  'Delivery on Telegram & WhatsApp',
];

export const PLATFORMS: Record<PlatformId, Platform> = {
  ios: {
    id: 'ios',
    name: 'iOS Sensi',
    short: 'iOS',
    price: xmasPrice(499),
    regularPrice: 499,
    originalPrice: 1000,
    image: '/ios-phone.webp',
    color: '#FF0000',
    rgb: '255,0,0',
    tagline: 'Custom Free Fire sensitivity and touch setup made for iPhone & iPad.',
    points: COMMON_POINTS,
    features: [...COMMON_FEATURES, 'Works on every iPhone & iPad model'],
    supportTitle: 'All iPhone Models Supported',
    supportText: 'Whichever iPhone you play on, this sensitivity setup works on it. Older and newer models are all covered.',
    chips: ['iPhone SE', 'iPhone 11', 'iPhone 12', 'iPhone 13', 'iPhone 14', 'iPhone 15', 'iPhone 16', 'iPad'],
  },
  android: {
    id: 'android',
    name: 'Android Sensi',
    short: 'Android',
    price: xmasPrice(399),
    regularPrice: 399,
    originalPrice: 1000,
    image: '/android-phone.webp',
    color: '#18B8FF',
    rgb: '24,184,255',
    tagline: 'Custom Free Fire sensitivity and touch setup made for Android phones.',
    points: COMMON_POINTS,
    features: [...COMMON_FEATURES, 'Works on every Android brand & model'],
    supportTitle: 'All Android Brands Supported',
    supportText: 'Realme, Vivo, Samsung, Xiaomi and every other Android brand. It works on all Android devices, budget to flagship.',
    chips: ['Realme', 'Vivo', 'iQOO', 'Samsung', 'Xiaomi', 'Redmi', 'POCO', 'OPPO', 'OnePlus', 'Motorola', 'Infinix', 'Tecno', 'And more'],
  },
};

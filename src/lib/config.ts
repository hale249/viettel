// lib/config.ts
export const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL || 'https://viettel.socdo.com/api';

// Tự động derive image base URL từ API URL
export const IMAGE_BASE_URL = API_BASE_URL.replace('/api', '');

// Simple fallback images
export const DEFAULT_IMAGES = {
  news: '/images/newsdemo.png',
  product: '/images/product-placeholder.png', 
  package: '/images/package-placeholder.png'
} as const;
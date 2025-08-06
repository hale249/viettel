// lib/imageUtils.ts
import { IMAGE_BASE_URL, DEFAULT_IMAGES } from './config';

/**
 * Simple image URL formatter với temporary fallback
 */
export function formatImageUrl(imagePath: string, type: keyof typeof DEFAULT_IMAGES = 'news'): string {
  if (!imagePath) return DEFAULT_IMAGES[type];
  if (imagePath.startsWith('http')) return imagePath;
  
  // TEMPORARY: Always use fallback vì server uploads bị protect
  // TODO: Remove this when API images are accessible
  if (process.env.NODE_ENV === 'development') {
    console.log('Using fallback for protected image:', imagePath);
    return DEFAULT_IMAGES[type];
  }
  
  return `${IMAGE_BASE_URL}/${imagePath}`;
}

/**
 * React Image component error handler
 */
export function handleImageError(type: keyof typeof DEFAULT_IMAGES = 'news') {
  return (e: React.SyntheticEvent<HTMLImageElement, Event>) => {
    const target = e.currentTarget;
    console.warn('Image failed to load:', target.src);
    target.src = DEFAULT_IMAGES[type];
  };
}

/**
 * Check if image URL is accessible (async validation)
 */
export async function validateImageUrl(url: string): Promise<boolean> {
  try {
    const response = await fetch(url, { 
      method: 'HEAD',
      mode: 'no-cors' // Bypass CORS for checking
    });
    return response.ok;
  } catch {
    return false;
  }
}

/**
 * Safe image URL with validation
 */
export async function getSafeImageUrl(imagePath: string, type: keyof typeof DEFAULT_IMAGES = 'news'): Promise<string> {
  const url = formatImageUrl(imagePath, type);
  
  // If it's already a fallback image, return it
  if (url === DEFAULT_IMAGES[type]) return url;
  
  // Validate if external URL is accessible
  const isValid = await validateImageUrl(url);
  return isValid ? url : DEFAULT_IMAGES[type];
}

/**
 * Check if we should show image or placeholder
 */
export function shouldShowImage(src: string): boolean {
  return Boolean(src && src !== '' && !src.includes('undefined') && !src.includes('null'));
}

/**
 * Get placeholder CSS classes
 */
export function getPlaceholderClassName(): string {
  return 'absolute inset-0 bg-gray-100 flex items-center justify-center rounded-lg';
}

/**
 * Get placeholder icon SVG path
 */
export function getPlaceholderIconPath(): string {
  return 'M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z';
}
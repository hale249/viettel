import { API_BASE_URL } from './config';

// INTERFACES cho ProductList API
export interface ProductListItem {
  id: number;
  imageSrc: string;
  name: string;
  price: number;
  discount: number;
  badge: string;
  link: string; // Đây là slug từ API
}

export interface ProductListResponse {
  status: number;
  message: string;
  router: string;
  data: {
    ProductList: ProductListItem[];
  };
}

// FILTER INTERFACES
export interface ProductFilters {
  priceRange?: 'all' | '0-1000000' | '1000000-3000000' | '3000000-5000000' | '5000000+';
  category?: 'all' | 'dien-thoai' | 'camera' | 'dong-ho' | 'thiet-bi-khac';
  sortBy?: 'default' | 'price-asc' | 'price-desc' | 'name-asc' | 'name-desc';
  search?: string;
}

// API FUNCTIONS

/**
 * Lấy danh sách tất cả sản phẩm
 */
export async function fetchProductList(): Promise<ProductListItem[]> {
  try {
    const response = await fetch(`${API_BASE_URL}/ProductCat`, {
      cache: 'no-store',
      next: { revalidate: 0 },
    });

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    const json: ProductListResponse = await response.json();
    
    if (json.status !== 1) {
      throw new Error(json.message || 'Failed to fetch products');
    }

    return json.data?.ProductList || [];
  } catch (error) {
    console.error('Error fetching product list:', error);
    throw error;
  }
}

/**
 * Tìm sản phẩm theo slug từ API
 */
export async function findProductBySlug(slug: string): Promise<ProductListItem | null> {
  try {
    const allProducts = await fetchProductList();
    return allProducts.find(product => product.link === slug) || null;
  } catch (error) {
    console.error('Error finding product by slug:', error);
    return null;
  }
}

/**
 * Lấy danh sách sản phẩm với filters
 */
export async function fetchFilteredProducts(filters: ProductFilters = {}): Promise<ProductListItem[]> {
  try {
    // Lấy tất cả sản phẩm trước
    const allProducts = await fetchProductList();
    
    // Apply filters
    let filteredProducts = [...allProducts];

    // Filter by price range
    if (filters.priceRange && filters.priceRange !== 'all') {
      filteredProducts = filteredProducts.filter(product => {
        const currentPrice = product.discount > 0 ? product.discount : product.price;
        
        switch (filters.priceRange) {
          case '0-1000000':
            return currentPrice <= 1000000;
          case '1000000-3000000':
            return currentPrice > 1000000 && currentPrice <= 3000000;
          case '3000000-5000000':
            return currentPrice > 3000000 && currentPrice <= 5000000;
          case '5000000+':
            return currentPrice > 5000000;
          default:
            return true;
        }
      });
    }

    // Filter by category - sử dụng tên sản phẩm để phân loại
    if (filters.category && filters.category !== 'all') {
      filteredProducts = filteredProducts.filter(product => {
        const name = product.name.toLowerCase();
        
        switch (filters.category) {
          case 'dien-thoai':
            return name.includes('samsung') || name.includes('galaxy') || name.includes('phone') || name.includes('iphone');
          case 'camera':
            return name.includes('camera');
          case 'dong-ho':
            return name.includes('mykid') || name.includes('đồng hồ') || name.includes('watch');
          case 'thiet-bi-khac':
            return name.includes('box') || name.includes('smart') || name.includes('sumo') || name.includes('thiết bị');
          default:
            return true;
        }
      });
    }

    // Filter by search
    if (filters.search) {
      const searchTerm = filters.search.toLowerCase();
      filteredProducts = filteredProducts.filter(product =>
        product.name.toLowerCase().includes(searchTerm)
      );
    }

    // Sort products
    if (filters.sortBy && filters.sortBy !== 'default') {
      filteredProducts.sort((a, b) => {
        const priceA = a.discount > 0 ? a.discount : a.price;
        const priceB = b.discount > 0 ? b.discount : b.price;

        switch (filters.sortBy) {
          case 'price-asc':
            return priceA - priceB;
          case 'price-desc':
            return priceB - priceA;
          case 'name-asc':
            return a.name.localeCompare(b.name, 'vi');
          case 'name-desc':
            return b.name.localeCompare(a.name, 'vi');
          default:
            return 0;
        }
      });
    }

    return filteredProducts;
  } catch (error) {
    console.error('Error fetching filtered products:', error);
    throw error;
  }
}

/**
 * Tìm kiếm sản phẩm
 */
export async function searchProducts(query: string): Promise<ProductListItem[]> {
  return fetchFilteredProducts({ search: query });
}

/**
 * Lấy sản phẩm theo category
 */
export async function getProductsByCategory(category: ProductFilters['category']): Promise<ProductListItem[]> {
  return fetchFilteredProducts({ category });
}

/**
 * Lấy sản phẩm theo khoảng giá
 */
export async function getProductsByPriceRange(priceRange: ProductFilters['priceRange']): Promise<ProductListItem[]> {
  return fetchFilteredProducts({ priceRange });
}

// UTILITY FUNCTIONS

/**
 * Format đường dẫn ảnh từ API
 */
export function formatProductImageUrl(imagePath: string): string {
  if (!imagePath) return '';
  if (imagePath.startsWith('http')) return imagePath;
  const baseUrl = API_BASE_URL.replace('/api', '');
  return `${baseUrl}/${imagePath}`;
}

/**
 * Format giá tiền VN
 */
export function formatProductPrice(price: number): string {
  return price.toLocaleString('vi-VN') + 'đ';
}

/**
 * Tính phần trăm giảm giá
 */
export function calculateProductDiscount(originalPrice: number, discountPrice: number): number {
  if (discountPrice >= originalPrice || discountPrice <= 0) return 0;
  return Math.round(((originalPrice - discountPrice) / originalPrice) * 100);
}

/**
 * Get current price (ưu tiên discount price)
 */
export function getCurrentPrice(product: ProductListItem): number {
  return product.discount > 0 && product.discount < product.price 
    ? product.discount 
    : product.price;
}

/**
 * Check if product has discount
 */
export function hasDiscount(product: ProductListItem): boolean {
  return product.discount > 0 && product.discount < product.price;
}

/**
 * Tạo URL sản phẩm từ link API
 */
export function createProductUrlFromApi(apiLink: string): string {
  return `/dien-thoai-thiet-bi/${apiLink}`;
}

/**
 * Get product categories for filter dropdown
 */
export function getProductCategories(): Array<{ value: ProductFilters['category']; label: string }> {
  return [
    { value: 'all', label: 'Tất cả sản phẩm' },
    { value: 'dien-thoai', label: 'Điện thoại' },
    { value: 'camera', label: 'Camera' },
    { value: 'dong-ho', label: 'Đồng hồ thông minh' },
    { value: 'thiet-bi-khac', label: 'Thiết bị khác' },
  ];
}

/**
 * Get price ranges for filter dropdown
 */
export function getPriceRanges(): Array<{ value: ProductFilters['priceRange']; label: string }> {
  return [
    { value: 'all', label: 'Tất cả mức giá' },
    { value: '0-1000000', label: 'Dưới 1 triệu' },
    { value: '1000000-3000000', label: '1 - 3 triệu' },
    { value: '3000000-5000000', label: '3 - 5 triệu' },
    { value: '5000000+', label: 'Trên 5 triệu' },
  ];
}

/**
 * Get sort options for dropdown
 */
export function getSortOptions(): Array<{ value: ProductFilters['sortBy']; label: string }> {
  return [
    { value: 'default', label: 'Mặc định' },
    { value: 'name-asc', label: 'Tên A-Z' },
    { value: 'name-desc', label: 'Tên Z-A' },
    { value: 'price-asc', label: 'Giá thấp đến cao' },
    { value: 'price-desc', label: 'Giá cao đến thấp' },
  ];
}

/**
 * Debug function
 */
export function debugProductList(products: ProductListItem[]): void {
  console.log('📦 Product List Debug:', {
    total: products.length,
    categories: [...new Set(products.map(p => p.name.split(' ')[0]))],
    priceRange: {
      min: Math.min(...products.map(p => getCurrentPrice(p))),
      max: Math.max(...products.map(p => getCurrentPrice(p))),
    },
    withDiscount: products.filter(hasDiscount).length,
    links: products.slice(0, 3).map(p => ({ id: p.id, link: p.link })), // Debug links
  });
}
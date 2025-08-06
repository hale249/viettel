// lib/productSlugUtils.ts

/**
 * Tạo slug từ tên sản phẩm
 */
export function createProductSlug(productName: string, productId: number): string {
  // Chuyển thành lowercase và loại bỏ dấu tiếng Việt
  const slug = productName
    .toLowerCase()
    .trim()
    // Loại bỏ dấu tiếng Việt
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    // Thay thế ký tự đặc biệt bằng dấu gạch ngang
    .replace(/[^a-z0-9\s-]/g, '')
    // Thay khoảng trắng bằng dấu gạch ngang
    .replace(/\s+/g, '-')
    // Loại bỏ nhiều dấu gạch ngang liên tiếp
    .replace(/-+/g, '-')
    // Loại bỏ dấu gạch ngang ở đầu và cuối
    .replace(/^-|-$/g, '');

  // Thêm ID vào cuối để đảm bảo unique
  return `${slug}-${productId}`;
}

/**
 * Trích xuất ID từ slug
 */
export function extractProductIdFromSlug(slug: string): number | null {
  // Pattern: ten-san-pham-123
  const match = slug.match(/-(\d+)$/);
  if (match) {
    return parseInt(match[1], 10);
  }
  
  // Fallback: nếu slug chỉ là số
  if (/^\d+$/.test(slug)) {
    return parseInt(slug, 10);
  }
  
  return null;
}

/**
 * Tạo URL chi tiết sản phẩm với prefix /dien-thoai-thiet-bi/
 */
export function createProductUrl(productName: string, productId: number): string {
  const slug = createProductSlug(productName, productId);
  return `/dien-thoai-thiet-bi/${slug}`;
}

/**
 * Validate product slug
 */
export function isValidProductSlug(slug: string): boolean {
  // Slug phải có format: ten-san-pham-123
  return /^[a-z0-9-]+-\d+$/.test(slug);
}
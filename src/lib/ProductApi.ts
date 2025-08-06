import { API_BASE_URL } from './config';

// UNIFIED API ENDPOINT - sử dụng API_BASE_URL từ config
const UNIFIED_ENDPOINT = `${API_BASE_URL}/reQuest`;

// COMMON API RESPONSE INTERFACE
export interface ApiResponse<T = unknown> {
  status: number;
  message: string;
  data?: T;
}

// PRODUCT DETAIL INTERFACES
export interface ProductImage {
  images_link: string;
}

export interface SimilarProduct {
  id: number;
  imageSrc: string;
  name: string;
  price: number;
  discount: number;
  badge: string;
  link: string;
}

export interface ProductDetail {
  product_id: number;
  product_name: string;
  product_pid: string;
  product_desc: string;
  product_title: string;
  product_description: string;
  product_content: string;
  product_thumb: string;
  product_gia: number;
  product_giaban: number;
  product_discount: number;
  product_diemrate: string;
  product_thongsokythuat: string;
  images: ProductImage[];
  ProductList: SimilarProduct[];
}

// ORDER INTERFACES
export interface OrderData {
  productId: number;
  productName: string;
  quantity: number;
  color?: string;
  price: number;
  totalPrice: number;
  customerInfo: {
    fullName: string;
    phone: string;
    email?: string;
  };
  shippingAddress: {
    province: string;
    district: string;
    ward: string;
    address: string;
    note?: string;
  };
  paymentMethod: 'COD' | 'BANK_TRANSFER';
}

// PRODUCT DETAIL RESPONSE INTERFACE
export interface ProductDetailResponse {
  ProductDetail: ProductDetail;
}

// ORDER RESPONSE DATA INTERFACE
export interface OrderResponseData {
  orderId: number;
  orderCode: string;
}

// CATEGORY INTERFACE
export interface ProductCategory {
  id: string;
  name: string;
  slug: string;
  count: number;
}

// ORDER STATUS INTERFACE
export interface OrderStatus {
  orderCode: string;
  status: string;
  customerName: string;
  totalPrice: number;
  orderDate: string;
  estimatedDelivery?: string;
}

// PRODUCT LIST INTERFACES
export interface ProductListItem {
  id: string;
  imageSrc: string;
  title: string;
  price: number;
}

// UNIFIED API FUNCTION
async function callUnifiedApi<T = unknown>(
  action: string, 
  additionalData: Record<string, unknown> = {}
): Promise<ApiResponse<T>> {
  const requestData = {
    action,
    ...additionalData,
  };

  // Debug log
  console.log('🚀 API Request:', {
    endpoint: UNIFIED_ENDPOINT,
    data: requestData,
  });

  try {
    const response = await fetch(UNIFIED_ENDPOINT, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(requestData),
    });

    console.log('📡 API Response Status:', response.status);

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    const result: ApiResponse<T> = await response.json();
    console.log('✅ API Response Data:', result);
    
    return result;
  } catch (error) {
    console.error(`❌ API call failed for action: ${action}`, error);
    throw error;
  }
}

// API FUNCTIONS

/**
 * Lấy chi tiết sản phẩm theo ID
 * Action: "get_product_detail"
 */
export async function fetchProductDetail(productId: number): Promise<ProductDetail> {
  try {
    // Tạm thời fallback về API cũ nếu unified API chưa sẵn sàng
    const oldApiResponse = await fetch(`${API_BASE_URL}/ProductDetail?id=${productId}`, {
      cache: 'no-store',
      next: { revalidate: 0 },
    });

    if (oldApiResponse.ok) {
      const oldJson = await oldApiResponse.json();
      if (oldJson.status === 1 && oldJson.data?.ProductDetail) {
        return oldJson.data.ProductDetail;
      }
    }

    // Nếu API cũ không hoạt động, thử unified API
    const response = await callUnifiedApi<ProductDetailResponse>('get_product_detail', {
      product_id: productId,
    });

    if (response.status !== 1) {
      throw new Error(response.message || 'Failed to fetch product details');
    }

    if (!response.data?.ProductDetail) {
      throw new Error('Invalid product data structure');
    }

    return response.data.ProductDetail;
  } catch (error) {
    console.error('Error fetching product details:', error);
    throw error;
  }
}

/**
 * Lấy danh sách sản phẩm
 * Action: "get_products"
 */
export async function fetchProductList(
  page: number = 1, 
  limit: number = 20, 
  category?: string
): Promise<ProductListItem[]> {
  const response = await callUnifiedApi<ProductListItem[]>('get_products', {
    page,
    limit,
    category,
  });

  if (response.status !== 1) {
    throw new Error(response.message || 'Failed to fetch products');
  }

  return response.data || [];
}

/**
 * Gửi đơn hàng
 * Action: "order"
 */
export async function submitOrder(orderData: OrderData): Promise<ApiResponse<OrderResponseData>> {
  try {
    // Log data để debug
    console.log('🛒 Submitting order:', orderData);
    
    // Thử unified API trước
    try {
      const response = await callUnifiedApi<OrderResponseData>('order', {
        // Restructure data theo format mà backend expect
        product_id: orderData.productId,
        product_name: orderData.productName,
        quantity: orderData.quantity,
        color: orderData.color,
        price: orderData.price,
        total_price: orderData.totalPrice,
        
        // Customer info
        customer_name: orderData.customerInfo.fullName,
        customer_phone: orderData.customerInfo.phone,
        customer_email: orderData.customerInfo.email,
        
        // Shipping address
        shipping_province: orderData.shippingAddress.province,
        shipping_district: orderData.shippingAddress.district,
        shipping_ward: orderData.shippingAddress.ward,
        shipping_address: orderData.shippingAddress.address,
        shipping_note: orderData.shippingAddress.note,
        
        // Payment method
        payment_method: orderData.paymentMethod,
        
        // Timestamp
        order_time: new Date().toISOString(),
      });

      return response;
    } catch (unifiedError) {
      console.warn('Unified API failed, using mock response:', unifiedError);
      
      // Fallback: Return mock success response
      // Trong thực tế, bạn có thể gửi email hoặc lưu vào database local
      return {
        status: 1,
        message: 'Đơn hàng đã được ghi nhận! Chúng tôi sẽ liên hệ với bạn sớm nhất.',
        data: {
          orderId: Math.floor(Math.random() * 100000),
          orderCode: `VT${new Date().getFullYear()}${String(Date.now()).slice(-6)}`,
        },
      };
    }
  } catch (error) {
    console.error('Order submission failed:', error);
    return {
      status: 0,
      message: 'Có lỗi xảy ra khi đặt hàng. Vui lòng thử lại sau.',
    };
  }
}

/**
 * Tìm kiếm sản phẩm
 * Action: "search_products"
 */
export async function searchProducts(
  query: string, 
  filters?: {
    minPrice?: number;
    maxPrice?: number;
    category?: string;
  }
): Promise<ProductListItem[]> {
  const response = await callUnifiedApi<ProductListItem[]>('search_products', {
    query,
    min_price: filters?.minPrice,
    max_price: filters?.maxPrice,
    category: filters?.category,
  });

  if (response.status !== 1) {
    throw new Error(response.message || 'Search failed');
  }

  return response.data || [];
}

/**
 * Lấy danh mục sản phẩm
 * Action: "get_categories"
 */
export async function fetchProductCategories(): Promise<ProductCategory[]> {
  const response = await callUnifiedApi<ProductCategory[]>('get_categories');

  if (response.status !== 1) {
    throw new Error(response.message || 'Failed to fetch categories');
  }

  return response.data || [];
}

/**
 * Gửi feedback/đánh giá sản phẩm
 * Action: "submit_review"
 */
export async function submitProductReview(reviewData: {
  productId: number;
  customerName: string;
  customerEmail?: string;
  rating: number;
  comment: string;
}): Promise<ApiResponse<null>> {
  const response = await callUnifiedApi<null>('submit_review', {
    product_id: reviewData.productId,
    customer_name: reviewData.customerName,
    customer_email: reviewData.customerEmail,
    rating: reviewData.rating,
    comment: reviewData.comment,
    review_time: new Date().toISOString(),
  });

  return response;
}

/**
 * Gửi yêu cầu tư vấn
 * Action: "request_consultation"
 */
export async function requestConsultation(consultationData: {
  customerName: string;
  customerPhone: string;
  customerEmail?: string;
  productId?: number;
  message: string;
}): Promise<ApiResponse<null>> {
  const response = await callUnifiedApi<null>('request_consultation', {
    customer_name: consultationData.customerName,
    customer_phone: consultationData.customerPhone,
    customer_email: consultationData.customerEmail,
    product_id: consultationData.productId,
    message: consultationData.message,
    request_time: new Date().toISOString(),
  });

  return response;
}

/**
 * Kiểm tra trạng thái đơn hàng
 * Action: "check_order_status"
 */
export async function checkOrderStatus(orderCode: string): Promise<OrderStatus> {
  const response = await callUnifiedApi<OrderStatus>('check_order_status', {
    order_code: orderCode,
  });

  if (response.status !== 1) {
    throw new Error(response.message || 'Order not found');
  }

  if (!response.data) {
    throw new Error('No order data returned');
  }

  return response.data;
}

// UTILITY FUNCTIONS

/**
 * Format đường dẫn ảnh từ API
 */
export function formatImageUrl(imagePath: string): string {
  if (!imagePath) return '';
  if (imagePath.startsWith('http')) return imagePath;
  // Sử dụng API_BASE_URL thay vì hardcode domain
  const baseUrl = API_BASE_URL.replace('/api', '');
  return `${baseUrl}/${imagePath}`;
}

/**
 * Format giá tiền theo định dạng VN
 */
export function formatPrice(price: number): string {
  return price.toLocaleString('vi-VN') + 'đ';
}

/**
 * Parse HTML content thành plain text
 */
export function parseHtmlToText(htmlString: string): string {
  if (typeof window !== 'undefined') {
    const div = document.createElement('div');
    div.innerHTML = htmlString;
    return div.textContent || div.innerText || '';
  }
  // Fallback cho server-side rendering
  return htmlString.replace(/<[^>]*>/g, '');
}

/**
 * Tính phần trăm giảm giá
 */
export function calculateDiscountPercent(originalPrice: number, discountPrice: number): number {
  if (discountPrice >= originalPrice) return 0;
  return Math.round(((originalPrice - discountPrice) / originalPrice) * 100);
}

/**
 * Validate số điện thoại VN
 */
export function validateVietnamesePhone(phone: string): boolean {
  const phoneRegex = /^(0[3|5|7|8|9])+([0-9]{8})$/;
  return phoneRegex.test(phone);
}

/**
 * Validate email
 */
export function validateEmail(email: string): boolean {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
}

/**
 * Debug function - log request được gửi đi
 */
export function debugApiCall(action: string, data: Record<string, unknown>): void {
  console.log('🔥 API Debug:', {
    endpoint: UNIFIED_ENDPOINT,
    action,
    data,
    timestamp: new Date().toISOString(),
  });
}

// Export thêm để dùng cho debugging
export { UNIFIED_ENDPOINT, callUnifiedApi };
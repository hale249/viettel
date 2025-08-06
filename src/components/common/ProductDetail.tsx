"use client";
import React, { useState, useEffect } from "react";
import Link from "next/link";
import { createProductUrl } from "@/lib/productSlugUtils";
import { 
  fetchProductDetail, 
  formatImageUrl, 
  formatPrice, 
  parseHtmlToText,
  calculateDiscountPercent,
  type ProductDetail as ApiProductDetail 
} from "@/lib/ProductApi";
import OrderForm from "./OrderForm";

type ProductColor = {
  name: string;
  value: string;
  image: string;
};

type ProductSpec = { label: string; value: string };

type ReviewStats = {
  total: number;
  avg: number;
  count: number;
  stars: { star: number; count: number }[];
};

type ProductDetailProps = {
  productId?: number;
};

// Default colors nếu API không có
const defaultColors: ProductColor[] = [
  {
    name: "Đen",
    value: "#000000",
    image: "",
  },
  {
    name: "Trắng", 
    value: "#ffffff",
    image: "",
  },
];

export default function ProductDetail({ productId = 9 }: ProductDetailProps) {
  // API States
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [apiData, setApiData] = useState<ApiProductDetail | null>(null);
  
  // UI States
  const [quantity, setQuantity] = useState(1);
  const [selectedColor, setSelectedColor] = useState(defaultColors[0]);
  const [selectedImage, setSelectedImage] = useState("");
  const [showAllFeatures, setShowAllFeatures] = useState(false);
  const [showOrderForm, setShowOrderForm] = useState(false);

  // Fetch data from API
  useEffect(() => {
    const loadProductData = async () => {
      try {
        setLoading(true);
        setError(null);
        const data = await fetchProductDetail(productId);
        setApiData(data);
        
        // Set default selected image từ API
        const firstImage = data.images?.[0]?.images_link || data.product_thumb;
        if (firstImage) {
          setSelectedImage(formatImageUrl(firstImage));
        }
      } catch (err) {
        console.error('Error fetching product details:', err);
        setError(err instanceof Error ? err.message : 'Không thể tải thông tin sản phẩm');
      } finally {
        setLoading(false);
      }
    };

    loadProductData();
  }, [productId]);

  // Update selected color image when API data changes
  useEffect(() => {
    if (apiData && selectedColor) {
      const colorImage = selectedColor.image || apiData.images?.[0]?.images_link || apiData.product_thumb;
      if (colorImage) {
        setSelectedImage(formatImageUrl(colorImage));
      }
    }
  }, [apiData, selectedColor]);

  // Loading state
  if (loading) {
    return (
      <div className="w-full min-h-screen flex items-center justify-center bg-gray-50">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-red-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Đang tải thông tin sản phẩm...</p>
        </div>
      </div>
    );
  }

  // Error state
  if (error || !apiData) {
    return (
      <div className="w-full min-h-screen flex items-center justify-center bg-gray-50">
        <div className="text-center">
          <div className="text-red-500 text-6xl mb-4">⚠️</div>
          <h2 className="text-xl font-semibold text-gray-900 mb-2">Không thể tải sản phẩm</h2>
          <p className="text-gray-600 mb-4">{error}</p>
          <button 
            onClick={() => window.location.reload()} 
            className="px-6 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition"
          >
            Thử lại
          </button>
        </div>
      </div>
    );
  }

  // Derived data từ API
  const productName = apiData.product_name;
  const originalPrice = apiData.product_giaban;
  const discountPrice = apiData.product_discount;
  const currentPrice = discountPrice > 0 && discountPrice < originalPrice ? discountPrice : originalPrice;
  const hasDiscount = discountPrice > 0 && discountPrice < originalPrice;
  const discountPercent = hasDiscount ? calculateDiscountPercent(originalPrice, discountPrice) : 0;
  const description = apiData.product_description;
  const content = parseHtmlToText(apiData.product_content);
  const rating = parseFloat(apiData.product_diemrate) || 5;
  const images = apiData.images?.map(img => formatImageUrl(img.images_link)) || [];
  const similarProducts = apiData.ProductList?.slice(0, 3).map(product => ({
    id: product.id,
    name: product.name,
    image: formatImageUrl(product.imageSrc),
    price: product.discount > 0 ? product.discount : product.price,
    url: createProductUrl(product.name, product.id), // Tạo URL slug cho sản phẩm tương tự
  })) || [];

  // Ensure we have at least the main image
  const allImages = images.length > 0 ? images : [formatImageUrl(apiData.product_thumb)];

  // Mock review stats based on rating
  const reviewStats: ReviewStats = {
    total: 31,
    avg: rating,
    count: 31,
    stars: [
      { star: 5, count: Math.round(31 * 0.8) },
      { star: 4, count: Math.round(31 * 0.13) },
      { star: 3, count: 0 },
      { star: 2, count: Math.round(31 * 0.07) },
      { star: 1, count: 0 },
    ],
  };

  // Features processing
  const featuresLines = content.split('\n').filter(line => line.trim().length > 0);
  const summary = featuresLines.slice(0, 3).join(' ');
  const isLongDesc = featuresLines.length > 3;

  // Parse thông số kỹ thuật từ API
  const specs: ProductSpec[] = [
    { label: "Mã sản phẩm", value: apiData.product_pid },
    { label: "Thương hiệu", value: "Viettel" },
    { label: "Bảo hành", value: "12 tháng chính hãng" },
    { label: "Xuất xứ", value: "Việt Nam" },
    { label: "Tình trạng", value: "Còn hàng" },
  ];

  // Add thông số kỹ thuật from API if available
  if (apiData.product_thongsokythuat) {
    const techSpecs = parseHtmlToText(apiData.product_thongsokythuat);
    if (techSpecs.trim()) {
      specs.push({ label: "Chi tiết kỹ thuật", value: techSpecs });
    }
  }

  const handleOrderClick = () => {
    setShowOrderForm(true);
  };

  const handleQuantityChange = (newQuantity: number) => {
    setQuantity(Math.max(1, Math.min(99, newQuantity)));
  };

  return (
    <>
      <div className="w-full min-h-screen flex flex-col items-center py-10 bg-[#fafafa]">
        {/* Breadcrumb */}
        <div className="w-full max-w-6xl px-4 mb-4">
          <nav className="text-sm text-gray-500">
            <Link href="/" className="hover:text-red-600 transition-colors">Trang chủ</Link>
            <span className="mx-2">›</span>
            <Link href="/dien-thoai-thiet-bi" className="hover:text-red-600 transition-colors">Điện thoại & Thiết bị</Link>
            <span className="mx-2">›</span>
            <span className="text-red-600 font-medium">{productName}</span>
          </nav>
        </div>

        {/* MAIN 2 CỘT */}
        <div className="w-full max-w-6xl bg-white rounded-xl shadow-lg p-8 flex flex-col md:flex-row gap-12 items-center md:items-start">
          {/* BÊN TRÁI: ẢNH + THUMBNAIL + INFO */}
          <div className="flex-1 flex flex-col items-center">
            <div className="relative">
              {/* Discount badge */}
              {hasDiscount && (
                <div className="absolute top-4 left-4 z-10 bg-red-500 text-white px-3 py-1 rounded-full text-sm font-bold">
                  -{discountPercent}%
                </div>
              )}
              
              <div
                className="flex items-center justify-center bg-white rounded-2xl shadow-sm border"
                style={{
                  maxWidth: 350,
                  minWidth: 220,
                  minHeight: 320,
                  maxHeight: 420,
                  aspectRatio: "1/1.1",
                }}
              >
                <img
                  src={selectedImage}
                  alt={productName}
                  className="object-contain max-w-[260px] max-h-[360px] rounded-2xl transition-all duration-300"
                />
              </div>
            </div>
            
            {/* Thumbnail images */}
            <div className="flex gap-3 mt-5 justify-center">
              {allImages.map((img, idx) => (
                <button
                  key={img + idx}
                  onClick={() => setSelectedImage(img)}
                  className={`
                    rounded-lg bg-white border-2 transition-all duration-200 shadow-sm hover:shadow-md
                    ${selectedImage === img
                      ? "border-red-500 shadow-md"
                      : "border-gray-200 hover:border-gray-300"}
                  `}
                  style={{ width: 52, height: 52, padding: 3 }}
                >
                  <img
                    src={img}
                    alt=""
                    className="object-contain w-full h-full rounded-md"
                  />
                </button>
              ))}
            </div>
            
            {/* Social + Bảo hành + Giao hàng */}
            <div className="flex flex-col items-center gap-3 mt-6 w-full">
              <div className="flex gap-4 text-lg text-gray-500 items-center">
                <button title="Chia sẻ Facebook" className="hover:text-blue-600 transition-colors">
                  <span role="img" aria-label="Facebook">👍</span>
                </button>
                <button title="Chia sẻ Zalo" className="hover:text-blue-500 transition-colors">
                  <span role="img" aria-label="Zalo">💬</span>
                </button>
                <button title="Yêu thích" className="hover:text-red-500 transition-colors">
                  <span role="img" aria-label="Heart">🤍</span>
                </button>
                <span className="ml-2 text-base text-gray-600">
                  Đã thích 1.2k
                </span>
              </div>
              
              <div className="flex flex-wrap gap-4 items-center text-[15px] text-gray-600">
                <span className="flex items-center gap-1 text-green-600">
                  <span role="img" aria-label="Shield">🛡️</span> Bảo hành chính hãng 12 tháng
                </span>
                <span className="flex items-center gap-1 text-red-500">
                  <span role="img" aria-label="Hotline">☎️</span>
                  Hotline: <b className="ml-1">18008168</b>
                </span>
              </div>
              
              <div className="flex items-center gap-2 text-sm text-blue-700 bg-blue-50 px-3 py-2 rounded-lg">
                <span role="img" aria-label="Truck">🚚</span>
                Miễn phí giao hàng nội thành Hà Nội và TP.HCM
              </div>
              
              <div className="text-xs text-gray-400 italic text-center">
                Đối với các khu vực khác: Thời gian giao hàng 1-3 ngày làm việc
              </div>
            </div>
          </div>

          {/* BÊN PHẢI: INFO CHI TIẾT SẢN PHẨM */}
          <div className="flex-1 max-w-xl w-full">
            <div className="text-2xl font-bold text-gray-900 mb-3">{productName}</div>
            
            {/* Rating & Reviews */}
            <div className="flex items-center mb-4">
              <div className="flex text-yellow-400 mr-2">
                {[...Array(5)].map((_, i) => (
                  <span key={i} className={i < Math.round(rating) ? "text-yellow-400" : "text-gray-300"}>★</span>
                ))}
              </div>
              <span className="text-gray-900 font-semibold mr-2">{rating}/5</span>
              <span className="text-gray-500 mr-2">({reviewStats.total} đánh giá)</span>
              <span className="text-gray-400">| 1.2k lượt thích</span>
            </div>

            {/* Product description */}
            {description && (
              <div className="text-gray-600 text-sm mb-4 p-3 bg-gray-50 rounded-lg">
                {description}
              </div>
            )}
            
            {/* Quantity selector */}
            <div className="flex items-center gap-4 mb-4">
              <span className="text-base font-semibold text-gray-700">Số lượng:</span>
              <div className="flex items-center border rounded-lg">
                <button
                  onClick={() => handleQuantityChange(quantity - 1)}
                  className="w-10 h-10 flex items-center justify-center hover:bg-gray-100 transition"
                  disabled={quantity <= 1}
                >
                  −
                </button>
                <span className="w-12 text-center font-medium">{quantity}</span>
                <button
                  onClick={() => handleQuantityChange(quantity + 1)}
                  className="w-10 h-10 flex items-center justify-center hover:bg-gray-100 transition"
                >
                  +
                </button>
              </div>
            </div>
            
            {/* Color selector */}
            <div className="flex items-center gap-4 mb-6">
              <span className="text-base font-semibold text-gray-700">Màu sắc:</span>
              <div className="flex gap-2">
                {defaultColors.map((color) => (
                  <button
                    key={color.value}
                    className={`w-8 h-8 rounded-full border-2 transition-all
                      ${selectedColor.value === color.value 
                        ? "border-red-500 ring-2 ring-red-200" 
                        : "border-gray-300 hover:border-gray-400"}
                    `}
                    style={{
                      background: color.value.startsWith("#") ? color.value : `url(${color.value}) center/cover`,
                    }}
                    title={color.name}
                    onClick={() => setSelectedColor(color)}
                  />
                ))}
              </div>
            </div>
            
            {/* Price section */}
            <div className="mb-6">
              <div className="bg-red-50 border border-red-200 rounded-xl px-6 py-4">
                {hasDiscount ? (
                  <div>
                    <div className="flex items-center gap-3 mb-2">
                      <span className="text-lg text-gray-500 line-through">{formatPrice(originalPrice)}</span>
                      <span className="bg-red-500 text-white px-2 py-1 rounded text-sm font-bold">
                        -{discountPercent}%
                      </span>
                    </div>
                    <div className="text-3xl font-bold text-red-600">{formatPrice(discountPrice)}</div>
                  </div>
                ) : (
                  <div className="text-3xl font-bold text-red-600">{formatPrice(currentPrice)}</div>
                )}
                <div className="text-sm text-gray-500 mt-1">Đã bao gồm VAT</div>
              </div>
            </div>
            
            {/* Phone input for promotion */}
            <div className="flex gap-3 mb-6">
              <input
                type="tel"
                placeholder="Nhập SĐT để xem ưu đãi"
                className="flex-1 px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-red-500"
              />
              <button className="px-6 bg-orange-500 hover:bg-orange-600 text-white rounded-lg font-semibold transition">
                Xem ưu đãi
              </button>
            </div>
            
            {/* Order summary */}
            <div className="bg-gray-50 rounded-xl p-6 mb-4">
              <div className="font-bold text-lg mb-4 text-gray-900">Tóm tắt đơn hàng</div>
              <div className="space-y-2 text-gray-700">
                <div className="flex justify-between">
                  <span>Đơn giá:</span>
                  <span className="font-medium">{formatPrice(currentPrice)}</span>
                </div>
                <div className="flex justify-between">
                  <span>Số lượng:</span>
                  <span className="font-medium">{quantity}</span>
                </div>
                <div className="flex justify-between text-sm text-gray-600">
                  <span>Màu sắc:</span>
                  <span>{selectedColor.name}</span>
                </div>
                <hr className="my-3" />
                <div className="flex justify-between font-bold text-xl text-red-600">
                  <span>Tổng cộng:</span>
                  <span>{formatPrice(currentPrice * quantity)}</span>
                </div>
              </div>
              
              <button 
                onClick={handleOrderClick}
                className="w-full mt-6 bg-red-600 hover:bg-red-700 text-white font-bold py-4 rounded-xl text-lg transition-all transform hover:scale-[1.02] active:scale-[0.98]"
              >
                🛒 Đặt hàng ngay
              </button>
              
              <div className="flex gap-3 mt-3">
                <button className="flex-1 border border-red-600 text-red-600 py-3 rounded-xl font-semibold hover:bg-red-50 transition">
                  Thêm vào giỏ
                </button>
                <button className="flex-1 border border-blue-600 text-blue-600 py-3 rounded-xl font-semibold hover:bg-blue-50 transition">
                  Mua trả góp
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* SECTION: THÔNG SỐ KỸ THUẬT */}
        <div className="w-full max-w-4xl mx-auto mt-10">
          <div className="text-2xl font-bold mb-6 text-gray-900">📋 Thông số kỹ thuật</div>
          <div className="bg-white rounded-xl shadow-lg overflow-hidden">
            <table className="w-full">
              <tbody>
                {specs.map((spec, idx) => (
                  <tr
                    key={spec.label}
                    className={`${idx % 2 === 0 ? "bg-gray-50" : "bg-white"} hover:bg-blue-50 transition`}
                  >
                    <td className="px-6 py-4 w-1/3 font-semibold text-gray-700 border-r">{spec.label}</td>
                    <td className="px-6 py-4 text-gray-600">{spec.value}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* SECTION: ĐẶC ĐIỂM NỔI BẬT */}
        {content && (
          <div className="w-full max-w-4xl mx-auto mt-10">
            <div className="text-2xl font-bold mb-6 text-gray-900">✨ Đặc điểm nổi bật</div>
            <div className="bg-white rounded-xl shadow-lg p-8">
              <div className="text-gray-700 leading-relaxed text-base">
                {!showAllFeatures && isLongDesc ? (
                  <>
                    <div className="mb-4">{summary}...</div>
                    <button
                      className="inline-flex items-center px-4 py-2 border border-gray-300 rounded-lg text-sm font-semibold text-gray-700 hover:bg-gray-50 transition"
                      onClick={() => setShowAllFeatures(true)}
                    >
                      <span className="mr-2">📖</span>
                      Xem thêm nội dung
                    </button>
                  </>
                ) : (
                  <>
                    <div className="space-y-4">
                      {featuresLines.map((line, i) => (
                        <div key={i} className="text-gray-700">{line}</div>
                      ))}
                    </div>
                    {isLongDesc && (
                      <button
                        className="inline-flex items-center px-4 py-2 border border-gray-300 rounded-lg text-sm font-semibold text-gray-700 hover:bg-gray-50 transition mt-4"
                        onClick={() => setShowAllFeatures(false)}
                      >
                        <span className="mr-2">📄</span>
                        Thu gọn
                      </button>
                    )}
                  </>
                )}
              </div>
            </div>
          </div>
        )}

        {/* SECTION: ĐÁNH GIÁ */}
        <div className="w-full max-w-6xl mx-auto mt-16">
          <div className="text-2xl font-bold mb-6 text-gray-900">⭐ Đánh giá sản phẩm</div>
          <div className="bg-white rounded-xl shadow-lg flex flex-col md:flex-row gap-8 p-8">
            {/* Tổng quan */}
            <div className="flex-1 flex flex-col items-center justify-center min-w-[240px] text-center">
              <div className="text-5xl text-orange-500 font-bold mb-2">{rating}</div>
              <div className="text-xl text-gray-900 font-semibold mb-2">trên 5</div>
              <div className="flex text-orange-500 text-2xl mb-2">
                {[...Array(5)].map((_, i) => (
                  <span key={i} className={i < Math.round(rating) ? "text-orange-500" : "text-gray-300"}>★</span>
                ))}
              </div>
              <div className="text-gray-500 text-sm">{reviewStats.total} đánh giá | 0 bình luận</div>
            </div>
            
            {/* Biểu đồ đánh giá */}
            <div className="flex-1 flex flex-col justify-center min-w-[280px]">
              {reviewStats.stars.map(({ star, count }) => (
                <div key={star} className="flex items-center text-base mb-2">
                  <span className="w-4 font-semibold text-gray-700">{star}</span>
                  <span className="text-orange-500 text-lg mx-2">★</span>
                  <div className="flex-1 h-3 mx-3 bg-gray-200 rounded-full overflow-hidden">
                    <div
                      className="bg-orange-500 h-3 rounded-full transition-all duration-500"
                      style={{ width: (count / (reviewStats.total || 1)) * 100 + "%" }}
                    />
                  </div>
                  <span className="w-8 text-gray-600 text-sm">{count}</span>
                </div>
              ))}
            </div>
            
            {/* Viết đánh giá */}
            <div className="flex-1 flex flex-col items-center justify-center min-w-[240px] text-center">
              <div className="mb-3 text-gray-700 font-medium">Viết đánh giá của bạn</div>
              <div className="text-3xl mb-4">
                {[1, 2, 3, 4, 5].map(i => (
                  <button key={i} className="text-gray-300 hover:text-orange-400 transition-colors cursor-pointer">★</button>
                ))}
              </div>
              <button className="px-8 py-3 bg-orange-500 hover:bg-orange-600 text-white rounded-xl font-bold transition">
                ✍️ Viết đánh giá
              </button>
            </div>
          </div>
        </div>

        {/* SECTION: SẢN PHẨM TƯƠNG TỰ */}
        {similarProducts.length > 0 && (
          <div className="w-full max-w-6xl mx-auto mt-16 mb-12">
            <div className="flex justify-between items-center mb-8">
              <div className="text-2xl font-bold text-gray-900">🔥 Sản phẩm tương tự</div>
              <Link href="/dien-thoai-thiet-bi" className="text-red-600 font-semibold hover:underline transition">
                Xem tất cả →
              </Link>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {similarProducts.map((product, idx) => (
                <Link
                  key={`similar-${product.id}-${idx}`}
                  href={product.url}
                  className="bg-white rounded-xl border-2 border-gray-100 shadow-sm hover:shadow-lg transition-all cursor-pointer p-6 text-center hover:border-red-200 block"
                >
                  <img
                    src={product.image}
                    alt={product.name}
                    className="object-contain w-32 h-40 mx-auto mb-4"
                  />
                  <div className="font-medium text-gray-800 mb-3 min-h-[48px] flex items-center justify-center text-sm">
                    {product.name}
                  </div>
                  <div className="text-xl font-bold text-red-600">{formatPrice(product.price)}</div>
                  <button className="mt-3 w-full bg-red-600 text-white py-2 rounded-lg hover:bg-red-700 transition">
                    Xem chi tiết
                  </button>
                </Link>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* ORDER FORM MODAL */}
      <OrderForm
        isOpen={showOrderForm}
        onClose={() => setShowOrderForm(false)}
        productData={{
          id: apiData.product_id,
          name: productName,
          price: currentPrice,
          quantity: quantity,
          color: selectedColor.name,
          image: selectedImage,
        }}
      />
    </>
  );
}
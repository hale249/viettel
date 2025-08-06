import Image from "next/image";
import Link from "next/link";
import { 
  formatProductImageUrl, 
  formatProductPrice, 
  calculateProductDiscount,
  getCurrentPrice,
  hasDiscount,
  createProductUrlFromApi,
  type ProductListItem 
} from "@/lib/ProductListApi";

interface ProductCardProps {
  product: ProductListItem;
  className?: string;
}

export default function ProductCard({ product, className = "" }: ProductCardProps) {
  const currentPrice = getCurrentPrice(product);
  const isDiscounted = hasDiscount(product);
  const discountPercent = isDiscounted ? calculateProductDiscount(product.price, product.discount) : 0;
  const imageUrl = formatProductImageUrl(product.imageSrc);
  
  // Sử dụng link từ API thay vì tạo slug
  const productUrl = createProductUrlFromApi(product.link);

  return (
    <Link href={productUrl}>
      <div 
        className={`bg-white shadow-lg p-3 sm:p-4 lg:p-5 flex flex-col items-center hover:shadow-xl transition-all duration-300 cursor-pointer transform hover:-translate-y-1 border border-gray-100 group relative ${className}`}
        style={{ borderRadius: '1rem 1rem 1rem 0' }}
      >
        {/* Discount Badge */}
        {isDiscounted && (
          <div className="absolute top-2 left-2 bg-red-500 text-white px-2 py-1 rounded-full text-xs font-bold z-10">
            -{discountPercent}%
          </div>
        )}

        {/* Product Badge */}
        {product.badge && (
          <div className="absolute top-2 right-2 bg-blue-500 text-white px-2 py-1 rounded-full text-xs font-bold z-10">
            {product.badge}
          </div>
        )}

        {/* Product Image */}
        <div className="relative w-24 h-28 sm:w-28 sm:h-32 lg:w-32 lg:h-36 mb-2 sm:mb-3 transition-transform duration-300 group-hover:scale-105">
          <Image 
            src={imageUrl} 
            alt={product.name} 
            fill 
            style={{ objectFit: "contain" }} 
            sizes="(max-width: 640px) 96px, (max-width: 1024px) 112px, 128px"
            className="transition-transform duration-300"
            onError={(e) => {
              // Fallback image nếu không load được
              e.currentTarget.src = '/images/placeholder-product.jpg';
            }}
          />
        </div>

        {/* Product Name */}
        <h3 className="text-xs sm:text-sm lg:text-base text-gray-800 font-semibold text-center mb-2 sm:mb-3 line-clamp-2 min-h-[2.5rem] sm:min-h-[3rem] lg:min-h-[3.5rem] leading-tight group-hover:text-primary-600 transition-colors">
          {product.name}
        </h3>

        {/* Price Section */}
        <div className="mt-auto w-full">
          {isDiscounted ? (
            <div className="text-center mb-2">
              <p className="text-xs sm:text-sm text-gray-400 line-through">
                {formatProductPrice(product.price)}
              </p>
              <p className="text-base sm:text-lg lg:text-xl font-bold text-red-600">
                {formatProductPrice(product.discount)}
              </p>
            </div>
          ) : (
            <p className="text-base sm:text-lg lg:text-xl font-bold text-primary-600 text-center mb-2">
              {formatProductPrice(currentPrice)}
            </p>
          )}

          {/* Action Button */}
          <button 
            className="mt-2 sm:mt-3 w-full bg-primary-600 text-white py-1.5 sm:py-2 px-3 sm:px-4 rounded-lg text-xs sm:text-sm font-medium hover:bg-primary-700 transition-colors duration-300 opacity-0 group-hover:opacity-100 transform translate-y-2 group-hover:translate-y-0"
            onClick={(e) => {
              e.preventDefault();
              e.stopPropagation();
              window.location.href = productUrl;
            }}
          >
            Xem chi tiết
          </button>
        </div>

        {/* CSS cho line-clamp nếu chưa có */}
        <style jsx>{`
          .line-clamp-2 {
            display: -webkit-box;
            -webkit-line-clamp: 2;
            -webkit-box-orient: vertical;
            overflow: hidden;
          }
          .text-primary-600 { 
            color: var(--color-primary-600, #084B87); 
          }
          .bg-primary-600 { 
            background-color: var(--color-primary-600, #084B87); 
          }
          .bg-primary-700 { 
            background-color: var(--color-primary-700, #073A6B); 
          }
          .hover\\:bg-primary-700:hover { 
            background-color: var(--color-primary-700, #073A6B); 
          }
          .group:hover .group-hover\\:text-primary-600 {
            color: var(--color-primary-600, #084B87);
          }
        `}</style>
      </div>
    </Link>
  );
}
"use client";
import { useParams } from 'next/navigation';
import { useEffect, useState } from 'react';
import { findProductBySlug } from '@/lib/ProductListApi';
import ProductDetail from '@/components/common/ProductDetail';
import Link from 'next/link';

export default function ProductSlugPage() {
  const params = useParams();
  const productSlug = params.slug as string;
  
  const [productId, setProductId] = useState<number | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const loadProduct = async () => {
      if (!productSlug) {
        setError('Không tìm thấy sản phẩm');
        setIsLoading(false);
        return;
      }

      try {
        // Tìm sản phẩm theo slug từ API
        const product = await findProductBySlug(productSlug);
        
        if (!product) {
          setError('Không tìm thấy sản phẩm với slug này');
          setIsLoading(false);
          return;
        }

        setProductId(product.id);
        setIsLoading(false);
      } catch (err) {
        console.error('Error finding product:', err);
        setError('Có lỗi khi tải sản phẩm');
        setIsLoading(false);
      }
    };

    loadProduct();
  }, [productSlug]);

  // Loading state
  if (isLoading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Đang tải sản phẩm...</p>
        </div>
      </div>
    );
  }

  // Error state
  if (error || !productId) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center max-w-md mx-auto p-6">
          <div className="text-red-500 text-6xl mb-4">⚠️</div>
          <h2 className="text-xl font-bold text-gray-900 mb-2">Không tìm thấy sản phẩm</h2>
          <p className="text-gray-600 mb-6">{error}</p>
          <div className="space-y-3">
            <button 
              onClick={() => window.location.reload()}
              className="block w-full px-6 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors"
            >
              Thử lại
            </button>
            <Link 
              href="/dien-thoai-thiet-bi"
              className="block w-full px-6 py-2 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300 transition-colors text-center"
            >
              Quay lại danh sách sản phẩm
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return <ProductDetail productId={productId} />;
}
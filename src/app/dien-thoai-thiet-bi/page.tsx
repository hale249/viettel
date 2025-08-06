"use client";
import { useState, useEffect } from "react";
import ProductCard from "@/components/common/ProductCard";
import ProductFilters from "@/components/common/ProductFilters";
import { 
  fetchFilteredProducts, 
  debugProductList,
  type ProductListItem, 
  type ProductFilters as FilterType 
} from "@/lib/ProductListApi";

export default function ViettelProductPage() {
  // States
  const [products, setProducts] = useState<ProductListItem[]>([]);
  const [filteredProducts, setFilteredProducts] = useState<ProductListItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [currentPage, setCurrentPage] = useState(1);
  const [productsPerPage] = useState(12);

  // Load initial products
  useEffect(() => {
    const loadProducts = async () => {
      try {
        setLoading(true);
        setError(null);
        
        const productData = await fetchFilteredProducts();
        setProducts(productData);
        setFilteredProducts(productData);
        
        // Debug log
        debugProductList(productData);
      } catch (err) {
        console.error('Error loading products:', err);
        setError(err instanceof Error ? err.message : 'Không thể tải danh sách sản phẩm');
      } finally {
        setLoading(false);
      }
    };

    loadProducts();
  }, []);

  // Handle filter changes
  const handleFiltersChange = async (newFilters: FilterType) => {
    try {
      setLoading(true);
      setCurrentPage(1); // Reset to first page
      
      const filtered = await fetchFilteredProducts(newFilters);
      setFilteredProducts(filtered);
    } catch (err) {
      console.error('Error applying filters:', err);
      setError('Có lỗi khi lọc sản phẩm');
    } finally {
      setLoading(false);
    }
  };

  // Pagination
  const indexOfLastProduct = currentPage * productsPerPage;
  const indexOfFirstProduct = indexOfLastProduct - productsPerPage;
  const currentProducts = filteredProducts.slice(indexOfFirstProduct, indexOfLastProduct);
  const totalPages = Math.ceil(filteredProducts.length / productsPerPage);

  const handlePageChange = (pageNumber: number) => {
    setCurrentPage(pageNumber);
    // Scroll to top
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Loading state
  if (loading && products.length === 0) {
    return (
      <main className="bg-gray-50 min-h-screen">
        <div className="max-w-7xl mx-auto px-4 py-8">
          <div className="flex items-center justify-center min-h-[400px]">
            <div className="text-center">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600 mx-auto mb-4"></div>
              <p className="text-gray-600">Đang tải danh sách sản phẩm...</p>
            </div>
          </div>
        </div>
      </main>
    );
  }

  // Error state
  if (error && products.length === 0) {
    return (
      <main className="bg-gray-50 min-h-screen">
        <div className="max-w-7xl mx-auto px-4 py-8">
          <div className="flex items-center justify-center min-h-[400px]">
            <div className="text-center">
              <div className="text-red-500 text-6xl mb-4">⚠️</div>
              <h2 className="text-xl font-semibold text-gray-900 mb-2">Không thể tải sản phẩm</h2>
              <p className="text-gray-600 mb-4">{error}</p>
              <button 
                onClick={() => window.location.reload()} 
                className="px-6 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition"
              >
                Thử lại
              </button>
            </div>
          </div>
        </div>
      </main>
    );
  }

  return (
    <main className="bg-gray-50 min-h-screen">
      <div className="max-w-7xl mx-auto px-3 sm:px-4 lg:px-8 py-6 sm:py-8">
        {/* Breadcrumb */}
        <nav className="text-xs sm:text-sm text-gray-500 mb-4 sm:mb-6">
          <span className="hover:text-primary-600 cursor-pointer transition-colors">Trang chủ</span> 
          <span className="mx-2">›</span> 
          <span className="text-primary-600 font-medium">Điện thoại thiết bị</span>
        </nav>

        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-6 sm:mb-8">
          <h1 className="text-xl sm:text-2xl lg:text-3xl font-bold text-gray-900 mb-4 sm:mb-0">
            Điện thoại & Thiết bị
          </h1>
          
          {/* Quick Stats */}
          <div className="flex items-center gap-4 text-sm text-gray-600">
            <span className="bg-white px-3 py-1 rounded-full border">
              📦 {products.length} sản phẩm
            </span>
            {filteredProducts.length !== products.length && (
              <span className="bg-blue-50 text-blue-700 px-3 py-1 rounded-full border border-blue-200">
                🔍 {filteredProducts.length} kết quả
              </span>
            )}
          </div>
        </div>

        {/* Filters */}
        <ProductFilters 
          onFiltersChange={handleFiltersChange}
          totalProducts={filteredProducts.length}
          loading={loading}
        />

        {/* No Results */}
        {!loading && filteredProducts.length === 0 && (
          <div className="text-center py-12">
            <div className="text-gray-400 text-6xl mb-4">🔍</div>
            <h3 className="text-lg font-semibold text-gray-900 mb-2">
              Không tìm thấy sản phẩm
            </h3>
            <p className="text-gray-600 mb-4">
              Thử thay đổi bộ lọc hoặc từ khóa tìm kiếm
            </p>
            <button
              onClick={() => handleFiltersChange({})}
              className="px-6 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition"
            >
              Xem tất cả sản phẩm
            </button>
          </div>
        )}

        {/* Products Grid */}
        {currentProducts.length > 0 && (
          <>
            {/* Results Info */}
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-4 sm:mb-6">
              <p className="text-sm sm:text-base text-gray-600 mb-2 sm:mb-0">
                Hiển thị {indexOfFirstProduct + 1}-{Math.min(indexOfLastProduct, filteredProducts.length)} 
                của <span className="font-medium text-primary-600">{filteredProducts.length}</span> sản phẩm
              </p>
              
              {loading && (
                <div className="flex items-center gap-2 text-sm text-gray-500">
                  <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-primary-600"></div>
                  Đang cập nhật...
                </div>
              )}
            </div>

            {/* Grid sản phẩm */}
            <section className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-4 lg:gap-6 mb-8">
              {currentProducts.map((product) => (
                <ProductCard 
                  key={product.id} 
                  product={product}
                  className={loading ? "opacity-50" : ""}
                />
              ))}
            </section>

            {/* Pagination */}
            {totalPages > 1 && (
              <div className="flex items-center justify-center gap-2 mb-8">
                {/* Previous Button */}
                <button
                  onClick={() => handlePageChange(currentPage - 1)}
                  disabled={currentPage === 1}
                  className="px-3 py-2 text-sm font-medium text-gray-500 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  ‹ Trước
                </button>

                {/* Page Numbers */}
                {Array.from({ length: totalPages }, (_, i) => i + 1).map((pageNumber) => {
                  // Show first, last, current, and adjacent pages
                  if (
                    pageNumber === 1 ||
                    pageNumber === totalPages ||
                    Math.abs(pageNumber - currentPage) <= 1
                  ) {
                    return (
                      <button
                        key={pageNumber}
                        onClick={() => handlePageChange(pageNumber)}
                        className={`px-3 py-2 text-sm font-medium rounded-lg transition ${
                          pageNumber === currentPage
                            ? 'bg-primary-600 text-white'
                            : 'text-gray-700 bg-white border border-gray-300 hover:bg-gray-50'
                        }`}
                      >
                        {pageNumber}
                      </button>
                    );
                  }
                  
                  // Show dots for gaps
                  if (
                    pageNumber === currentPage - 2 ||
                    pageNumber === currentPage + 2
                  ) {
                    return (
                      <span key={pageNumber} className="px-2 py-2 text-sm text-gray-500">
                        ...
                      </span>
                    );
                  }
                  
                  return null;
                })}

                {/* Next Button */}
                <button
                  onClick={() => handlePageChange(currentPage + 1)}
                  disabled={currentPage === totalPages}
                  className="px-3 py-2 text-sm font-medium text-gray-500 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  Sau ›
                </button>
              </div>
            )}
          </>
        )}

        {/* Load More Button (Alternative to pagination) */}
        {false && filteredProducts.length > currentProducts.length && (
          <div className="text-center mt-8 sm:mt-12">
            <button 
              onClick={() => setCurrentPage(prev => prev + 1)}
              disabled={loading}
              className="bg-primary-600 text-white px-6 sm:px-8 py-3 sm:py-4 rounded-xl font-medium text-sm sm:text-base hover:bg-primary-700 transition-all duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 group disabled:opacity-50"
            >
              {loading ? (
                <>
                  <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white inline-block mr-2"></div>
                  Đang tải...
                </>
              ) : (
                <>
                  Xem thêm sản phẩm
                  <svg className="w-4 h-4 inline-block ml-2 transform group-hover:translate-x-1 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                  </svg>
                </>
              )}
            </button>
          </div>
        )}

        {/* Back to Top */}
        {currentPage > 1 && (
          <div className="fixed bottom-6 right-6 z-50">
            <button
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
              className="bg-primary-600 text-white p-3 rounded-full shadow-lg hover:bg-primary-700 transition-all duration-300 hover:scale-110"
              title="Về đầu trang"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 10l7-7m0 0l7 7m-7-7v18" />
              </svg>
            </button>
          </div>
        )}
      </div>

      {/* Global Styles */}
      <style jsx>{`
        /* Primary color utilities */
        .text-primary-600 { color: var(--color-primary-600, #084B87); }
        .bg-primary-600 { background-color: var(--color-primary-600, #084B87); }
        .bg-primary-700 { background-color: var(--color-primary-700, #073A6B); }
        .border-primary-500 { border-color: var(--color-primary-500, #0A65B7); }
        .ring-primary-500 { --tw-ring-color: var(--color-primary-500, #0A65B7); }
        
        .hover\\:text-primary-600:hover { color: var(--color-primary-600, #084B87); }
        .hover\\:bg-primary-700:hover { background-color: var(--color-primary-700, #073A6B); }
        .focus\\:ring-primary-500:focus { --tw-ring-color: var(--color-primary-500, #0A65B7); }
        .focus\\:border-primary-500:focus { border-color: var(--color-primary-500, #0A65B7); }
      `}</style>
    </main>
  );
}
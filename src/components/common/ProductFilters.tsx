'use client';
import { useState } from 'react';
import { 
  getProductCategories, 
  getPriceRanges, 
  getSortOptions,
  type ProductFilters 
} from '@/lib/ProductListApi';

interface ProductFiltersProps {
  onFiltersChange: (filters: ProductFilters) => void;
  totalProducts: number;
  loading?: boolean;
}

export default function ProductFilters({ 
  onFiltersChange, 
  totalProducts,
  loading = false 
}: ProductFiltersProps) {
  const [filters, setFilters] = useState<ProductFilters>({
    priceRange: 'all',
    category: 'all',
    sortBy: 'default',
    search: '',
  });

  const handleFilterChange = <K extends keyof ProductFilters>(
    key: K, 
    value: ProductFilters[K]
  ) => {
    const newFilters = { ...filters, [key]: value };
    setFilters(newFilters);
    onFiltersChange(newFilters);
  };

  const handleSearchChange = (value: string) => {
    const newFilters = { ...filters, search: value };
    setFilters(newFilters);
    // Debounce search
    const timeoutId = setTimeout(() => {
      onFiltersChange(newFilters);
    }, 500);
    
    return () => clearTimeout(timeoutId);
  };

  const resetFilters = () => {
    const resetFilters: ProductFilters = {
      priceRange: 'all',
      category: 'all', 
      sortBy: 'default',
      search: '',
    };
    setFilters(resetFilters);
    onFiltersChange(resetFilters);
  };

  const categories = getProductCategories();
  const priceRanges = getPriceRanges();
  const sortOptions = getSortOptions();

  return (
    <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4 mb-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-4">
        <h2 className="text-lg font-semibold text-gray-900 mb-2 sm:mb-0">
          Bộ lọc sản phẩm
        </h2>
        <div className="flex items-center gap-4">
          <span className="text-sm text-gray-600">
            {loading ? 'Đang tải...' : `${totalProducts} sản phẩm`}
          </span>
          <button
            onClick={resetFilters}
            className="text-sm text-red-600 hover:text-red-700 font-medium"
          >
            Đặt lại
          </button>
        </div>
      </div>

      {/* Filters Row */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Search */}
        <div className="lg:col-span-1">
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Tìm kiếm
          </label>
          <input
            type="text"
            value={filters.search || ''}
            onChange={(e) => handleSearchChange(e.target.value)}
            placeholder="Tên sản phẩm..."
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-primary-500 text-sm"
          />
        </div>

        {/* Category Filter */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Loại sản phẩm
          </label>
          <select
            value={filters.category || 'all'}
            onChange={(e) => handleFilterChange('category', e.target.value as ProductFilters['category'])}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-primary-500 text-sm bg-white"
          >
            {categories.map((category) => (
              <option key={category.value || 'all'} value={category.value || 'all'}>
                {category.label}
              </option>
            ))}
          </select>
        </div>

        {/* Price Range Filter */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Khoảng giá
          </label>
          <select
            value={filters.priceRange || 'all'}
            onChange={(e) => handleFilterChange('priceRange', e.target.value as ProductFilters['priceRange'])}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-primary-500 text-sm bg-white"
          >
            {priceRanges.map((range) => (
              <option key={range.value || 'all'} value={range.value || 'all'}>
                {range.label}
              </option>
            ))}
          </select>
        </div>

        {/* Sort Filter */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Sắp xếp
          </label>
          <select
            value={filters.sortBy || 'default'}
            onChange={(e) => handleFilterChange('sortBy', e.target.value as ProductFilters['sortBy'])}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-primary-500 text-sm bg-white"
          >
            {sortOptions.map((option) => (
              <option key={option.value || 'default'} value={option.value || 'default'}>
                {option.label}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Active Filters Display */}
      {(filters.search || 
        filters.category !== 'all' || 
        filters.priceRange !== 'all' || 
        filters.sortBy !== 'default') && (
        <div className="mt-4 pt-4 border-t border-gray-200">
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-sm text-gray-600">Bộ lọc đang áp dụng:</span>
            
            {filters.search && (
              <span className="inline-flex items-center px-3 py-1 rounded-full text-sm bg-blue-100 text-blue-800">
                Tìm: &quot;{filters.search}&quot;
                <button
                  type="button"
                  onClick={() => handleFilterChange('search', '')}
                  className="ml-2 text-blue-600 hover:text-blue-800"
                >
                  ×
                </button>
              </span>
            )}
            
            {filters.category !== 'all' && (
              <span className="inline-flex items-center px-3 py-1 rounded-full text-sm bg-green-100 text-green-800">
                {categories.find(c => c.value === filters.category)?.label}
                <button
                  type="button"
                  onClick={() => handleFilterChange('category', 'all')}
                  className="ml-2 text-green-600 hover:text-green-800"
                >
                  ×
                </button>
              </span>
            )}
            
            {filters.priceRange !== 'all' && (
              <span className="inline-flex items-center px-3 py-1 rounded-full text-sm bg-yellow-100 text-yellow-800">
                {priceRanges.find(p => p.value === filters.priceRange)?.label}
                <button
                  type="button"
                  onClick={() => handleFilterChange('priceRange', 'all')}
                  className="ml-2 text-yellow-600 hover:text-yellow-800"
                >
                  ×
                </button>
              </span>
            )}
            
            {filters.sortBy !== 'default' && (
              <span className="inline-flex items-center px-3 py-1 rounded-full text-sm bg-purple-100 text-purple-800">
                {sortOptions.find(s => s.value === filters.sortBy)?.label}
                <button
                  type="button"
                  onClick={() => handleFilterChange('sortBy', 'default')}
                  className="ml-2 text-purple-600 hover:text-purple-800"
                >
                  ×
                </button>
              </span>
            )}
          </div>
        </div>
      )}

      <style jsx>{`
        .focus\\:ring-primary-500:focus { 
          --tw-ring-color: var(--color-primary-500, #0A65B7); 
        }
        .focus\\:border-primary-500:focus { 
          border-color: var(--color-primary-500, #0A65B7); 
        }
      `}</style>
    </div>
  );
}
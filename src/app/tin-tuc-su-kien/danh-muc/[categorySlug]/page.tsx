"use client";
import React, { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { useParams, useSearchParams } from "next/navigation";
import { NewsTabsApi, type NewsItem } from "@/lib/NewsTabsApi";
import { CategoryNewsApi, type CategoryNewsItem } from "@/lib/CategoryNews";
import {
  formatImageUrl,
  handleImageError,
  shouldShowImage,
  getPlaceholderClassName,
  getPlaceholderIconPath,
} from "@/lib/imageUtils";

const CategoryPage = () => {
  const params = useParams();
  const searchParams = useSearchParams();

  // Get category slug and page from URL
  const categorySlug = params.categorySlug as string;
  const urlPage = parseInt(searchParams.get("p") || "1"); // UI page (1-based)

  // States
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [news, setNews] = useState<(NewsItem | CategoryNewsItem)[]>([]);
  const [categoryLabel, setCategoryLabel] = useState<string>("");
  const [pagination, setPagination] = useState({
    total: 0,
    page: 1,
    totalPages: 1,
    hasMore: false,
  });
  const [loadingMore, setLoadingMore] = useState(false);

  // Utility functions
  const formatDate = (timestamp: string): string => {
    try {
      if (!timestamp || timestamp === "null") {
        return "Chưa cập nhật";
      }

      const date = new Date(parseInt(timestamp) * 1000);

      if (isNaN(date.getTime())) {
        return "Chưa cập nhật";
      }

      const days = [
        "Chủ nhật",
        "Thứ hai",
        "Thứ ba",
        "Thứ tư",
        "Thứ năm",
        "Thứ sáu",
        "Thứ bảy",
      ];
      const dayName = days[date.getDay()];
      const day = date.getDate().toString().padStart(2, "0");
      const month = (date.getMonth() + 1).toString().padStart(2, "0");
      const year = date.getFullYear();

      return `${dayName}, ${day}/${month}/${year}`;
    } catch (error) {
      console.error("Error formatting date:", error);
      return "Ngày không xác định";
    }
  };

  const convertNewsItem = (item: NewsItem | CategoryNewsItem) => ({
    id: item.id,
    image: formatImageUrl(item.image),
    date: formatDate(item.date || ""),
    title: item.title,
    category: item.category,
    link: `/tin-tuc-su-kien/${item.link}`,
  });

  // Get category label from tabs API
  const fetchCategoryLabel = async () => {
    try {
      const tabs = await NewsTabsApi.getTabs();
      const tab = tabs.find((t) => t.key === categorySlug);
      if (tab) {
        setCategoryLabel(tab.label);
      } else if (categorySlug === "tat-ca") {
        setCategoryLabel("Tất cả");
      } else {
        setCategoryLabel("Danh mục");
      }
    } catch (error) {
      console.error("Error fetching category label:", error);
      setCategoryLabel("Danh mục");
    }
  };

  // Fetch category news
  const fetchCategoryNews = async (
    uiPage: number = 1, // UI page (1-based)
    append: boolean = false
  ) => {
    try {
      if (!append) {
        setLoading(true);
        setError(null);
      } else {
        setLoadingMore(true);
      }

      console.log(
        `🔄 Fetching category news - UI page: ${uiPage}, API page: ${
          uiPage - 1
        }`
      );

      let newsData: (NewsItem | CategoryNewsItem)[] = [];
      let totalItems = 0;
      let totalPages = 1;
      let pageNumber = uiPage;

      if (categorySlug === "tat-ca") {
        // For "All" category, use NewsTabsApi
        console.log("🔄 Fetching all news from NewsTabsApi...");
        const allNews = await NewsTabsApi.getHomepageNewsList();

        // Simulate pagination for "All" category
        const itemsPerPage = 12;
        const startIndex = (uiPage - 1) * itemsPerPage; // Convert UI page to 0-based index
        const endIndex = startIndex + itemsPerPage;

        newsData = allNews.slice(startIndex, endIndex);
        totalItems = allNews.length;
        totalPages = Math.ceil(totalItems / itemsPerPage);
      } else {
        // For specific category, use CategoryNewsApi with 0-based page
        console.log("🔄 Fetching category news from CategoryNewsApi...");
        console.log(`📄 Category: ${categorySlug}, API page: ${uiPage - 1}`);

        const categoryResponse = await CategoryNewsApi.getNewsByCategorySlug(
          categorySlug,
          uiPage - 1 // Convert UI page to API page (0-based)
        );

        if (categoryResponse) {
          newsData = categoryResponse.data.NEWS_LIST;
          totalItems = categoryResponse.data.total;
          totalPages = Math.ceil(totalItems / categoryResponse.data.itempage);
          // Note: API returns 0-based page, but we display 1-based
          pageNumber = parseInt(categoryResponse.data.page) + 1;

          console.log(
            `📊 API returned: page=${categoryResponse.data.page} (0-based), converting to UI page=${pageNumber}`
          );

          // Update category label from API response
          if (categoryResponse.data.category) {
            setCategoryLabel(categoryResponse.data.category);
          }
        }
      }

      // Update state
      if (append) {
        setNews((prev) => [...prev, ...newsData]);
      } else {
        setNews(newsData);
      }

      setPagination({
        total: totalItems,
        page: pageNumber,
        totalPages: totalPages,
        hasMore: pageNumber < totalPages,
      });

      console.log("✅ Category data loaded:", {
        category: categorySlug,
        uiPage: pageNumber,
        newsCount: newsData.length,
        total: totalItems,
        totalPages,
        hasMore: pageNumber < totalPages,
      });
    } catch (err) {
      console.error("❌ Error fetching category news:", err);
      setError(err instanceof Error ? err.message : "Không thể tải tin tức");
    } finally {
      setLoading(false);
      setLoadingMore(false);
    }
  };

  // Load more news
  const handleLoadMore = () => {
    if (pagination.hasMore && !loadingMore) {
      fetchCategoryNews(pagination.page + 1, true);
    }
  };

  // Initial load
  useEffect(() => {
    fetchCategoryLabel();
    fetchCategoryNews(urlPage); // Use UI page
  }, [categorySlug, urlPage]);

  // Convert news items
  const convertedNews = news.map(convertNewsItem);

  // Component for rendering image with fallback
  const NewsImage = ({
    src,
    alt,
    className,
    children,
  }: {
    src: string;
    alt: string;
    className?: string;
    children?: React.ReactNode;
  }) => (
    <div className="relative w-full h-full">
      {shouldShowImage(src) ? (
        <Image
          src={src}
          alt={alt}
          fill
          className={className}
          onError={handleImageError("news")}
          unoptimized
        />
      ) : null}

      <div
        className={`image-placeholder ${
          shouldShowImage(src) ? "hidden" : ""
        } ${getPlaceholderClassName()}`}
      >
        <div className="text-primary-600 text-center">
          <svg
            className="w-8 h-8 mx-auto mb-1 opacity-50"
            fill="currentColor"
            viewBox="0 0 24 24"
          >
            <path d={getPlaceholderIconPath()} />
          </svg>
          <p className="text-xs font-medium opacity-70">Tin tức</p>
        </div>
      </div>

      {children}
    </div>
  );

  // Loading
  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Đang tải tin tức...</p>
        </div>
      </div>
    );
  }

  // Error
  if (error) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center max-w-md mx-auto p-6">
          <div className="text-red-500 text-6xl mb-4">⚠️</div>
          <h2 className="text-xl font-bold text-gray-900 mb-2">
            Có lỗi xảy ra
          </h2>
          <p className="text-gray-600 mb-4">{error}</p>
          <button
            onClick={() => window.location.reload()}
            className="px-6 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors"
          >
            Thử lại
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Breadcrumb */}
      <div className="bg-white border-b">
        <div className="max-w-7xl mx-auto px-3 sm:px-4 lg:px-8 py-2 sm:py-3">
          <div className="flex items-center text-xs sm:text-sm">
            <Link
              href="/"
              className="text-gray-500 hover:text-gray-700 transition-colors"
            >
              Trang chủ
            </Link>
            <svg
              className="w-3 h-3 sm:w-4 sm:h-4 mx-2 text-gray-400"
              fill="currentColor"
              viewBox="0 0 24 24"
            >
              <path d="M9 5l7 7-7 7" />
            </svg>
            <Link
              href="/tin-tuc-su-kien"
              className="text-gray-500 hover:text-gray-700 transition-colors"
            >
              Tin tức sự kiện
            </Link>
            <svg
              className="w-3 h-3 sm:w-4 sm:h-4 mx-2 text-gray-400"
              fill="currentColor"
              viewBox="0 0 24 24"
            >
              <path d="M9 5l7 7-7 7" />
            </svg>
            <span className="text-primary-600 font-medium">
              {categoryLabel || "Danh mục"}
            </span>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-3 sm:px-4 lg:px-8 py-6 sm:py-8">
        {/* Header */}
        <div className="text-center mb-6 sm:mb-8">
          <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-gray-900 mb-4 sm:mb-6">
            {categoryLabel.toUpperCase() || "DANH MỤC TIN TỨC"}
          </h1>

          {/* Stats */}
          <div className="text-sm text-gray-600 mb-4">
            <span>
              Hiển thị <strong>{convertedNews.length}</strong> /{" "}
              <strong>{pagination.total}</strong> bài viết
              {pagination.totalPages > 1 && (
                <>
                  {" "}
                  - Trang <strong>{pagination.page}</strong> /{" "}
                  <strong>{pagination.totalPages}</strong>
                </>
              )}
            </span>
          </div>

          {/* Back to overview */}
          <div className="mb-6">
            <Link
              href="/tin-tuc-su-kien"
              className="inline-flex items-center text-primary-600 hover:text-primary-700 font-medium text-sm transition-colors"
            >
              <svg
                className="w-4 h-4 mr-2"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M15 19l-7-7 7-7"
                />
              </svg>
              Quay lại tổng quan
            </Link>
          </div>
        </div>

        {/* News Grid */}
        {convertedNews.length > 0 ? (
          <>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 mb-8">
              {convertedNews.map((article) => (
                <Link key={article.id} href={article.link}>
                  <div className="bg-white rounded-xl shadow-md hover:shadow-lg transition-all duration-300 transform hover:-translate-y-1 overflow-hidden group cursor-pointer">
                    <div className="relative aspect-[16/10]">
                      <NewsImage
                        src={article.image}
                        alt={article.title}
                        className="object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                    </div>

                    <div className="p-3 sm:p-4">
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-xs text-gray-500 font-medium">
                          {article.date}
                        </span>
                        <span className="bg-primary-100 text-primary-600 px-2 py-1 rounded-full text-xs font-medium">
                          {article.category}
                        </span>
                      </div>

                      <h3 className="text-sm sm:text-base font-semibold text-gray-900 leading-tight line-clamp-2 group-hover:text-primary-600 transition-colors">
                        {article.title}
                      </h3>
                    </div>
                  </div>
                </Link>
              ))}
            </div>

            {/* Load More Button */}
            {pagination.hasMore && (
              <div className="text-center">
                <button
                  onClick={handleLoadMore}
                  disabled={loadingMore}
                  className="inline-flex items-center px-6 sm:px-8 py-3 sm:py-4 bg-primary-600 text-white font-semibold rounded-lg hover:bg-primary-700 disabled:bg-gray-400 disabled:cursor-not-allowed transition-colors shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 text-sm sm:text-base"
                >
                  {loadingMore ? (
                    <>
                      <svg
                        className="animate-spin -ml-1 mr-3 h-4 w-4 text-white"
                        xmlns="http://www.w3.org/2000/svg"
                        fill="none"
                        viewBox="0 0 24 24"
                      >
                        <circle
                          className="opacity-25"
                          cx="12"
                          cy="12"
                          r="10"
                          stroke="currentColor"
                          strokeWidth="4"
                        ></circle>
                        <path
                          className="opacity-75"
                          fill="currentColor"
                          d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                        ></path>
                      </svg>
                      Đang tải...
                    </>
                  ) : (
                    <>
                      <svg
                        className="w-4 h-4 mr-2"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M12 6v6m0 0v6m0-6h6m-6 0H6"
                        />
                      </svg>
                      Xem thêm ({pagination.totalPages - pagination.page} trang)
                    </>
                  )}
                </button>
              </div>
            )}
          </>
        ) : (
          <div className="text-center py-12">
            <div className="text-gray-500 text-lg mb-2">
              Chưa có tin tức nào trong danh mục này
            </div>
            <p className="text-gray-400 mb-6">
              Hãy quay lại trang tổng quan để xem các tin tức khác
            </p>
            <Link
              href="/tin-tuc-su-kien"
              className="inline-flex items-center px-6 py-3 bg-primary-600 text-white font-semibold rounded-lg hover:bg-primary-700 transition-colors"
            >
              Quay lại tổng quan
            </Link>
          </div>
        )}
      </div>

      {/* Custom Styles */}
      <style jsx>{`
        .line-clamp-2 {
          display: -webkit-box;
          -webkit-line-clamp: 2;
          -webkit-box-orient: vertical;
          overflow: hidden;
        }

        /* Primary color utilities */
        .text-primary-600 {
          color: var(--color-primary-600, #084b87);
        }
        .text-primary-700 {
          color: var(--color-primary-700, #073a6b);
        }
        .bg-primary-100 {
          background-color: var(--color-primary-100, #e8f4fd);
        }
        .bg-primary-600 {
          background-color: var(--color-primary-600, #084b87);
        }
        .bg-primary-700 {
          background-color: var(--color-primary-700, #073a6b);
        }

        .hover\\:text-primary-600:hover {
          color: var(--color-primary-600, #084b87);
        }
        .hover\\:text-primary-700:hover {
          color: var(--color-primary-700, #073a6b);
        }
        .hover\\:bg-primary-700:hover {
          background-color: var(--color-primary-700, #073a6b);
        }
      `}</style>
    </div>
  );
};

export default CategoryPage;

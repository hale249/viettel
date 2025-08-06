"use client";
import React, { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { useParams } from "next/navigation";
import {
  NewsDetailApi,
  type NewsDetailData,
  type RelatedNewsItem,
  type SidebarNewsItem,
  type NewsContent,
} from "@/lib/NewsDetailApi";
import { NewsTabsApi } from "@/lib/NewsTabsApi";
import {
  formatImageUrl,
  handleImageError,
  shouldShowImage,
  getPlaceholderClassName,
  getPlaceholderIconPath,
} from "@/lib/imageUtils";

const NewsDetailPage = () => {
  const params = useParams();
  const slug = params.slug as string;

  // States
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [newsData, setNewsData] = useState<NewsDetailData | null>(null);
  const [newsContent, setNewsContent] = useState<NewsContent | null>(null);

  // Utility functions
  const formatDate = (timestamp: string): string => {
    try {
      if (!timestamp || timestamp === "undefined" || timestamp === "NaN") {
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
      return "Chưa cập nhật";
    }
  };

  const convertNewsItem = (item: RelatedNewsItem | SidebarNewsItem) => ({
    id: item.id,
    image: formatImageUrl(item.image),
    date: formatDate(item.date || ""),
    title: item.title || "Tiêu đề chưa cập nhật",
    category: item.category,
    link: `/tin-tuc-su-kien/${item.link}`,
  });

  // Find news ID by slug first
  const findNewsIdBySlug = async () => {
    try {
      const news = await NewsTabsApi.getNewsBySlug(slug);
      if (news) {
        return news.id;
      }
      throw new Error(`Không tìm thấy bài viết với slug: ${slug}`);
    } catch (err) {
      console.error("Error finding news by slug:", err);
      throw err;
    }
  };

  // Fetch news detail
  const fetchData = async () => {
    try {
      setLoading(true);
      setError(null);

      console.log("🔄 Finding news ID for slug:", slug);

      // First find the news ID by slug
      const foundNewsId = await findNewsIdBySlug();

      console.log("✅ Found news ID:", foundNewsId);
      console.log("🔄 Fetching news detail data...");

      // Then fetch the full detail data
      const detailData = await NewsDetailApi.getNewsData(foundNewsId);

      if (detailData) {
        setNewsData(detailData);
        setNewsContent(detailData.NewsContent);
        console.log("✅ News detail data loaded:", {
          newsContent: detailData.NewsContent ? "Available" : "Null",
          relatedNews: detailData.relatedNews.length,
          sidebarNews: detailData.sidebarNews.length,
          packageData: detailData.packageData.length,
        });
      } else {
        throw new Error("Không thể tải chi tiết bài viết");
      }
    } catch (err) {
      console.error("❌ Error fetching news detail:", err);
      setError(
        err instanceof Error ? err.message : "Không thể tải chi tiết tin tức"
      );
    } finally {
      setLoading(false);
    }
  };

  // Initial load
  useEffect(() => {
    if (slug) {
      fetchData();
    }
  }, [slug]);

  // Convert news items
  const convertedRelatedNews = newsData?.relatedNews.map(convertNewsItem) || [];
  const convertedSidebarNews = newsData?.sidebarNews.map(convertNewsItem) || [];

  // Component for rendering image with fallback
  const NewsImage: React.FC<{
    src: string;
    alt: string;
    className?: string;
    children?: React.ReactNode;
  }> = ({ src, alt, className, children }) => (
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
          <p className="text-gray-600">Đang tải chi tiết tin tức...</p>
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
            Không tìm thấy bài viết
          </h2>
          <p className="text-gray-600 mb-6">{error}</p>
          <div className="space-y-3">
            <button
              onClick={fetchData}
              className="block w-full px-6 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors"
            >
              Thử lại
            </button>
            <Link
              href="/tin-tuc-su-kien"
              className="block w-full px-6 py-2 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300 transition-colors text-center"
            >
              Quay lại trang tin tức
            </Link>
          </div>
        </div>
      </div>
    );
  }

  // No content
  if (!newsData) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <p className="text-gray-600">Không có nội dung</p>
          <Link
            href="/tin-tuc-su-kien"
            className="inline-block mt-4 px-6 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors"
          >
            Quay lại trang tin tức
          </Link>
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
            <span className="text-primary-600 font-medium truncate">
              {newsContent?.title || "Bài viết"}
            </span>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-3 sm:px-4 lg:px-8 py-6 sm:py-8">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 lg:gap-8">
          {/* Main Content */}
          <div className="lg:col-span-3">
            {/* Article Header */}
            <div className="bg-white rounded-xl sm:rounded-2xl shadow-lg p-4 sm:p-6 lg:p-8 mb-6 sm:mb-8">
              {/* Category & Date */}
              <div className="flex items-center gap-4 mb-4 sm:mb-6">
                <span className="bg-primary-600 text-white px-3 py-1 rounded-full text-xs font-medium">
                  {newsContent?.category || "Tin tức"}
                </span>
                <span className="text-sm text-gray-500">
                  {newsContent?.date
                    ? formatDate(newsContent.date)
                    : "Vừa cập nhật"}
                </span>
              </div>

              {/* Title */}
              <h1 className="text-xl sm:text-2xl lg:text-3xl font-bold text-gray-900 leading-tight mb-4 sm:mb-6">
                {newsContent?.title || "Tiêu đề chưa cập nhật"}
              </h1>

              {/* Description */}
              {newsContent?.descr && newsContent.descr.trim() && (
                <div className="text-base sm:text-lg text-gray-700 leading-relaxed mb-6 sm:mb-8 p-4 bg-gray-50 rounded-lg border-l-4 border-primary-600">
                  {newsContent.descr}
                </div>
              )}

              {/* Featured Image */}
              {newsContent?.image && (
                <div className="relative aspect-[16/9] sm:aspect-[16/8] mb-6 sm:mb-8 rounded-lg overflow-hidden">
                  <NewsImage
                    src={formatImageUrl(newsContent.image)}
                    alt={newsContent.title || "Hình ảnh bài viết"}
                    className="object-cover"
                  />
                </div>
              )}

              {/* Content */}
              {newsContent?.content ? (
                <div
                  className="prose prose-sm sm:prose-base lg:prose-lg max-w-none prose-headings:text-gray-900 prose-p:text-gray-700 prose-p:leading-relaxed prose-a:text-primary-600 prose-a:no-underline hover:prose-a:underline prose-strong:text-gray-900 prose-img:rounded-lg prose-img:shadow-md"
                  dangerouslySetInnerHTML={{ __html: newsContent.content }}
                />
              ) : (
                <div className="text-base sm:text-lg text-gray-700 leading-relaxed mb-6 sm:mb-8 p-4 bg-yellow-50 rounded-lg border-l-4 border-yellow-400">
                  <p className="font-medium text-yellow-800 mb-2">Thông báo:</p>
                  <p>
                    Nội dung chi tiết bài viết hiện chưa có sẵn. Vui lòng xem
                    các tin tức liên quan bên dưới.
                  </p>
                </div>
              )}

              {/* Back Navigation */}
              <div className="mt-8 sm:mt-12 pt-6 sm:pt-8 border-t border-gray-200">
                <Link
                  href="/tin-tuc-su-kien"
                  className="inline-flex items-center text-primary-600 hover:text-primary-700 font-medium transition-colors"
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
                  Quay lại tin tức
                </Link>
              </div>
            </div>

            {/* Package Data Section */}
            {newsData.packageData && newsData.packageData.length > 0 && (
              <div className="bg-white rounded-xl sm:rounded-2xl shadow-lg p-4 sm:p-6 mb-6 sm:mb-8">
                <h2 className="text-lg sm:text-xl font-bold text-gray-900 mb-4 sm:mb-6 flex items-center">
                  <svg
                    className="w-5 h-5 mr-2 text-primary-600"
                    fill="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path d="M19 7h-3V6a4 4 0 0 0-8 0v1H5a1 1 0 0 0-1 1v11a3 3 0 0 0 3 3h10a3 3 0 0 0 3-3V8a1 1 0 0 0-1-1zM10 6a2 2 0 0 1 4 0v1h-4V6zm8 13a1 1 0 0 1-1 1H7a1 1 0 0 1-1-1V9h2v1a1 1 0 0 0 2 0V9h4v1a1 1 0 0 0 2 0V9h2v10z" />
                  </svg>
                  Gói cước liên quan
                </h2>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                  {newsData.packageData.slice(0, 6).map((pkg) => (
                    <div
                      key={pkg.id}
                      className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow"
                    >
                      <h3 className="font-semibold text-gray-900 mb-2">
                        {pkg.packageName}
                      </h3>
                      <div className="space-y-1 text-sm">
                        <p className="text-primary-600 font-medium">
                          {pkg.price.toLocaleString("vi-VN")}đ/tháng
                        </p>
                        {pkg.activationFee > 0 && (
                          <p className="text-gray-600">
                            Phí kích hoạt:{" "}
                            {pkg.activationFee.toLocaleString("vi-VN")}đ
                          </p>
                        )}
                        <p className="text-gray-600">{pkg.speed}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Related News */}
            {convertedRelatedNews.length > 0 && (
              <div className="bg-white rounded-xl sm:rounded-2xl shadow-lg p-4 sm:p-6">
                <h2 className="text-lg sm:text-xl font-bold text-gray-900 mb-4 sm:mb-6 flex items-center">
                  <svg
                    className="w-5 h-5 mr-2 text-primary-600"
                    fill="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
                  </svg>
                  Tin tức liên quan
                </h2>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
                  {convertedRelatedNews.slice(0, 4).map((item) => (
                    <Link
                      key={`related-${item.id}-${item.title}`}
                      href={item.link}
                    >
                      <div className="flex gap-3 sm:gap-4 group cursor-pointer">
                        <div className="relative w-20 h-16 sm:w-24 sm:h-20 flex-shrink-0">
                          <NewsImage
                            src={item.image}
                            alt={item.title}
                            className="object-cover rounded-lg group-hover:scale-105 transition-transform duration-300"
                          />
                        </div>
                        <div className="flex-1">
                          <p className="text-xs text-gray-500 mb-2">
                            {item.date}
                          </p>
                          <h4 className="text-sm font-medium text-gray-900 leading-tight line-clamp-3 group-hover:text-primary-600 transition-colors">
                            {item.title}
                          </h4>
                        </div>
                      </div>
                    </Link>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Sidebar */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-xl sm:rounded-2xl shadow-lg p-4 sm:p-6 sticky top-8">
              <h3 className="text-base sm:text-lg font-bold text-gray-900 mb-4 sm:mb-6 flex items-center">
                <svg
                  className="w-4 h-4 sm:w-5 sm:h-5 mr-2 text-primary-600"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
                </svg>
                Tin tức nổi bật
              </h3>

              {convertedSidebarNews.length > 0 ? (
                <div className="space-y-4 sm:space-y-6">
                  {convertedSidebarNews.slice(0, 4).map((item) => (
                    <Link
                      key={`sidebar-${item.id}-${item.title}`}
                      href={item.link}
                    >
                      <div className="flex gap-3 sm:gap-4 group cursor-pointer">
                        <div className="relative w-16 h-12 sm:w-20 sm:h-16 flex-shrink-0">
                          <NewsImage
                            src={item.image}
                            alt={item.title}
                            className="object-cover rounded-lg group-hover:scale-105 transition-transform duration-300"
                          />
                        </div>
                        <div className="flex-1">
                          <p className="text-xs text-gray-500 mb-1 sm:mb-2">
                            {item.date}
                          </p>
                          <h4 className="text-xs sm:text-sm font-medium text-gray-900 leading-tight line-clamp-3 group-hover:text-primary-600 transition-colors">
                            {item.title}
                          </h4>
                        </div>
                      </div>
                    </Link>
                  ))}
                </div>
              ) : (
                <div className="text-center text-gray-500 text-sm">
                  Chưa có tin tức nổi bật
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Custom Styles */}
      <style jsx>{`
        .line-clamp-3 {
          display: -webkit-box;
          -webkit-line-clamp: 3;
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
        .bg-primary-600 {
          background-color: var(--color-primary-600, #084b87);
        }
        .bg-primary-700 {
          background-color: var(--color-primary-700, #073a6b);
        }
        .border-primary-600 {
          border-color: var(--color-primary-600, #084b87);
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

export default NewsDetailPage;

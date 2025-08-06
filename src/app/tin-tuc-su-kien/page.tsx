"use client";
import React, { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { NewsTabsApi, type NewsTab, type NewsItem } from "@/lib/NewsTabsApi";
import { CategoryNewsApi } from "@/lib/CategoryNews";
import {
  formatImageUrl,
  handleImageError,
  shouldShowImage,
  getPlaceholderClassName,
  getPlaceholderIconPath,
} from "@/lib/imageUtils";

const NewsOverviewPage = () => {
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState<string>("tat-ca");
  const [tabs, setTabs] = useState<NewsTab[]>([]);
  const [allNews, setAllNews] = useState<NewsItem[]>([]);
  const [currentTabNews, setCurrentTabNews] = useState<NewsItem[]>([]);

  const formatDate = (timestamp: string | null | undefined): string => {
    try {
      if (
        !timestamp ||
        timestamp === "undefined" ||
        timestamp === "NaN" ||
        timestamp === "null"
      ) {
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
    } catch {
      return "Chưa cập nhật";
    }
  };

  const convertNewsItem = (item: NewsItem): NewsItem => {
    return {
      id: item.id || 0,
      image: formatImageUrl(item.image || ""),
      date: formatDate(item.date || ""),
      title: item.title || "Tiêu đề chưa cập nhật",
      category: item.category || "Tin tức",
      labelTab: item.labelTab || "",
      link: `/tin-tuc-su-kien/${item.link || ""}`,
    };
  };

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        setError(null);

        const [tabsData, homepageNews] = await Promise.all([
          NewsTabsApi.getTabs(),
          NewsTabsApi.getHomepageNewsList(),
        ]);

        const allTabs = [{ key: "tat-ca", label: "Tất cả" }, ...tabsData];

        setTabs(allTabs);
        setAllNews(homepageNews);
        setActiveTab("tat-ca");
        setCurrentTabNews(homepageNews);
      } catch (err: unknown) {
        setError(err instanceof Error ? err.message : "Không thể tải tin tức");
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  useEffect(() => {
    const loadTabNews = async () => {
      if (activeTab === "tat-ca") {
        setCurrentTabNews(allNews);
      } else {
        try {
          const categoryMapping = await CategoryNewsApi.getCategoryMapping();
          const categoryId = categoryMapping[activeTab];

          if (categoryId) {
            const fullTabNews = await CategoryNewsApi.getNewsListByCategory(
              categoryId,
              0
            );

            const latestNews = fullTabNews.slice(0, 3).map((item) => ({
              ...item,
              date: item.date || "",
            }));
            setCurrentTabNews(latestNews);
          } else {
            const tabNews = await NewsTabsApi.getNewsByTab(activeTab);
            setCurrentTabNews(tabNews);
          }
        } catch {
          setCurrentTabNews([]);
        }
      }
    };

    if (allNews.length > 0) {
      loadTabNews();
    }
  }, [activeTab, allNews]);

  const convertedNews = currentTabNews.map(convertNewsItem);
  const featuredNews = convertedNews[0];
  const gridNews = convertedNews.slice(1, 9);
  const sidebarNews = allNews.slice(0, 4).map(convertNewsItem);
  const currentTab = tabs.find((tab) => tab.key === activeTab);
  const currentTabLabel = currentTab?.label || "tin tức";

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
            className="w-12 h-12 mx-auto mb-2 opacity-50"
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
            <span className="text-primary-600 font-medium">
              Tin tức sự kiện
            </span>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-3 sm:px-4 lg:px-8 py-6 sm:py-8">
        <div className="text-center mb-6 sm:mb-8">
          <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-gray-900 mb-4 sm:mb-6">
            TIN TỨC SỰ KIỆN
          </h1>

          {tabs.length > 0 && (
            <div className="flex justify-center mb-6 sm:mb-8">
              <div className="bg-white rounded-lg shadow-sm border overflow-hidden max-w-full">
                <div className="overflow-x-auto scrollbar-hide">
                  <div
                    className="flex p-1 gap-1"
                    style={{ minWidth: "max-content" }}
                  >
                    {tabs.map((tab) => (
                      <button
                        key={tab.key}
                        onClick={() => setActiveTab(tab.key)}
                        className={`flex-shrink-0 px-2 sm:px-4 py-1.5 sm:py-2 rounded-md text-xs sm:text-sm font-medium transition-all whitespace-nowrap ${
                          activeTab === tab.key
                            ? "bg-primary-600 text-white shadow-md"
                            : "text-gray-600 hover:text-primary-600 hover:bg-primary-50"
                        }`}
                      >
                        {tab.label}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}

          <div className="text-sm text-gray-600 mb-4">
            <span>
              Hiển thị <strong>{convertedNews.length}</strong> bài viết trong
              danh mục <strong>{currentTabLabel}</strong>
            </span>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 lg:gap-8">
          <div className="lg:col-span-3">
            {featuredNews && featuredNews.id > 0 && (
              <div className="mb-6 sm:mb-8">
                <Link href={featuredNews.link}>
                  <div className="bg-white rounded-xl sm:rounded-2xl shadow-lg overflow-hidden group cursor-pointer">
                    <div className="relative aspect-[16/9] sm:aspect-[16/8]">
                      <NewsImage
                        src={featuredNews.image}
                        alt={featuredNews.title}
                        className="object-cover group-hover:scale-105 transition-transform duration-500"
                      >
                        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent"></div>
                        <div className="absolute bottom-4 sm:bottom-6 left-4 sm:left-6 right-4 sm:right-6">
                          <span className="inline-block bg-primary-600 text-white px-2 sm:px-3 py-1 rounded-full text-xs font-medium mb-2 sm:mb-3">
                            {featuredNews.category}
                          </span>
                          <h2 className="text-white text-lg sm:text-xl lg:text-2xl font-bold mb-1 sm:mb-2 leading-tight">
                            {featuredNews.title}
                          </h2>
                          <p className="text-gray-300 text-xs sm:text-sm">
                            {featuredNews.date}
                          </p>
                        </div>
                      </NewsImage>
                    </div>
                  </div>
                </Link>
              </div>
            )}

            {gridNews.length > 0 ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6 mb-8">
                {gridNews.map((article) => (
                  <Link
                    key={`${article.id}-${article.title}`}
                    href={article.link}
                  >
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
            ) : !featuredNews && !loading ? (
              <div className="text-center py-12">
                <div className="text-gray-500 text-lg mb-2">
                  Chưa có tin tức nào
                </div>
                <p className="text-gray-400">
                  Thử chọn danh mục khác để xem tin tức
                </p>
              </div>
            ) : null}

            {convertedNews.length > 0 &&
              currentTab &&
              activeTab !== "tat-ca" && (
                <div className="text-center">
                  <Link
                    href={`/tin-tuc-su-kien/danh-muc/${currentTab.key}`}
                    className="inline-flex items-center px-6 sm:px-8 py-3 sm:py-4 bg-primary-600 text-white font-semibold rounded-lg hover:bg-primary-700 transition-colors shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 text-sm sm:text-base"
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
                        d="M12 6v6m0 0v6m0-6h6m-6 0H6"
                      />
                    </svg>
                    Xem thêm {currentTabLabel}
                  </Link>
                </div>
              )}
          </div>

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

              {sidebarNews.length > 0 ? (
                <div className="space-y-4 sm:space-y-6">
                  {sidebarNews.map((item) => (
                    <Link
                      key={`sidebar-${item.id}-${item.title}`}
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
              ) : (
                <div className="text-center text-gray-500">
                  Chưa có tin tức nổi bật
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      <style jsx>{`
        .scrollbar-hide {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
        .scrollbar-hide::-webkit-scrollbar {
          display: none;
        }

        .line-clamp-2 {
          display: -webkit-box;
          -webkit-line-clamp: 2;
          -webkit-box-orient: vertical;
          overflow: hidden;
        }
        .line-clamp-3 {
          display: -webkit-box;
          -webkit-line-clamp: 3;
          -webkit-box-orient: vertical;
          overflow: hidden;
        }

        .text-primary-600 {
          color: var(--color-primary-600, #084b87);
        }
        .bg-primary-50 {
          background-color: var(--color-primary-50, #f0f8ff);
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
        .hover\\:bg-primary-50:hover {
          background-color: var(--color-primary-50, #f0f8ff);
        }
        .hover\\:bg-primary-700:hover {
          background-color: var(--color-primary-700, #073a6b);
        }
      `}</style>
    </div>
  );
};

export default NewsOverviewPage;

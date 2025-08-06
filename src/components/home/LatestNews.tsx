"use client";
import React, { useState, useRef, useEffect } from 'react';
import { fetchLatestNews } from '@/lib/api';
import Image from 'next/image';

interface NewsItem {
  id: number;
  image: string;
  category: string;
  date: string;
  title: string;
  link: string;
}

const LatestNews = () => {
  const [news, setNews] = useState<NewsItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);
  const [imageErrors, setImageErrors] = useState<Record<number, boolean>>({});
  const scrollContainerRef = useRef<HTMLDivElement>(null);

  // Fallback data
  const fallbackNews: NewsItem[] = [
    {
      id: 1,
      image: "",
      category: "Tin Dịch vụ Doanh nghiệp",
      date: "22/04/2025",
      title: "VNPT ra mắt dòng Home Camera Viettel mới giúp trọn mọi khoảnh khắc không lo...",
      link: "/news/vnpt-home-camera-launch"
    },
    {
      id: 2,
      image: "",
      category: "Tin My Viettel",
      date: "22/04/2025",
      title: "VNPT THÔNG BÁO NÂNG BĂNG THÔNG VÀ ĐIỀU CHỈNH GIÁ CƯỚC...",
      link: "/news/vnpt-network-upgrade"
    }
  ];

  // Load latest news
  useEffect(() => {
    const loadNews = async () => {
      try {
        setLoading(true);
        const data = await fetchLatestNews();
        
        if (data && data.length > 0) {
          setNews(data);
        } else {
          setNews(fallbackNews);
        }
      } catch (error) {
        console.error('Error loading latest news:', error);
        setNews(fallbackNews);
      } finally {
        setLoading(false);
      }
    };

    loadNews();
  }, []);

  const handleImageErrorLocal = (newsId: number): void => {
    setImageErrors((prev) => ({
      ...prev,
      [newsId]: true
    }));
  };

  const getGradientColors = (index: number): string => {
    const gradients = [
      'from-blue-100 to-blue-200',
      'from-purple-100 to-purple-200',
      'from-green-100 to-green-200',
      'from-orange-100 to-orange-200',
      'from-pink-100 to-pink-200'
    ];
    return gradients[index % gradients.length];
  };

  const getIconColors = (index: number): string => {
    const colors = ['bg-blue-500', 'bg-purple-500', 'bg-green-500', 'bg-orange-500', 'bg-pink-500'];
    return colors[index % colors.length];
  };

  const checkScrollButtons = () => {
    if (scrollContainerRef.current) {
      const { scrollLeft, scrollWidth, clientWidth } = scrollContainerRef.current;
      setCanScrollLeft(scrollLeft > 0);
      setCanScrollRight(scrollLeft < scrollWidth - clientWidth - 1);
    }
  };

  const scrollLeft = () => {
    if (scrollContainerRef.current) {
      const scrollAmount = window.innerWidth < 768 ? 280 : 350;
      scrollContainerRef.current.scrollBy({ left: -scrollAmount, behavior: 'smooth' });
      setTimeout(checkScrollButtons, 300);
    }
  };

  const scrollRight = () => {
    if (scrollContainerRef.current) {
      const scrollAmount = window.innerWidth < 768 ? 280 : 350;
      scrollContainerRef.current.scrollBy({ left: scrollAmount, behavior: 'smooth' });
      setTimeout(checkScrollButtons, 300);
    }
  };

  const handleCardClick = (link: string) => {
    window.location.href = link;
  };

  useEffect(() => {
    checkScrollButtons();
    const handleResize = () => checkScrollButtons();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  if (loading) {
    return (
      <div className="bg-white py-8 md:py-12 lg:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-6 md:mb-8">
            <h2 className="text-xl md:text-2xl lg:text-3xl font-bold text-[var(--color-primary)] mb-3 flex items-center justify-center">
              Tin tức mới nhất
              <svg className="w-4 h-4 md:w-5 md:h-5 ml-2 text-[var(--color-primary)]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </h2>
          </div>
          
          {/* Loading skeleton */}
          <div className="block md:hidden grid grid-cols-1 gap-4">
            {[1, 2, 3].map((i) => (
              <div key={i} className="bg-white rounded-xl shadow-md overflow-hidden">
                <div className="aspect-[16/9] bg-gray-200 animate-pulse"></div>
                <div className="p-4">
                  <div className="h-4 bg-gray-200 rounded animate-pulse mb-2"></div>
                  <div className="h-3 bg-gray-200 rounded animate-pulse"></div>
                </div>
              </div>
            ))}
          </div>
          
          <div className="hidden md:flex gap-5 px-12 py-4">
            {[1, 2, 3].map((i) => (
              <div key={i} className="flex-shrink-0 w-80 bg-white rounded-xl shadow-md overflow-hidden">
                <div className="aspect-[16/9] bg-gray-200 animate-pulse"></div>
                <div className="p-4">
                  <div className="h-4 bg-gray-200 rounded animate-pulse mb-2"></div>
                  <div className="h-3 bg-gray-200 rounded animate-pulse"></div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white py-8 md:py-12 lg:py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Title */}
        <div className="text-center mb-6 md:mb-8">
          <h2 className="text-xl md:text-2xl lg:text-3xl font-bold text-[var(--color-primary)] mb-3 flex items-center justify-center">
            Tin tức mới nhất
            <svg className="w-4 h-4 md:w-5 md:h-5 ml-2 text-[var(--color-primary)]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </h2>
        </div>

        {/* Mobile Grid Layout */}
        <div className="block md:hidden">
          <div className="grid grid-cols-1 gap-4">
            {news.map((article: NewsItem, index: number) => (
              <div 
                key={article.id}
                className="bg-white rounded-xl shadow-md hover:shadow-lg transition-all duration-300 overflow-hidden border border-gray-100 group cursor-pointer"
                onClick={() => handleCardClick(article.link)}
              >
                {/* Image Container */}
                <div className="relative aspect-[16/9] overflow-hidden">
                  {article.image && !imageErrors[article.id] ? (
                    <Image
                      src={article.image}
                      alt={article.title}
                      fill
                      className="object-cover group-hover:scale-105 transition-transform duration-300"
                      onError={() => handleImageErrorLocal(article.id)}
                      sizes="100vw"
                      priority={index === 0}
                    />
                  ) : (
                    /* Placeholder gradient background */
                    <div className={`absolute inset-0 bg-gradient-to-br ${getGradientColors(index)}`}>
                      <div className="absolute inset-0 flex items-center justify-center">
                        <div className="text-center p-4">
                          <div className={`w-12 h-12 ${getIconColors(index)} rounded-full flex items-center justify-center mx-auto mb-3 shadow-lg`}>
                            <svg className="w-6 h-6 text-white" fill="currentColor" viewBox="0 0 24 24">
                              <path d="M19 3H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm-5 14H7v-2h7v2zm3-4H7v-2h10v2zm0-4H7V7h10v2z"/>
                            </svg>
                          </div>
                        </div>
                      </div>
                    </div>
                  )}
                  
                  {/* Category Badge */}
                  <div className="absolute top-2 left-2 bg-[var(--color-primary)] text-white px-2 py-1 rounded text-xs font-medium">
                    {article.category}
                  </div>
                  
                  {/* Date Badge */}
                  <div className="absolute top-2 right-2 bg-white/90 text-gray-700 px-2 py-1 rounded text-xs font-medium">
                    {article.date}
                  </div>
                  
                  {/* Overlay on hover */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                </div>

                {/* Content */}
                <div className="p-4">
                  {/* Title */}
                  <h3 className="text-sm font-semibold text-gray-900 mb-2 leading-tight line-clamp-2 group-hover:text-[var(--color-primary)] transition-colors duration-300">
                    {article.title}
                  </h3>

                  {/* Read More Link */}
                  <div className="flex items-center justify-between">
                    <button className="text-[var(--color-primary)] hover:text-[var(--color-primary-hover)] font-medium text-xs transition-colors duration-300 flex items-center group">
                      Xem chi tiết
                      <svg className="w-3 h-3 ml-1 transform group-hover:translate-x-1 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                      </svg>
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Desktop/Tablet Horizontal Scroll Layout */}
        <div className="hidden md:block">
          <div className="relative">
            
            {/* Left Arrow */}
            <button 
              onClick={scrollLeft}
              className={`absolute left-0 top-1/2 transform -translate-y-1/2 z-10 w-8 h-8 md:w-10 md:h-10 rounded-full bg-white shadow-md border border-gray-200 flex items-center justify-center transition-all duration-300 ${
                canScrollLeft 
                  ? 'text-gray-600 hover:bg-gray-50 hover:border-gray-300 cursor-pointer hover:text-[var(--color-primary)]' 
                  : 'text-gray-300 cursor-not-allowed'
              }`}
              disabled={!canScrollLeft}
            >
              <svg className="w-4 h-4 md:w-5 md:h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
            </button>

            {/* Right Arrow */}
            <button 
              onClick={scrollRight}
              className={`absolute right-0 top-1/2 transform -translate-y-1/2 z-10 w-8 h-8 md:w-10 md:h-10 rounded-full bg-white shadow-md border border-gray-200 flex items-center justify-center transition-all duration-300 ${
                canScrollRight 
                  ? 'text-gray-600 hover:bg-gray-50 hover:border-gray-300 cursor-pointer hover:text-[var(--color-primary)]' 
                  : 'text-gray-300 cursor-not-allowed'
              }`}
              disabled={!canScrollRight}
            >
              <svg className="w-4 h-4 md:w-5 md:h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </button>

            {/* News Grid */}
            <div 
              ref={scrollContainerRef}
              className="flex gap-4 md:gap-5 overflow-x-auto scrollbar-hide px-8 md:px-12 py-4"
              onScroll={checkScrollButtons}
              style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
            >
              {news.map((article: NewsItem, index: number) => (
                <div 
                  key={article.id}
                  className="flex-shrink-0 w-72 md:w-80 bg-white rounded-xl shadow-md hover:shadow-lg transition-all duration-300 transform hover:-translate-y-1 overflow-hidden border border-gray-100 group cursor-pointer"
                  onClick={() => handleCardClick(article.link)}
                >
                  {/* Image Container */}
                  <div className="relative aspect-[16/9] overflow-hidden">
                    {article.image && !imageErrors[article.id] ? (
                      <Image
                        src={article.image}
                        alt={article.title}
                        fill
                        className="object-cover group-hover:scale-105 transition-transform duration-300"
                        onError={() => handleImageErrorLocal(article.id)}
                        sizes="320px"
                        priority={index === 0}
                      />
                    ) : (
                      /* Placeholder gradient background */
                      <div className={`absolute inset-0 bg-gradient-to-br ${getGradientColors(index)}`}>
                        <div className="absolute inset-0 flex items-center justify-center">
                          <div className="text-center p-4">
                            <div className={`w-14 h-14 md:w-16 md:h-16 ${getIconColors(index)} rounded-full flex items-center justify-center mx-auto mb-3 shadow-lg`}>
                              <svg className="w-7 h-7 md:w-8 md:h-8 text-white" fill="currentColor" viewBox="0 0 24 24">
                                <path d="M19 3H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm-5 14H7v-2h7v2zm3-4H7v-2h10v2zm0-4H7V7h10v2z"/>
                              </svg>
                            </div>
                          </div>
                        </div>
                      </div>
                    )}
                    
                    {/* Category Badge */}
                    <div className="absolute top-3 left-3 bg-[var(--color-primary)] text-white px-2 py-1 rounded text-xs font-medium">
                      {article.category}
                    </div>
                    
                    {/* Date Badge */}
                    <div className="absolute top-3 right-3 bg-white/90 text-gray-700 px-2 py-1 rounded text-xs font-medium">
                      {article.date}
                    </div>
                    
                    {/* Overlay on hover */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                  </div>

                  {/* Content */}
                  <div className="p-4">
                    {/* Title */}
                    <h3 className="text-sm font-semibold text-gray-900 mb-2 leading-tight line-clamp-2 group-hover:text-[var(--color-primary)] transition-colors duration-300">
                      {article.title}
                    </h3>

                    {/* Read More Link */}
                    <div className="flex items-center justify-between">
                      <button className="text-[var(--color-primary)] hover:text-[var(--color-primary-hover)] font-medium text-xs transition-colors duration-300 flex items-center group">
                        Xem chi tiết
                        <svg className="w-3 h-3 ml-1 transform group-hover:translate-x-1 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                        </svg>
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>

          </div>
        </div>

        {/* Bottom Action */}
        <div className="text-center mt-6 md:mt-8">
          <button 
            className="bg-gradient-to-r from-[var(--color-primary)] to-[var(--color-primary-600)] text-white px-6 py-3 rounded-lg font-medium text-sm md:text-base hover:from-[var(--color-primary-hover)] hover:to-[var(--color-primary-700)] transition-all duration-300 shadow-md hover:shadow-lg transform hover:-translate-y-0.5 group w-full sm:w-auto"
            onClick={() => window.location.href = '/tin-tuc-su-kien'}
          >
            Xem tất cả tin tức
            <svg className="w-4 h-4 inline-block ml-2 transform group-hover:translate-x-1 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </button>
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
      `}</style>
    </div>
  );
};

export default LatestNews;
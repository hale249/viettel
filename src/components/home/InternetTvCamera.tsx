"use client";
import React, { useState, useRef, useEffect } from 'react';
import { fetchInternetTvCamera, formatPrice, type InternetTvCameraData, type InternetPlan } from '@/lib/api';

interface FormattedPackage {
  id: string;
  name: string;
  duration: string;
  speed: string;
  description: string;
  features: string[];
  price: string;
  gradient: string;
}

const InternetTvCamera = () => {
  const [activeTab, setActiveTab] = useState('');
  const [internetData, setInternetData] = useState<InternetTvCameraData>({ tabs: [], tabcontent: {} });
  const [loading, setLoading] = useState(true);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);
  const scrollContainerRef = useRef<HTMLDivElement>(null);

  // Fallback data
  const fallbackData: InternetTvCameraData = {
    tabs: [
      { id: 'tabinternet6', label: 'Internet', active: true },
      { id: 'tabinternet7', label: 'Truyền hình', active: true },
      { id: 'tabinternet8', label: 'Camera', active: true },
      { id: 'tabinternet9', label: 'Combo Internet', active: true }
    ],
    tabcontent: {
      tabinternet6: [
        {
          id: 1,
          name: 'YT5K',
          duration: '1 ngày',
          speed: 'Từ 500Mbps đến 1Gbps',
          description: 'Áp dụng tại 61 Tỉnh và ngoại thành HNI, HCM.',
          features: 'Tặng 1 tháng cước khi đăng cước trước 12 tháng, Thiết bị: 01 Modem Wifi + 03 thiết bị',
          price: 299000,
          originalPrice: 0,
          url: 'yt5k',
          style: 1,
          gradient: 'from-blue-400 to-blue-600'
        }
      ]
    }
  };

  // Load internet TV camera data
  useEffect(() => {
    const loadData = async () => {
      try {
        setLoading(true);
        const data = await fetchInternetTvCamera();
        
        if (data && data.tabs.length > 0) {
          setInternetData(data);
          // Set first active tab
          const firstTab = data.tabs.find(tab => tab.active) || data.tabs[0];
          setActiveTab(firstTab.id);
        } else {
          setInternetData(fallbackData);
          setActiveTab('tabinternet6');
        }
      } catch (error) {
        console.error('Error loading internet TV camera:', error);
        setInternetData(fallbackData);
        setActiveTab('tabinternet6');
      } finally {
        setLoading(false);
      }
    };

    loadData();
  }, []);

  const checkScrollButtons = () => {
    if (scrollContainerRef.current) {
      const { scrollLeft, scrollWidth, clientWidth } = scrollContainerRef.current;
      setCanScrollLeft(scrollLeft > 0);
      setCanScrollRight(scrollLeft < scrollWidth - clientWidth - 1);
    }
  };

  const scrollLeft = () => {
    if (scrollContainerRef.current) {
      const scrollAmount = window.innerWidth < 768 ? 280 : 300;
      scrollContainerRef.current.scrollBy({ left: -scrollAmount, behavior: 'smooth' });
      setTimeout(checkScrollButtons, 300);
    }
  };

  const scrollRight = () => {
    if (scrollContainerRef.current) {
      const scrollAmount = window.innerWidth < 768 ? 280 : 300;
      scrollContainerRef.current.scrollBy({ left: scrollAmount, behavior: 'smooth' });
      setTimeout(checkScrollButtons, 300);
    }
  };

  useEffect(() => {
    checkScrollButtons();
    const handleResize = () => checkScrollButtons();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, [activeTab]);

  const currentPackages = internetData.tabcontent[activeTab] || [];

  // Convert API data to component format
  const formatPackage = (pkg: InternetPlan): FormattedPackage => ({
    id: pkg.id.toString(),
    name: pkg.name,
    duration: pkg.duration,
    speed: pkg.speed,
    description: pkg.description,
    features: pkg.features ? pkg.features.split(',').map((f: string) => f.trim()) : [],
    price: pkg.price > 0 ? formatPrice(pkg.price) : 'Liên hệ',
    gradient: pkg.gradient || 'from-blue-400 to-blue-600'
  });

  const formattedPackages = currentPackages.map(formatPackage);

  if (loading) {
    return (
      <div className="bg-white py-8 md:py-12 lg:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-6 md:mb-8">
            <h2 className="text-xl md:text-2xl lg:text-3xl font-bold text-[var(--color-primary)] mb-3 flex items-center justify-center">
              Internet-Truyền hình-Camera
              <svg className="w-4 h-4 md:w-5 md:h-5 ml-2 text-[var(--color-primary)]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </h2>
          </div>
          
          {/* Loading skeleton */}
          <div className="flex justify-center mb-6 md:mb-8">
            <div className="bg-gray-200 rounded-full p-1 w-full max-w-md animate-pulse h-10"></div>
          </div>
          
          <div className="hidden md:flex gap-4 px-12 py-4">
            {[1, 2, 3].map((i) => (
              <div key={i} className="flex-shrink-0 w-72 bg-white rounded-xl shadow-md overflow-hidden">
                <div className="bg-gray-200 animate-pulse h-20"></div>
                <div className="p-5">
                  <div className="h-12 bg-gray-200 rounded animate-pulse mb-4"></div>
                  <div className="h-16 bg-gray-200 rounded animate-pulse mb-4"></div>
                  <div className="h-10 bg-gray-200 rounded animate-pulse"></div>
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
            Internet-Truyền hình-Camera
            <svg className="w-4 h-4 md:w-5 md:h-5 ml-2 text-[var(--color-primary)]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </h2>
        </div>

        {/* Tabs */}
        <div className="flex justify-center mb-6 md:mb-8">
          <div className="bg-gray-50 rounded-full p-1 border border-gray-200 w-full max-w-md md:max-w-lg overflow-x-auto">
            <div className="flex space-x-1 min-w-max px-1">
              {internetData.tabs.map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`px-3 py-2 md:px-4 md:py-2 rounded-full text-xs md:text-sm font-medium transition-all duration-300 whitespace-nowrap ${
                    activeTab === tab.id
                      ? 'bg-[var(--color-primary)] text-white shadow-md'
                      : 'text-gray-600 hover:text-[var(--color-primary)] hover:bg-white'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Mobile Grid Layout */}
        <div className="block md:hidden">
          <div className="grid grid-cols-1 gap-4">
            {formattedPackages.map((pkg: FormattedPackage) => (
              <div 
                key={pkg.id}
                className="bg-white rounded-xl shadow-md hover:shadow-lg transition-all duration-300 overflow-hidden border border-gray-100"
              >
                {/* Header with gradient */}
                <div className={`bg-gradient-to-r ${pkg.gradient} px-4 py-3 text-white relative overflow-hidden`}>
                  <div className="absolute inset-0 opacity-10">
                    <div className="absolute top-1 right-3 w-8 h-8 border border-white/30 rounded-full"></div>
                    <div className="absolute -bottom-1 -right-1 w-6 h-6 border border-white/30 rounded-full"></div>
                  </div>
                  
                  <div className="relative z-10">
                    <div className="flex items-center justify-between mb-1">
                      <h3 className="text-lg font-bold">{pkg.name}</h3>
                      <span className="bg-white/20 backdrop-blur-sm px-2 py-1 rounded-full text-xs font-medium">
                        {pkg.duration}
                      </span>
                    </div>
                    
                    <div className="flex items-center">
                      <svg className="w-3 h-3 mr-2" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1 17.93c-3.94-.49-7-3.85-7-7.93 0-.62.08-1.21.21-1.79L9 15v1c0 1.1.9 2 2 2v1.93zm6.9-2.54c-.26-.81-1-1.39-1.9-1.39h-1v-3c0-.55-.45-1-1-1H8v-2h2c.55 0 1-.45 1-1V7h2c1.1 0 2-.9 2-2v-.41c2.93 1.19 5 4.06 5 7.41 0 2.08-.8 3.97-2.1 5.39z"/>
                      </svg>
                      <span className="text-xs font-medium">{pkg.speed}</span>
                    </div>
                  </div>
                </div>

                {/* Body */}
                <div className="p-4">
                  <p className="text-gray-600 text-xs mb-3 leading-relaxed">
                    {pkg.description}
                  </p>

                  <div className="mb-3">
                    {pkg.features.map((feature: string, index: number) => (
                      <div key={index} className="flex items-start mb-1">
                        <div className="w-1 h-1 bg-[var(--color-primary)] rounded-full mt-1.5 mr-2 flex-shrink-0"></div>
                        <span className="text-xs text-gray-600 leading-relaxed">{feature}</span>
                      </div>
                    ))}
                  </div>

                  <div className="mb-3">
                    <div className="text-base font-bold text-gray-900">
                      {pkg.price}
                    </div>
                  </div>

                  <button className="w-full bg-white border border-[var(--color-primary)] text-[var(--color-primary)] py-2 px-4 rounded-lg text-xs font-medium hover:bg-[var(--color-primary-50)] transition-colors duration-300">
                    Xem chi tiết
                  </button>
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

            {/* Packages Grid */}
            <div 
              ref={scrollContainerRef}
              className="flex gap-4 overflow-x-auto scrollbar-hide px-8 md:px-12 py-4"
              onScroll={checkScrollButtons}
              style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
            >
              {formattedPackages.map((pkg: FormattedPackage) => (
                <div 
                  key={pkg.id}
                  className="flex-shrink-0 w-64 md:w-72 bg-white rounded-xl shadow-md hover:shadow-lg transition-all duration-300 transform hover:-translate-y-1 overflow-hidden border border-gray-100"
                >
                  {/* Header with gradient */}
                  <div className={`bg-gradient-to-r ${pkg.gradient} px-4 md:px-5 py-3 md:py-4 text-white relative overflow-hidden`}>
                    {/* Background Pattern */}
                    <div className="absolute inset-0 opacity-10">
                      <div className="absolute top-2 right-4 w-10 h-10 md:w-12 md:h-12 border border-white/30 rounded-full"></div>
                      <div className="absolute -bottom-2 -right-1 w-6 h-6 md:w-8 md:h-8 border border-white/30 rounded-full"></div>
                      <div className="absolute top-1/2 right-8 w-3 h-3 md:w-4 md:h-4 border border-white/30 rounded-full"></div>
                    </div>
                    
                    <div className="relative z-10">
                      <div className="flex items-center justify-between mb-2">
                        <h3 className="text-lg md:text-xl font-bold">{pkg.name}</h3>
                        <span className="bg-white/20 backdrop-blur-sm px-2 py-1 rounded-full text-xs font-medium">
                          {pkg.duration}
                        </span>
                      </div>
                      
                      {/* Speed/Service Info */}
                      <div className="flex items-center mb-2">
                        <svg className="w-3 h-3 md:w-4 md:h-4 mr-2" fill="currentColor" viewBox="0 0 24 24">
                          <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1 17.93c-3.94-.49-7-3.85-7-7.93 0-.62.08-1.21.21-1.79L9 15v1c0 1.1.9 2 2 2v1.93zm6.9-2.54c-.26-.81-1-1.39-1.9-1.39h-1v-3c0-.55-.45-1-1-1H8v-2h2c.55 0 1-.45 1-1V7h2c1.1 0 2-.9 2-2v-.41c2.93 1.19 5 4.06 5 7.41 0 2.08-.8 3.97-2.1 5.39z"/>
                        </svg>
                        <span className="text-xs md:text-sm font-medium">{pkg.speed}</span>
                      </div>
                    </div>
                  </div>

                  {/* Body */}
                  <div className="p-4 md:p-5">
                    {/* Description */}
                    <p className="text-gray-600 text-xs md:text-sm mb-3 leading-relaxed">
                      {pkg.description}
                    </p>

                    {/* Features */}
                    <div className="mb-4">
                      {pkg.features.map((feature: string, index: number) => (
                        <div key={index} className="flex items-start mb-2">
                          <div className="w-1.5 h-1.5 bg-[var(--color-primary)] rounded-full mt-2 mr-2 flex-shrink-0"></div>
                          <span className="text-xs text-gray-600 leading-relaxed">{feature}</span>
                        </div>
                      ))}
                    </div>

                    {/* Price */}
                    <div className="mb-4">
                      <div className="text-base md:text-lg font-bold text-gray-900">
                        {pkg.price}
                      </div>
                    </div>

                    {/* Action Button */}
                    <button className="w-full bg-white border border-[var(--color-primary)] text-[var(--color-primary)] py-2 px-4 rounded-lg text-xs md:text-sm font-medium hover:bg-[var(--color-primary-50)] transition-colors duration-300">
                      Xem chi tiết
                    </button>
                  </div>
                </div>
              ))}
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
      `}</style>
    </div>
  );
};

export default InternetTvCamera;
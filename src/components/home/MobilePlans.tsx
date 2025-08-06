"use client";
import React, { useState, useRef, useEffect } from 'react';
import Link from "next/link";
import { fetchMobilePlans, formatPrice, type MobilePlansData, type MobilePlan } from '@/lib/api';

interface FormattedPlan {
  id: string;
  name: string;
  duration: string;
  data: string;
  apps: string[];
  icons: string[];
  price: string;
  originalPrice: string | null;
  gradient: string;
}

const MobilePlans = () => {
  const [activeTab, setActiveTab] = useState('');
  const [plansData, setPlansData] = useState<MobilePlansData>({ tabs: [], tabcontent: {} });
  const [loading, setLoading] = useState(true);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const mobileScrollContainerRef = useRef<HTMLDivElement>(null);

  // Fallback data
  const fallbackData: MobilePlansData = {
    tabs: [
      { id: 'tabmobile3', label: 'HOT', active: 'true' },
      { id: 'tabmobile4', label: 'GTGT', active: 'false' },
      { id: 'tabmobile5', label: 'Quốc Tế', active: 'false' }
    ],
    tabcontent: {
      tabmobile3: [
        {
          id: 1,
          name: 'YT1',
          duration: '1 ngày',
          data: '15GB',
          apps: 'YouTube, MyTV',
          icons: '📺,📱',
          price: 3000,
          originalPrice: 0,
          url: 'yt1',
          style: 1,
          gradient: 'from-cyan-400 to-blue-500'
        }
      ]
    }
  };

  // Load mobile plans data
  useEffect(() => {
    const loadPlans = async () => {
      try {
        setLoading(true);
        const data = await fetchMobilePlans();
        
        if (data && data.tabs.length > 0) {
          setPlansData(data);
          // Set first tab as active
          const firstTab = data.tabs.find(tab => tab.active === 'true') || data.tabs[0];
          setActiveTab(firstTab.id);
        } else {
          setPlansData(fallbackData);
          setActiveTab('tabmobile3');
        }
      } catch (error) {
        console.error('Error loading mobile plans:', error);
        setPlansData(fallbackData);
        setActiveTab('tabmobile3');
      } finally {
        setLoading(false);
      }
    };

    loadPlans();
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

  const scrollMobileLeft = () => {
    if (mobileScrollContainerRef.current) {
      const containerWidth = mobileScrollContainerRef.current.clientWidth;
      const cardWidth = Math.min(containerWidth - 32, 300) + 16;
      mobileScrollContainerRef.current.scrollBy({ left: -cardWidth, behavior: 'smooth' });
    }
  };

  const scrollMobileRight = () => {
    if (mobileScrollContainerRef.current) {
      const containerWidth = mobileScrollContainerRef.current.clientWidth;
      const cardWidth = Math.min(containerWidth - 32, 300) + 16;
      mobileScrollContainerRef.current.scrollBy({ left: cardWidth, behavior: 'smooth' });
    }
  };

  useEffect(() => {
    checkScrollButtons();
    const handleResize = () => checkScrollButtons();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, [activeTab]);

  const currentPlans = plansData.tabcontent[activeTab] || [];

  // Convert API data to component format
  const formatPlan = (plan: MobilePlan): FormattedPlan => ({
    id: plan.id.toString(),
    name: plan.name,
    duration: plan.duration,
    data: plan.data,
    apps: plan.apps ? plan.apps.split(',').map((app: string) => app.trim()) : [],
    icons: plan.icons ? plan.icons.split(',').map((icon: string) => icon.trim()) : ['📱'],
    price: plan.price > 0 ? formatPrice(plan.price) : plan.data,
    originalPrice: plan.originalPrice > 0 ? formatPrice(plan.originalPrice) : null,
    gradient: plan.gradient || 'from-blue-400 to-blue-600'
  });

  const formattedPlans = currentPlans.map(formatPlan);

  if (loading) {
    return (
      <div className="bg-gray-50 py-8 md:py-12 lg:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-8 md:mb-10">
            <h2 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-bold text-gray-900 mb-3 md:mb-4">
              Gói cước di động theo nhu cầu
            </h2>
            <div className="w-16 sm:w-20 md:w-24 h-1 bg-gradient-to-r from-[var(--color-primary)] to-[var(--color-primary-600)] mx-auto rounded-full"></div>
          </div>
          
          {/* Loading skeleton */}
          <div className="flex justify-center mb-8">
            <div className="bg-gray-200 rounded-full p-1 w-full max-w-md animate-pulse h-12"></div>
          </div>
          
          <div className="hidden md:flex gap-6 px-14 py-4">
            {[1, 2, 3, 4].map((i) => (
              <div key={i} className="flex-shrink-0 w-80 bg-white rounded-2xl shadow-lg overflow-hidden">
                <div className="bg-gray-200 animate-pulse h-24"></div>
                <div className="p-6">
                  <div className="h-8 bg-gray-200 rounded animate-pulse mb-4"></div>
                  <div className="h-20 bg-gray-200 rounded animate-pulse mb-4"></div>
                  <div className="flex space-x-3">
                    <div className="flex-1 h-12 bg-gray-200 rounded-xl animate-pulse"></div>
                    <div className="flex-1 h-12 bg-gray-200 rounded-xl animate-pulse"></div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-gray-50 py-8 md:py-12 lg:py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Title */}
        <div className="text-center mb-8 md:mb-10">
          <h2 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-bold text-gray-900 mb-3 md:mb-4">
            Gói cước di động theo nhu cầu
          </h2>
          <div className="w-16 sm:w-20 md:w-24 h-1 bg-gradient-to-r from-[var(--color-primary)] to-[var(--color-primary-600)] mx-auto rounded-full"></div>
        </div>

        {/* Tabs */}
        <div className="flex justify-center mb-8 md:mb-10 px-4">
          <div className="bg-white rounded-full p-1 shadow-lg border border-gray-200 w-full max-w-md md:max-w-2xl">
            <div className="grid grid-cols-3 md:flex md:justify-center md:space-x-1 gap-1 md:gap-0">
              {plansData.tabs.map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`px-3 py-2 md:px-6 md:py-3 rounded-full text-xs md:text-sm font-semibold transition-all duration-300 text-center ${
                    activeTab === tab.id
                      ? 'bg-[var(--color-primary)] text-white shadow-lg'
                      : 'text-gray-600 hover:text-[var(--color-primary)] hover:bg-[var(--color-primary-50)]'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Mobile Slide Layout */}
        <div className="block md:hidden">
          <div className="relative">
            {/* Left Arrow for Mobile */}
            <button 
              onClick={scrollMobileLeft}
              className="absolute left-2 top-1/2 transform -translate-y-1/2 z-10 w-10 h-10 rounded-full bg-white shadow-lg border border-gray-200 flex items-center justify-center text-[var(--color-primary)] hover:bg-[var(--color-primary-50)] transition-all duration-300"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
            </button>

            {/* Right Arrow for Mobile */}
            <button 
              onClick={scrollMobileRight}
              className="absolute right-2 top-1/2 transform -translate-y-1/2 z-10 w-10 h-10 rounded-full bg-white shadow-lg border border-gray-200 flex items-center justify-center text-[var(--color-primary)] hover:bg-[var(--color-primary-50)] transition-all duration-300"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </button>

            {/* Mobile Horizontal Scroll */}
            <div 
              ref={mobileScrollContainerRef}
              className="flex gap-4 overflow-x-auto scrollbar-hide py-4 snap-x snap-mandatory"
              style={{ 
                scrollbarWidth: 'none', 
                msOverflowStyle: 'none'
              }}
            >
              {formattedPlans.map((plan: FormattedPlan, index: number) => (
                <div 
                  key={plan.id}
                  className="flex-shrink-0 snap-center"
                  style={{
                    width: 'calc(100vw - 32px)',
                    maxWidth: '300px',
                    marginLeft: index === 0 ? 'calc(50vw - 150px)' : '0',
                    marginRight: index === formattedPlans.length - 1 ? 'calc(50vw - 150px)' : '0'
                  }}
                >
                  <div className="w-full bg-white rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 overflow-hidden border border-gray-100">
                    {/* Header with gradient */}
                    <div className={`bg-gradient-to-r ${plan.gradient} px-4 py-3 text-white relative overflow-hidden`}>
                      <div className="absolute inset-0 opacity-20">
                        <div className="absolute top-1 right-3 w-10 h-10 border border-white/30 rounded-full"></div>
                        <div className="absolute -bottom-2 -right-1 w-8 h-8 border border-white/30 rounded-full"></div>
                      </div>
                      
                      <div className="relative z-10">
                        <div className="flex items-center justify-between mb-1">
                          <h3 className="text-lg font-bold">{plan.name}</h3>
                          <span className="bg-white/20 backdrop-blur-sm px-2 py-1 rounded-full text-xs font-medium">
                            {plan.duration}
                          </span>
                        </div>
                        
                        <div className="flex items-center mb-2">
                          <svg className="w-4 h-4 mr-2" fill="currentColor" viewBox="0 0 24 24">
                            <path d="M8 17v-7.5c0-.8.7-1.5 1.5-1.5s1.5.7 1.5 1.5V17h2v-5c0-.8.7-1.5 1.5-1.5s1.5.7 1.5 1.5v5h2V9.5c0-.8.7-1.5 1.5-1.5s1.5.7 1.5 1.5V17h1c.6 0 1 .4 1 1s-.4 1-1 1H7c-.6 0-1-.4-1-1s.4-1 1-1h1z"/>
                          </svg>
                          <span className="font-semibold text-sm">Data: {plan.data}</span>
                        </div>
                        
                        <div className="flex items-center">
                          <svg className="w-4 h-4 mr-2" fill="currentColor" viewBox="0 0 24 24">
                            <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
                          </svg>
                          <span className="text-xs">{plan.apps.join(', ')}</span>
                        </div>
                      </div>
                    </div>

                    {/* Body */}
                    <div className="p-4">
                      <div className="flex items-center justify-center space-x-2 mb-4">
                        {plan.icons.map((icon: string, index: number) => (
                          <div key={index} className="text-lg">{icon}</div>
                        ))}
                      </div>

                      <div className="text-center mb-4">
                        <div className="text-xl font-bold text-gray-900 mb-1">
                          {plan.price}
                        </div>
                        {plan.originalPrice && (
                          <div className="text-xs text-gray-500 line-through">
                            {plan.originalPrice}
                          </div>
                        )}
                      </div>

                      <div className="flex flex-col space-y-2">
                        <Link
                          href="/dat-hang"
                          className="bg-[var(--color-primary)] text-white py-2 px-4 rounded-lg text-sm font-semibold hover:bg-[var(--color-primary-hover)] transition-colors duration-300 flex items-center justify-center"
                        >
                          Đăng ký
                        </Link>
                        <button className="border border-[var(--color-primary)] text-[var(--color-primary)] py-2 px-4 rounded-lg text-sm font-semibold hover:bg-[var(--color-primary-50)] transition-all duration-300">
                          Chi tiết
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Desktop/Tablet Horizontal Scroll Layout */}
        <div className="hidden md:block">
          <div className="relative">
            
            {/* Left Arrow */}
            <button 
              onClick={scrollLeft}
              className={`absolute left-0 top-1/2 transform -translate-y-1/2 z-10 w-10 h-10 md:w-12 md:h-12 rounded-full bg-white shadow-lg border border-gray-200 flex items-center justify-center transition-all duration-300 ${
                canScrollLeft 
                  ? 'text-[var(--color-primary)] hover:bg-[var(--color-primary-50)] hover:border-[var(--color-primary-300)] cursor-pointer' 
                  : 'text-gray-300 cursor-not-allowed'
              }`}
              disabled={!canScrollLeft}
            >
              <svg className="w-5 h-5 md:w-6 md:h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
            </button>

            {/* Right Arrow */}
            <button 
              onClick={scrollRight}
              className={`absolute right-0 top-1/2 transform -translate-y-1/2 z-10 w-10 h-10 md:w-12 md:h-12 rounded-full bg-white shadow-lg border border-gray-200 flex items-center justify-center transition-all duration-300 ${
                canScrollRight 
                  ? 'text-[var(--color-primary)] hover:bg-[var(--color-primary-50)] hover:border-[var(--color-primary-300)] cursor-pointer' 
                  : 'text-gray-300 cursor-not-allowed'
              }`}
              disabled={!canScrollRight}
            >
              <svg className="w-5 h-5 md:w-6 md:h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </button>

            {/* Plans Grid */}
            <div 
              ref={scrollContainerRef}
              className="flex gap-4 md:gap-6 overflow-x-auto scrollbar-hide px-12 md:px-14 py-4"
              onScroll={checkScrollButtons}
              style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
            >
              {formattedPlans.map((plan: FormattedPlan) => (
                <div 
                  key={plan.id}
                  className="flex-shrink-0 w-72 md:w-80 bg-white rounded-xl md:rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2 overflow-hidden border border-gray-100 group"
                >
                  {/* Header with gradient */}
                  <div className={`bg-gradient-to-r ${plan.gradient} px-5 md:px-6 py-3 md:py-4 text-white relative overflow-hidden`}>
                    {/* Background Pattern */}
                    <div className="absolute inset-0 opacity-20">
                      <div className="absolute top-2 right-4 w-12 h-12 md:w-16 md:h-16 border border-white/30 rounded-full"></div>
                      <div className="absolute -bottom-4 -right-2 w-8 h-8 md:w-12 md:h-12 border border-white/30 rounded-full"></div>
                    </div>
                    
                    <div className="relative z-10">
                      <div className="flex items-center justify-between mb-2">
                        <h3 className="text-xl md:text-2xl font-bold">{plan.name}</h3>
                        <span className="bg-white/20 backdrop-blur-sm px-3 py-1 rounded-full text-sm font-medium">
                          {plan.duration}
                        </span>
                      </div>
                      
                      {/* Data Info */}
                      <div className="flex items-center mb-3">
                        <svg className="w-4 h-4 md:w-5 md:h-5 mr-2" fill="currentColor" viewBox="0 0 24 24">
                          <path d="M8 17v-7.5c0-.8.7-1.5 1.5-1.5s1.5.7 1.5 1.5V17h2v-5c0-.8.7-1.5 1.5-1.5s1.5.7 1.5 1.5v5h2V9.5c0-.8.7-1.5 1.5-1.5s1.5.7 1.5 1.5V17h1c.6 0 1 .4 1 1s-.4 1-1 1H7c-.6 0-1-.4-1-1s.4-1 1-1h1z"/>
                        </svg>
                        <span className="font-semibold text-sm md:text-base">Data: {plan.data}</span>
                      </div>
                      
                      {/* Apps */}
                      <div className="flex items-center">
                        <svg className="w-4 h-4 md:w-5 md:h-5 mr-2" fill="currentColor" viewBox="0 0 24 24">
                          <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
                        </svg>
                        <span className="text-xs md:text-sm">Ưu đãi: {plan.apps.join(', ')}</span>
                      </div>
                    </div>
                  </div>

                  {/* Body */}
                  <div className="p-5 md:p-6">
                    {/* App Icons */}
                    <div className="flex items-center justify-center space-x-3 mb-6">
                      {plan.icons.map((icon: string, index: number) => (
                        <div key={index} className="text-2xl">{icon}</div>
                      ))}
                    </div>

                    {/* Price */}
                    <div className="text-center mb-6">
                      <div className="text-2xl md:text-3xl font-bold text-gray-900 mb-1">
                        {plan.price}
                      </div>
                      {plan.originalPrice && (
                        <div className="text-sm text-gray-500 line-through">
                          {plan.originalPrice}
                        </div>
                      )}
                    </div>

                    {/* Actions */}
                    <div className="flex space-x-3">
                      <Link
                        href="/dat-hang"
                        className="flex-1 bg-[var(--color-primary)] text-white py-3 px-4 rounded-xl font-semibold hover:bg-[var(--color-primary-hover)] transition-colors duration-300 transform hover:scale-105 flex items-center justify-center"
                      >
                        Đăng ký
                      </Link>
                      <button className="flex-1 border-2 border-[var(--color-primary)] text-[var(--color-primary)] py-3 px-4 rounded-xl font-semibold hover:bg-[var(--color-primary-50)] transition-all duration-300 group-hover:border-[var(--color-primary-700)]">
                        Chi tiết
                        <svg className="w-4 h-4 inline-block ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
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

        {/* View All Button */}
        <div className="text-center mt-8 md:mt-10">
          <Link
            href="/di-dong"
            className="inline-block bg-gradient-to-r from-[var(--color-primary)] to-[var(--color-primary-600)] text-white px-6 py-3 md:px-8 md:py-4 rounded-xl font-semibold text-sm md:text-base lg:text-lg hover:from-[var(--color-primary-hover)] hover:to-[var(--color-primary-700)] transition-all duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-1 group w-full sm:w-auto"
          >
            Xem tất cả
            <svg className="w-4 h-4 md:w-5 md:h-5 inline-block ml-2 transform group-hover:translate-x-1 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </Link>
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

export default MobilePlans;
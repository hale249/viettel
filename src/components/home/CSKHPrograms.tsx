"use client";
import React, { useState, useRef, useEffect } from 'react';
import { fetchCSKHPrograms, type CSKHProgram } from '@/lib/api';

interface ProgramItem {
  id: number;
  title: string;
  description: string;
  link: string;
  color: string;
  iconBg: string;
}

const CSKHPrograms = () => {
  const [programs, setPrograms] = useState<ProgramItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);
  const scrollContainerRef = useRef<HTMLDivElement>(null);

  // Fallback data
  const fallbackPrograms: ProgramItem[] = [
    {
      id: 1,
      title: "Tích điểm trên mọi tương tác. Chỉ cần dùng VNPT là được tích điểm",
      description: "Chương trình tích lũy điểm thưởng khi sử dụng dịch vụ VNPT",
      link: "/cskh/tich-diem-tuong-tac",
      color: "from-blue-100 to-blue-200",
      iconBg: "bg-blue-500"
    },
    {
      id: 2,
      title: "Đổi điểm lấy data ngày/tháng, phút gọi, SMS, gói cước...",
      description: "Sử dụng điểm tích lũy để đổi lấy các ưu đãi hấp dẫn",
      link: "/cskh/doi-diem-lay-data",
      color: "from-purple-100 to-purple-200",
      iconBg: "bg-purple-500"
    }
  ];

  // Load CSKH programs
  useEffect(() => {
    const loadPrograms = async () => {
      try {
        setLoading(true);
        const data = await fetchCSKHPrograms();
        
        if (data && data.length > 0) {
          // Convert API data to component format
          const formattedPrograms = data.map((item: CSKHProgram, index: number) => ({
            id: item.id,
            title: item.title,
            description: item.title, // Use title as description for now
            link: item.link || `/cskh/program-${item.id}`,
            color: getGradientColors(index),
            iconBg: getIconColors(index)
          }));
          setPrograms(formattedPrograms);
        } else {
          setPrograms(fallbackPrograms);
        }
      } catch (error) {
        console.error('Error loading CSKH programs:', error);
        setPrograms(fallbackPrograms);
      } finally {
        setLoading(false);
      }
    };

    loadPrograms();
  }, []);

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
      <div className="bg-gray-50 py-8 md:py-12 lg:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-6 md:mb-8">
            <h2 className="text-xl md:text-2xl lg:text-3xl font-bold text-[#0A65B7] mb-3 flex items-center justify-center">
              Chương trình CSKH
              <svg className="w-4 h-4 md:w-5 md:h-5 ml-2 text-[#0A65B7]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </h2>
          </div>
          
          {/* Loading skeleton */}
          <div className="block md:hidden grid grid-cols-1 sm:grid-cols-2 gap-4">
            {[1, 2, 3, 4].map((i) => (
              <div key={i} className="bg-white rounded-xl shadow-md overflow-hidden">
                <div className="aspect-[16/10] bg-gray-200 animate-pulse"></div>
                <div className="p-4">
                  <div className="h-4 bg-gray-200 rounded animate-pulse mb-2"></div>
                  <div className="h-3 bg-gray-200 rounded animate-pulse"></div>
                </div>
              </div>
            ))}
          </div>
          
          <div className="hidden md:flex gap-6 px-12 py-4">
            {[1, 2, 3, 4].map((i) => (
              <div key={i} className="flex-shrink-0 w-80 bg-white rounded-2xl shadow-md overflow-hidden">
                <div className="aspect-[16/10] bg-gray-200 animate-pulse"></div>
                <div className="p-5">
                  <div className="h-4 bg-gray-200 rounded animate-pulse mb-3"></div>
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
    <div className="bg-gray-50 py-8 md:py-12 lg:py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Title */}
        <div className="text-center mb-6 md:mb-8">
          <h2 className="text-xl md:text-2xl lg:text-3xl font-bold text-[#0A65B7] mb-3 flex items-center justify-center">
            Chương trình CSKH
            <svg className="w-4 h-4 md:w-5 md:h-5 ml-2 text-[#0A65B7]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </h2>
        </div>

        {/* Mobile Grid Layout */}
        <div className="block md:hidden">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {programs.map((program: ProgramItem) => (
              <div 
                key={program.id}
                className="bg-white rounded-xl shadow-md hover:shadow-lg transition-all duration-300 overflow-hidden border border-gray-100 group cursor-pointer"
                onClick={() => handleCardClick(program.link)}
              >
                {/* Image Container */}
                <div className="relative aspect-[16/10] overflow-hidden">
                  {/* Placeholder gradient background */}
                  <div className={`absolute inset-0 bg-gradient-to-br ${program.color}`}>
                    <div className="absolute inset-0 flex items-center justify-center">
                      <div className="text-center p-4">
                        <div className={`w-12 h-12 ${program.iconBg} rounded-full flex items-center justify-center mx-auto mb-3 shadow-lg`}>
                          <svg className="w-6 h-6 text-white" fill="currentColor" viewBox="0 0 24 24">
                            <path d="M12,2A3,3 0 0,1 15,5V11A3,3 0 0,1 12,14A3,3 0 0,1 9,11V5A3,3 0 0,1 12,2M19,11C19,14.53 16.39,17.44 13,17.93V21H11V17.93C7.61,17.44 5,14.53 5,11H7A5,5 0 0,0 12,16A5,5 0 0,0 17,11H19Z"/>
                          </svg>
                        </div>
                      </div>
                    </div>
                  </div>
                  
                  {/* Overlay on hover */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                </div>

                {/* Content */}
                <div className="p-4">
                  {/* Title */}
                  <h3 className="text-sm font-semibold text-gray-900 mb-2 leading-tight line-clamp-2 group-hover:text-[#0A65B7] transition-colors duration-300">
                    {program.title}
                  </h3>

                  {/* Description */}
                  <p className="text-xs text-gray-600 mb-3 leading-relaxed line-clamp-2">
                    {program.description}
                  </p>

                  {/* CTA Link */}
                  <div className="flex items-center justify-between">
                    <button className="text-[#0A65B7] hover:text-[#084B87] font-medium text-xs transition-colors duration-300 flex items-center group">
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
                  ? 'text-gray-600 hover:bg-gray-50 hover:border-gray-300 cursor-pointer hover:text-[#0A65B7]' 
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
                  ? 'text-gray-600 hover:bg-gray-50 hover:border-gray-300 cursor-pointer hover:text-[#0A65B7]' 
                  : 'text-gray-300 cursor-not-allowed'
              }`}
              disabled={!canScrollRight}
            >
              <svg className="w-4 h-4 md:w-5 md:h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </button>

            {/* Programs Grid */}
            <div 
              ref={scrollContainerRef}
              className="flex gap-4 md:gap-6 overflow-x-auto scrollbar-hide px-8 md:px-12 py-4"
              onScroll={checkScrollButtons}
              style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
            >
              {programs.map((program: ProgramItem) => (
                <div 
                  key={program.id}
                  className="flex-shrink-0 w-72 md:w-80 bg-white rounded-xl md:rounded-2xl shadow-md hover:shadow-lg transition-all duration-300 transform hover:-translate-y-1 overflow-hidden border border-gray-100 group cursor-pointer"
                  onClick={() => handleCardClick(program.link)}
                >
                  {/* Image Container */}
                  <div className="relative aspect-[16/10] overflow-hidden">
                    {/* Placeholder gradient background */}
                    <div className={`absolute inset-0 bg-gradient-to-br ${program.color}`}>
                      <div className="absolute inset-0 flex items-center justify-center">
                        <div className="text-center p-4 md:p-6">
                          <div className={`w-14 h-14 md:w-16 md:h-16 ${program.iconBg} rounded-full flex items-center justify-center mx-auto mb-4 shadow-lg`}>
                            <svg className="w-7 h-7 md:w-8 md:h-8 text-white" fill="currentColor" viewBox="0 0 24 24">
                              <path d="M12,2A3,3 0 0,1 15,5V11A3,3 0 0,1 12,14A3,3 0 0,1 9,11V5A3,3 0 0,1 12,2M19,11C19,14.53 16.39,17.44 13,17.93V21H11V17.93C7.61,17.44 5,14.53 5,11H7A5,5 0 0,0 12,16A5,5 0 0,0 17,11H19Z"/>
                            </svg>
                          </div>
                        </div>
                      </div>
                    </div>
                    
                    {/* Overlay on hover */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                  </div>

                  {/* Content */}
                  <div className="p-4 md:p-5">
                    {/* Title */}
                    <h3 className="text-sm md:text-base font-semibold text-gray-900 mb-2 md:mb-3 leading-tight line-clamp-2 group-hover:text-[#0A65B7] transition-colors duration-300">
                      {program.title}
                    </h3>

                    {/* Description */}
                    <p className="text-xs md:text-sm text-gray-600 mb-3 md:mb-4 leading-relaxed line-clamp-2">
                      {program.description}
                    </p>

                    {/* CTA Link */}
                    <div className="flex items-center justify-between">
                      <button className="text-[#0A65B7] hover:text-[#084B87] font-medium text-xs md:text-sm transition-colors duration-300 flex items-center group">
                        Xem chi tiết
                        <svg className="w-3 h-3 md:w-4 md:h-4 ml-1 transform group-hover:translate-x-1 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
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
            className="bg-gradient-to-r from-[#0A65B7] to-[#0B5394] text-white px-6 py-3 rounded-lg font-medium text-sm md:text-base hover:from-[#084B87] hover:to-[#073A6B] transition-all duration-300 shadow-md hover:shadow-lg transform hover:-translate-y-0.5 group w-full sm:w-auto"
            onClick={() => window.location.href = '/ho-tro-khach-hang'}
          >
            Xem tất cả chương trình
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

export default CSKHPrograms;
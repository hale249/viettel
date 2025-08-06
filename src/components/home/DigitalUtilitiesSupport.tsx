"use client";
import React, { useState, useEffect } from 'react';
import { fetchDigitalUtilitiesSupport, type DigitalUtilitiesSupport } from '@/lib/api';

const DigitalUtilitiesSupportComponent = () => {
  const [data, setData] = useState<DigitalUtilitiesSupport>({ utilities: [], supportOptions: [] });
  const [loading, setLoading] = useState(true);

  // Fallback data
  const fallbackData: DigitalUtilitiesSupport = {
    utilities: [
      {
        id: 1,
        title: "VNPT App",
        description: "Quản lý tài khoản đăng ký gói/thanh toán cước để đăng ký...",
        icon: "V",
        link: "/utilities/vnpt-app"
      },
      {
        id: 2,
        title: "VNPT Services",
        description: "Quản lý tài khoản đăng ký gói/thanh toán cước để đăng ký...",
        icon: "S",
        link: "/utilities/vnpt-services"
      },
      {
        id: 3,
        title: "VNPT Management",
        description: "Quản lý tài khoản đăng ký gói/thanh toán cước để đăng ký...",
        icon: "M",
        link: "/utilities/vnpt-management"
      }
    ],
    supportOptions: [
      {
        id: 1,
        title: "Góc thủy VNPT",
        icon: "book",
        link: "/support/vnpt-corner"
      },
      {
        id: 2,
        title: "Chất lượng dịch vụ",
        icon: "calendar",
        link: "/support/service-quality"
      },
      {
        id: 3,
        title: "Câu hỏi thường gặp",
        icon: "question",
        link: "/support/faq"
      },
      {
        id: 4,
        title: "Video hướng dẫn",
        icon: "video",
        link: "/support/video-guides"
      },
      {
        id: 5,
        title: "Tìm kiếm Cửa Hàng",
        icon: "store",
        link: "/support/store-locator"
      },
      {
        id: 6,
        title: "Phản ánh góp ý",
        icon: "clock",
        link: "/support/feedback"
      },
      {
        id: 7,
        title: "Chat với CSKH",
        icon: "chat",
        link: "/support/chat"
      }
    ]
  };

  // Load data
  useEffect(() => {
    const loadData = async () => {
      try {
        setLoading(true);
        const apiData = await fetchDigitalUtilitiesSupport();
        
        if (apiData && (apiData.utilities.length > 0 || apiData.supportOptions.length > 0)) {
          setData({
            utilities: apiData.utilities.length > 0 ? apiData.utilities : fallbackData.utilities,
            supportOptions: apiData.supportOptions.length > 0 ? apiData.supportOptions : fallbackData.supportOptions
          });
        } else {
          setData(fallbackData);
        }
      } catch (error) {
        console.error('Error loading digital utilities support:', error);
        setData(fallbackData);
      } finally {
        setLoading(false);
      }
    };

    loadData();
  }, []);

  const handleClick = (link: string) => {
    window.location.href = link;
  };

  const renderUtilityIcon = (iconString: string, index: number): React.ReactElement => {
    const colors = ['var(--color-primary)', 'var(--color-primary-600)', 'var(--color-primary-700)'];
    const color = colors[index % colors.length];
    
    // If icon is HTML string, try to extract letter or use fallback
    let letter = iconString;
    if (iconString.length > 1) {
      const match = iconString.match(/[A-Za-z]/);
      letter = match ? match[0] : (index + 1).toString();
    }
    
    return (
      <div 
        className="w-12 h-12 md:w-16 md:h-16 rounded-xl md:rounded-2xl flex items-center justify-center mb-2 md:mb-3 mx-auto shadow-lg"
        style={{ backgroundColor: color }}
      >
        <div className="text-white font-bold text-lg md:text-xl">{letter}</div>
      </div>
    );
  };

  const renderSupportIcon = (iconType: string): React.ReactElement => {
    const iconMap: Record<string, JSX.Element> = {
      book: (
        <svg className="w-6 h-6 md:w-8 md:h-8 text-[var(--color-primary)]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.746 0 3.332.477 4.5 1.253v13C19.832 18.477 18.246 18 16.5 18c-1.746 0-3.332.477-4.5 1.253"/>
        </svg>
      ),
      calendar: (
        <svg className="w-6 h-6 md:w-8 md:h-8 text-[var(--color-primary)]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"/>
        </svg>
      ),
      question: (
        <svg className="w-6 h-6 md:w-8 md:h-8 text-[var(--color-primary)]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8.228 9c.549-1.165 2.03-2 3.772-2 2.21 0 4 1.343 4 3 0 1.4-1.278 2.575-3.006 2.907-.542.104-.994.54-.994 1.093m0 3h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"/>
        </svg>
      ),
      video: (
        <svg className="w-6 h-6 md:w-8 md:h-8 text-[var(--color-primary)]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z"/>
        </svg>
      ),
      store: (
        <svg className="w-6 h-6 md:w-8 md:h-8 text-[var(--color-primary)]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4"/>
        </svg>
      ),
      clock: (
        <svg className="w-6 h-6 md:w-8 md:h-8 text-[var(--color-primary)]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"/>
        </svg>
      ),
      chat: (
        <svg className="w-6 h-6 md:w-8 md:h-8 text-[var(--color-primary)]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z"/>
        </svg>
      )
    };

    return iconMap[iconType] || iconMap.question;
  };

  if (loading) {
    return (
      <div className="bg-gray-50 py-8 md:py-12 lg:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Loading skeleton */}
          <div className="mb-12 md:mb-16">
            <div className="text-center mb-8 md:mb-10">
              <div className="h-8 bg-gray-200 rounded animate-pulse mx-auto w-64"></div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6 lg:gap-8">
              {[1, 2, 3].map((i) => (
                <div key={i} className="bg-white rounded-xl md:rounded-2xl p-4 md:p-6 shadow-md">
                  <div className="w-16 h-16 bg-gray-200 rounded-2xl animate-pulse mx-auto mb-3"></div>
                  <div className="h-6 bg-gray-200 rounded animate-pulse mb-3"></div>
                  <div className="h-12 bg-gray-200 rounded animate-pulse"></div>
                </div>
              ))}
            </div>
          </div>
          
          <div>
            <div className="text-center mb-8 md:mb-10">
              <div className="h-8 bg-gray-200 rounded animate-pulse mx-auto w-48"></div>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-7 gap-4">
              {[1, 2, 3, 4, 5, 6, 7].map((i) => (
                <div key={i} className="bg-white rounded-xl p-4 shadow-md">
                  <div className="w-8 h-8 bg-gray-200 rounded animate-pulse mx-auto mb-3"></div>
                  <div className="h-4 bg-gray-200 rounded animate-pulse"></div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-gray-50 py-8 md:py-12 lg:py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Digital Utilities Section */}
        <div className="mb-12 md:mb-16">
          <div className="text-center mb-8 md:mb-10">
            <h2 className="text-xl md:text-2xl lg:text-3xl font-bold text-[var(--color-primary)] mb-3">
              Tiện ích số được ưa thích
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6 lg:gap-8">
            {data.utilities.map((utility, index) => (
              <div 
                key={utility.id}
                className="bg-white rounded-xl md:rounded-2xl p-4 md:p-6 shadow-md hover:shadow-lg transition-all duration-300 transform hover:-translate-y-1 text-center group cursor-pointer border border-gray-100"
                onClick={() => handleClick(utility.link)}
              >
                <div className="flex justify-center">
                  {renderUtilityIcon(utility.icon, index)}
                </div>
                
                <h3 className="text-base md:text-lg font-bold text-gray-900 mb-2 md:mb-3 group-hover:text-[var(--color-primary)] transition-colors duration-300">
                  {utility.title}
                </h3>
                
                <p className="text-xs md:text-sm text-gray-600 mb-3 md:mb-4 leading-relaxed px-2">
                  {utility.description}
                </p>
                
                <button className="text-[var(--color-primary)] hover:text-[var(--color-primary-hover)] font-medium text-xs md:text-sm transition-colors duration-300 flex items-center justify-center mx-auto group">
                  Xem chi tiết
                  <svg className="w-3 h-3 md:w-4 md:h-4 ml-1 transform group-hover:translate-x-1 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* Support Section */}
        <div>
          <div className="text-center mb-8 md:mb-10">
            <h2 className="text-xl md:text-2xl lg:text-3xl font-bold text-[var(--color-primary)] mb-3">
              Bạn cần trợ giúp?
            </h2>
          </div>

          {/* Mobile - 2 columns */}
          <div className="grid grid-cols-2 gap-3 md:hidden">
            {data.supportOptions.map((option) => (
              <div 
                key={option.id}
                className="bg-white rounded-lg p-3 shadow-md hover:shadow-lg transition-all duration-300 transform hover:-translate-y-1 text-center group cursor-pointer border border-gray-100"
                onClick={() => handleClick(option.link)}
              >
                <div className="flex justify-center mb-2 group-hover:scale-110 transition-transform duration-300">
                  {renderSupportIcon(option.icon)}
                </div>
                
                <h3 className="text-xs font-medium text-gray-900 leading-tight group-hover:text-[var(--color-primary)] transition-colors duration-300">
                  {option.title}
                </h3>
              </div>
            ))}
          </div>

          {/* Tablet/Desktop - Auto grid */}
          <div className="hidden md:grid grid-cols-3 lg:grid-cols-7 gap-4">
            {data.supportOptions.map((option) => (
              <div 
                key={option.id}
                className="bg-white rounded-xl p-4 lg:p-4 shadow-md hover:shadow-lg transition-all duration-300 transform hover:-translate-y-1 text-center group cursor-pointer border border-gray-100"
                onClick={() => handleClick(option.link)}
              >
                <div className="flex justify-center mb-3 group-hover:scale-110 transition-transform duration-300">
                  {renderSupportIcon(option.icon)}
                </div>
                
                <h3 className="text-xs lg:text-xs font-medium text-gray-900 leading-tight group-hover:text-[var(--color-primary)] transition-colors duration-300">
                  {option.title}
                </h3>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom Contact Info */}
        <div className="mt-8 md:mt-12 text-center">
          <div className="bg-[var(--color-primary)] rounded-xl md:rounded-2xl p-6 md:p-8 text-white">
            <h3 className="text-lg md:text-xl font-bold mb-3 md:mb-4">Cần hỗ trợ ngay lập tức?</h3>
            <p className="text-blue-100 mb-4 md:mb-6 text-sm md:text-base">Liên hệ với chúng tôi qua các kênh sau</p>
            
            <div className="flex flex-col sm:flex-row gap-3 md:gap-4 justify-center items-center">
              <div 
                className="flex items-center bg-white/10 rounded-lg px-3 md:px-4 py-2 w-full sm:w-auto justify-center cursor-pointer hover:bg-white/20 transition-colors duration-300"
                onClick={() => window.location.href = 'tel:18001260'}
              >
                <svg className="w-4 h-4 md:w-5 md:h-5 mr-2" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M6.62,10.79C8.06,13.62 10.38,15.94 13.21,17.38L15.41,15.18C15.69,14.9 16.08,14.82 16.43,14.93C17.55,15.3 18.75,15.5 20,15.5A1,1 0 0,1 21,16.5V20A1,1 0 0,1 20,21A17,17 0 0,1 3,4A1,1 0 0,1 4,3H7.5A1,1 0 0,1 8.5,4C8.5,5.25 8.7,6.45 9.07,7.57C9.18,7.92 9.1,8.31 8.82,8.59L6.62,10.79Z"/>
                </svg>
                <span className="font-semibold text-sm md:text-base">18001260</span>
              </div>
              
              <div 
                className="flex items-center bg-white/10 rounded-lg px-3 md:px-4 py-2 w-full sm:w-auto justify-center cursor-pointer hover:bg-white/20 transition-colors duration-300"
                onClick={() => window.location.href = 'mailto:support@vnpt.vn'}
              >
                <svg className="w-4 h-4 md:w-5 md:h-5 mr-2" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M20,8L12,13L4,8V6L12,11L20,6M20,4H4C2.89,4 2,4.89 2,6V18A2,2 0 0,0 4,20H20A2,2 0 0,0 22,18V6C22,4.89 21.1,4 20,4Z"/>
                </svg>
                <span className="font-semibold text-sm md:text-base">support@vnpt.vn</span>
              </div>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
};

export default DigitalUtilitiesSupportComponent;
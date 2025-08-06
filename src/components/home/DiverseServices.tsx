"use client";
import React, { useState, useEffect } from 'react';
import { fetchDiverseServices, type DiverseService } from '@/lib/api';

const DiverseServices = () => {
  const [services, setServices] = useState<DiverseService[]>([]);
  const [loading, setLoading] = useState(true);

  // Fallback data nếu API fail
  const fallbackServices = [
    {
      id: 1,
      image: "",
      title: "Di động",
      description: "Gói cước di động, dịch vụ SIM số, dịch vụ GTGT, dịch vụ quốc tế.",
      link: "/di-dong",
      color: "from-pink-100 to-red-100",
      iconBg: "bg-pink-500",
      icon: `<svg className="w-6 h-6 md:w-8 md:h-8 text-white" fill="currentColor" viewBox="0 0 24 24">
        <path d="M17,19H7V5H17M17,1H7C5.89,1 5,1.89 5,3V21C5,22.11 5.89,23 7,23H17C18.11,23 19,22.11 19,21V3C19,1.89 18.11,1 17,1Z"/>
      </svg>`
    },
    {
      id: 2,
      image: "",
      title: "Internet - Truyền hình",
      description: "Internet tốc độ cao cho cá nhân/doanh nghiệp, gói truyền hình đa dạng.",
      link: "/internet-truyenhinh",
      color: "from-blue-100 to-cyan-100",
      iconBg: "bg-blue-500",
      icon: `<svg className="w-6 h-6 md:w-8 md:h-8 text-white" fill="currentColor" viewBox="0 0 24 24">
        <path d="M21,6H3A1,1 0 0,0 2,7V17A1,1 0 0,0 3,18H21A1,1 0 0,0 22,17V7A1,1 0 0,0 21,6M20,16H4V8H20V16Z"/>
      </svg>`
    }
  ];

  // Fetch services data
  useEffect(() => {
    const loadServices = async () => {
      try {
        setLoading(true);
        const data = await fetchDiverseServices();
        
        if (data && data.length > 0) {
          setServices(data);
        } else {
          // Fallback to default data
          setServices(fallbackServices);
        }
      } catch (error) {
        console.error('Error loading diverse services:', error);
        setServices(fallbackServices);
      } finally {
        setLoading(false);
      }
    };

    loadServices();
  }, []);

  // Parse icon string to render SVG
  const renderIcon = (iconString: string) => {
    if (!iconString) return null;
    
    // If it's an HTML string, render it safely
    return (
      <div 
        dangerouslySetInnerHTML={{ __html: iconString }}
        className="w-6 h-6 md:w-8 md:h-8 text-white"
      />
    );
  };

  // Loading state
  if (loading) {
    return (
      <div className="bg-white py-8 md:py-12 lg:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-8 md:mb-10 lg:mb-12">
            <h2 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-bold text-gray-900 mb-3 md:mb-4">
              Sản phẩm dịch vụ đa dạng
            </h2>
            <div className="w-16 sm:w-20 md:w-24 h-1 bg-gradient-to-r from-[var(--color-primary)] to-[var(--color-primary-600)] mx-auto rounded-full"></div>
          </div>
          
          {/* Loading skeleton */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6 lg:gap-8">
            {[1, 2, 3, 4].map((i) => (
              <div key={i} className="bg-white rounded-xl md:rounded-2xl shadow-lg overflow-hidden border border-gray-100">
                <div className="aspect-[4/3] bg-gray-200 animate-pulse"></div>
                <div className="p-4 md:p-6">
                  <div className="h-6 bg-gray-200 rounded animate-pulse mb-3"></div>
                  <div className="h-12 bg-gray-200 rounded animate-pulse mb-3"></div>
                  <div className="h-4 bg-gray-200 rounded animate-pulse w-24"></div>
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
        <div className="text-center mb-8 md:mb-10 lg:mb-12">
          <h2 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-bold text-gray-900 mb-3 md:mb-4">
            Sản phẩm dịch vụ đa dạng
          </h2>
          <div className="w-16 sm:w-20 md:w-24 h-1 bg-gradient-to-r from-[var(--color-primary)] to-[var(--color-primary-600)] mx-auto rounded-full"></div>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6 lg:gap-8">
          {services.map((service) => (
            <div 
              key={service.id}
              className="group bg-white rounded-xl md:rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2 md:hover:-translate-y-3 cursor-pointer overflow-hidden border border-gray-100"
              onClick={() => window.location.href = service.link}
            >
              {/* Image Container with Placeholder */}
              <div className="relative aspect-[4/3] overflow-hidden">
                {/* Gradient background using API color */}
                <div className={`absolute inset-0 bg-gradient-to-br ${service.color}`}>
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="text-center p-4 md:p-6">
                      <div className={`w-12 h-12 md:w-16 md:h-16 ${service.iconBg} rounded-full flex items-center justify-center mx-auto mb-3 md:mb-4 shadow-lg`}>
                        {service.icon ? renderIcon(service.icon) : (
                          <svg className="w-6 h-6 md:w-8 md:h-8 text-white" fill="currentColor" viewBox="0 0 24 24">
                            <path d="M12,2A10,10 0 0,0 2,12A10,10 0 0,0 12,22A10,10 0 0,0 22,12A10,10 0 0,0 12,2Z"/>
                          </svg>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
                
                {/* Overlay on hover */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              </div>

              {/* Content */}
              <div className="p-4 md:p-6">
                {/* Title */}
                <h3 className="text-base md:text-lg lg:text-xl font-bold text-gray-900 mb-2 md:mb-3 group-hover:text-[var(--color-primary)] transition-colors duration-300 leading-tight">
                  {service.title}
                </h3>

                {/* Description */}
                <p className="text-gray-600 text-xs md:text-sm leading-relaxed mb-3 md:mb-4 line-clamp-3">
                  {service.description}
                </p>

                {/* CTA Link */}
                <div className="flex items-center justify-between">
                  <button className="text-[var(--color-primary)] hover:text-[var(--color-primary-hover)] font-semibold text-xs md:text-sm transition-colors duration-300 flex items-center">
                    Xem chi tiết
                    <svg className="w-3 h-3 md:w-4 md:h-4 ml-1 transform group-hover:translate-x-1 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                  </button>
                </div>
              </div>

              {/* Hover Border Effect */}
              <div className="absolute inset-0 border-2 border-[var(--color-primary)] rounded-xl md:rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"></div>
            </div>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="text-center mt-8 md:mt-10 lg:mt-12">
          <button className="bg-gradient-to-r from-[var(--color-primary)] to-[var(--color-primary-600)] text-white px-6 py-3 md:px-8 md:py-4 rounded-lg md:rounded-xl font-semibold text-sm md:text-base lg:text-lg hover:from-[var(--color-primary-hover)] hover:to-[var(--color-primary-700)] transition-all duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-1 group w-full sm:w-auto">
            Khám phá tất cả dịch vụ
            <svg className="w-4 h-4 md:w-5 md:h-5 inline-block ml-2 transform group-hover:translate-x-1 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </button>
        </div>
      </div>

      {/* Custom CSS for line-clamp */}
      <style jsx>{`
        .line-clamp-3 {
          display: -webkit-box;
          -webkit-line-clamp: 3;
          -webkit-box-orient: vertical;
          overflow: hidden;
        }
      `}</style>
    </div>
  );
};

export default DiverseServices;
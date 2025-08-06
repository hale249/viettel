"use client";
import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import { fetchBeautifulSimCards, type BeautifulSimCard } from '@/lib/api';
import { formatImageUrl, handleImageError } from '@/lib/imageUtils';

interface ImageErrors {
  [key: number]: boolean;
}

const BeautifulSimCards: React.FC = () => {
  const [simOffers, setSimOffers] = useState<BeautifulSimCard[]>([]);
  const [loading, setLoading] = useState(true);
  const [imageErrors, setImageErrors] = useState<ImageErrors>({});

  // Fallback data
  const fallbackOffers: BeautifulSimCard[] = [
    {
      id: 1,
      image: "",
      alt: "SIM DATA - Thả ga lướt web lên đến 20GB/ngày",
      title: "SIM DATA",
      subtitle: "Thả ga lướt web lên đến 20GB/ngày",
      color: "from-blue-100 via-blue-50 to-cyan-100",
      link: "/sim-offers/sim-data"
    },
    {
      id: 2,
      image: "",
      alt: "Chuyển trả sau Online - Nhanh chóng, tiện lợi",
      title: "Trả sau Online",
      subtitle: "Nhanh chóng, tiện lợi",
      color: "from-purple-100 via-purple-50 to-pink-100",
      link: "/sim-offers/online-postpaid"
    },
    {
      id: 3,
      image: "",
      alt: "Sim số đẹp - Phát tài, phát lộc - Có hộ chọn 1 triệu số trong kho",
      title: "Sim số đẹp",
      subtitle: "Phát tài, phát lộc - 1 triệu số trong kho",
      color: "from-green-100 via-green-50 to-emerald-100",
      link: "/sim-offers/beautiful-numbers"
    }
  ];

  // Load sim cards data
  useEffect(() => {
    const loadSimCards = async () => {
      try {
        setLoading(true);
        const data = await fetchBeautifulSimCards();
        
        if (data && data.length > 0) {
          // Format data với proper image URLs
          const formattedData = data.map((item: BeautifulSimCard, index: number) => ({
            ...item,
            image: formatImageUrl(item.image),
            color: item.color || getGradientColors(index),
            link: item.link || `/sim-offers/${item.id}`
          }));
          setSimOffers(formattedData);
        } else {
          setSimOffers(fallbackOffers);
        }
      } catch (error) {
        console.error('Error loading sim cards:', error);
        setSimOffers(fallbackOffers);
      } finally {
        setLoading(false);
      }
    };

    loadSimCards();
  }, []);

  const handleImageErrorLocal = (offerId: number): void => {
    setImageErrors((prev: ImageErrors) => ({
      ...prev,
      [offerId]: true
    }));
  };

  const getGradientColors = (index: number): string => {
    const gradients = [
      'from-blue-100 via-blue-50 to-cyan-100',
      'from-purple-100 via-purple-50 to-pink-100',
      'from-green-100 via-green-50 to-emerald-100'
    ];
    return gradients[index] || gradients[0];
  };

  const getIconColors = (index: number): string => {
    const colors = ['bg-blue-500', 'bg-purple-500', 'bg-green-500'];
    return colors[index] || colors[0];
  };

  const handleCardClick = (link: string) => {
    window.location.href = link;
  };

  if (loading) {
    return (
      <div className="bg-gray-50 py-8 md:py-12 lg:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-8 md:mb-10 lg:mb-12">
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-900 mb-3 md:mb-4 px-2">
              Sim đẹp phủ sóng toàn quốc
            </h2>
            <div className="w-16 sm:w-20 md:w-24 h-1 bg-gradient-to-r from-blue-500 to-blue-600 mx-auto rounded-full"></div>
          </div>
          
          {/* Loading skeleton */}
          <div className="block md:hidden space-y-4">
            {[1, 2, 3].map((i) => (
              <div key={i} className="bg-white rounded-xl shadow-md overflow-hidden">
                <div className="aspect-[16/10] bg-gray-200 animate-pulse"></div>
              </div>
            ))}
          </div>
          
          <div className="hidden md:grid lg:hidden grid-cols-3 gap-4">
            {[1, 2, 3].map((i) => (
              <div key={i} className="bg-white rounded-xl shadow-md overflow-hidden">
                <div className="aspect-[4/3] bg-gray-200 animate-pulse"></div>
              </div>
            ))}
          </div>
          
          <div className="hidden lg:grid grid-cols-2 gap-6">
            <div className="bg-white rounded-2xl shadow-lg overflow-hidden">
              <div className="h-[400px] bg-gray-200 animate-pulse"></div>
            </div>
            <div className="grid grid-rows-2 gap-6">
              {[1, 2].map((i) => (
                <div key={i} className="bg-white rounded-2xl shadow-lg overflow-hidden">
                  <div className="aspect-[16/9] bg-gray-200 animate-pulse"></div>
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
        
        {/* Section Title */}
        <div className="text-center mb-8 md:mb-10 lg:mb-12">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-900 mb-3 md:mb-4 px-2">
            Sim đẹp phủ sóng toàn quốc
          </h2>
          <div className="w-16 sm:w-20 md:w-24 h-1 bg-gradient-to-r from-blue-500 to-blue-600 mx-auto rounded-full"></div>
        </div>

        {/* Mobile Layout (Stacked vertically) */}
        <div className="block md:hidden space-y-4">
          {simOffers.map((offer: BeautifulSimCard) => (
            <div 
              key={offer.id} 
              className="group bg-white rounded-xl shadow-md hover:shadow-xl transition-all duration-300 cursor-pointer overflow-hidden border border-gray-100"
              onClick={() => handleCardClick(offer.link)}
            >
              <div className="relative aspect-[16/10] overflow-hidden">
                {offer.image && !imageErrors[offer.id] ? (
                  <>
                    {/* Main Image */}
                    <Image
                      src={offer.image}
                      alt={offer.alt}
                      fill
                      className="object-cover transition-transform duration-300 group-hover:scale-110"
                      onError={() => handleImageErrorLocal(offer.id)}
                      sizes="100vw"
                      priority={offer.id === 1}
                    />
                    
                    {/* Content Overlay */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent"></div>
                    
                    {/* Content */}
                    <div className="absolute bottom-0 left-0 right-0 p-4 text-white">
                      <h3 className="font-bold text-lg mb-1">{offer.title}</h3>
                      <p className="text-sm opacity-90 leading-tight">{offer.subtitle}</p>
                    </div>
                  </>
                ) : (
                  <>
                    {/* Fallback gradient background */}
                    <div className={`absolute inset-0 bg-gradient-to-br ${offer.color || getGradientColors(offer.id - 1)}`}>
                      <div className="absolute inset-0 flex items-center justify-center">
                        <div className="text-center p-4">
                          <div className={`w-12 h-12 ${getIconColors(offer.id - 1)} rounded-full flex items-center justify-center mx-auto mb-3`}>
                            <svg className="w-6 h-6 text-white" fill="currentColor" viewBox="0 0 24 24">
                              <path d="M20,4H4C2.89,4 2,4.89 2,6V18C2,19.11 2.89,20 4,20H20C21.11,20 22,19.11 22,18V6C22,4.89 21.11,4 20,4M20,18H4V6H20V18Z"/>
                            </svg>
                          </div>
                          <h3 className="font-bold text-gray-900 text-lg mb-1">{offer.title}</h3>
                          <p className="text-sm text-gray-600 leading-tight">{offer.subtitle}</p>
                        </div>
                      </div>
                    </div>
                  </>
                )}
                
                {/* Hover Button */}
                <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300 bg-black/20">
                  <button 
                    type="button"
                    className="bg-white/95 backdrop-blur-sm text-blue-600 px-5 py-2.5 rounded-full font-semibold text-sm shadow-lg hover:bg-white hover:shadow-xl transition-all duration-300"
                  >
                    Xem chi tiết
                    <svg className="w-4 h-4 inline-block ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Tablet Layout (3 equal columns) */}
        <div className="hidden md:grid lg:hidden grid-cols-3 gap-4">
          {simOffers.map((offer: BeautifulSimCard, index: number) => (
            <div 
              key={offer.id} 
              className="group bg-white rounded-xl shadow-md hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 cursor-pointer overflow-hidden border border-gray-100"
              onClick={() => handleCardClick(offer.link)}
            >
              <div className="relative aspect-[4/3] overflow-hidden">
                {offer.image && !imageErrors[offer.id] ? (
                  <>
                    {/* Main Image */}
                    <Image
                      src={offer.image}
                      alt={offer.alt}
                      fill
                      className="object-cover transition-transform duration-300 group-hover:scale-110"
                      onError={() => handleImageErrorLocal(offer.id)}
                      sizes="33vw"
                      priority={offer.id === 1}
                    />
                    
                    {/* Content Overlay */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent"></div>
                    
                    {/* Content */}
                    <div className="absolute bottom-0 left-0 right-0 p-3 text-white">
                      <h3 className="font-bold text-sm mb-1">{offer.title}</h3>
                      <p className="text-xs opacity-90 leading-tight">{offer.subtitle}</p>
                    </div>
                  </>
                ) : (
                  <>
                    {/* Fallback gradient background */}
                    <div className={`absolute inset-0 bg-gradient-to-br ${offer.color || getGradientColors(index)}`}>
                      <div className="absolute inset-0 flex items-center justify-center">
                        <div className="text-center p-3">
                          <div className={`w-10 h-10 rounded-full flex items-center justify-center mx-auto mb-2 ${getIconColors(index)}`}>
                            <svg className="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 24 24">
                              <path d="M20,4H4C2.89,4 2,4.89 2,6V18C2,19.11 2.89,20 4,20H20C21.11,20 22,19.11 22,18V6C22,4.89 21.11,4 20,4M20,18H4V6H20V18Z"/>
                            </svg>
                          </div>
                          <h3 className="font-bold text-gray-900 text-sm mb-1">{offer.title}</h3>
                          <p className="text-xs text-gray-600 leading-tight">{offer.subtitle}</p>
                        </div>
                      </div>
                    </div>
                  </>
                )}
                
                {/* Hover Button */}
                <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300 bg-black/20">
                  <button 
                    type="button"
                    className="bg-white/95 backdrop-blur-sm text-blue-600 px-4 py-2 rounded-full font-semibold text-xs shadow-lg hover:bg-white hover:shadow-xl transition-all duration-300"
                  >
                    Xem chi tiết
                    <svg className="w-3 h-3 inline-block ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Desktop Layout (1 large left + 2 stacked right) */}
        <div className="hidden lg:grid grid-cols-2 gap-6">
          
          {/* Left - Large Image */}
          {simOffers[0] && (
            <div 
              className="group bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2 cursor-pointer overflow-hidden border border-gray-100"
              onClick={() => handleCardClick(simOffers[0].link)}
            >
              <div className="relative h-full min-h-[400px] overflow-hidden">
                {simOffers[0].image && !imageErrors[simOffers[0].id] ? (
                  <>
                    {/* Main Image */}
                    <Image
                      src={simOffers[0].image}
                      alt={simOffers[0].alt}
                      fill
                      className="object-cover transition-transform duration-500 group-hover:scale-110"
                      onError={() => handleImageErrorLocal(simOffers[0].id)}
                      sizes="50vw"
                      priority
                    />
                    
                    {/* Content Overlay */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/30 to-transparent pointer-events-none"></div>
                    
                    {/* Content */}
                    <div className="absolute bottom-0 left-0 right-0 p-6 lg:p-8 text-white z-10">
                      <h3 className="font-bold text-2xl mb-3">{simOffers[0].title}</h3>
                      <p className="text-lg opacity-90 leading-relaxed">{simOffers[0].subtitle}</p>
                    </div>
                  </>
                ) : (
                  <>
                    {/* Fallback gradient background */}
                    <div className={`absolute inset-0 bg-gradient-to-br ${simOffers[0].color || 'from-blue-100 via-blue-50 to-cyan-100'}`}>
                      <div className="absolute inset-0 flex items-center justify-center">
                        <div className="text-center p-8">
                          <div className="w-20 h-20 bg-blue-500 rounded-full flex items-center justify-center mx-auto mb-6 shadow-lg">
                            <svg className="w-10 h-10 text-white" fill="currentColor" viewBox="0 0 24 24">
                              <path d="M20,4H4C2.89,4 2,4.89 2,6V18C2,19.11 2.89,20 4,20H20C21.11,20 22,19.11 22,18V6C22,4.89 21.11,4 20,4M20,18H4V6H20V18Z"/>
                            </svg>
                          </div>
                          <h3 className="font-bold text-gray-900 text-2xl mb-3">{simOffers[0].title}</h3>
                          <p className="text-lg text-gray-600 leading-relaxed">{simOffers[0].subtitle}</p>
                        </div>
                      </div>
                    </div>
                  </>
                )}
                
                {/* Hover Button */}
                <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300 transform translate-y-4 group-hover:translate-y-0 bg-black/20">
                  <button 
                    type="button"
                    className="bg-white/90 backdrop-blur-sm text-blue-600 px-6 py-3 rounded-full font-semibold text-sm shadow-lg hover:bg-white hover:shadow-xl transition-all duration-300 transform hover:scale-105"
                  >
                    Xem chi tiết
                    <svg className="w-4 h-4 inline-block ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* Right - 2 Stacked Images */}
          <div className="grid grid-rows-2 gap-6">
            
            {/* Top Right Image */}
            {simOffers[1] && (
              <div 
                className="group bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2 cursor-pointer overflow-hidden border border-gray-100"
                onClick={() => handleCardClick(simOffers[1].link)}
              >
                <div className="relative aspect-[16/9] overflow-hidden">
                  {simOffers[1].image && !imageErrors[simOffers[1].id] ? (
                    <>
                      {/* Main Image */}
                      <Image
                        src={simOffers[1].image}
                        alt={simOffers[1].alt}
                        fill
                        className="object-cover transition-transform duration-500 group-hover:scale-110"
                        onError={() => handleImageErrorLocal(simOffers[1].id)}
                        sizes="25vw"
                      />
                      
                      {/* Content Overlay */}
                      <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent"></div>
                      
                      {/* Content */}
                      <div className="absolute bottom-0 left-0 right-0 p-4 text-white">
                        <h3 className="font-bold text-lg mb-2">{simOffers[1].title}</h3>
                        <p className="text-sm opacity-90 leading-tight">{simOffers[1].subtitle}</p>
                      </div>
                    </>
                  ) : (
                    <>
                      {/* Fallback gradient background */}
                      <div className={`absolute inset-0 bg-gradient-to-br ${simOffers[1].color || 'from-purple-100 via-purple-50 to-pink-100'}`}>
                        <div className="absolute inset-0 flex items-center justify-center">
                          <div className="text-center p-4">
                            <div className="w-14 h-14 bg-purple-500 rounded-full flex items-center justify-center mx-auto mb-4 shadow-lg">
                              <svg className="w-7 h-7 text-white" fill="currentColor" viewBox="0 0 24 24">
                                <path d="M20,4H4C2.89,4 2,4.89 2,6V18C2,19.11 2.89,20 4,20H20C21.11,20 22,19.11 22,18V6C22,4.89 21.11,4 20,4M20,18H4V6H20V18Z"/>
                              </svg>
                            </div>
                            <h3 className="font-bold text-gray-900 text-lg mb-2">{simOffers[1].title}</h3>
                            <p className="text-sm text-gray-600 leading-tight">{simOffers[1].subtitle}</p>
                          </div>
                        </div>
                      </div>
                    </>
                  )}
                  
                  {/* Hover Button */}
                  <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300 transform translate-y-4 group-hover:translate-y-0 bg-black/20">
                    <button 
                      type="button"
                      className="bg-white/90 backdrop-blur-sm text-blue-600 px-6 py-3 rounded-full font-semibold text-sm shadow-lg hover:bg-white hover:shadow-xl transition-all duration-300 transform hover:scale-105"
                    >
                      Xem chi tiết
                      <svg className="w-4 h-4 inline-block ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                      </svg>
                    </button>
                  </div>
                </div>
              </div>
            )}

            {/* Bottom Right Image */}
            {simOffers[2] && (
              <div 
                className="group bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2 cursor-pointer overflow-hidden border border-gray-100"
                onClick={() => handleCardClick(simOffers[2].link)}
              >
                <div className="relative aspect-[16/9] overflow-hidden">
                  {simOffers[2].image && !imageErrors[simOffers[2].id] ? (
                    <>
                      {/* Main Image */}
                      <Image
                        src={simOffers[2].image}
                        alt={simOffers[2].alt}
                        fill
                        className="object-cover transition-transform duration-500 group-hover:scale-110"
                        onError={() => handleImageErrorLocal(simOffers[2].id)}
                        sizes="25vw"
                      />
                      
                      {/* Content Overlay */}
                      <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent"></div>
                      
                      {/* Content */}
                      <div className="absolute bottom-0 left-0 right-0 p-4 text-white">
                        <h3 className="font-bold text-lg mb-2">{simOffers[2].title}</h3>
                        <p className="text-sm opacity-90 leading-tight">{simOffers[2].subtitle}</p>
                      </div>
                    </>
                  ) : (
                    <>
                      {/* Fallback gradient background */}
                      <div className={`absolute inset-0 bg-gradient-to-br ${simOffers[2].color || 'from-green-100 via-green-50 to-emerald-100'}`}>
                        <div className="absolute inset-0 flex items-center justify-center">
                          <div className="text-center p-4">
                            <div className="w-14 h-14 bg-green-500 rounded-full flex items-center justify-center mx-auto mb-4 shadow-lg">
                              <svg className="w-7 h-7 text-white" fill="currentColor" viewBox="0 0 24 24">
                                <path d="M20,4H4C2.89,4 2,4.89 2,6V18C2,19.11 2.89,20 4,20H20C21.11,20 22,19.11 22,18V6C22,4.89 21.11,4 20,4M20,18H4V6H20V18Z"/>
                              </svg>
                            </div>
                            <h3 className="font-bold text-gray-900 text-lg mb-2">{simOffers[2].title}</h3>
                            <p className="text-sm text-gray-600 leading-tight">{simOffers[2].subtitle}</p>
                          </div>
                        </div>
                      </div>
                    </>
                  )}
                  
                  {/* Hover Button */}
                  <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300 transform translate-y-4 group-hover:translate-y-0 bg-black/20">
                    <button 
                      type="button"
                      className="bg-white/90 backdrop-blur-sm text-blue-600 px-6 py-3 rounded-full font-semibold text-sm shadow-lg hover:bg-white hover:shadow-xl transition-all duration-300 transform hover:scale-105"
                    >
                      Xem chi tiết
                      <svg className="w-4 h-4 inline-block ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                      </svg>
                    </button>
                  </div>
                </div>
              </div>
            )}

          </div>

        </div>

        {/* Bottom Action */}
        <div className="text-center mt-8 md:mt-10 lg:mt-10">
          <button 
            type="button"
            className="bg-gradient-to-r from-blue-500 to-blue-600 text-white px-6 py-3 md:px-8 md:py-4 rounded-xl font-semibold text-base md:text-lg hover:from-blue-600 hover:to-blue-700 transition-all duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-1 group w-full sm:w-auto"
            onClick={() => window.location.href = '/sim-offers'}
          >
            Xem tất cả sim đẹp
            <svg className="w-4 h-4 md:w-5 md:h-5 inline-block ml-2 transform group-hover:translate-x-1 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </button>
        </div>
      </div>
    </div>
  );
};

export default BeautifulSimCards;
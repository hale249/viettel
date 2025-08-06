"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";

export default function InternetTVPage() {
  const [packages] = useState([1, 2, 3, 4, 5, 6, 7, 8, 9, 10]);
  const [currentSlide, setCurrentSlide] = useState(0);
  
  // Responsive items per slide
  const getItemsPerSlide = () => {
    if (typeof window !== 'undefined') {
      if (window.innerWidth >= 1280) return 4; // xl
      if (window.innerWidth >= 1024) return 3; // lg
      if (window.innerWidth >= 768) return 2;  // md
      return 1; // mobile
    }
    return 4; // default for server-side
  };

  const [itemsPerSlide, setItemsPerSlide] = useState(getItemsPerSlide());
  const totalSlides = Math.ceil(packages.length / itemsPerSlide);

  // Handle window resize
  React.useEffect(() => {
    const handleResize = () => {
      setItemsPerSlide(getItemsPerSlide());
      setCurrentSlide(0); // Reset slide when changing layout
    };

    if (typeof window !== 'undefined') {
      window.addEventListener('resize', handleResize);
      return () => window.removeEventListener('resize', handleResize);
    }
  }, []);

  const nextSlide = () => {
    const maxSlide = packages.length - itemsPerSlide;
    setCurrentSlide((prev) => Math.min(prev + itemsPerSlide, maxSlide));
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => Math.max(prev - itemsPerSlide, 0));
  };

  return (
    <div className="relative bg-gray-50 text-gray-900">
      {/* Background Image */}
      <div className="absolute top-[120px] md:top-[220px] left-1/2 -translate-x-1/2 z-0 w-full max-w-7xl">
        <Image
          src="/images/bgTop.png"
          alt="Background"
          width={1200}
          height={300}
          className="w-full h-auto opacity-30"
        />
      </div>

      <div className="relative max-w-7xl mx-auto px-3 sm:px-4 lg:px-8 py-6 md:py-12 z-10">
        {/* Breadcrumb */}
        <div className="text-xs sm:text-sm text-gray-500 mb-4 sm:mb-6">
          <Link href="/" className="hover:text-primary-600 transition-colors">Trang chủ</Link>
          <span className="mx-2">&gt;</span> 
          <span className="text-primary-600 font-medium">Internet-TV-Camera</span>
        </div>

        {/* Service Categories */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4 md:gap-6 mb-6 sm:mb-8 md:mb-12 text-center">
          <div className="p-3 sm:p-4 bg-white rounded-xl shadow-sm hover:shadow-md transition-shadow duration-300">
            <Image 
              src="/images/codinh1.png" 
              alt="Internet" 
              width={120} 
              height={120} 
              className="mx-auto w-12 h-12 sm:w-16 sm:h-16 md:w-20 md:h-20 lg:w-[120px] lg:h-[120px]" 
            />
            <h3 className="text-sm sm:text-base md:text-lg font-semibold mt-2 md:mt-4 text-primary-800">Internet</h3>
            <p className="text-xs md:text-sm mt-1 md:mt-2 leading-relaxed text-gray-600">Với hệ thống các gói cước Internet đa dạng đáp ứng nhu cầu sử dụng của người dùng.</p>
          </div>
          <div className="p-3 sm:p-4 bg-white rounded-xl shadow-sm hover:shadow-md transition-shadow duration-300">
            <Image 
              src="/images/codinh2.png" 
              alt="TV360" 
              width={120} 
              height={120} 
              className="mx-auto w-12 h-12 sm:w-16 sm:h-16 md:w-20 md:h-20 lg:w-[120px] lg:h-[120px]" 
            />
            <h3 className="text-sm sm:text-base md:text-lg font-semibold mt-2 md:mt-4 text-primary-800">TV360</h3>
            <p className="text-xs md:text-sm mt-1 md:mt-2 leading-relaxed text-gray-600">Mang cả thế giới giải trí đến ngôi nhà của bạn.</p>
          </div>
          <div className="p-3 sm:p-4 bg-white rounded-xl shadow-sm hover:shadow-md transition-shadow duration-300">
            <Image 
              src="/images/codinh3.png" 
              alt="Camera" 
              width={120} 
              height={120} 
              className="mx-auto w-12 h-12 sm:w-16 sm:h-16 md:w-20 md:h-20 lg:w-[120px] lg:h-[120px]" 
            />
            <h3 className="text-sm sm:text-base md:text-lg font-semibold mt-2 md:mt-4 text-primary-800">Camera</h3>
            <p className="text-xs md:text-sm mt-1 md:mt-2 leading-relaxed text-gray-600">Trang bị camera giám sát cho ngôi nhà của bạn.</p>
          </div>
          <div className="p-3 sm:p-4 bg-white rounded-xl shadow-sm hover:shadow-md transition-shadow duration-300">
            <Image 
              src="/images/codinh4.png" 
              alt="Combo" 
              width={120} 
              height={120} 
              className="mx-auto w-12 h-12 sm:w-16 sm:h-16 md:w-20 md:h-20 lg:w-[120px] lg:h-[120px]" 
            />
            <h3 className="text-sm sm:text-base md:text-lg font-semibold mt-2 md:mt-4 text-primary-800">Combo</h3>
            <p className="text-xs md:text-sm mt-1 md:mt-2 leading-relaxed text-gray-600">(Truyền hình, Home wifi, Home Camera,...) mang đến trải nghiệm tốt nhất tới khách hàng</p>
          </div>
        </div>

        {/* Main Banner */}
        <div className="relative bg-gradient-to-r from-primary-600 to-primary-700 text-white rounded-xl md:rounded-2xl p-4 sm:p-6 md:px-8 md:pt-12 md:pb-16 overflow-visible mb-8 md:mb-0">
          <div className="grid grid-cols-1 md:grid-cols-5 gap-4 md:gap-6 items-center">
            <div className="md:col-span-2 relative min-h-[120px] md:min-h-[200px]">
              <h2 className="text-lg sm:text-xl md:text-2xl lg:text-3xl font-extrabold leading-tight z-10 relative mb-4 md:mb-6">
                Đăng ký <span className="text-white font-bold">Internet</span><br />cho ngôi nhà của bạn
              </h2>
              <Image
                src="/images/6.png"
                alt="Modem"
                width={260}
                height={180}
                className="absolute bottom-[-40px] sm:bottom-[-60px] md:bottom-[-120px] left-[-10px] md:left-[-20px] z-0 w-24 sm:w-32 md:w-[260px] h-auto"
              />
            </div>
            <div className="md:col-span-3 mt-6 sm:mt-8 md:mt-0">
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-2 sm:gap-3 md:gap-4 text-xs sm:text-sm text-center">
                <div className="bg-primary-800 rounded-lg md:rounded-xl p-2 sm:p-3 md:p-5 flex flex-col items-center justify-center min-h-[60px] sm:min-h-[80px] md:min-h-[100px]">
                  <span className="text-base sm:text-lg md:text-2xl mb-1 md:mb-2">🏷️</span>
                  <span className="leading-tight">Giá cước ưu đãi, hấp dẫn nhất thị trường</span>
                </div>
                <div className="bg-primary-800 rounded-lg md:rounded-xl p-2 sm:p-3 md:p-5 flex flex-col items-center justify-center min-h-[60px] sm:min-h-[80px] md:min-h-[100px]">
                  <span className="text-base sm:text-lg md:text-2xl mb-1 md:mb-2">📶</span>
                  <span className="leading-tight">Tốc độ truy cập internet cao và ổn định</span>
                </div>
                <div className="bg-primary-800 rounded-lg md:rounded-xl p-2 sm:p-3 md:p-5 flex flex-col items-center justify-center min-h-[60px] sm:min-h-[80px] md:min-h-[100px]">
                  <span className="text-base sm:text-lg md:text-2xl mb-1 md:mb-2">⚙️</span>
                  <span className="leading-tight">Tích hợp nhiều dịch vụ trên 01 đường dây</span>
                </div>
                <div className="bg-primary-800 rounded-lg md:rounded-xl p-2 sm:p-3 md:p-5 flex flex-col items-center justify-center min-h-[60px] sm:min-h-[80px] md:min-h-[100px]">
                  <span className="text-base sm:text-lg md:text-2xl mb-1 md:mb-2">⚡</span>
                  <span className="leading-tight">Lắp đặt nhanh chóng, hỗ trợ 24/7</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Service Plans Section */}
        <div className="mt-12 md:mt-20 relative">
          <h2 className="text-lg sm:text-xl md:text-2xl lg:text-3xl font-bold text-center mb-4 md:mb-6 text-gray-900">
            <span className="hidden md:block">Danh sách gói Internet - Truyền hình</span>
            <span className="block md:hidden">Danh sách gói Internet - TH</span>
          </h2>
          <div className="flex justify-center gap-1 sm:gap-2 mb-6 md:mb-8 flex-wrap px-2 sm:px-4">
            <button className="px-2 sm:px-3 md:px-4 py-1.5 sm:py-2 rounded-full bg-primary-100 text-primary-600 font-medium text-xs sm:text-sm">Gói Internet</button>
            <button className="px-2 sm:px-3 md:px-4 py-1.5 sm:py-2 rounded-full bg-gray-100 text-gray-700 text-xs sm:text-sm hover:bg-primary-50 hover:text-primary-600 transition-colors">Gói truyền hình</button>
            <button className="px-2 sm:px-3 md:px-4 py-1.5 sm:py-2 rounded-full bg-gray-100 text-gray-700 text-xs sm:text-sm hover:bg-primary-50 hover:text-primary-600 transition-colors">Gói combo Internet - Truyền hình</button>
          </div>

          {/* Slider Container */}
          <div className="relative px-2 sm:px-4 md:px-16">
            <div className="overflow-hidden">
              <div 
                className="flex transition-transform duration-500 ease-in-out gap-3 sm:gap-4"
                style={{ 
                  transform: `translateX(-${(currentSlide / itemsPerSlide) * 100}%)`,
                }}
              >
                {packages.map((item) => (
                  <div 
                    key={item} 
                    className="flex-shrink-0 bg-white border border-gray-200 shadow-sm overflow-hidden group hover:shadow-lg transition-shadow duration-300"
                    style={{
                      borderRadius: '20px 20px 20px 0',
                      width: `calc(${100 / itemsPerSlide}% - ${(itemsPerSlide - 1) * 16 / itemsPerSlide}px)`
                    }}
                  >
                    <div className="bg-gradient-to-r from-primary-600 to-primary-700 text-white px-3 sm:px-4 py-2 sm:py-3" style={{borderRadius: '20px 20px 0 0'}}>
                      <h4 className="font-bold text-xs sm:text-sm md:text-base">{item % 2 === 0 ? 'NETVT2_T' : 'NETVT1_T'}</h4>
                    </div>
                    <div className="p-2 sm:p-3 md:p-4 text-xs sm:text-sm h-[100px] sm:h-[120px] md:h-[150px] overflow-y-auto">
                      <p className="font-semibold mb-1 text-primary-800">{item % 2 === 0 ? 'Từ 500 Mbps đến…' : '300 Mbps'}</p>
                      <p className="leading-relaxed text-gray-600">Áp dụng tại 32 Tỉnh và ngoại thành HNI, HCM.</p>
                      <p className="mt-1 leading-relaxed text-gray-600">Tặng 1 tháng cước khi đóng cước trước 12 tháng.</p>
                    </div>
                    <div className="text-sm sm:text-base md:text-lg font-bold text-center pb-2 text-primary-600">{item % 2 === 0 ? '240.000đ/tháng' : '180.000đ/tháng'}</div>
                    <div className="p-2 sm:p-3 md:p-4">
                      <Link href="/di-dong/packages/demo">
                        <button className="relative w-full border border-primary-600 text-primary-600 font-medium py-1.5 sm:py-2 overflow-hidden group text-xs sm:text-sm hover:text-white transition-colors duration-300" style={{borderRadius: '999px 999px 999px 0'}}>
                          <span className="relative z-10 transition duration-300">Xem chi tiết</span>
                          <span className="absolute inset-0 bg-primary-600 scale-x-0 origin-left group-hover:scale-x-100 transition-transform duration-300" />
                        </button>
                      </Link>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Navigation Arrows */}
            {packages.length > itemsPerSlide && (
              <>
                <button
                  onClick={prevSlide}
                  disabled={currentSlide === 0}
                  className={`absolute left-0 top-1/2 transform -translate-y-1/2 z-20 w-8 h-8 sm:w-10 sm:h-10 md:w-12 md:h-12 bg-white rounded-full shadow-lg flex items-center justify-center transition-all duration-200 ${
                    currentSlide === 0 ? 'opacity-50 cursor-not-allowed' : 'hover:shadow-xl cursor-pointer hover:bg-primary-50'
                  }`}
                >
                  <svg width="8" height="15" viewBox="0 0 8 15" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-2 h-2 sm:w-3 sm:h-3 md:w-4 md:h-4 text-primary-600">
                    <path d="M7 13.9062L1 7.90625L7 1.90625" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </button>
                
                <button
                  onClick={nextSlide}
                  disabled={currentSlide >= packages.length - itemsPerSlide}
                  className={`absolute right-0 top-1/2 transform -translate-y-1/2 z-20 w-8 h-8 sm:w-10 sm:h-10 md:w-12 md:h-12 bg-white rounded-full shadow-lg flex items-center justify-center transition-all duration-200 ${
                    currentSlide >= packages.length - itemsPerSlide ? 'opacity-50 cursor-not-allowed' : 'hover:shadow-xl cursor-pointer hover:bg-primary-50'
                  }`}
                >
                  <svg width="8" height="15" viewBox="0 0 8 15" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-2 h-2 sm:w-3 sm:h-3 md:w-4 md:h-4 text-primary-600">
                    <path d="M1 13.9062L7 7.90625L1 1.90625" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </button>
              </>
            )}

            {/* Pagination Dots */}
            {totalSlides > 1 && (
              <div className="flex justify-center mt-4 sm:mt-6 space-x-2">
                {Array.from({ length: Math.ceil(packages.length / itemsPerSlide) }, (_, index) => (
                  <button
                    key={index}
                    onClick={() => setCurrentSlide(index * itemsPerSlide)}
                    className={`w-2 h-2 sm:w-3 sm:h-3 rounded-full transition-all duration-200 ${
                      Math.floor(currentSlide / itemsPerSlide) === index ? 'bg-primary-600 scale-125' : 'bg-gray-300'
                    }`}
                  />
                ))}
              </div>
            )}
          </div>
        </div>

        {/* TV Section */}
        <div className="mt-12 md:mt-20 bg-gray-100 py-6 sm:py-8 md:py-16 -mx-3 sm:-mx-4 lg:-mx-8">
          <div className="max-w-7xl mx-auto px-3 sm:px-4 lg:px-8">
            <div className="text-center mb-6 sm:mb-8 md:mb-12">
              <h2 className="text-xl sm:text-2xl md:text-3xl font-bold text-gray-800 mb-2 md:mb-4">
                Đăng ký truyền hình Viettel cho ngôi nhà của bạn
              </h2>
              <p className="text-gray-600 text-sm sm:text-base md:text-lg">
                Truyền hình Viettel đem cả thế giới giải trí tới gia đình của bạn
              </p>
            </div>

            {/* TV Features */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-3 sm:gap-4 md:gap-6 mb-6 sm:mb-8 md:mb-16">
              <div className="bg-white rounded-lg p-3 sm:p-4 md:p-6 text-center shadow-sm">
                <p className="text-gray-700 leading-relaxed text-xs sm:text-sm md:text-base">
                  Truyền hình độ nét cao với{" "}
                  <span className="text-primary-600 font-semibold">hàng trăm kênh đặc sắc</span>
                </p>
              </div>
              <div className="bg-white rounded-lg p-3 sm:p-4 md:p-6 text-center shadow-sm">
                <p className="text-gray-700 leading-relaxed text-xs sm:text-sm md:text-base">
                  Xem lại trong vòng{" "}
                  <span className="text-primary-600 font-semibold">7 ngày</span>, tua lại trong{" "}
                  <span className="text-primary-600 font-semibold">2h</span>
                </p>
              </div>
              <div className="bg-white rounded-lg p-3 sm:p-4 md:p-6 text-center shadow-sm">
                <p className="text-gray-700 leading-relaxed text-xs sm:text-sm md:text-base">
                  Kho nội dung đặc sắc có{" "}
                  <span className="text-primary-600 font-semibold">bản quyền miễn phí</span>
                </p>
              </div>
            </div>

            {/* TV360_STD Section */}
            <div className="bg-white rounded-lg overflow-hidden shadow-lg mb-4 sm:mb-6 md:mb-8">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 md:gap-8 items-center">
                <div className="p-4 sm:p-6 md:p-8 order-2 lg:order-1">
                  <h3 className="text-lg sm:text-xl md:text-2xl font-bold text-gray-800 mb-2 sm:mb-3 md:mb-4">TV360_STD</h3>
                  <p className="text-gray-600 mb-3 sm:mb-4 md:mb-6 leading-relaxed text-xs sm:text-sm md:text-base">
                    Trải nghiệm bất tận cùng ViettelTV với hàng trăm kênh truyền hình trong và ngoài nước 
                    với hơn 160 kênh truyền hình
                  </p>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-2 sm:gap-3 md:gap-4 mb-3 sm:mb-4 md:mb-6">
                    <div className="flex items-center text-xs sm:text-sm text-gray-600 bg-gray-100 rounded-full p-2 md:p-3 border border-gray-200">
                      <div className="w-4 h-4 sm:w-5 sm:h-5 md:w-6 md:h-6 bg-primary-300 rounded-full mr-2 md:mr-3 flex-shrink-0 flex items-center justify-center">
                        <span className="text-xs font-bold text-primary-800">1</span>
                      </div>
                      <span>Băng thông số 1 trong cùng mức giá</span>
                    </div>
                    <div className="flex items-center text-xs sm:text-sm text-gray-600 bg-gray-100 rounded-full p-2 md:p-3 border border-gray-200">
                      <div className="w-4 h-4 sm:w-5 sm:h-5 md:w-6 md:h-6 bg-primary-300 rounded-full mr-2 md:mr-3 flex-shrink-0 flex items-center justify-center">
                        <span className="text-xs">⚡</span>
                      </div>
                      <span>Tải lên và tải về nhanh chóng (ngang nhau)</span>
                    </div>
                  </div>

                  <Link href="/dat-hang">
                    <button className="bg-primary-600 text-white px-4 sm:px-6 md:px-8 py-2 md:py-3 hover:bg-primary-700 transition-colors duration-200 font-medium text-xs sm:text-sm md:text-base" style={{borderRadius: '8px 8px 8px 0'}}>
                      Đăng ký
                    </button>
                  </Link>
                </div>
                
                <div className="p-4 sm:p-6 md:p-8 flex justify-center order-1 lg:order-2">
                  <Image
                    src="/images/imageTv.png"
                    alt="TV360 SmartTV"
                    width={400}
                    height={250}
                    className="w-full max-w-xs sm:max-w-sm md:max-w-md h-auto"
                  />
                </div>
              </div>
            </div>

            {/* TV360_STDBOX Section */}
            <div className="bg-gray-50 rounded-lg overflow-hidden shadow-lg">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 md:gap-8 items-center">
                <div className="p-4 sm:p-6 md:p-8 flex justify-center">
                  <Image
                    src="/images/imageBox.png"
                    alt="TV360 STDBOX"
                    width={400}
                    height={250}
                    className="w-full max-w-xs sm:max-w-sm md:max-w-md h-auto"
                  />
                </div>
                
                <div className="p-4 sm:p-6 md:p-8">
                  <h3 className="text-lg sm:text-xl md:text-2xl font-bold text-gray-800 mb-2 sm:mb-3 md:mb-4">TV360_STDBOX</h3>
                  <p className="text-gray-600 mb-3 sm:mb-4 md:mb-6 leading-relaxed text-xs sm:text-sm md:text-base">
                    Viettel Internet đơn vị Internet số 1 về băng thông tại Việt Nam
                  </p>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-2 sm:gap-3 md:gap-4 mb-3 sm:mb-4 md:mb-6">
                    <div className="flex items-center text-xs sm:text-sm text-gray-600 bg-gray-100 rounded-full p-2 md:p-3 border border-gray-200">
                      <div className="w-4 h-4 sm:w-5 sm:h-5 md:w-6 md:h-6 bg-primary-300 rounded-full mr-2 md:mr-3 flex-shrink-0 flex items-center justify-center">
                        <span className="text-xs">🔧</span>
                      </div>
                      <span>Khả năng chịu tải lớn, tốc độ cao và ổn định</span>
                    </div>
                    <div className="flex items-center text-xs sm:text-sm text-gray-600 bg-gray-100 rounded-full p-2 md:p-3 border border-gray-200">
                      <div className="w-4 h-4 sm:w-5 sm:h-5 md:w-6 md:h-6 bg-primary-300 rounded-full mr-2 md:mr-3 flex-shrink-0 flex items-center justify-center">
                        <span className="text-xs">⚡</span>
                      </div>
                      <span>Độ trễ tối thiểu, trải nghiệm mượt mà</span>
                    </div>
                  </div>

                  <Link href="/dat-hang">
                    <button className="bg-primary-600 text-white px-4 sm:px-6 md:px-8 py-2 md:py-3 hover:bg-primary-700 transition-colors duration-200 font-medium text-xs sm:text-sm md:text-base" style={{borderRadius: '8px 8px 8px 0'}}>
                      Đăng ký
                    </button>
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Contact Section */}
        <div className="mt-6 sm:mt-8 md:mt-12 text-center">
          <h3 className="text-base sm:text-lg md:text-xl font-semibold mb-3 md:mb-4 text-gray-900">Liên hệ với chúng tôi để được tư vấn gói cước phù hợp</h3>
          <div className="max-w-xl mx-auto grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-2 sm:gap-3 md:gap-4">
            <input type="text" placeholder="Họ và tên" className="p-2 sm:p-3 border border-gray-300 rounded-md text-xs sm:text-sm md:text-base focus:ring-2 focus:ring-primary-500 focus:border-primary-500" />
            <input type="tel" placeholder="Số điện thoại" className="p-2 sm:p-3 border border-gray-300 rounded-md text-xs sm:text-sm md:text-base focus:ring-2 focus:ring-primary-500 focus:border-primary-500" />
            <button type="submit" className="bg-primary-600 text-white px-4 sm:px-6 py-2 sm:py-3 rounded-md hover:bg-primary-700 text-xs sm:text-sm md:text-base font-medium transition-colors duration-300">Đăng ký ngay</button>
          </div>
        </div>
      </div>

      <style jsx>{`
        /* Primary color utilities */
        .text-primary-600 { color: var(--color-primary-600, #084B87); }
        .text-primary-700 { color: var(--color-primary-700, #073A6B); }
        .text-primary-800 { color: var(--color-primary-800, #05284F); }
        .bg-primary-50 { background-color: var(--color-primary-50, #F0F8FF); }
        .bg-primary-100 { background-color: var(--color-primary-100, #E8F4FD); }
        .bg-primary-300 { background-color: var(--color-primary-300, #A3D3F7); }
        .bg-primary-600 { background-color: var(--color-primary-600, #084B87); }
        .bg-primary-700 { background-color: var(--color-primary-700, #073A6B); }
        .bg-primary-800 { background-color: var(--color-primary-800, #05284F); }
        .border-primary-600 { border-color: var(--color-primary-600, #084B87); }
        
        .hover\\:text-primary-600:hover { color: var(--color-primary-600, #084B87); }
        .hover\\:bg-primary-50:hover { background-color: var(--color-primary-50, #F0F8FF); }
        .hover\\:bg-primary-700:hover { background-color: var(--color-primary-700, #073A6B); }
        .focus\\:ring-primary-500:focus { --tw-ring-color: var(--color-primary-500, #0A65B7); }
        .focus\\:border-primary-500:focus { border-color: var(--color-primary-500, #0A65B7); }
        
        .from-primary-600 { --tw-gradient-from: var(--color-primary-600, #084B87); }
        .to-primary-700 { --tw-gradient-to: var(--color-primary-700, #073A6B); }
      `}</style>
    </div>
  );
}
"use client";

import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import { FaTv, FaGift, FaMapMarkerAlt } from "react-icons/fa";
import Link from "next/link";

const tv360Packages = [
  {
    id: 1,
    image: "/images/tv360-vkp.png",
    price: "179.000đ",
    name: "TV360 VKP",
    desc1: "160 kênh truyền hình + 5 kênh K+",
    desc2: "Cài đặt trên Smart TV",
    note: "Miễn phí cước data 4G Viettel khi xem trên di động",
    button: "Đăng ký",
    link: "/di-dong/packages/demo"
  },
  {
    id: 2,
    image: "/images/tv360-vkpbox.png",
    price: "199.000đ",
    name: "TV360 VKPBOX",
    desc1: "160 kênh truyền hình + 5 kênh K+",
    desc2: "Đầu thu Set-top-box TV360",
    note: "Miễn phí cước data 4G Viettel khi xem trên di động",
    button: "Đăng ký",
    link: "/di-dong/packages/demo"
  },
];

const comboPackages = [
  {
    id: 1,
    image: "/images/meshvt-1h-cam7.png",
    name: "MESHVT1H_CAM7",
    desc: "Áp dụng tại Nội thành HNI, HCM",
    button: "Đăng ký",
    link: "/di-dong/packages/demo"
  },
  {
    id: 2,
    image: "/images/meshvt-2h-cam7.png",
    name: "MESHVT2H_CAM7",
    desc: "Áp dụng tại Nội thành HNI, HCM",
    button: "Đăng ký",
    link: "/di-dong/packages/demo"
  },
  {
    id: 3,
    image: "/images/meshvt-3h-cam7.png",
    name: "MESHVT3H_CAM7",
    desc: "Áp dụng tại Nội thành HNI, HCM",
    button: "Đăng ký",
    link: "/di-dong/packages/demo"
  },
];

export default function TruyenHinhHome() {
  return (
    <section className="relative w-full min-h-screen bg-gradient-to-b from-gray-900 to-black pb-8 sm:pb-12">
      {/* Block TV360 đăng ký truyền hình */}
      <div className="max-w-4xl mx-auto pt-6 sm:pt-8 lg:pt-10 pb-6 sm:pb-7 text-center relative z-10 px-3 sm:px-4">
        <h2 className="text-white text-xl sm:text-2xl md:text-3xl lg:text-4xl xl:text-5xl font-extrabold uppercase leading-tight drop-shadow mb-6 sm:mb-8">
          Đăng ký truyền hình<br />cho ngôi nhà của bạn
        </h2>
        <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 items-center justify-center mb-4">
          <select className="w-full sm:w-[220px] md:w-[260px] bg-gray-800 border border-gray-600 rounded-lg px-3 sm:px-4 py-2 sm:py-3 text-white text-sm sm:text-base outline-none focus:border-primary-500 transition-colors">
            <option value="">Chọn Tỉnh/Thành phố</option>
            <option value="hanoi">Hà Nội</option>
            <option value="hcm">Hồ Chí Minh</option>
          </select>
          <select className="w-full sm:w-[220px] md:w-[260px] bg-gray-800 border border-gray-600 rounded-lg px-3 sm:px-4 py-2 sm:py-3 text-white text-sm sm:text-base outline-none focus:border-primary-500 transition-colors">
            <option value="">Chọn Phường/xã</option>
            <option value="p1">Phường 1</option>
            <option value="p2">Phường 2</option>
          </select>
          <FaMapMarkerAlt className="text-primary-500 text-xl sm:text-2xl ml-0 sm:ml-2 mt-0 sm:mt-1" />
        </div>
      </div>

      {/* TV360 Slider */}
      <div className="max-w-6xl mx-auto relative z-10 mb-10 sm:mb-14 px-3 sm:px-4">
        <Swiper
          modules={[Navigation, Pagination]}
          spaceBetween={16}
          slidesPerView={1}
          breakpoints={{
            640: { 
              slidesPerView: 1.2,
              spaceBetween: 20
            },
            768: { 
              slidesPerView: 2,
              spaceBetween: 24
            },
            1024: {
              slidesPerView: 2,
              spaceBetween: 32
            }
          }}
          navigation={{
            prevEl: '.swiper-button-prev',
            nextEl: '.swiper-button-next',
          }}
          pagination={{ 
            clickable: true,
            bulletClass: 'swiper-pagination-bullet',
            bulletActiveClass: 'swiper-pagination-bullet-active'
          }}
          className="w-full tv360-slider"
        >
          {tv360Packages.map((pkg) => (
            <SwiperSlide key={pkg.id}>
              <div className="bg-white rounded-xl sm:rounded-2xl overflow-hidden shadow-lg flex flex-col min-h-[400px] sm:min-h-[480px] w-full max-w-[500px] mx-auto group hover:shadow-xl transition-shadow duration-300">
                {/* Banner */}
                <div className="bg-gradient-to-r from-primary-600 to-primary-700 h-[180px] sm:h-[220px] flex items-center justify-center relative overflow-hidden">
                  <img
                    src={pkg.image}
                    alt={pkg.name}
                    className="max-h-[90px] sm:max-h-[110px] max-w-full group-hover:scale-110 transition-transform duration-300"
                    style={{ objectFit: "contain" }}
                    loading="lazy"
                  />
                </div>
                {/* Thông tin */}
                <div className="border-t-4 sm:border-t-8 border-white relative px-4 sm:px-6 lg:px-7 pb-4 sm:pb-5 pt-4 sm:pt-6 flex-1 flex flex-col">
                  <div className="flex items-baseline gap-2 mb-2">
                    <span className="text-xl sm:text-2xl lg:text-3xl font-extrabold text-gray-900">
                      {pkg.price}
                    </span>
                    <span className="font-semibold text-gray-900 text-sm sm:text-base">/tháng</span>
                  </div>
                  <div className="text-xs text-gray-500 italic absolute right-4 sm:right-6 lg:right-7 top-4 sm:top-6 max-w-[120px] sm:max-w-none">
                    {pkg.note}
                  </div>
                  <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 mt-3 mb-2">
                    <div className="flex-1 flex items-start gap-2">
                      <FaTv className="text-primary-600 text-base sm:text-lg mt-1 flex-shrink-0" />
                      <span className="text-sm sm:text-base text-gray-800">{pkg.desc1}</span>
                    </div>
                    <div className="flex-1 flex items-start gap-2">
                      <FaGift className="text-primary-600 text-base sm:text-lg mt-1 flex-shrink-0" />
                      <span className="text-sm sm:text-base text-gray-800">{pkg.desc2}</span>
                    </div>
                  </div>
                  <div className="mt-auto">
                    <Link href={pkg.link}>
                      <button className="mt-4 sm:mt-5 w-full py-2.5 sm:py-3 bg-primary-600 hover:bg-primary-700 transition-colors text-white font-bold text-base sm:text-lg rounded-md">
                        {pkg.button}
                      </button>
                    </Link>
                  </div>
                </div>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>

      {/* Block GÓI COMBO */}
      <div className="max-w-6xl mx-auto relative z-10 pt-6 sm:pt-8 lg:pt-10 px-3 sm:px-4">
        <h3 className="text-white text-lg sm:text-xl lg:text-2xl font-bold mb-2 text-left">GÓI COMBO</h3>
        <div className="text-white text-sm sm:text-base mb-4 sm:mb-5 text-left">
          Các gói cước tích hợp nhiều dịch vụ trên 01 đường truyền internet, đáp ứng tối đa nhu cầu học tập, giải trí, giám sát bảo vệ cho cả gia đình...với chi phí hợp lý nhất.
        </div>
        <Swiper
          modules={[Pagination]}
          spaceBetween={16}
          slidesPerView={1}
          breakpoints={{
            480: {
              slidesPerView: 1.2,
              spaceBetween: 16
            },
            640: { 
              slidesPerView: 2,
              spaceBetween: 20
            },
            1024: { 
              slidesPerView: 3,
              spaceBetween: 32
            },
          }}
          pagination={{ 
            clickable: true,
            bulletClass: 'swiper-pagination-bullet combo-bullet',
            bulletActiveClass: 'swiper-pagination-bullet-active'
          }}
          className="w-full combo-slider"
        >
          {comboPackages.map((combo) => (
            <SwiperSlide key={combo.id}>
              <div className="bg-gradient-to-r from-primary-800 to-primary-600 rounded-lg overflow-hidden flex flex-col shadow-lg min-h-[320px] sm:min-h-[380px] max-w-[370px] mx-auto mb-8 sm:mb-10 group hover:shadow-xl transition-shadow duration-300">
                <div className="flex flex-col items-center pt-6 sm:pt-8 pb-2 px-3 sm:px-4">
                  <img
                    src={combo.image}
                    alt={combo.name}
                    className="max-h-[140px] sm:max-h-[170px] object-contain mx-auto mb-4 sm:mb-5 group-hover:scale-105 transition-transform duration-300"
                    loading="lazy"
                  />
                  <div className="w-full text-white font-bold text-base sm:text-lg mt-2 mb-0 text-left">{combo.name}</div>
                  <div className="w-full text-gray-100 text-sm sm:text-base mb-0 text-left">{combo.desc}</div>
                </div>
                <div className="flex-1 flex items-end justify-center px-4 sm:px-6 pb-4 sm:pb-6">
                  <Link href={combo.link} className="w-full">
                    <button className="mt-3 sm:mt-4 w-full py-2 sm:py-2.5 bg-primary-500 hover:bg-primary-700 transition-colors text-white font-bold text-sm sm:text-base rounded-md">
                      {combo.button}
                    </button>
                  </Link>
                </div>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>

      <style jsx global>{`
        /* Custom Swiper Styles */
        .tv360-slider .swiper-button-prev,
        .tv360-slider .swiper-button-next {
          color: var(--color-primary-600, #084B87);
          width: 40px;
          height: 40px;
          background: white;
          border-radius: 50%;
          box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
        }
        
        .tv360-slider .swiper-button-prev:after,
        .tv360-slider .swiper-button-next:after {
          font-size: 16px;
        }
        
        .tv360-slider .swiper-pagination-bullet {
          background: rgba(255, 255, 255, 0.5);
          opacity: 1;
        }
        
        .tv360-slider .swiper-pagination-bullet-active {
          background: var(--color-primary-600, #084B87);
        }
        
        .combo-slider .combo-bullet {
          background: rgba(255, 255, 255, 0.5);
          opacity: 1;
        }
        
        .combo-slider .swiper-pagination-bullet-active {
          background: var(--color-primary-500, #0A65B7);
        }
        
        @media (max-width: 640px) {
          .tv360-slider .swiper-button-prev,
          .tv360-slider .swiper-button-next {
            width: 32px;
            height: 32px;
          }
          
          .tv360-slider .swiper-button-prev:after,
          .tv360-slider .swiper-button-next:after {
            font-size: 14px;
          }
        }
        
        /* Primary color utilities */
        .text-primary-500 { color: var(--color-primary-500, #0A65B7); }
        .text-primary-600 { color: var(--color-primary-600, #084B87); }
        .bg-primary-500 { background-color: var(--color-primary-500, #0A65B7); }
        .bg-primary-600 { background-color: var(--color-primary-600, #084B87); }
        .bg-primary-700 { background-color: var(--color-primary-700, #073A6B); }
        .bg-primary-800 { background-color: var(--color-primary-800, #05284F); }
        .border-primary-500 { border-color: var(--color-primary-500, #0A65B7); }
        
        .hover\\:bg-primary-700:hover { background-color: var(--color-primary-700, #073A6B); }
        .focus\\:border-primary-500:focus { border-color: var(--color-primary-500, #0A65B7); }
        
        .from-primary-600 { --tw-gradient-from: var(--color-primary-600, #084B87); }
        .to-primary-700 { --tw-gradient-to: var(--color-primary-700, #073A6B); }
        .from-primary-800 { --tw-gradient-from: var(--color-primary-800, #05284F); }
        .to-primary-600 { --tw-gradient-to: var(--color-primary-600, #084B87); }
      `}</style>
    </section>
  );
}
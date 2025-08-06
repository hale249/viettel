"use client";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import Link from "next/link";

// Dữ liệu combo camera (slide)
const cameraCombos = [
  {
    id: "NETVT1_CAM7",
    title: "NETVT1T_CAM7",
    desc: "Tốc độ 350Mbps + 7 ngày lưu trữ",
    price: "220.000đ/tháng",
    detail: "Áp dụng tại 32 Tỉnh và ngoại thành HNI, HCM. Tặng 1 tháng cước khi đóng trước 12 tháng.",
  },
  {
    id: "NETVT2_CAM7",
    title: "NETVT2T_CAM7",
    desc: "Tốc độ 500Mbps đến 1Gbps + 7 ngày lưu trữ",
    price: "280.000đ/tháng",
    detail: "Áp dụng tại 32 Tỉnh và ngoại thành HNI, HCM. Tặng 1 tháng cước khi đóng trước 12 tháng.",
  },
  {
    id: "MESHT1_CAM7",
    title: "MESHT1T_CAM7",
    desc: "Tốc độ 350Mbps + 7 ngày lưu trữ",
    price: "250.000đ/tháng",
    detail: "Áp dụng tại Nội thành HNI, HCM. Tặng 1 tháng cước khi đóng trước 12 tháng.",
  },
];

// Dữ liệu các gói cloud
const cloudPackages = [
  {
    id: "CL7",
    title: "CAMERA CL7",
    duration: "7 ngày",
    price: "40.000đ/tháng",
    detail: [
      "- Áp dụng trên Toàn quốc.",
      "- Lắp đặt nhanh chóng, chăm sóc và hỗ trợ Khách hàng 24/7.",
      "- Đăng ký dễ dàng, tiện lợi qua tổng đài",
    ],
  },
  {
    id: "CL15",
    title: "CAMERA CL15",
    duration: "15 ngày",
    price: "60.000đ/tháng",
    detail: [
      "- Áp dụng trên Toàn quốc.",
      "- Lắp đặt nhanh chóng, chăm sóc và hỗ trợ Khách hàng 24/7.",
      "- Đăng ký dễ dàng, tiện lợi qua tổng đài",
    ],
  },
  {
    id: "CL30",
    title: "CAMERA CL30",
    duration: "30 ngày",
    price: "90.000đ/tháng",
    detail: [
      "- Áp dụng trên Toàn quốc.",
      "- Lắp đặt nhanh chóng, chăm sóc và hỗ trợ Khách hàng 24/7.",
      "- Đăng ký dễ dàng, tiện lợi qua tổng đài",
    ],
  },
];

export default function GoiCuocCamera() {
  return (
    <div className="bg-gradient-to-br from-slate-50 to-blue-50 min-h-screen">
      {/* Section: Slide Gói combo camera */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
        <div className="text-center mb-8 sm:mb-12">
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold mb-3 sm:mb-4 text-primary">
            Gói Combo Internet Camera
          </h2>
          <p className="text-base sm:text-lg text-gray-600 max-w-3xl mx-auto px-4">
            Trang bị miễn phí Camera cho KH đăng ký mới Internet Viettel khi mua theo Combo
          </p>
        </div>
        
        <div className="relative">
          <Swiper
            slidesPerView={1}
            spaceBetween={20}
            pagination={{ clickable: true }}
            breakpoints={{
              640: { 
                slidesPerView: 1.5,
                spaceBetween: 24,
              },
              768: { 
                slidesPerView: 2,
                spaceBetween: 28,
              },
              1024: { 
                slidesPerView: 3,
                spaceBetween: 32,
              },
            }}
            className="px-4 sm:px-0"
          >
            {cameraCombos.map((combo, idx) => (
              <SwiperSlide key={`${combo.id}-${idx}`}>
                <div className="group rounded-2xl overflow-hidden bg-white shadow-lg hover:shadow-xl transition-all duration-300 flex flex-col items-stretch min-h-[380px] sm:min-h-[400px] max-w-[380px] mx-auto transform hover:-translate-y-1">
                  <div className="w-full py-6 px-6 bg-gradient-to-br from-blue-600 to-blue-700 relative overflow-hidden">
                    <div className="absolute top-0 right-0 w-20 h-20 bg-white/10 rounded-full -mr-10 -mt-10"></div>
                    <div className="absolute bottom-0 left-0 w-16 h-16 bg-white/10 rounded-full -ml-8 -mb-8"></div>
                    <div className="relative z-10">
                      <div className="text-xl sm:text-2xl font-bold text-white mb-2">{combo.title}</div>
                      <div className="font-medium text-blue-100 text-sm sm:text-base">{combo.desc}</div>
                    </div>
                  </div>
                  <div className="flex-1 flex flex-col p-6">
                    <div className="text-primary font-bold text-xl sm:text-2xl mb-3">{combo.price}</div>
                    <div className="text-gray-600 text-sm sm:text-base mb-4 leading-relaxed flex-1">{combo.detail}</div>
                    <button className="w-full bg-primary hover:bg-blue-700 text-white font-semibold px-6 py-3 rounded-xl transition-all duration-300 transform hover:scale-105 shadow-md hover:shadow-lg">
                      Đăng ký ngay
                    </button>
                  </div>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      </section>

      {/* Section: Gói lưu trữ Cloud */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        <div className="text-center mb-8 sm:mb-12">
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold mb-3 sm:mb-4 text-primary">
            Gói lưu trữ Cloud
          </h2>
          <p className="text-base sm:text-lg text-gray-600 max-w-4xl mx-auto px-4 leading-relaxed">
            Gói cước dành cho KH đang sử dụng Internet Viettel có nhu cầu trang bị thêm Camera hoặc đang sử dụng Camera Viettel có nhu cầu mua gói lưu trữ Cloud. Dữ liệu camera được bảo mật tuyệt đối trên cloud của Viettel.
          </p>
        </div>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {cloudPackages.map((pkg, index) => (
            <div 
              key={pkg.id} 
              className={`group rounded-3xl bg-white shadow-lg hover:shadow-xl overflow-hidden flex flex-col transition-all duration-300 transform hover:-translate-y-1 ${
                index === 1 ? 'lg:scale-105 lg:shadow-xl' : ''
              }`}
            >
              <div className="w-full py-6 px-6 bg-gradient-to-br from-blue-600 to-blue-700 text-white relative overflow-hidden">
                <div className="absolute top-0 right-0 w-16 h-16 bg-white/10 rounded-full -mr-8 -mt-8"></div>
                <div className="relative z-10">
                  <div className="font-bold text-lg sm:text-xl mb-1">{pkg.title}</div>
                  {index === 1 && (
                    <div className="inline-block bg-yellow-400 text-yellow-900 text-xs font-bold px-2 py-1 rounded-full">
                      Phổ biến
                    </div>
                  )}
                </div>
              </div>
              
              <div className="flex-1 flex flex-col p-6">
                <div className="flex justify-between items-center mb-4 p-3 bg-blue-50 rounded-lg">
                  <span className="font-semibold text-gray-700 text-sm sm:text-base">Lưu trữ dữ liệu</span>
                  <span className="font-bold text-primary text-sm sm:text-base">{pkg.duration}</span>
                </div>
                
                <div className="text-gray-600 text-sm sm:text-base mb-4 space-y-2 flex-1">
                  {pkg.detail.map((txt, i) => (
                    <div key={i} className="flex items-start">
                      <div className="w-2 h-2 bg-primary rounded-full mt-2 mr-3 flex-shrink-0"></div>
                      <span className="leading-relaxed">{txt.replace("- ", "")}</span>
                    </div>
                  ))}
                </div>
                
                <div className="border-t pt-4">
                  <div className="text-primary font-bold text-xl sm:text-2xl mb-4">{pkg.price}</div>
                  <Link href="/di-dong/packages/demo" className="block w-full bg-primary hover:bg-blue-700 text-white font-semibold px-6 py-3 rounded-xl transition-all duration-300 transform hover:scale-105 shadow-md hover:shadow-lg text-center">
                    Xem chi tiết
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
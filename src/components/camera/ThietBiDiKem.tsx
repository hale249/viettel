"use client";

import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import Link from "next/link";

// Dữ liệu mẫu, bạn thay bằng props hoặc API
const devices = [
  {
    id: 1,
    name: "CAMERA TRONG NHÀ HC23 3MP",
    price: "680.000đ",
    img: "/images/camera.png",
    features: [
      "Độ phân giải 2K 3Mpx (2304x1296)",
      "Hỗ trợ thẻ nhớ lên đến 256GB",
      "Hồng ngoại tới 10m",
    ],
    highlight: "NEW",
  },
  {
    id: 2,
    name: "CAMERA NGOÀI TRỜI HC33",
    price: "970.000đ",
    img: "/images/camera.png",
    features: [
      "Độ phân giải Full HD 2Mpx (1920x1080)",
      "Hồng ngoại tới 30m",
      "Thẻ nhớ đến 256GB",
    ],
    highlight: "",
  },
  // ...các sản phẩm khác nếu có
];

export default function ThietBiDiKem() {
  return (
    <section className="w-full py-12 bg-[#f9fafb]">
      <h2 className="text-center text-3xl md:text-4xl font-bold mb-8 text-[#1265b6]">
        Thiết bị đi kèm khi mua Internet / Truyền hình
      </h2>
      <div className="relative max-w-5xl mx-auto">
        <Swiper
          slidesPerView={1}
          spaceBetween={24}
          breakpoints={{
            768: { slidesPerView: 2 },
            1024: { slidesPerView: 2 },
          }}
        >
          {devices.map((dev) => (
            <SwiperSlide key={dev.id}>
              <div
                className="
                  bg-white min-h-[390px] flex flex-col items-center
                  rounded-tl-2xl rounded-tr-2xl rounded-bl-2xl rounded-br-none
                  shadow-md hover:shadow-2xl transition-shadow duration-300
                  border border-gray-100 relative
                  group
                "
              >
                {/* Nút NEW nếu có */}
                {dev.highlight && (
                  <span className="absolute top-5 right-5 bg-[#1265b6] text-white text-xs font-bold px-3 py-1 rounded-full shadow">
                    {dev.highlight}
                  </span>
                )}
                {/* Ảnh sản phẩm */}
                <img
                  src={dev.img}
                  alt={dev.name}
                  className="w-32 h-32 object-contain mt-8"
                />
                {/* Tên sản phẩm */}
                <Link href="/dien-thoai-thiet-bi/san-pham">
                  <h3 className="mt-5 text-center text-lg font-semibold text-[#222] hover:text-[#1265b6] cursor-pointer transition-colors">{dev.name}</h3>
                </Link>
                {/* Giá */}
                <div className="text-[#1265b6] text-xl font-bold mt-1 mb-3">{dev.price}</div>
                {/* Thông số kỹ thuật (hiển thị luôn, có thể chuyển sang hover nếu muốn) */}
                <div
                  className="
                    w-full px-6 py-4
                    bg-gray-50 border-t border-gray-100
                    text-sm text-gray-700
                    rounded-bl-2xl
                  "
                >
                  <div className="font-semibold mb-1 text-[#1265b6]">Thông số kỹ thuật</div>
                  <ul className="list-disc ml-4">
                    {dev.features.map((ft, idx) => (
                      <li key={idx}>{ft}</li>
                    ))}
                  </ul>
                </div>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </section>
  );
}
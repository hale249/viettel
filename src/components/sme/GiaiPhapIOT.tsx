"use client";
import React, { useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import Link from "next/link";


const TAB_LIST = [
  { key: "CameraND10", label: "CameraND10" },
  { key: "VTracking", label: "VTracking" },
  { key: "CETA", label: "CETA" },
  { key: "M2M", label: "M2M / IOT" },
];

// DATA: Gói dịch vụ của từng tab
const PACKAGES: Record<string, { name: string; desc: string; price: string }[]> = {
  CameraND10: [
    { name: "GÓI 1 NĂM KÈM THIẾT BỊ", desc: "Gói 1 năm kèm thiết bị", price: "4.645.000đ" },
    { name: "GÓI 2 NĂM KÈM THIẾT BỊ", desc: "Gói 2 năm kèm thiết bị", price: "5.283.000đ" },
    { name: "GÓI GIA HẠN 1 NĂM", desc: "Gói gia hạn 1 năm", price: "1.404.000đ" },
  ],
  VTracking: [
    { name: "VTracking 1 năm", desc: "Dịch vụ VTracking gói 1 năm", price: "3.200.000đ" },
    { name: "VTracking 2 năm", desc: "Dịch vụ VTracking gói 2 năm", price: "4.000.000đ" },
  ],
  CETA: [
    { name: "CETA Standard", desc: "Gói dịch vụ tiêu chuẩn", price: "2.600.000đ" },
    { name: "CETA Pro", desc: "Gói dịch vụ nâng cao", price: "3.900.000đ" },
  ],
  M2M: [
    { name: "M2M Data Basic", desc: "Gói kết nối cơ bản", price: "1.000.000đ" },
    { name: "M2M Data Pro", desc: "Gói kết nối nâng cao", price: "2.000.000đ" },
  ],
};

// DATA: Banner của từng tab
const BANNERS: Record<string, { bg: string; color?: string; title: string; desc: string }> = {
  CameraND10: {
    bg: "/images/telecom-bg-voice.png", // Thay bằng ảnh của bạn
    color: "#fff",
    title: "Dịch vụ Camera Nghị định 10 - CameraND10",
    desc: "Bộ Camera Nghị định 10 cung cấp giải pháp đáp ứng nghị định của Chính phủ, sử dụng hình ảnh, video hành trình để giám sát phương tiện vận tải.",
  },
  VTracking: {
    bg: "/images/iot-vtracking.jpg", // Thay bằng ảnh của bạn
    color: "#fff",
    title: "Dịch vụ VTracking",
    desc: "Theo dõi, giám sát xe phương tiện với hệ thống định vị vệ tinh, GPS chuyên nghiệp.",
  },
  CETA: {
    bg: "/images/iot-ceta.jpg", // Thay bằng ảnh của bạn
    color: "#fff",
    title: "Giải pháp CETA",
    desc: "Nền tảng quản lý thiết bị thông minh, tối ưu vận hành và bảo trì hệ thống.",
  },
  M2M: {
    bg: "/images/iot-m2m.jpg", // Thay bằng ảnh của bạn
    color: "#fff",
    title: "M2M / IOT",
    desc: "Kết nối vạn vật qua mạng di động tốc độ cao dành cho doanh nghiệp.",
  },
};

// Card component (nội bộ file này, không tách)
function IotCard({ name, desc, price }: { name: string; desc: string; price: string }) {
  return (
    <div className="w-full max-w-[300px] min-h-[340px] bg-white rounded-2xl shadow-lg border border-[#e5e7eb] flex flex-col pt-0">
      <div className="h-2 rounded-t-2xl bg-gradient-to-r from-[#0096ff] to-[#0057d9]" />
      <div className="flex-1 flex flex-col px-6 pt-4 pb-6">
        <h3 className="text-xl font-bold mb-1 uppercase">{name}</h3>
        <p className="text-gray-700 text-base mb-3">{desc}</p>
        <div className="text-gray-400 text-sm">Giá gói + Phí khởi tạo</div>
        <div className="text-3xl font-bold text-[#222] my-2">{price}</div>
        <Link
  href="/dat-hang"
  className="w-full mt-2 bg-[#0096ff] text-white font-bold rounded-tl-lg rounded-tr-lg rounded-br-lg py-3 text-lg transition duration-300 hover:bg-[#0057d9] shadow flex items-center justify-center"
>
  Đăng ký ngay
</Link>
        <div className="flex gap-4 mt-4">
          <button className="flex-1 border-2 border-[#0096ff] rounded-tl-lg rounded-tr-lg rounded-br-lg py-2 font-semibold text-[#0096ff] bg-white hover:bg-[#e6f6f4] transition">
            Nhận tư vấn
          </button>
          <button className="flex-1 border-2 border-[#0096ff] rounded-tl-lg rounded-tr-lg rounded-br-lg py-2 font-semibold text-[#0096ff] bg-white hover:bg-[#e6f6f4] transition">
            Chi tiết
          </button>
        </div>
      </div>
    </div>
  );
}

export default function GiaiPhapIOT() {
  const [tab, setTab] = useState("CameraND10");
  const banner = BANNERS[tab];
  const packages = PACKAGES[tab] || [];

  return (
    <section className="max-w-7xl mx-auto py-6 px-2">
      <h2 className="text-center text-3xl font-bold mb-3">GIẢI PHÁP IOT</h2>
      {/* Tabs */}
      <div className="flex justify-center border-b border-black/70 max-w-2xl mx-auto mb-4">
        {TAB_LIST.map((t) => (
          <button
            key={t.key}
            className={`px-6 py-2 text-lg font-semibold border-b-2 transition-all ${
              tab === t.key
                ? "border-[#0096ff] text-[#0096ff]"
                : "border-transparent text-black hover:text-[#0096ff]"
            }`}
            onClick={() => setTab(t.key)}
          >
            {t.label}
          </button>
        ))}
      </div>
      {/* Banner */}
      <div
        className="w-full rounded-xl mt-3 mb-10 px-6 py-7 md:py-10"
        style={{
          backgroundImage: `url('${banner.bg}')`,
          backgroundColor: "#0066cc",
          backgroundSize: "cover",
          backgroundPosition: "center",
          color: banner.color,
        }}
      >
        <div className="max-w-2xl">
          <h3 className="text-2xl md:text-3xl font-bold mb-2">{banner.title}</h3>
          <p className="text-base md:text-lg leading-relaxed font-medium mb-2">{banner.desc}</p>
          <a href="#" className="inline-block font-bold underline hover:text-[#ffe454] transition">
            Xem chi tiết dịch vụ &gt;
          </a>
        </div>
      </div>
      {/* Slider dịch vụ */}
      <div className="w-full">
        <Swiper
          spaceBetween={24}
          slidesPerView={1}
          breakpoints={{
            640: { slidesPerView: 1.2 },
            900: { slidesPerView: 2 },
            1200: { slidesPerView: 3 },
          }}
        >
          {packages.map((item, idx) => (
            <SwiperSlide key={idx} className="flex justify-center">
              <IotCard {...item} />
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </section>
  );
}

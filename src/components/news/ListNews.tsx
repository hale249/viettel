"use client";
import React, { useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination } from "swiper/modules";
import "swiper/css";
import "swiper/css/pagination";

// Dữ liệu mẫu (nên lấy từ API, ở đây hardcode minh họa)
const TABS = [
  { key: "all", label: "Tất cả" },
  { key: "promotion", label: "Khuyến mại" },
  { key: "product", label: "Sản phẩm" },
  { key: "pr", label: "Truyền thông" },
];

const NEWS_LIST = [
  {
    image: "/images/news-1.png",
    category: "Tin Doanh Nghiệp",
    date: "Thứ tư, 01/03/2023",
    title: "Viettel Telecom chính thức kinh doanh giải pháp hóa đơn điện tử qua máy tính tiền",
  },
  {
    image: "/images/news-2.png",
    category: "Tin Doanh Nghiệp",
    date: "Thứ ba, 28/02/2023",
    title: "Viettel tiên phong cung cấp dịch vụ WiFi 5in1 tích hợp công nghệ WiFi 6",
  },
  {
    image: "/images/news-3.png",
    category: "Tin Doanh Nghiệp",
    date: "Thứ năm, 13/10/2022",
    title: "Viettel chính thức kinh doanh dịch vụ Chứng thực Hợp đồng điện tử vContract",
  },
  // Thêm nhiều tin nữa nếu cần
];

// Card Tin tức
// eslint-disable-next-line @typescript-eslint/no-explicit-any
function NewsCard({ image, category, date, title }: any) {
  return (
    <div className="bg-white rounded-xl overflow-hidden shadow-md hover:shadow-xl transition flex flex-col h-full">
      <div className="relative w-full h-[180px]">
        <img
          src={image}
          alt={title}
          className="w-full h-full object-cover"
          loading="lazy"
        />
      </div>
      <div className="flex-1 px-4 pt-3 pb-5 flex flex-col">
        <div className="text-[#ed145b] text-sm font-bold mb-1">
          {category} <span className="font-normal text-[#222]">{date}</span>
        </div>
        <div className="font-semibold text-base leading-snug text-[#222]">
          {title}
        </div>
      </div>
    </div>
  );
}

export default function ListNews() {
  const [tab, setTab] = useState("all");

  // Chọn news theo tab (tạm thời all tab đều lấy hết, tuỳ logic sẽ lọc sau)
  const filteredNews = NEWS_LIST; // Có thể lọc theo tab nếu có API

  return (
    <section className="max-w-7xl mx-auto py-6 px-2">
      <h2 className="text-center text-3xl font-bold mb-6">TIN TỨC SỰ KIỆN</h2>
      {/* Tabs */}
      <div className="flex justify-center border-b border-black/10 mb-7 gap-4 sm:gap-10">
        {TABS.map((t) => (
          <button
            key={t.key}
            className={`px-4 py-2 text-lg font-semibold border-b-2 transition-all
              ${
                tab === t.key
                  ? "border-[#ed145b] text-[#ed145b]"
                  : "border-transparent text-black hover:text-[#ed145b]"
              }`}
            onClick={() => setTab(t.key)}
          >
            {t.label}
          </button>
        ))}
      </div>
      {/* Slider tin tức */}
      <Swiper
        modules={[Pagination]}
        pagination={{ clickable: true }}
        spaceBetween={30}
        slidesPerView={1}
        breakpoints={{
          700: { slidesPerView: 2 },
          1024: { slidesPerView: 3 },
        }}
        className="pb-12"
      >
        {filteredNews.map((item, idx) => (
          <SwiperSlide key={idx}>
            <NewsCard {...item} />
          </SwiperSlide>
        ))}
      </Swiper>
    </section>
  );
}

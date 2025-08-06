"use client";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import { FaWifi, FaRegCheckCircle } from "react-icons/fa";
import { useState } from "react";
import Link from "next/link";


const mainColor = "#1265b6";

const combos = [
  {
    code: "MESHVT1H_CAM7",
    name: "MESHVT1H_CAM7",
    speed: "350Mbps + 7 ngày lưu trữ",
    desc: [
      "Miễn phí 04 camera trong nhà",
      "Tặng 1 tháng cước khi đóng cước trước 12 tháng",
      "Áp dụng tại Nội thành HNI, HCM",
    ],
    price: "295.000đ",
  },
  {
    code: "MESHVT2H_CAM7",
    name: "MESHVT2H_CAM7",
    speed: "500Mbps đến 1Gbps + Cloud 7 ngày",
    desc: [
      "Miễn phí 04 camera trong nhà",
      "Tặng 1 tháng cước khi đóng cước trước 12 tháng",
      "Áp dụng tại Nội thành HNI, HCM",
    ],
    price: "329.000đ",
  },
  {
    code: "MESHVT3H_CAM7",
    name: "MESHVT3H_CAM7",
    speed: "500Mbps đến 1Gbps + 7 ngày lưu trữ",
    desc: [
      "Miễn phí 04 camera trong nhà",
      "Tặng 1 tháng cước khi đóng cước trước 12 tháng",
      "Áp dụng tại Nội thành HNI, HCM",
    ],
    price: "339.000đ",
  },
  {
    code: "MESHVT4H_CAM7",
    name: "MESHVT4H_CAM7",
    speed: "1Gbps + Cloud 30 ngày",
    desc: [
      "Miễn phí 04 camera ngoài trời",
      "Tặng 2 tháng cước khi đóng cước trước 12 tháng",
      "Áp dụng toàn quốc",
    ],
    price: "409.000đ",
  },
];

export default function ComboInternetCamera() {
  const [activeIdx, setActiveIdx] = useState(0);

  return (
    <section className="w-full py-6 md:py-12" style={{ background: "#f8f9fa" }}>
      <div className="max-w-6xl mx-auto">
        <h2 className="font-bold text-[2rem] md:text-[2.2rem] mb-2 text-[#222]">COMBO INTERNET – CAMERA</h2>
        <div className="w-full px-2">
          <Swiper
            spaceBetween={56}
            slidesPerView={1.1}
            breakpoints={{
              640: { slidesPerView: 2 },
              1024: { slidesPerView: 3 },
              1280: { slidesPerView: 3.2 },
            }}
            onSlideChange={(swiper) => setActiveIdx(swiper.realIndex)}
            className="pb-10"
          >
            {combos.map((combo, idx) => (
              <SwiperSlide key={combo.code + "-" + idx}>
                <div
                  className="bg-white rounded-2xl shadow-[0_2px_24px_0_rgba(18,101,182,0.09)] border border-gray-200 w-[320px] md:w-[360px] h-full mx-auto flex flex-col"
                  style={{
                    borderTopLeftRadius: "2rem",
                    borderTopRightRadius: "1.25rem",
                    borderBottomLeftRadius: "1.25rem",
                    borderBottomRightRadius: "2rem",
                  }}
                >
                  <div className="flex flex-col gap-2 p-6">
                    <div className="font-semibold text-xl mb-1 text-[#222]">{combo.name}</div>
                    <div className="flex items-center gap-2 text-[16px] text-[#222] font-bold">
                      <FaWifi color={mainColor} /> {combo.speed}
                    </div>
                    <ul className="mt-2 space-y-2 text-gray-700 text-[15px]">
                      {combo.desc.map((desc, i) => (
                        <li key={i} className="flex gap-2 items-center">
                          <FaRegCheckCircle color={mainColor} /> {desc}
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div className="border-t border-gray-100 mt-auto px-6 pt-4 pb-6">
                    <div className="mb-2 text-lg text-[#222]">
                      <span className="text-2xl font-bold text-[#1265b6]">{combo.price}</span>
                      <span className="text-[15px] text-gray-500 font-normal"> /tháng</span>
                    </div>
                    <Link
  href="/dat-hang"
  className="w-full mt-1 py-2 rounded-xl font-semibold text-white text-base flex items-center justify-center"
  style={{ background: mainColor }}
>
  Đăng ký
</Link>

                    <button
                      className="w-full mt-3 py-2 rounded-xl border border-[#1265b6] text-[#1265b6] font-semibold hover:bg-[#1265b6] hover:text-white transition"
                    >
                      Chi tiết gói cước
                    </button>
                  </div>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
          {/* Dots Slide */}
          <div className="flex justify-center gap-2 mt-2">
            {combos.map((_, idx) => (
              <button
                key={idx}
                className={`w-3 h-3 rounded-full transition-all duration-200 ${
                  idx === activeIdx
                    ? "bg-[#1265b6]"
                    : "bg-gray-300"
                }`}
                onClick={() => setActiveIdx(idx)}
                aria-label={`Go to slide ${idx + 1}`}
                style={{ outline: "none", border: "none" }}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

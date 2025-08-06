"use client";
import { useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import { FaWifi, FaTv, FaGift, FaRegCheckCircle } from "react-icons/fa";
import Link from "next/link";

const combos = [
  {
    code: "MESHV1H_GIAITRI",
    name: "MESHV1H_GIAITRI",
    speed: "300Mbps",
    desc: [
      "Thiết bị:01 Modem Wifi 6 + 01 Mesh Wifi + Truyền hình trên Smart TV",
      "Áp dụng tại Nội thành HNI, HCM",
      "Tặng 1 tháng cước khi đóng cước trước 12 tháng",
    ],
    price: 275000,
  },
  {
    code: "MESHV1H_GIAITRIBOX",
    name: "MESHV1H_GIAITRIBOX",
    speed: "300Mbps",
    desc: [
      "Thiết bị: 01 Modem Wifi 6 + 01 Mesh Wifi + Đầu thu Set-top-box TV360",
      "Áp dụng tại Nội thành HNI, HCM",
      "Tặng 1 tháng cước khi đóng cước trước 12 tháng",
    ],
    price: 295000,
  },
  {
    code: "MESHV1H_GIAITRI_SUPER",
    name: "MESHV1H_GIAITRI SUPER",
    speed: "300Mbps",
    desc: [
      "Thiết bị: Modem Wifi 6, Mesh Wifi, Smart TV",
      "Áp dụng toàn quốc",
      "Tặng 2 tháng cước khi đóng cước trước 12 tháng",
    ],
    price: 350000,
  },
];

const TINH_OPTIONS = [
  { value: "", label: "Chọn Tỉnh/Thành phố" },
  { value: "hanoi", label: "Hà Nội" },
  { value: "hcm", label: "Hồ Chí Minh" },
  { value: "danang", label: "Đà Nẵng" },
];
const QUAN_OPTIONS = [
  { value: "", label: "Chọn Quận/Huyện" },
  { value: "q1", label: "Quận 1" },
  { value: "q2", label: "Quận 2" },
  { value: "qbinhthanh", label: "Bình Thạnh" },
];

export default function ComboInternet() {
  const [tinh, setTinh] = useState("");
  const [quan, setQuan] = useState("");

  return (
    <section
      className="relative w-full min-h-[600px] py-10 overflow-x-hidden"
      style={{
        background: "url('/images/bg-combo-pack.png') no-repeat right bottom",
        backgroundColor: "#f0f8ff",
        backgroundSize: "contain",
      }}
    >
      <div className="max-w-[1400px] mx-auto px-2 md:px-8">
        <div className="mb-8 flex flex-col items-center md:items-start gap-3">
          <h1 className="text-[2.2rem] md:text-4xl font-extrabold text-[#1b1b1b] text-center md:text-left leading-tight">
            MỞ RA THẾ GIỚI BẤT TẬN VỚI COMBO INTERNET VÀ TRUYỀN HÌNH
          </h1>
          <div className="text-base text-gray-700 font-medium text-center md:text-left mb-1">
            Quý khách vui lòng chọn tỉnh thành phố để tham khảo gói cước phù hợp nhất
          </div>
          <div className="flex gap-2 flex-wrap mt-1">
            <select
              className="border border-gray-300 rounded-md px-3 py-2 min-w-[180px] text-gray-700 bg-white focus:outline-[#0A65B7] shadow-sm"
              value={tinh}
              onChange={e => setTinh(e.target.value)}
            >
              {TINH_OPTIONS.map(opt => (
                <option key={opt.value} value={opt.value}>
                  {opt.label}
                </option>
              ))}
            </select>
            <select
              className="border border-gray-300 rounded-md px-3 py-2 min-w-[180px] text-gray-700 bg-white focus:outline-[#0A65B7] shadow-sm"
              value={quan}
              onChange={e => setQuan(e.target.value)}
            >
              {QUAN_OPTIONS.map(opt => (
                <option key={opt.value} value={opt.value}>
                  {opt.label}
                </option>
              ))}
            </select>
            <Link
              href="#"
              className="ml-2 text-[#0A65B7] font-semibold underline text-sm self-center hover:text-[#084B87]"
            >
              Địa giới hành chính cũ
            </Link>
          </div>
        </div>

        <div className="flex flex-row items-stretch relative">
          <div className="w-full md:w-1/2 max-w-[620px] flex flex-col z-10">
            <h2 className="font-bold text-2xl mb-5 text-[#111] text-left pl-2 tracking-tight">
              COMBO INTERNET – TV360
            </h2>
            <div className="overflow-hidden w-full">
              <Swiper
                spaceBetween={20}
                slidesPerView={1.1}
                breakpoints={{
                  640: { slidesPerView: 1.4, spaceBetween: 18 },
                  900: { slidesPerView: 2, spaceBetween: 24 },
                  1200: { slidesPerView: 2, spaceBetween: 32 },
                }}
                style={{ width: "100%", paddingBottom: 40 }}
              >
                {combos.map((combo) => (
                  <SwiperSlide key={combo.code}>
                    <div className="bg-white rounded-2xl shadow-[0_2px_24px_0_rgba(60,72,101,0.08)] border border-gray-200 w-[290px] md:w-[300px] max-w-full flex flex-col px-5 py-6 mb-4 relative hover:shadow-xl transition-shadow duration-150">
                      <div className="absolute right-0 top-0 w-[54px] h-[54px] bg-gradient-to-bl from-[#0A65B7] to-[#A3D3F7] rounded-tr-2xl rounded-bl-2xl"></div>
                      <div className="relative z-10 flex-1 flex flex-col">
                        <h3 className="text-base font-bold text-[#232b38] mb-1">{combo.name}</h3>
                        <div className="flex items-center gap-2 mb-2 text-gray-600 text-sm">
                          <FaWifi className="text-[#0A65B7]" />
                          <span>{combo.speed}</span>
                        </div>
                        <ul className="text-[14px] text-gray-700 mb-4 space-y-2">
                          {combo.desc.map((d, i) => (
                            <li className="flex gap-2 items-start" key={i}>
                              {i === 0 ? (
                                <FaTv className="mt-1 text-[#0A65B7]" />
                              ) : i === 1 ? (
                                <FaRegCheckCircle className="mt-1 text-green-600" />
                              ) : (
                                <FaGift className="mt-1 text-orange-500" />
                              )}
                              <span>{d}</span>
                            </li>
                          ))}
                        </ul>
                        <div className="mb-2 mt-auto">
                          <span className="text-gray-600 text-sm">Giá một tháng</span>
                          <div className="text-xl font-bold text-[#0A65B7] mt-1">
                            {combo.price.toLocaleString()}<span className="text-black text-base font-medium ml-1">đ</span>
                            <span className="text-sm font-normal ml-1 text-gray-500">/tháng</span>
                          </div>
                        </div>
                        <Link href="/dat-hang" className="w-full bg-[#0A65B7] hover:bg-[#084B87] text-white font-bold rounded-tl-lg rounded-tr-lg rounded-bl-lg py-2 mb-2 transition-all duration-150 text-sm text-center block">
                          Đăng ký
                        </Link>
                        <Link href="/di-dong/packages/demo" className="w-full border border-gray-400 hover:bg-gray-50 text-[#232b38] font-medium rounded-tl-lg rounded-tr-lg rounded-bl-lg py-2 text-xs text-center block">
                          Chi tiết gói cước
                        </Link>
                      </div>
                    </div>
                  </SwiperSlide>
                ))}
              </Swiper>
            </div>
          </div>
          <div className="flex-1"></div>
        </div>
      </div>
    </section>
  );
}
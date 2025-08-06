"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { MdSpeed, MdLocationOn } from "react-icons/md";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import { getPackagesByCategory } from "@/lib/PackageCatApi";
import { formatPrice } from "@/lib/packageUtils";
import { PackageItem } from "@/lib/types/packageTypes";

export default function InternetPackages() {
  const [packages, setPackages] = useState<PackageItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Fetch data từ API với categoryId = 18 (Mesh Wifi)
  useEffect(() => {
    const fetchPackages = async () => {
      try {
        setLoading(true);
        const data = await getPackagesByCategory(18, 0);
        setPackages(data.PackageCat);
      } catch (err) {
        setError("Không thể tải gói cước");
        console.error("Error fetching packages:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchPackages();
  }, []);

  // Loading state
  if (loading) {
    return (
      <div className="relative bg-white pb-20 min-h-[750px]">
        <div className="absolute left-0 top-0 w-full z-0">
          <Image
            src="/images/bg-it.png"
            alt="Wave background"
            width={1920}
            height={350}
            className="w-full object-cover"
            priority
          />
        </div>
        <div className="relative z-10 pt-8 max-w-6xl mx-auto">
          <div className="mb-4 flex text-white/90 text-base drop-shadow font-medium">
            <span className="hover:underline cursor-pointer">Trang chủ</span>
            <span className="mx-2">{">"}</span>
            <span className="hover:underline cursor-pointer">
              Internet/Truyền hình
            </span>
            <span className="mx-2">{">"}</span>
            <span className="font-semibold text-white">Internet</span>
          </div>
          <h1 className="text-4xl md:text-5xl font-extrabold text-center drop-shadow-lg text-black md:text-[var(--color-primary-700)]">
            ĐĂNG KÝ INTERNET CHO
            <br />
            NGÔI NHÀ CỦA BẠN
          </h1>
          <div className="mt-7 text-xl md:text-2xl text-center font-semibold text-gray-900 tracking-wide">
            CÁC GÓI CƯỚC TỐC ĐỘ CAO, TÍCH HỢP GIẢI PHÁP MESH WIFI
          </div>
          <div className="mt-12 flex justify-center">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
          </div>
        </div>
      </div>
    );
  }

  // Error state
  if (error) {
    return (
      <div className="relative bg-white pb-20 min-h-[750px]">
        <div className="absolute left-0 top-0 w-full z-0">
          <Image
            src="/images/bg-it.png"
            alt="Wave background"
            width={1920}
            height={350}
            className="w-full object-cover"
            priority
          />
        </div>
        <div className="relative z-10 pt-8 max-w-6xl mx-auto">
          <div className="mb-4 flex text-white/90 text-base drop-shadow font-medium">
            <span className="hover:underline cursor-pointer">Trang chủ</span>
            <span className="mx-2">{">"}</span>
            <span className="hover:underline cursor-pointer">
              Internet/Truyền hình
            </span>
            <span className="mx-2">{">"}</span>
            <span className="font-semibold text-white">Internet</span>
          </div>
          <h1 className="text-4xl md:text-5xl font-extrabold text-center drop-shadow-lg text-black md:text-[var(--color-primary-700)]">
            ĐĂNG KÝ INTERNET CHO
            <br />
            NGÔI NHÀ CỦA BẠN
          </h1>
          <div className="mt-7 text-xl md:text-2xl text-center font-semibold text-gray-900 tracking-wide">
            CÁC GÓI CƯỚC TỐC ĐỘ CAO, TÍCH HỢP GIẢI PHÁP MESH WIFI
          </div>
          <div className="mt-12 text-center text-red-600">{error}</div>
        </div>
      </div>
    );
  }

  return (
    <div className="relative bg-white pb-20 min-h-[750px]">
      {/* Ảnh nền wave phía trên */}
      <div className="absolute left-0 top-0 w-full z-0">
        <Image
          src="/images/bg-it.png"
          alt="Wave background"
          width={1920}
          height={350}
          className="w-full object-cover"
          priority
        />
      </div>

      <div className="relative z-10 pt-8 max-w-6xl mx-auto">
        {/* Breadcrumb */}
        <div className="mb-4 flex text-white/90 text-base drop-shadow font-medium">
          <span className="hover:underline cursor-pointer">Trang chủ</span>
          <span className="mx-2">{">"}</span>
          <span className="hover:underline cursor-pointer">
            Internet/Truyền hình
          </span>
          <span className="mx-2">{">"}</span>
          <span className="font-semibold text-white">Internet</span>
        </div>
        {/* Tiêu đề lớn */}
        <h1 className="text-4xl md:text-5xl font-extrabold text-center drop-shadow-lg text-black md:text-[var(--color-primary-700)]">
          ĐĂNG KÝ INTERNET CHO
          <br />
          NGÔI NHÀ CỦA BẠN
        </h1>
        {/* Subtitle */}
        <div className="mt-7 text-xl md:text-2xl text-center font-semibold text-gray-900 tracking-wide">
          CÁC GÓI CƯỚC TỐC ĐỘ CAO, TÍCH HỢP GIẢI PHÁP MESH WIFI
        </div>
      </div>

      {/* Slider Packages */}
      <div className="relative z-10 mt-12 max-w-6xl mx-auto px-2">
        <Swiper
          spaceBetween={28}
          slidesPerView={1}
          breakpoints={{
            640: { slidesPerView: 1.1 },
            900: { slidesPerView: 2.2 },
            1200: { slidesPerView: 4 },
          }}
          loop={packages.length > 1}
        >
          {packages.map((pkg, i) => (
            <SwiperSlide key={pkg.id}>
              <div
                className="bg-white rounded-2xl shadow-md border"
                style={{ borderColor: "var(--color-primary-100)" }}
              >
                {/* Header card: ảnh sóng + title */}
                <div className="relative w-full h-[66px] overflow-hidden">
                  <Image
                    src="/images/bgcard.png"
                    alt=""
                    fill
                    className="object-cover w-full h-full"
                    priority={i === 0}
                  />
                  <div className="absolute inset-0 flex items-center justify-center">
                    <span className="text-white font-bold text-xl tracking-wide drop-shadow-lg">
                      {pkg.title}
                    </span>
                  </div>
                </div>
                {/* Icon speed dưới header */}
                <div className="w-full flex justify-center pt-4">
                  <div
                    className="rounded-full bg-white shadow-md p-2 border-2 flex items-center justify-center"
                    style={{ borderColor: "var(--color-primary-600)" }}
                  >
                    <MdSpeed className="text-[var(--color-primary-600)] text-3xl" />
                  </div>
                </div>
                {/* Nội dung card */}
                <div className="flex-1 flex flex-col items-center px-5 pt-3 pb-5 w-full">
                  <div className="text-base font-semibold text-gray-900 text-center mt-1">
                    Tốc độ: <span className="font-bold">{pkg.data}</span>
                  </div>
                  <div
                    className="text-3xl font-extrabold mb-1 mt-1 text-center"
                    style={{ color: "var(--color-primary-600)" }}
                  >
                    {formatPrice(pkg.price)}
                    <span className="text-base font-medium text-gray-900">
                      /tháng
                    </span>
                  </div>
                  {/* Mô tả có icon location đầu dòng */}
                  <div className="flex items-start gap-2 min-h-[56px] mb-4 mt-2 text-gray-700 text-sm text-left w-full">
                    <MdLocationOn className="mt-0.5 text-[var(--color-primary-600)] text-xl shrink-0" />
                    <span>
                      {pkg.phone && `Thoại: ${pkg.phone}. `}
                      {pkg.sms && `SMS: ${pkg.sms}. `}
                      {pkg.utilities && pkg.utilities}
                    </span>
                  </div>
                  {/* Button group */}
                  <div className="flex flex-col gap-3 w-full mt-auto">
                    <Link
                      href="/dat-hang"
                      className="w-full text-white py-2 rounded-xl font-semibold text-base shadow-md transition text-center"
                      style={{
                        background: "var(--color-primary-600)",
                      }}
                    >
                      Đăng ký
                    </Link>
                    <Link
                      href={`/internet-truyenhinh/${pkg.url}`}
                      className="w-full border-2 py-2 rounded-xl font-semibold text-base hover:bg-gray-50 transition text-center"
                      style={{
                        borderColor: "var(--color-primary-600)",
                        color: "var(--color-primary-600)",
                        display: "block",
                      }}
                    >
                      Chi tiết gói cước
                    </Link>
                  </div>
                </div>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </div>
  );
}

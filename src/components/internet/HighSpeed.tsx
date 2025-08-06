"use client";

import React, { useState, useEffect } from "react";
import { MdSpeed, MdLocationOn } from "react-icons/md";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/pagination";
import { Pagination } from "swiper/modules";
import Link from "next/link";
import { getPackagesByCategory } from "@/lib/PackageCatApi";
import { formatPrice } from "@/lib/packageUtils";
import { PackageItem } from "@/lib/types/packageTypes";

export default function ViettelCardSlideSection() {
  const [packages, setPackages] = useState<PackageItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Fetch data từ API với categoryId = 19 (Internet Tốc Độ Cao)
  useEffect(() => {
    const fetchPackages = async () => {
      try {
        setLoading(true);
        const data = await getPackagesByCategory(19, 0);
        setPackages(data.PackageCat);
      } catch (err) {
        setError("Không thể tải gói cước tốc độ cao");
        console.error("Error fetching high speed packages:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchPackages();
  }, []);

  // Loading state
  if (loading) {
    return (
      <section
        className="w-full py-12 bg-cover bg-center"
        style={{ backgroundImage: "url('/images/bg-it.png')" }}
      >
        <h2 className="text-3xl md:text-4xl font-extrabold text-center mb-10 uppercase tracking-wide text-white md:text-[var(--color-primary-100)] drop-shadow-none">
          GÓI CƯỚC TỐC ĐỘ CAO
        </h2>
        <div className="flex justify-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-white"></div>
        </div>
      </section>
    );
  }

  // Error state
  if (error) {
    return (
      <section
        className="w-full py-12 bg-cover bg-center"
        style={{ backgroundImage: "url('/images/bg-it.png')" }}
      >
        <h2 className="text-3xl md:text-4xl font-extrabold text-center mb-10 uppercase tracking-wide text-white md:text-[var(--color-primary-100)] drop-shadow-none">
          GÓI CƯỚC TỐC ĐỘ CAO
        </h2>
        <div className="flex justify-center text-white">{error}</div>
      </section>
    );
  }

  return (
    <section
      className="w-full py-12 bg-cover bg-center"
      style={{ backgroundImage: "url('/images/bg-it.png')" }}
    >
      {/* Tiêu đề lớn */}
      <h2 className="text-3xl md:text-4xl font-extrabold text-center mb-10 uppercase tracking-wide text-white md:text-[var(--color-primary-100)] drop-shadow-none">
        GÓI CƯỚC TỐC ĐỘ CAO
      </h2>

      <div className="flex justify-center">
        <div className="w-full md:w-2/3">
          <Swiper
            spaceBetween={32}
            slidesPerView={1}
            pagination={{ clickable: true }}
            modules={[Pagination]}
            breakpoints={{
              768: { slidesPerView: 2 },
              1200: { slidesPerView: 3 },
            }}
            loop={packages.length > 1}
          >
            {packages.map((pkg) => (
              <SwiperSlide key={pkg.id}>
                <div
                  className="bg-white rounded-2xl shadow-md border"
                  style={{ borderColor: "var(--color-primary-100)" }}
                >
                  {/* Header card: gradient xanh dương */}
                  <div
                    className="relative w-full h-[62px] rounded-t-2xl overflow-hidden flex items-center justify-center"
                    style={{
                      background:
                        "linear-gradient(90deg, var(--color-primary-400), var(--color-primary-600))",
                    }}
                  >
                    <span className="text-white font-bold text-2xl tracking-wide">
                      {pkg.title}
                    </span>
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
                    <div className="text-lg font-bold text-gray-900 text-center mt-1">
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
                    <div className="flex items-start gap-2 min-h-[56px] mb-4 mt-2 text-gray-700 text-base text-left w-full">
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
    </section>
  );
}

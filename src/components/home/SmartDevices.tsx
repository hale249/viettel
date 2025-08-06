"use client";
import React, { useState, useRef, useEffect } from "react";
import Image from "next/image";
import { fetchSmartDevices } from "@/lib/api";

interface DeviceItem {
  id: number;
  image: string;
  name: string;
  price: string;
  discount: string;
  badge: string;
  link: string;
  hasDiscount: boolean;
}

const SmartDevices = () => {
  const [devices, setDevices] = useState<DeviceItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);
  const [imageErrors, setImageErrors] = useState<Record<number, boolean>>({});
  const scrollContainerRef = useRef<HTMLDivElement>(null);

  // Fallback data - chỉ slug thuần, không có prefix
  const fallbackDevices: DeviceItem[] = [
    {
      id: 1,
      image: "",
      name: "CAMERA NGOÀI TRỜI_HC33",
      price: "990.000đ",
      discount: "970.000đ",
      badge: "",
      link: "camhc33-k",
      hasDiscount: true,
    },
    {
      id: 2,
      image: "",
      name: "CAMERA TRONG NHÀ HC24",
      price: "690.000đ",
      discount: "670.000đ",
      badge: "",
      link: "camera-trong-nha-hc24-j",
      hasDiscount: true,
    },
  ];

  // Load smart devices
  useEffect(() => {
    const loadDevices = async () => {
      try {
        setLoading(true);
        const data = await fetchSmartDevices();

        if (data && data.length > 0) {
          setDevices(data);
        } else {
          setDevices(fallbackDevices);
        }
      } catch (error) {
        console.error("Error loading smart devices:", error);
        setDevices(fallbackDevices);
      } finally {
        setLoading(false);
      }
    };

    loadDevices();
  }, []);

  const handleImageError = (deviceId: number): void => {
    setImageErrors((prev) => ({
      ...prev,
      [deviceId]: true,
    }));
  };

  const checkScrollButtons = () => {
    if (scrollContainerRef.current) {
      const { scrollLeft, scrollWidth, clientWidth } =
        scrollContainerRef.current;
      setCanScrollLeft(scrollLeft > 0);
      setCanScrollRight(scrollLeft < scrollWidth - clientWidth - 1);
    }
  };

  const scrollLeft = () => {
    if (scrollContainerRef.current) {
      const scrollAmount = window.innerWidth >= 640 ? 300 : 200;
      scrollContainerRef.current.scrollBy({
        left: -scrollAmount,
        behavior: "smooth",
      });
      setTimeout(checkScrollButtons, 300);
    }
  };

  const scrollRight = () => {
    if (scrollContainerRef.current) {
      const scrollAmount = window.innerWidth >= 640 ? 300 : 200;
      scrollContainerRef.current.scrollBy({
        left: scrollAmount,
        behavior: "smooth",
      });
      setTimeout(checkScrollButtons, 300);
    }
  };

  const handleCardClick = (device: DeviceItem) => {
    let productUrl = "#";
    if (device.link) {
      // Nếu link đã có prefix thì dùng luôn, không thì thêm prefix
      productUrl = device.link.startsWith("/dien-thoai-thiet-bi/")
        ? device.link
        : `/dien-thoai-thiet-bi/${device.link}`;
    }
    window.location.href = productUrl;
  };

  useEffect(() => {
    checkScrollButtons();
    const handleResize = () => checkScrollButtons();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  if (loading) {
    return (
      <div className="bg-white py-6 sm:py-8 lg:py-12">
        <div className="max-w-7xl mx-auto px-3 sm:px-4 lg:px-8">
          <div className="text-center mb-6 sm:mb-8">
            <h2 className="text-lg sm:text-xl lg:text-2xl font-bold text-primary-600 mb-3 flex items-center justify-center">
              Thiết bị thông minh cho gia đình
              <svg
                className="w-4 h-4 sm:w-5 sm:h-5 ml-2 text-primary-600"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M9 5l7 7-7 7"
                />
              </svg>
            </h2>
          </div>

          {/* Loading skeleton */}
          <div className="flex gap-4 px-8 lg:px-12 py-4">
            {[1, 2, 3, 4].map((i) => (
              <div
                key={i}
                className="flex-shrink-0 w-60 lg:w-72 bg-white rounded-xl shadow-md overflow-hidden"
              >
                <div className="aspect-square bg-gray-200 animate-pulse"></div>
                <div className="p-4">
                  <div className="h-4 bg-gray-200 rounded animate-pulse mb-2"></div>
                  <div className="h-6 bg-gray-200 rounded animate-pulse mb-3"></div>
                  <div className="flex gap-2">
                    <div className="flex-1 h-8 bg-gray-200 rounded animate-pulse"></div>
                    <div className="flex-1 h-8 bg-gray-200 rounded animate-pulse"></div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white py-6 sm:py-8 lg:py-12">
      <div className="max-w-7xl mx-auto px-3 sm:px-4 lg:px-8">
        {/* Section Title */}
        <div className="text-center mb-6 sm:mb-8">
          <h2 className="text-lg sm:text-xl lg:text-2xl font-bold text-primary-600 mb-3 flex items-center justify-center">
            Thiết bị thông minh cho gia đình
            <svg
              className="w-4 h-4 sm:w-5 sm:h-5 ml-2 text-primary-600"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M9 5l7 7-7 7"
              />
            </svg>
          </h2>
        </div>

        {/* Devices Container */}
        <div className="relative">
          {/* Left Arrow */}
          <button
            onClick={scrollLeft}
            className={`absolute left-0 top-1/2 transform -translate-y-1/2 z-10 w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-white shadow-md border border-gray-200 flex items-center justify-center transition-all duration-300 ${
              canScrollLeft
                ? "text-primary-600 hover:bg-primary-50 hover:border-primary-300 cursor-pointer"
                : "text-gray-300 cursor-not-allowed"
            }`}
            disabled={!canScrollLeft}
          >
            <svg
              className="w-4 h-4 sm:w-5 sm:h-5"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M15 19l-7-7 7-7"
              />
            </svg>
          </button>

          {/* Right Arrow */}
          <button
            onClick={scrollRight}
            className={`absolute right-0 top-1/2 transform -translate-y-1/2 z-10 w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-white shadow-md border border-gray-200 flex items-center justify-center transition-all duration-300 ${
              canScrollRight
                ? "text-primary-600 hover:bg-primary-50 hover:border-primary-300 cursor-pointer"
                : "text-gray-300 cursor-not-allowed"
            }`}
            disabled={!canScrollRight}
          >
            <svg
              className="w-4 h-4 sm:w-5 sm:h-5"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M9 5l7 7-7 7"
              />
            </svg>
          </button>

          {/* Devices Grid */}
          <div
            ref={scrollContainerRef}
            className="flex gap-3 sm:gap-4 overflow-x-auto scrollbar-hide px-6 sm:px-8 lg:px-12 py-3 sm:py-4"
            onScroll={checkScrollButtons}
            style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
          >
            {devices.map((device: DeviceItem) => (
              <div
                key={device.id}
                className="flex-shrink-0 w-52 sm:w-60 lg:w-72 bg-white rounded-xl shadow-md hover:shadow-lg transition-all duration-300 transform hover:-translate-y-1 overflow-hidden border border-gray-100 group cursor-pointer"
                onClick={() => handleCardClick(device)}
              >
                {/* Image Container */}
                <div className="relative aspect-square overflow-hidden bg-gray-50 flex items-center justify-center p-3 sm:p-4">
                  {device.image && !imageErrors[device.id] ? (
                    <Image
                      src={device.image}
                      alt={device.name}
                      width={200}
                      height={200}
                      className="object-contain transition-transform duration-500 group-hover:scale-110"
                      onError={() => handleImageError(device.id)}
                    />
                  ) : (
                    /* Placeholder */
                    <div className="w-full h-full flex items-center justify-center bg-gray-100 rounded-lg">
                      <svg
                        className="w-16 h-16 text-gray-400"
                        fill="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path d="M9.5,3A6.5,6.5 0 0,1 16,9.5C16,11.11 15.41,12.59 14.44,13.73L14.71,14H15.5L20.5,19L19,20.5L14,15.5V14.71L13.73,14.44C12.59,15.41 11.11,16 9.5,16A6.5,6.5 0 0,1 3,9.5A6.5,6.5 0 0,1 9.5,3M9.5,5C7,5 5,7 5,9.5C5,12 7,14 9.5,14C12,14 14,12 14,9.5C14,7 12,5 9.5,5Z" />
                      </svg>
                    </div>
                  )}

                  {/* Badge */}
                  {device.badge && (
                    <div
                      className={`absolute top-2 sm:top-3 right-2 sm:right-3 px-1.5 sm:px-2 py-0.5 sm:py-1 rounded-full text-xs font-bold text-white shadow-lg ${
                        device.badge === "NEW"
                          ? "bg-red-500"
                          : device.badge === "HOT"
                          ? "bg-orange-500"
                          : "bg-primary-500"
                      }`}
                    >
                      {device.badge}
                    </div>
                  )}

                  {/* Hover Overlay */}
                  <div className="absolute inset-0 bg-black/0 group-hover:bg-black/5 transition-all duration-300"></div>
                </div>

                {/* Content */}
                <div className="p-3 sm:p-4">
                  {/* Product Name */}
                  <h3 className="text-xs sm:text-sm font-medium text-gray-900 mb-2 leading-tight line-clamp-2">
                    {device.name}
                  </h3>

                  {/* Price */}
                  <div className="mb-3">
                    {device.hasDiscount ? (
                      <div className="flex items-center gap-2">
                        <span className="text-base sm:text-lg font-bold text-red-600">
                          {device.discount}
                        </span>
                        <span className="text-sm text-gray-400 line-through">
                          {device.price}
                        </span>
                      </div>
                    ) : (
                      <span className="text-base sm:text-lg font-bold text-gray-900">
                        {device.price}
                      </span>
                    )}
                  </div>

                  {/* Action Buttons */}
                  <div className="flex gap-2">
                    <button
                      className="flex-1 bg-primary-600 text-white py-1.5 sm:py-2 px-2 sm:px-3 rounded-lg text-xs sm:text-sm font-medium hover:bg-primary-700 transition-colors duration-300"
                      onClick={(e) => {
                        e.stopPropagation();
                        window.location.href = `/dat-hang?productId=${device.id}`;
                      }}
                    >
                      Mua ngay
                    </button>
                    <button
                      className="flex-1 bg-white border border-primary-600 text-primary-600 py-1.5 sm:py-2 px-2 sm:px-3 rounded-lg text-xs sm:text-sm font-medium hover:bg-primary-50 transition-colors duration-300"
                      onClick={(e) => {
                        e.stopPropagation();
                        let productUrl = "#";
                        if (device.link) {
                          // Nếu link đã có prefix thì dùng luôn, không thì thêm prefix
                          productUrl = device.link.startsWith(
                            "/dien-thoai-thiet-bi/"
                          )
                            ? device.link
                            : `/dien-thoai-thiet-bi/${device.link}`;
                        }
                        window.location.href = productUrl;
                      }}
                    >
                      Chi tiết
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom Action */}
        <div className="text-center mt-6 sm:mt-8">
          <button
            className="bg-gradient-to-r from-primary-500 to-primary-600 text-white px-4 sm:px-6 py-2.5 sm:py-3 rounded-lg font-medium text-sm sm:text-base hover:from-primary-600 hover:to-primary-700 transition-all duration-300 shadow-md hover:shadow-lg transform hover:-translate-y-0.5 group"
            onClick={() => (window.location.href = "/dien-thoai-thiet-bi")}
          >
            Xem tất cả thiết bị
            <svg
              className="w-3 h-3 sm:w-4 sm:h-4 inline-block ml-2 transform group-hover:translate-x-1 transition-transform duration-300"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M17 8l4 4m0 0l-4 4m4-4H3"
              />
            </svg>
          </button>
        </div>
      </div>

      <style jsx>{`
        .scrollbar-hide {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
        .scrollbar-hide::-webkit-scrollbar {
          display: none;
        }

        .line-clamp-2 {
          display: -webkit-box;
          -webkit-line-clamp: 2;
          -webkit-box-orient: vertical;
          overflow: hidden;
        }

        /* Primary color utilities */
        .text-primary-600 {
          color: var(--color-primary-600, #084b87);
        }
        .bg-primary-50 {
          background-color: var(--color-primary-50, #f0f8ff);
        }
        .bg-primary-500 {
          background-color: var(--color-primary-500, #0a65b7);
        }
        .bg-primary-600 {
          background-color: var(--color-primary-600, #084b87);
        }
        .bg-primary-700 {
          background-color: var(--color-primary-700, #073a6b);
        }
        .border-primary-300 {
          border-color: var(--color-primary-300, #a3d3f7);
        }
        .border-primary-600 {
          border-color: var(--color-primary-600, #084b87);
        }

        .hover\\:bg-primary-50:hover {
          background-color: var(--color-primary-50, #f0f8ff);
        }
        .hover\\:bg-primary-700:hover {
          background-color: var(--color-primary-700, #073a6b);
        }
        .hover\\:border-primary-300:hover {
          border-color: var(--color-primary-300, #a3d3f7);
        }

        .from-primary-500 {
          --tw-gradient-from: var(--color-primary-500, #0a65b7);
        }
        .to-primary-600 {
          --tw-gradient-to: var(--color-primary-600, #084b87);
        }
        .hover\\:from-primary-600:hover {
          --tw-gradient-from: var(--color-primary-600, #084b87);
        }
        .hover\\:to-primary-700:hover {
          --tw-gradient-to: var(--color-primary-700, #073a6b);
        }
      `}</style>
    </div>
  );
};

export default SmartDevices;

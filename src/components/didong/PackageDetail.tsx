// components/didong/PackageDetail.tsx
"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { getPackageDetail, getSimilarPackages } from "@/lib/PackageDetailApi";
import { formatPrice } from "@/lib/packageUtils";
import {
  PackageDetail as PackageDetailType,
  SimilarPackage,
} from "@/lib/types/packageTypes";

type PaymentOption = { label: string; value: string };

type PackageDetailProps = {
  packageId?: number;
};

// Helper functions
function parseHtmlToText(html: string): string {
  if (!html) return "";
  return html.replace(/<[^>]*>/g, "").trim();
}

function extractHighlights(highlights: string): string[] {
  if (!highlights) return [];
  const matches = highlights.match(/<div>([^<]+)<\/div>/g);
  if (!matches) return [];
  return matches.map((match) => match.replace(/<[^>]*>/g, "").trim());
}

function extractInternetInfo(internetInfo: string) {
  if (!internetInfo)
    return {
      bandwidth: "",
      wifi: "",
      suitable: "",
      devices: "",
    };

  return {
    bandwidth: "300 Mbps",
    wifi: "Modem Wifi 6",
    suitable:
      "Phù hợp hộ gia đình có diện tích nhỏ, nhu cầu kết nối wifi ở mức vừa phải.",
    devices: "Hỗ trợ khoảng 10-15 thiết bị kết nối đồng thời.",
  };
}

function extractTvInfo(tvInfo: string | null): string[] {
  if (!tvInfo)
    return [
      "Khách hàng cài đặt ứng dụng TV360 trực tiếp trên Smart TV",
      "Hơn 100 kênh truyền hình trong nước",
      "Xem nội dung theo thư cách kênh truyền hình",
      "Kho phim chất lượng, đa dạng",
    ];

  const matches = tvInfo.match(/<li[^>]*>([^<]+)<\/li>/g);
  if (!matches) return [];
  return matches.map((match) => match.replace(/<[^>]*>/g, "").trim());
}

export default function PackageDetail({ packageId = 17 }: PackageDetailProps) {
  // API States
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [apiData, setApiData] = useState<PackageDetailType | null>(null);
  const [similarPackages, setSimilarPackages] = useState<SimilarPackage[]>([]);

  // Fetch data from API
  useEffect(() => {
    const loadPackageData = async () => {
      try {
        setLoading(true);
        setError(null);

        const [packageData, similarData] = await Promise.all([
          getPackageDetail(packageId),
          getSimilarPackages(packageId),
        ]);

        setApiData(packageData.PackageDetail);
        setSimilarPackages(similarData);
      } catch (err) {
        console.error("Error fetching package details:", err);
        setError(
          err instanceof Error
            ? err.message
            : "Không thể tải thông tin gói cước"
        );
      } finally {
        setLoading(false);
      }
    };

    loadPackageData();
  }, [packageId]);

  // Loading state
  if (loading) {
    return (
      <div className="w-full min-h-screen flex items-center justify-center bg-gray-50">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Đang tải thông tin gói cước...</p>
        </div>
      </div>
    );
  }

  // Error state
  if (error || !apiData) {
    return (
      <div className="w-full min-h-screen flex items-center justify-center bg-gray-50">
        <div className="text-center">
          <div className="text-red-500 text-6xl mb-4">⚠️</div>
          <h2 className="text-xl font-semibold text-gray-900 mb-2">
            Không thể tải gói cước
          </h2>
          <p className="text-gray-600 mb-4">{error}</p>
          <button
            onClick={() => window.location.reload()}
            className="px-6 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 transition"
          >
            Thử lại
          </button>
        </div>
      </div>
    );
  }

  // Derived data từ API
  const packageName = apiData.packageName;
  const price = formatPrice(apiData.price);
  const speed = apiData.speed;
  const imageUrl = apiData.imageUrl || "/images/default-package.jpg";
  const promotion = parseHtmlToText(apiData.promotion);
  const activationFee =
    apiData.activationFee > 0 ? formatPrice(apiData.activationFee) : undefined;
  const highlights = extractHighlights(apiData.highlights);
  const internetInfo = extractInternetInfo(apiData.internetInfo);
  const tvInfo = extractTvInfo(apiData.tvInfo);

  const paymentOptions: PaymentOption[] = [
    { label: "Đóng hàng tháng", value: "hangthang" },
    { label: "Đóng cước trước", value: "truoc" },
  ];

  return (
    <div className="max-w-screen-xl mx-auto px-4 py-10">
      {/* Breadcrumb */}
      <div className="mb-4">
        <nav className="text-sm text-gray-500">
          <span className="hover:text-blue-600 cursor-pointer transition-colors">
            Trang chủ
          </span>
          <span className="mx-2">›</span>
          <span className="hover:text-blue-600 cursor-pointer transition-colors">
            Gói cước
          </span>
          <span className="mx-2">›</span>
          <span className="text-blue-600 font-medium">{packageName}</span>
        </nav>
      </div>

      {/* Main Content */}
      <div className="bg-white rounded-xl sm:rounded-2xl shadow-lg sm:shadow-xl p-4 sm:p-6 lg:p-8 border border-gray-100">
        {/* Header */}
        <div className="mb-6 sm:mb-8">
          <div className="text-center mb-3 sm:mb-4">
            <span className="inline-block px-4 sm:px-6 py-2 sm:py-3 text-black text-lg sm:text-xl lg:text-2xl font-bold rounded-lg uppercase">
              Chi tiết gói{" "}
              <span className="text-primary-600">{packageName}</span>
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-6 bg-primary-50 rounded-lg p-4 sm:p-6 border border-primary-100">
            <div className="flex flex-col items-center text-center">
              <span className="text-gray-600 text-xs sm:text-sm">Tên gói</span>
              <span className="font-bold text-lg sm:text-xl text-black mt-1">
                {packageName}
              </span>
            </div>
            <div className="flex flex-col items-center text-center sm:border-l sm:border-r border-primary-100">
              <span className="text-gray-600 text-xs sm:text-sm">Giá gói</span>
              <span className="font-bold text-lg sm:text-xl text-red-500 mt-1">
                {price}
              </span>
            </div>
            <div className="flex flex-col items-center text-center">
              <span className="text-gray-600 text-xs sm:text-sm">Tốc độ</span>
              <span className="font-bold text-lg sm:text-xl text-black mt-1">
                {speed}
              </span>
            </div>
          </div>
        </div>

        {/* Content */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8">
          <div className="lg:col-span-4 xl:col-span-3 flex flex-col items-center">
            <img
              src={imageUrl}
              alt={packageName}
              className="rounded-xl w-full object-cover"
            />
            <div className="mt-4 sm:mt-6 w-full max-w-sm lg:max-w-none">
              <div className="font-bold text-sm sm:text-base mb-3 text-primary-700">
                Phương án đóng cước trước
              </div>
              {paymentOptions.map((opt, idx) => (
                <div key={opt.value} className="flex items-center mb-2">
                  <input
                    type="radio"
                    id={opt.value}
                    name="paymentOption"
                    className="accent-primary-500 w-4 h-4"
                    defaultChecked={idx === 0}
                    disabled
                  />
                  <label
                    htmlFor={opt.value}
                    className="ml-2 text-sm sm:text-base text-gray-700"
                  >
                    {opt.label}
                  </label>
                </div>
              ))}
              <Link
                href={`/dat-hang?package=${apiData.link}&category=internet-truyenhinh`}
                className="w-full mt-4 sm:mt-6 bg-primary-600 text-white font-bold py-3 sm:py-4 rounded-lg shadow-lg hover:bg-primary-700 transition-all duration-300 transform hover:-translate-y-0.5 text-sm sm:text-base flex items-center justify-center"
              >
                Đăng ký ngay
              </Link>
            </div>
          </div>

          <div className="lg:col-span-8 xl:col-span-9">
            <div className="mb-6">
              <span className="font-bold text-base sm:text-lg lg:text-xl text-black block mb-3">
                Ưu điểm của dịch vụ do Viettel cung cấp:
              </span>
              <ul className="list-disc list-inside text-gray-700 space-y-1 sm:space-y-2 text-sm sm:text-base">
                {highlights.length > 0 ? (
                  highlights.map((h, i) => <li key={i}>{h}</li>)
                ) : (
                  <li>Tốc độ cao, ổn định</li>
                )}
              </ul>
            </div>

            <div className="mb-6">
              <span className="font-bold text-base sm:text-lg lg:text-xl text-black block mb-3">
                Ưu đãi
              </span>
              <div className="space-y-4">
                <div>
                  <div className="font-semibold text-primary-600 mb-2 text-sm sm:text-base">
                    * Internet Viettel:
                  </div>
                  <ul className="list-disc list-inside text-gray-700 pl-4 space-y-1 text-sm sm:text-base">
                    <li>
                      Băng thông{" "}
                      <strong className="text-primary-600">
                        {internetInfo.bandwidth}
                      </strong>
                    </li>
                    <li>
                      Trang bị{" "}
                      <strong className="text-primary-600">
                        {internetInfo.wifi}
                      </strong>
                    </li>
                    <li>{internetInfo.suitable}</li>
                    <li>{internetInfo.devices}</li>
                  </ul>
                </div>

                <div>
                  <div className="font-semibold text-primary-600 mb-2 text-sm sm:text-base">
                    * Truyền hình TV360:
                  </div>
                  <ul className="list-disc list-inside text-gray-700 pl-4 space-y-1 text-sm sm:text-base">
                    {tvInfo.map((item, idx) => (
                      <li key={idx}>{item}</li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>

            <div className="flex flex-col gap-3 sm:gap-4">
              {promotion && (
                <div className="text-sm sm:text-base bg-yellow-50 rounded-lg p-3 sm:p-4 border-l-4 border-yellow-500">
                  <span>{promotion}</span>
                </div>
              )}
              {activationFee && (
                <div className="text-sm sm:text-base bg-primary-50 rounded-lg p-3 sm:p-4 border-l-4 border-primary-500">
                  Phí hòa mạng:{" "}
                  <span className="font-bold text-primary-700">
                    {activationFee}
                  </span>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Similar Packages */}
        {similarPackages.length > 0 && (
          <div className="mt-12 pt-8 border-t border-gray-200">
            <h3 className="text-xl font-bold mb-6 text-gray-900">
              🔥 Gói cước tương tự
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {similarPackages.slice(0, 3).map((pkg) => (
                <div
                  key={pkg.id}
                  className="bg-gray-50 rounded-lg border border-gray-200 p-4 hover:shadow-md transition-shadow cursor-pointer"
                >
                  {pkg.imageUrl && (
                    <img
                      src={pkg.imageUrl}
                      alt={pkg.packageName}
                      className="w-full h-32 object-cover rounded-lg mb-3"
                    />
                  )}
                  <h4 className="font-semibold text-gray-900 mb-2">
                    {pkg.packageName}
                  </h4>
                  <p className="text-sm text-gray-600 mb-2">{pkg.speed}</p>
                  <div className="text-lg font-bold text-red-500">
                    {formatPrice(pkg.price)}
                  </div>
                  <button className="mt-3 w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition">
                    Xem chi tiết
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      <style jsx>{`
        /* Primary color utilities */
        .text-primary-600 {
          color: var(--color-primary-600, #084b87);
        }
        .text-primary-700 {
          color: var(--color-primary-700, #073a6b);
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
        .border-primary-100 {
          border-color: var(--color-primary-100, #e8f4fd);
        }
        .border-primary-500 {
          border-color: var(--color-primary-500, #0a65b7);
        }

        .hover\\:bg-primary-700:hover {
          background-color: var(--color-primary-700, #073a6b);
        }
        .accent-primary-500 {
          accent-color: var(--color-primary-500, #0a65b7);
        }
      `}</style>
    </div>
  );
}

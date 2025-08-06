// components/dich-vu/ServiceDetail.tsx
"use client";
import Image from "next/image";
import Link from "next/link";
import { ServiceItem, CategoryService } from "@/lib/CategoryServiceApi";

interface ServiceDetailProps {
  service: ServiceItem;
  category: CategoryService;
  categorySlug: string;
}

export default function ServiceDetail({
  service,
  category,
  categorySlug,
}: ServiceDetailProps) {
  // Lấy các dịch vụ liên quan (cùng category, loại trừ service hiện tại)
  const relatedServices =
    category.services?.filter((s) => s.id !== service.id).slice(0, 3) || [];

  return (
    <>
      {/* Main Content */}
      <div className="max-w-6xl mx-auto px-4 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* Service Content - 2/3 width */}
          <div className="lg:col-span-2">
            {/* Service Header */}
            <div className="bg-white rounded-2xl border border-gray-200 p-8 mb-8">
              <div className="flex flex-col md:flex-row gap-6">
                {/* Service Image */}
                <div className="flex-shrink-0">
                  <div className="w-32 h-24 border border-[#0A65B7] rounded-lg flex items-center justify-center bg-white">
                    <Image
                      src={service.image}
                      alt={service.title}
                      width={120}
                      height={80}
                      className="object-contain max-h-[70px] max-w-[110px]"
                    />
                  </div>
                </div>

                {/* Service Info */}
                <div className="flex-1">
                  <h1 className="text-3xl font-bold text-gray-900 mb-4">
                    {service.title}
                  </h1>
                  <p className="text-lg text-gray-600 leading-relaxed">
                    {service.desc}
                  </p>

                  {/* Category Tag */}
                  <div className="mt-4">
                    <Link href={`/dich-vu/${categorySlug}`}>
                      <span className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-[#0A65B7] text-white hover:bg-[#084d8a] duration-200">
                        {category.name}
                      </span>
                    </Link>
                  </div>
                </div>
              </div>
            </div>

            {/* Service Details */}
            <div className="bg-white rounded-2xl border border-gray-200 p-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-6">
                Thông tin chi tiết
              </h2>

              {/* Placeholder content - sẽ thay bằng content từ PagesDetail API */}
              <div className="prose prose-lg max-w-none">
                <p className="text-gray-700 leading-relaxed mb-6">
                  {service.desc}
                </p>

                <h3 className="text-xl font-semibold text-gray-900 mb-4">
                  Tính năng chính
                </h3>
                <ul className="list-disc list-inside space-y-2 text-gray-700 mb-6">
                  <li>Giải pháp công nghệ hiện đại và an toàn</li>
                  <li>Đáp ứng đầy đủ các quy định pháp luật</li>
                  <li>Tích hợp dễ dàng với hệ thống hiện tại</li>
                  <li>Hỗ trợ 24/7 từ đội ngũ chuyên gia</li>
                </ul>

                <h3 className="text-xl font-semibold text-gray-900 mb-4">
                  Lợi ích
                </h3>
                <ul className="list-disc list-inside space-y-2 text-gray-700">
                  <li>Tiết kiệm thời gian và chi phí vận hành</li>
                  <li>Nâng cao hiệu quả công việc</li>
                  <li>Đảm bảo tính bảo mật và tuân thủ</li>
                  <li>Hỗ trợ chuyển đổi số toàn diện</li>
                </ul>
              </div>
            </div>
          </div>

          {/* Sidebar - 1/3 width */}
          <div className="lg:col-span-1">
            {/* Contact Card */}
            <div className="bg-white rounded-2xl border border-gray-200 p-6 mb-8">
              <h3 className="text-xl font-semibold text-gray-900 mb-4">
                Liên hệ tư vấn
              </h3>
              <div className="space-y-4">
                <button className="w-full bg-[#0A65B7] text-white py-3 px-6 rounded-lg font-semibold hover:bg-[#084d8a] duration-200">
                  Đăng ký ngay
                </button>
                <button className="w-full border border-[#0A65B7] text-[#0A65B7] py-3 px-6 rounded-lg font-semibold hover:bg-[#0A65B7] hover:text-white duration-200">
                  Tư vấn miễn phí
                </button>
              </div>

              <div className="mt-6 pt-6 border-t border-gray-200">
                <div className="space-y-3 text-sm text-gray-600">
                  <div className="flex items-center gap-3">
                    <svg
                      className="w-5 h-5 text-[#0A65B7]"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"
                      />
                    </svg>
                    <span>Hotline: 18008098</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <svg
                      className="w-5 h-5 text-[#0A65B7]"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M3 8l7.89 4.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                      />
                    </svg>
                    <span>Email: support@viettel.com.vn</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Related Services */}
            {relatedServices.length > 0 && (
              <div className="bg-white rounded-2xl border border-gray-200 p-6">
                <h3 className="text-xl font-semibold text-gray-900 mb-4">
                  Dịch vụ liên quan
                </h3>
                <div className="space-y-4">
                  {relatedServices.map((relatedService) => (
                    <Link
                      key={relatedService.id}
                      href={`/dich-vu/${categorySlug}/${relatedService.link}`}
                      className="block group"
                    >
                      <div className="flex gap-3 p-3 rounded-lg border border-gray-100 hover:border-[#0A65B7] hover:bg-blue-50/30 duration-200">
                        <div className="flex-shrink-0">
                          <Image
                            src={relatedService.image}
                            alt={relatedService.title}
                            width={48}
                            height={36}
                            className="object-contain w-12 h-9"
                          />
                        </div>
                        <div className="flex-1 min-w-0">
                          <h4 className="text-sm font-medium text-gray-900 group-hover:text-[#0A65B7] duration-200 line-clamp-1">
                            {relatedService.title}
                          </h4>
                          <p className="text-xs text-gray-500 mt-1 line-clamp-2">
                            {relatedService.desc}
                          </p>
                        </div>
                      </div>
                    </Link>
                  ))}
                </div>

                <div className="mt-4 pt-4 border-t border-gray-200">
                  <Link
                    href={`/dich-vu/${categorySlug}`}
                    className="inline-flex items-center text-[#0A65B7] hover:text-[#084d8a] font-medium text-sm duration-200"
                  >
                    Xem tất cả dịch vụ {category.name}
                    <svg
                      className="w-4 h-4 ml-1"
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
                  </Link>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </>
  );
}

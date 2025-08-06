// components/common/GridServiceCards.tsx
"use client";
import Image from "next/image";
import Link from "next/link";
import { ServicePage } from "@/lib/ServicePagesApi";

// Default services (fallback data)
const defaultServices: ServicePage[] = [
  {
    id: 1,
    image: "/images/vnptca2.png",
    title: "Viettel-CA",
    desc: "Viettel CA - Chữ ký số Viettel (hay còn gọi là Chứng thư số Viettel) là dịch vụ giải pháp hiện đại an toàn và bảo mật, toàn bộ thông tin dữ liệu được xử lý mã hóa và đảm bảo tính đầy đủ của doanh nghiệp. Chữ ký số dùng để ký số hóa điện tử thay cho chữ ký tay thông thường trên các loại văn bản hoặc tài liệu số thông qua mạng Internet.",
    btn: "Xem chi tiết",
    link: "viettel-ca",
    category: "Giải pháp số",
    categoryId: 1,
  },
  {
    id: 2,
    image: "/images/vnptca2.png",
    title: "Sinvoice",
    desc: "Sinvoice giúp doanh nghiệp tạo, lập, gửi, nhận, quản lý hóa đơn bằng phương tiện điện tử, đáp ứng đầy đủ các quy trình pháp lý như hóa đơn giấy. Sinvoice phục vụ mọi khách hàng có nhu cầu, dù điều kiện theo quy định Pháp luật. Dịch vụ cung cấp từ 2016, liên tục cải tiến đáp ứng yêu cầu sử dụng của khách hàng cũng như nghiệp vụ quản lý của cơ quan Nhà nước.",
    btn: "Xem chi tiết",
    link: "sinvoice",
    category: "Giải pháp số",
    categoryId: 1,
  },
];

interface GridServiceCardsProps {
  services?: ServicePage[];
  categorySlug?: string;
  basePath?: string; // Cho phép tùy chỉnh base path
}

export default function GridServiceCards({
  services,
  categorySlug,
  basePath = "/giai-phap", // Default path cho backward compatibility
}: GridServiceCardsProps) {
  // Sử dụng services từ props hoặc fallback về defaultServices
  const displayServices = services || defaultServices;

  console.log(
    "🎨 Rendering GridServiceCards:",
    displayServices.length,
    "services"
  );

  return (
    <section className="w-full py-12 bg-[#fafafa]">
      <div className="max-w-6xl mx-auto grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 px-2">
        {displayServices.map((item) => (
          <div
            key={item.id}
            className="rounded-2xl border border-[#0A65B7] bg-white shadow-none flex flex-col items-center px-6 pt-7 pb-5 text-center hover:shadow-lg duration-200 min-h-[410px]"
          >
            <div className="w-full h-[75px] flex items-center justify-center border-b border-[#0A65B7] mb-4">
              <Image
                src={item.image}
                alt={item.title}
                width={160}
                height={60}
                className="object-contain max-h-[55px] mx-auto"
              />
            </div>
            <div className="flex-1 flex flex-col justify-between">
              <div>
                <h3 className="text-base font-semibold mb-2">{item.title}</h3>
                <p className="text-[15px] text-gray-700 mb-3 line-clamp-3">
                  {item.desc}
                </p>
              </div>
              <Link
                href={
                  categorySlug
                    ? `/dich-vu/${categorySlug}/${item.link}`
                    : `${basePath}/${item.link}`
                }
              >
                <button
                  className="border border-[#0A65B7] rounded-md px-6 py-2 mt-2 text-[#222] hover:bg-[#0A65B7] hover:text-white duration-150 font-semibold w-full"
                  type="button"
                >
                  {item.btn}
                </button>
              </Link>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

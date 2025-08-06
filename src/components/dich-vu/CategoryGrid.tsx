// components/dich-vu/CategoryGrid.tsx
"use client";
import Image from "next/image";
import Link from "next/link";
import { CategoryPage } from "@/lib/CategoryPagesApi";

interface CategoryGridProps {
  categoryPages: CategoryPage[];
}

export default function CategoryGrid({ categoryPages }: CategoryGridProps) {
  console.log(
    "🎨 Rendering CategoryGrid with category pages:",
    categoryPages.length
  );

  if (!categoryPages || categoryPages.length === 0) {
    return (
      <div className="text-center py-12">
        <p className="text-gray-500 text-lg">Không có danh mục dịch vụ nào.</p>
      </div>
    );
  }

  return (
    <section className="w-full">
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
        {categoryPages.map((categoryPage) => (
          <Link
            key={categoryPage.id}
            href={`/dich-vu/${categoryPage.link}`}
            className="group"
          >
            <div className="rounded-2xl border border-[#0A65B7] bg-white shadow-none flex flex-col items-center px-6 pt-8 pb-6 text-center hover:shadow-lg duration-200 min-h-[300px] group-hover:border-[#0A65B7] group-hover:bg-blue-50/30">
              {/* Category Icon */}
              <div className="w-full h-[80px] flex items-center justify-center mb-6">
                {categoryPage.icon ? (
                  <Image
                    src={categoryPage.icon}
                    alt={categoryPage.name}
                    width={80}
                    height={80}
                    className="object-contain max-h-[70px] mx-auto"
                  />
                ) : (
                  <div className="w-16 h-16 bg-[#0A65B7] rounded-full flex items-center justify-center">
                    <svg
                      className="w-8 h-8 text-white"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10"
                      />
                    </svg>
                  </div>
                )}
              </div>

              {/* Category Content */}
              <div className="flex-1 flex flex-col justify-between">
                <div>
                  <h3 className="text-xl font-semibold mb-3 text-gray-900 group-hover:text-[#0A65B7] duration-200">
                    {categoryPage.name}
                  </h3>
                  {categoryPage.description && (
                    <p className="text-[15px] text-gray-600 mb-4 line-clamp-3">
                      {categoryPage.description}
                    </p>
                  )}
                </div>

                {/* View More Button */}
                <div className="mt-4">
                  <span className="inline-flex items-center text-[#0A65B7] font-semibold group-hover:text-[#084d8a] duration-200">
                    Xem dịch vụ
                    <svg
                      className="w-4 h-4 ml-2 group-hover:translate-x-1 duration-200"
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
                  </span>
                </div>
              </div>
            </div>
          </Link>
        ))}
      </div>

      {/* Empty State */}
      {categoryPages.length === 0 && (
        <div className="text-center py-12 bg-white rounded-lg border border-gray-200">
          <div className="max-w-md mx-auto">
            <div className="w-24 h-24 mx-auto mb-4 bg-gray-100 rounded-full flex items-center justify-center">
              <svg
                className="w-12 h-12 text-gray-400"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10"
                />
              </svg>
            </div>
            <h3 className="text-lg font-medium text-gray-900 mb-2">
              Chưa có danh mục dịch vụ
            </h3>
            <p className="text-gray-500">
              Hiện tại chưa có danh mục dịch vụ nào. Vui lòng quay lại sau.
            </p>
          </div>
        </div>
      )}
    </section>
  );
}

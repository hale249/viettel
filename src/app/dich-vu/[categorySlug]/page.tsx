// app/dich-vu/[categorySlug]/page.tsx
import { getCategoryServices } from "@/lib/ServicePagesApi";
import GridServiceCards from "@/components/common/GridServiceCards";
import { notFound } from "next/navigation";
import Link from "next/link";

interface PageProps {
  params: {
    categorySlug: string; // Link từ CategoryPagesApi
  };
}

export default async function CategoryServicesPage({ params }: PageProps) {
  try {
    console.log(`🚀 Loading services for category: ${params.categorySlug}`);

    const response = await getCategoryServices(params.categorySlug);
    const { category } = response.data;

    return (
      <div className="min-h-screen bg-gray-50">
        {/* Breadcrumb */}
        <div className="bg-white border-b">
          <div className="max-w-6xl mx-auto px-4 py-4">
            <nav className="flex" aria-label="Breadcrumb">
              <ol className="inline-flex items-center space-x-1 md:space-x-3">
                <li className="inline-flex items-center">
                  <Link
                    href="/dich-vu"
                    className="text-gray-700 hover:text-[#0A65B7]"
                  >
                    Dịch vụ
                  </Link>
                </li>
                <li aria-current="page">
                  <div className="flex items-center">
                    <svg
                      className="w-6 h-6 text-gray-400"
                      fill="currentColor"
                      viewBox="0 0 20 20"
                    >
                      <path
                        fillRule="evenodd"
                        d="M7.293 14.707a1 1 0 010-1.414L10.586 10 7.293 6.707a1 1 0 011.414-1.414l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0z"
                        clipRule="evenodd"
                      />
                    </svg>
                    <span className="ml-1 text-gray-500 md:ml-2">
                      {category.name}
                    </span>
                  </div>
                </li>
              </ol>
            </nav>
          </div>
        </div>

        {/* Header */}
        <div className="bg-white border-b">
          <div className="max-w-6xl mx-auto px-4 py-8">
            <div className="text-center">
              <h1 className="text-3xl font-bold text-gray-900 mb-4">
                {category.name}
              </h1>
              {category.description && (
                <p className="text-lg text-gray-600 max-w-3xl mx-auto">
                  {category.description}
                </p>
              )}
            </div>
          </div>
        </div>

        {/* Services Grid */}
        <GridServiceCards
          services={category.services}
          categorySlug={params.categorySlug}
        />

        {/* Debug info */}
        {process.env.NODE_ENV === "development" && (
          <div className="max-w-6xl mx-auto px-4 py-8">
            <div className="bg-gray-100 rounded-lg p-4">
              <h3 className="font-bold mb-2">🔍 Debug Info:</h3>
              <p>
                Category: {category.name} ({category.id})
              </p>
              <p>Services: {category.services.length}</p>
              <pre className="text-xs mt-2 overflow-auto max-h-40">
                {JSON.stringify(category.services, null, 2)}
              </pre>
            </div>
          </div>
        )}
      </div>
    );
  } catch (error) {
    console.error("Error loading category services:", error);
    notFound();
  }
}

// Generate metadata
export async function generateMetadata({ params }: PageProps) {
  try {
    const response = await getCategoryServices(params.categorySlug);
    const { category } = response.data;

    return {
      title: `${category.name} - Dịch vụ Viettel`,
      description: category.description || `Danh sách dịch vụ ${category.name}`,
    };
  } catch (error) {
    console.error("Error generating metadata:", error);
    return {
      title: "Danh mục không tìm thấy",
      description: "Danh mục dịch vụ không tồn tại.",
    };
  }
}

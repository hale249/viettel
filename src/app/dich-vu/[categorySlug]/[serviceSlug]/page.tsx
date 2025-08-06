// app/dich-vu/[categorySlug]/[serviceSlug]/page.tsx
import { getCategoryServices } from "@/lib/ServicePagesApi";
import { getPageDetail } from "@/lib/PageDetailApi";
import { notFound } from "next/navigation";
import Link from "next/link";

interface PageProps {
  params: {
    categorySlug: string;
    serviceSlug: string;
  };
}

export default async function ServiceDetailPage({ params }: PageProps) {
  try {
    console.log(
      `🚀 Loading service detail: ${params.categorySlug}/${params.serviceSlug}`
    );

    // Lấy thông tin category và tìm service
    const categoryResponse = await getCategoryServices(params.categorySlug);
    const category = categoryResponse.data.category;

    // Tìm service trong category
    const service = category.services.find(
      (s) => s.link === params.serviceSlug
    );

    if (!service) {
      console.error(`❌ Service not found: ${params.serviceSlug}`);
      notFound();
    }

    // Lấy chi tiết page từ PagesDetail API
    const pageDetail = await getPageDetail(service.id);

    if (!pageDetail) {
      console.error(`❌ Page detail not found for service ID: ${service.id}`);
      notFound();
    }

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
                <li>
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
                    <Link
                      href={`/dich-vu/${params.categorySlug}`}
                      className="ml-1 text-gray-700 hover:text-[#0A65B7] md:ml-2"
                    >
                      {category.name}
                    </Link>
                  </div>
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
                      {pageDetail.title}
                    </span>
                  </div>
                </li>
              </ol>
            </nav>
          </div>
        </div>

        {/* GrapesJS Content */}
        <div className="bg-white container mx-auto px-4 py-8">
          {/* GrapesJS Base CSS */}
          <style
            dangerouslySetInnerHTML={{
              __html: `
              /* GrapesJS Base Styles */
              .gjs-row {
                display: flex;
                justify-content: flex-start;
                align-items: stretch;
                flex-wrap: nowrap;
                padding: 10px;
                width: 100%;
                min-height: 75px;
              }
              
              .gjs-cell {
                min-height: 75px;
                flex-grow: 1;
                flex-basis: 100%;
                padding: 5px;
              }
              
              /* Responsive */
              @media (max-width: 768px) {
                .gjs-row {
                  flex-wrap: wrap;
                }
                .gjs-cell {
                  width: 100% !important;
                  flex-basis: 100% !important;
                }
              }
              
              /* Custom CSS từ GrapesJS */
              ${pageDetail.css}
            `,
            }}
          />

          <div
            dangerouslySetInnerHTML={{ __html: pageDetail.contents }}
            className="grapes-content max-w-none"
          />
        </div>

        {/* Debug info */}
        {process.env.NODE_ENV === "development" && (
          <div className="max-w-6xl mx-auto px-4 py-8">
            <div className="bg-gray-100 rounded-lg p-4">
              <h3 className="font-bold mb-2">🔍 Debug Info:</h3>
              <p>
                Service: {service.title} (ID: {service.id})
              </p>
              <p>Page Detail: {pageDetail.title}</p>
              <p>CSS Length: {pageDetail.css.length} chars</p>
              <p>Content Length: {pageDetail.contents.length} chars</p>
              <details className="mt-2">
                <summary className="cursor-pointer font-medium">
                  View Raw Data
                </summary>
                <pre className="text-xs mt-2 overflow-auto max-h-40 bg-white p-2 rounded">
                  {JSON.stringify(
                    {
                      service,
                      pageDetail: {
                        ...pageDetail,
                        contents: "...",
                        css: "...",
                      },
                    },
                    null,
                    2
                  )}
                </pre>
              </details>
            </div>
          </div>
        )}
      </div>
    );
  } catch (error) {
    console.error("Error loading service detail:", error);
    notFound();
  }
}

// Generate metadata
export async function generateMetadata({ params }: PageProps) {
  try {
    const categoryResponse = await getCategoryServices(params.categorySlug);
    const service = categoryResponse.data.category.services.find(
      (s) => s.link === params.serviceSlug
    );

    if (!service) {
      return {
        title: "Dịch vụ không tìm thấy",
        description: "Dịch vụ này không tồn tại.",
      };
    }

    const pageDetail = await getPageDetail(service.id);

    return {
      title: pageDetail?.title || service.title,
      description: pageDetail?.description || service.desc,
    };
  } catch (error) {
    console.error("Error generating metadata:", error);
    return {
      title: "Dịch vụ không tìm thấy",
      description: "Dịch vụ này không tồn tại.",
    };
  }
}

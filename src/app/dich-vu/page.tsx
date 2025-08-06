// app/dich-vu/page.tsx - BƯỚC 1: Danh sách category pages từ Real API
import { getAllCategoryPages } from "@/lib/CategoryPagesApi";
import CategoryGrid from "@/components/dich-vu/CategoryGrid";

export default async function DichVuPage() {
  console.log("🚀 Loading category pages...");

  const categoryPages = await getAllCategoryPages();

  console.log("📊 Category pages loaded:", categoryPages.length);

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b">
        <div className="max-w-6xl mx-auto px-4 py-8">
          <div className="text-center">
            <h1 className="text-3xl font-bold text-gray-900 mb-4">
              Dịch Vụ Viettel
            </h1>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              Khám phá các dịch vụ công nghệ hiện đại và giải pháp số hóa toàn
              diện từ Viettel
            </p>
          </div>
        </div>
      </div>

      {/* Category Pages Grid */}
      <div className="max-w-6xl mx-auto px-4 py-12">
        <CategoryGrid categoryPages={categoryPages} />

        {/* Debug info - có thể xóa sau */}
        {process.env.NODE_ENV === "development" && (
          <div className="mt-8 p-4 bg-gray-100 rounded-lg">
            <h3 className="font-bold mb-2">🔍 Debug Info:</h3>
            <p>Total category pages: {categoryPages.length}</p>
            <pre className="text-xs mt-2 overflow-auto">
              {JSON.stringify(categoryPages, null, 2)}
            </pre>
          </div>
        )}
      </div>
    </div>
  );
}

export const metadata = {
  title: "Dịch Vụ - Viettel",
  description: "Danh sách các dịch vụ và giải pháp công nghệ từ Viettel",
};

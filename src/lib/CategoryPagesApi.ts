// lib/CategoryPagesApi.ts - BƯỚC 1: API cho danh sách category pages

const API_BASE_URL = "https://viettel.socdo.com/api";

// Interface cho category từ allcatpages
export interface PageCategory {
  key: string; // "internal-news"
  id: string; // "7"
  label: string; // "Internal news"
}

// Interface cho CategoryPage (hiển thị trong grid)
export interface CategoryPage {
  id: number;
  name: string;
  link: string; // Slug để tạo URL
  icon?: string;
  description?: string;
}

// Response từ ListPages API
interface ListPagesResponse {
  status: number;
  message: string;
  router: string;
  data: {
    tabs: PageCategory[];
    ListPages: PageItem[]; // Thay any[] bằng PageItem[]
    allcatpages: PageCategory[]; // ← Cái này là categories chúng ta cần!
  };
}

// Interface cho page item từ ListPages
interface PageItem {
  id: number;
  image: string;
  category: string;
  labelTab: string;
  title: string;
  date: string | null;
  link: string;
}

/**
 * BƯỚC 1: Lấy danh sách category pages từ allcatpages
 */
export async function getAllCategoryPages(): Promise<CategoryPage[]> {
  try {
    console.log("🔄 Fetching category pages from ListPages API...");

    const response = await fetch(`${API_BASE_URL}/ListPages`);

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    const data: ListPagesResponse = await response.json();

    if (data.status !== 1) {
      throw new Error(`API Error: ${data.message}`);
    }

    console.log("✅ Raw API data:", data.data.allcatpages);

    // Transform allcatpages thành CategoryPage format
    const categoryPages: CategoryPage[] = data.data.allcatpages.map((cat) => ({
      id: parseInt(cat.id),
      name: cat.label,
      link: cat.key, // Dùng key làm slug
      description: `Danh mục ${cat.label}`,
      icon: undefined, // Tạm thời không có icon
    }));

    console.log("🎯 Transformed category pages:", categoryPages);

    return categoryPages;
  } catch (error) {
    console.error("❌ Error fetching category pages:", error);

    // Fallback data để tránh crash
    return [
      {
        id: 7,
        name: "Internal news",
        link: "internal-news",
        description: "Tin tức nội bộ",
      },
    ];
  }
}

/**
 * Helper: Lấy category page theo link/key
 */
export async function getCategoryPageByLink(
  link: string
): Promise<CategoryPage | null> {
  try {
    const categoryPages = await getAllCategoryPages();
    return categoryPages.find((cat) => cat.link === link) || null;
  } catch (error) {
    console.error("❌ Error getting category page by link:", error);
    return null;
  }
}

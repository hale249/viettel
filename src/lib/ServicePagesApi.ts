// lib/ServicePagesApi.ts - BƯỚC 2: API cho services grid

import { getCategoryPageByLink } from "./CategoryPagesApi";

const API_BASE_URL = "https://viettel.socdo.com/api";

// Interface cho service page (hiển thị trong grid)
export interface ServicePage {
  id: number;
  image: string;
  title: string;
  desc: string;
  btn: string;
  link: string;
  category: string;
  categoryId: number;
}

// Interface cho category với services
export interface CategoryWithServices {
  id: number;
  name: string;
  link: string;
  description?: string;
  services: ServicePage[];
  total: number;
}

// Response format cho client
export interface CategoryServicesResponse {
  status: number;
  message: string;
  router: string;
  data: {
    category: CategoryWithServices;
    total: number;
    page: number;
    itempage: number;
  };
}

// Raw API response từ PagesCat
interface PagesCatResponse {
  status: number;
  message: string;
  router: string;
  data: {
    total: number;
    page: number;
    category: string;
    caturl: string;
    itempage: number;
    PAGES_LIST: Array<{
      id: number;
      image: string;
      category: string;
      labelTab: string;
      caturl: string;
      title: string;
      date: string | null;
      link: string;
    }>;
  };
}

/**
 * BƯỚC 2: Lấy services thuộc một category
 * @param categoryLink - Link category (vd: "internal-news")
 */
export async function getCategoryServices(
  categoryLink: string
): Promise<CategoryServicesResponse> {
  try {
    console.log(`🔄 Fetching services for category: ${categoryLink}`);

    // STEP 1: Tìm category info từ categoryLink
    const categoryPage = await getCategoryPageByLink(categoryLink);

    if (!categoryPage) {
      throw new Error(`Category not found: ${categoryLink}`);
    }

    console.log(`✅ Found category:`, categoryPage);

    // STEP 2: Gọi PagesCat API với category ID
    const response = await fetch(
      `${API_BASE_URL}/PagesCat/?id=${categoryPage.id}`
    );

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    const data: PagesCatResponse = await response.json();

    if (data.status !== 1) {
      throw new Error(`API Error: ${data.message}`);
    }

    console.log(`📊 Raw PagesCat data:`, data.data);

    // STEP 3: Transform PAGES_LIST thành ServicePage format
    const services: ServicePage[] = data.data.PAGES_LIST.map((page) => ({
      id: page.id,
      image: page.image,
      title: page.title,
      desc: `Chi tiết về ${page.title}. Thuộc danh mục ${page.category}.`, // Tạm thời generate desc
      btn: "Xem chi tiết",
      link: page.link,
      category: page.category,
      categoryId: categoryPage.id,
    }));

    // STEP 4: Tạo CategoryWithServices object
    const categoryWithServices: CategoryWithServices = {
      id: categoryPage.id,
      name: categoryPage.name,
      link: categoryPage.link,
      description: categoryPage.description,
      services: services,
      total: services.length,
    };

    console.log(`🎯 Transformed services:`, services.length, "items");

    return {
      status: 1,
      message: "success",
      router: "CategoryServices",
      data: {
        category: categoryWithServices,
        total: data.data.total,
        page: data.data.page,
        itempage: data.data.itempage,
      },
    };
  } catch (error) {
    console.error(
      `❌ Error fetching category services for ${categoryLink}:`,
      error
    );
    throw error;
  }
}

/**
 * Helper: Lấy thông tin category từ service link
 */
export async function getCategoryByServiceLink(
  serviceLink: string
): Promise<CategoryWithServices | null> {
  try {
    // Tạm thời return null, sẽ implement sau khi có chi tiết page
    console.log(`🔍 Finding category for service: ${serviceLink}`);
    return null;
  } catch (error) {
    console.error("❌ Error getting category by service link:", error);
    return null;
  }
}

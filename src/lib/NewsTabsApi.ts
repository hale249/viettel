import { API_BASE_URL } from "./config";
import { CategoryNewsApi } from "./CategoryNews";

// Types definition
export interface NewsTab {
  key: string;
  label: string;
}

export interface NewsItem {
  id: number;
  image: string;
  category: string;
  labelTab: string;
  title: string;
  date: string;
  link: string; // This is the slug we'll use for routing
}

export interface NewsTabsResponse {
  status: number;
  message: string;
  router: string;
  data: {
    tabs: NewsTab[];
    NEWS_LIST: NewsItem[];
  };
}

// API Functions
export class NewsTabsApi {
  /**
   * Get all news tabs and homepage news list
   */
  static async getNewsTabsAndList(): Promise<NewsTabsResponse> {
    try {
      const response = await fetch(`${API_BASE_URL}/ListNews`, {
        method: "GET",
        headers: {
          "Content-Type": "application/json",
        },
        cache: "no-store", // Always get fresh data
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const data: NewsTabsResponse = await response.json();
      return data;
    } catch (error) {
      console.error("Error fetching news tabs and list:", error);
      throw error;
    }
  }

  /**
   * Get only tabs data
   */
  static async getTabs(): Promise<NewsTab[]> {
    try {
      const response = await this.getNewsTabsAndList();
      return response.data.tabs;
    } catch (error) {
      console.error("Error fetching news tabs:", error);
      return [];
    }
  }

  /**
   * Get only homepage news list (for homepage display)
   */
  static async getHomepageNewsList(): Promise<NewsItem[]> {
    try {
      const response = await this.getNewsTabsAndList();
      return response.data.NEWS_LIST;
    } catch (error) {
      console.error("Error fetching homepage news list:", error);
      return [];
    }
  }

  /**
   * Get news list filtered by tab key
   */
  static async getNewsByTab(tabKey: string): Promise<NewsItem[]> {
    try {
      const response = await this.getNewsTabsAndList();
      return response.data.NEWS_LIST.filter((item) => item.labelTab === tabKey);
    } catch (error) {
      console.error(`Error fetching news by tab ${tabKey}:`, error);
      return [];
    }
  }

  /**
   * Find tab by key
   */
  static async getTabByKey(tabKey: string): Promise<NewsTab | null> {
    try {
      const tabs = await this.getTabs();
      return tabs.find((tab) => tab.key === tabKey) || null;
    } catch (error) {
      console.error(`Error finding tab by key ${tabKey}:`, error);
      return null;
    }
  }

  /**
   * Get news item by slug - FIXED VERSION using CategoryNewsApi
   */
  static async getNewsBySlug(slug: string): Promise<NewsItem | null> {
    try {
      // 1. Ưu tiên tìm trong trang chủ
      const homepageNews = await this.getHomepageNewsList();
      const foundInHome = homepageNews.find((item) => item.link === slug);
      if (foundInHome) return foundInHome;

      // 2. Dò tất cả danh mục
      const categoryIds = await CategoryNewsApi.getAllCategoryIds();
      const maxPages = 20;

      for (const categoryId of categoryIds) {
        let page = 0;

        while (page < maxPages) {
          const res = await CategoryNewsApi.getNewsByCategory(categoryId, page);
          const items = res.data?.NEWS_LIST || [];

          if (items.length === 0 && page === 0) {
            page++;
            continue;
          }

          const matched = items.find((item) => item.link === slug);
          if (matched) {
            return {
              id: matched.id,
              image: matched.image,
              category: matched.category,
              labelTab: matched.labelTab ?? matched.caturl ?? "",
              title: matched.title,
              date: matched.date ?? "",
              link: matched.link,
            };
          }

          if (items.length < res.data.itempage) break;

          page++;
        }
      }

      return null;
    } catch (error) {
      console.error(`❌ Lỗi tìm bài viết theo slug ${slug}:`, error);
      return null;
    }
  }
}

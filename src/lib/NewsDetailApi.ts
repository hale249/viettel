import { API_BASE_URL } from "./config";

export interface NewsContent {
  id: number;
  image: string;
  category: string;
  labelTab: string;
  title: string;
  descr: string;
  content: string;
  description: string;
  date: string | null;
  link: string;
}

export interface RelatedNewsItem {
  id: number;
  image: string;
  category: string;
  title: string;
  date: string;
  link: string;
}

export interface SidebarNewsItem {
  id: number;
  image: string;
  category: string;
  title: string;
  date: string;
  link: string;
}

export interface PackageDataItem {
  id: number;
  style: number;
  imageUrl: string | null;
  packageName: string;
  price: number;
  activationFee: number;
  speed: string;
  link: string;
}

export interface NewsDetailData {
  NewsContent: NewsContent | null;
  relatedNews: RelatedNewsItem[];
  sidebarNews: SidebarNewsItem[];
  packageData: PackageDataItem[];
}

export interface NewsDetailResponse {
  status: number;
  message: string;
  router: string;
  data: NewsDetailData;
}

export class NewsDetailApi {
  static async getNewsDetail(newsId: number): Promise<NewsDetailResponse> {
    try {
      const response = await fetch(
        `${API_BASE_URL}/NewsDetailContent?id=${newsId}`,
        {
          method: "GET",
          headers: {
            "Content-Type": "application/json",
          },
          cache: "no-store",
        }
      );

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const data: NewsDetailResponse = await response.json();
      return data;
    } catch (error) {
      throw error;
    }
  }

  static async getNewsData(newsId: number): Promise<NewsDetailData | null> {
    try {
      const response = await this.getNewsDetail(newsId);
      return response.data;
    } catch {
      return null;
    }
  }

  static async getRelatedNews(newsId: number): Promise<RelatedNewsItem[]> {
    try {
      const response = await this.getNewsDetail(newsId);
      return response.data.relatedNews;
    } catch {
      return [];
    }
  }

  static async getSidebarNews(newsId: number): Promise<SidebarNewsItem[]> {
    try {
      const response = await this.getNewsDetail(newsId);
      return response.data.sidebarNews;
    } catch {
      return [];
    }
  }

  static async getPackageData(newsId: number): Promise<PackageDataItem[]> {
    try {
      const response = await this.getNewsDetail(newsId);
      return response.data.packageData;
    } catch {
      return [];
    }
  }

  static async getNewsDetailBySlug(
    slug: string
  ): Promise<NewsDetailData | null> {
    try {
      const { NewsTabsApi } = await import("./NewsTabsApi");
      const foundNews = await NewsTabsApi.getNewsBySlug(slug);

      if (foundNews) {
        const newsDetail = await this.getNewsData(foundNews.id);
        if (newsDetail) {
          return newsDetail;
        }
      }

      const newsId = await this.findNewsIdBySlugInAllCategories(slug);

      if (!newsId) {
        return null;
      }

      const newsDetail = await this.getNewsData(newsId);
      if (!newsDetail) {
        return null;
      }

      return newsDetail;
    } catch {
      return null;
    }
  }

  private static async findNewsIdBySlugInAllCategories(
    slug: string
  ): Promise<number | null> {
    const { CategoryNewsApi } = await import("./CategoryNews");
    const categoryIds = await CategoryNewsApi.getAllCategoryIds();

    for (const categoryId of categoryIds) {
      try {
        let page = 1;
        const maxPages = 20;

        while (page <= maxPages) {
          try {
            const response = await fetch(
              `${API_BASE_URL}/NewsCat?id=${categoryId}&p=${page}`,
              {
                method: "GET",
                headers: {
                  "Content-Type": "application/json",
                },
                cache: "no-store",
              }
            );

            if (!response.ok) {
              break;
            }

            const data = await response.json();

            if (
              !data.data ||
              !data.data.NEWS_LIST ||
              data.data.NEWS_LIST.length === 0
            ) {
              break;
            }

            const articles = data.data.NEWS_LIST;

            for (const article of articles) {
              if (article.link === slug) {
                return article.id;
              }
            }

            const totalPages = Math.ceil(data.data.total / data.data.itempage);

            if (page >= totalPages - 1) {
              break;
            }

            page++;
          } catch {
            break;
          }
        }
      } catch {
        continue;
      }
    }

    return null;
  }
}

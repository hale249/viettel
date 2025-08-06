import { API_BASE_URL } from "./config";

export interface CategoryNewsItem {
  id: number;
  image: string;
  category: string;
  labelTab: string;
  caturl: string;
  title: string;
  date: string | null;
  link: string;
}

export interface CategoryNewsResponse {
  status: number;
  message: string;
  router: string;
  data: {
    total: number;
    page: string;
    category: string;
    caturl: string;
    itempage: number;
    NEWS_LIST: CategoryNewsItem[];
  };
}

export interface CategoryNewsPagination {
  currentPage: number;
  totalPages: number;
  totalItems: number;
  itemsPerPage: number;
}

export type NewsItem = CategoryNewsItem & {
  labelTab: string;
  caturl?: string;
};

interface CategoryInfo {
  key: string;
  id: string;
  label: string;
}

export class CategoryNewsApi {
  private static categoryMapping: Record<string, number> | null = null;

  static async getCategoryMapping(): Promise<Record<string, number>> {
    if (this.categoryMapping) {
      return this.categoryMapping;
    }

    try {
      const response = await fetch(`${API_BASE_URL}/ListNews`, {
        method: "GET",
        headers: {
          "Content-Type": "application/json",
        },
        cache: "no-store",
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const data = await response.json();
      const allCategories: CategoryInfo[] = data.data.allcat || [];
      const mapping: Record<string, number> = {};

      allCategories.forEach((cat) => {
        mapping[cat.key] = parseInt(cat.id);
      });

      this.categoryMapping = mapping;
      return mapping;
    } catch {
      const fallbackMapping = {
        "tin-tuc": 4,
        "tin-cong-nghe": 5,
        "danh-gia-san-pham": 6,
        "huong-dan-su-dung": 7,
        "hoi-dap": 8,
        "khuyen-mai": 9,
        "chinh-sach": 11,
      };

      this.categoryMapping = fallbackMapping;
      return fallbackMapping;
    }
  }

  static async getAllCategoryIds(): Promise<number[]> {
    const mapping = await this.getCategoryMapping();
    return Object.values(mapping);
  }

  static async getNewsByCategory(
    categoryId: number,
    page: number = 0
  ): Promise<CategoryNewsResponse> {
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
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const responseText = await response.text();

      try {
        const data: CategoryNewsResponse = JSON.parse(responseText);
        return data;
      } catch {
        const lines = responseText.split("\n");
        let jsonLines: string[] = [];
        let foundStart = false;
        let braceCount = 0;
        let inString = false;
        let escapeNext = false;

        for (const line of lines) {
          if (
            line.includes("<br") ||
            line.includes("<b>") ||
            line.includes("Notice") ||
            line.includes("Warning")
          ) {
            continue;
          }

          if (!foundStart && line.trim().startsWith("{")) {
            foundStart = true;
            jsonLines = [line];

            for (let i = 0; i < line.length; i++) {
              const char = line[i];
              if (escapeNext) {
                escapeNext = false;
                continue;
              }
              if (char === "\\") {
                escapeNext = true;
                continue;
              }
              if (char === '"') {
                inString = !inString;
                continue;
              }
              if (!inString) {
                if (char === "{") braceCount++;
                else if (char === "}") braceCount--;
              }
            }

            if (braceCount === 0) break;
            continue;
          }

          if (foundStart) {
            jsonLines.push(line);

            for (let i = 0; i < line.length; i++) {
              const char = line[i];
              if (escapeNext) {
                escapeNext = false;
                continue;
              }
              if (char === "\\") {
                escapeNext = true;
                continue;
              }
              if (char === '"') {
                inString = !inString;
                continue;
              }
              if (!inString) {
                if (char === "{") braceCount++;
                else if (char === "}") braceCount--;
              }
            }

            if (braceCount === 0) break;
          }
        }

        if (jsonLines.length > 0) {
          try {
            const cleanJson = jsonLines
              .join("\n")
              .replace(/[\x00-\x1F\x7F]/g, "")
              .trim();

            const data: CategoryNewsResponse = JSON.parse(cleanJson);
            return data;
          } catch {
            // Continue to next fallback
          }
        }

        const jsonStart = responseText.lastIndexOf("{");
        const jsonEnd = responseText.lastIndexOf("}");

        if (jsonStart !== -1 && jsonEnd !== -1 && jsonEnd > jsonStart) {
          try {
            const jsonPart = responseText.substring(jsonStart, jsonEnd + 1);
            const data: CategoryNewsResponse = JSON.parse(jsonPart);
            return data;
          } catch {
            // Continue to final fallback
          }
        }

        return {
          status: 0,
          message: "JSON parsing failed",
          router: "NewsCat",
          data: {
            total: 0,
            page: page.toString(),
            category: `Category ${categoryId}`,
            caturl: "",
            itempage: 12,
            NEWS_LIST: [],
          },
        };
      }
    } catch (error) {
      throw error;
    }
  }

  static async getNewsListByCategory(
    categoryId: number,
    page: number = 0
  ): Promise<NewsItem[]> {
    try {
      const response = await this.getNewsByCategory(categoryId, page);
      return response.data.NEWS_LIST.map((item) => ({
        ...item,
        labelTab: item.labelTab || item.caturl || "",
        date: item.date || "",
      }));
    } catch {
      return [];
    }
  }

  static async getPaginationInfo(
    categoryId: number,
    page: number = 0
  ): Promise<CategoryNewsPagination> {
    try {
      const response = await this.getNewsByCategory(categoryId, page);
      const { total, itempage } = response.data;

      return {
        currentPage: parseInt(response.data.page),
        totalPages: Math.ceil(total / itempage),
        totalItems: total,
        itemsPerPage: itempage,
      };
    } catch {
      return {
        currentPage: 0,
        totalPages: 1,
        totalItems: 0,
        itemsPerPage: 12,
      };
    }
  }

  static async getNewsByCategorySlug(
    slug: string,
    page: number = 0
  ): Promise<CategoryNewsResponse> {
    const resList = await fetch(`${API_BASE_URL}/ListNews`, {
      method: "GET",
      headers: { "Content-Type": "application/json" },
    });

    const isListValid =
      resList.ok &&
      resList.headers.get("Content-Type")?.includes("application/json");

    if (!isListValid) {
      const raw = await resList.text();
      throw new Error(`ListNews API failed: ${raw}`);
    }

    const listJson = await resList.json();
    const allcat = listJson?.data?.allcat || [];

    const matched = allcat.find(
      (cat: { key: string; id: string }) => cat.key === slug
    );
    if (!matched || !matched.id) {
      throw new Error(`Không tìm thấy danh mục có slug: ${slug}`);
    }

    const categoryId = matched.id;

    const res = await fetch(
      `${API_BASE_URL}/NewsCat?id=${categoryId}&p=${page}`,
      {
        method: "GET",
        headers: { "Content-Type": "application/json" },
      }
    );

    const isJson =
      res.ok && res.headers.get("Content-Type")?.includes("application/json");

    if (!isJson) {
      const raw = await res.text();
      throw new Error(`NewsCat trả về HTML hoặc lỗi:\n${raw}`);
    }

    const json = await res.json();
    return json as CategoryNewsResponse;
  }
}

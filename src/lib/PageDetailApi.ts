// lib/PageDetailApi.ts - BƯỚC 3: API cho page detail

const API_BASE_URL = "https://viettel.socdo.com/api";

// Interface cho page detail
export interface PageDetail {
  id: number;
  image: string;
  catid: number;
  name: string;
  labelTab: string;
  title: string;
  date: string;
  keywords: string;
  description: string;
  descr: string; // Mô tả ngắn
  contents: string; // HTML content từ GrapesJS
  css: string; // Custom CSS từ GrapesJS
  link: string;
}

/**
 * BƯỚC 3: Lấy chi tiết page từ PagesDetail API
 * @param pageId - ID của page
 */
export async function getPageDetail(
  pageId: number
): Promise<PageDetail | null> {
  try {
    console.log(`🔄 Fetching page detail for ID: ${pageId}`);

    const response = await fetch(`${API_BASE_URL}/PagesDetail/?id=${pageId}`);

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    const text = await response.text();
    console.log(`📄 Raw PagesDetail response:`, text.substring(0, 200) + "...");

    // Parse PHP Array format
    const pageDetail = parsePHPArrayResponse(text);

    if (!pageDetail) {
      throw new Error("Failed to parse page detail");
    }

    console.log(`✅ Parsed page detail:`, pageDetail.title);

    return pageDetail;
  } catch (error) {
    console.error(`❌ Error fetching page detail for ID ${pageId}:`, error);
    return null;
  }
}

/**
 * Helper: Parse PHP Array response từ PagesDetail API
 */
function parsePHPArrayResponse(text: string): PageDetail | null {
  try {
    // Tách PHP Array và JSON parts
    const parts = text.split('{"status"');
    const phpArrayText = parts[0];

    console.log("🔍 Raw PHP Array text:", phpArrayText.substring(0, 500));

    // Parse các field từ PHP Array format
    const parseField = (fieldName: string): string => {
      const regex = new RegExp(`\\[${fieldName}\\] => (.+)`);
      const match = phpArrayText.match(regex);
      const result = match ? match[1].trim() : "";
      console.log(`📝 Field ${fieldName}:`, result.substring(0, 100));
      return result;
    };

    const parseNumericField = (fieldName: string): number => {
      const value = parseField(fieldName);
      return value ? parseInt(value) : 0;
    };

    // Extract HTML contents (FIXED - ES5 compatible regex)
    const contentsStartIndex = phpArrayText.indexOf("[contents] => ");
    let contents = "";

    if (contentsStartIndex !== -1) {
      const contentStart = contentsStartIndex + "[contents] => ".length;
      let contentEnd = phpArrayText.length;

      // Tìm field tiếp theo hoặc kết thúc
      const nextFieldMatch = phpArrayText
        .substring(contentStart)
        .match(/\n\s*\[[\w]+\]|\n\s*\)|$/);
      if (nextFieldMatch && nextFieldMatch.index) {
        contentEnd = contentStart + nextFieldMatch.index;
      }

      contents = phpArrayText.substring(contentStart, contentEnd).trim();

      // Clean up escaped quotes and slashes
      contents = contents.replace(/\\"/g, '"');
      contents = contents.replace(/\\\\/g, "\\");
    }

    console.log("🎯 Parsed contents:", contents);

    // Extract CSS (FIXED - ES5 compatible)
    const cssStartIndex = phpArrayText.indexOf("[css] => ");
    let css = "";

    if (cssStartIndex !== -1) {
      const cssStart = cssStartIndex + "[css] => ".length;
      let cssEnd = phpArrayText.length;

      // Tìm field tiếp theo hoặc kết thúc
      const nextFieldMatch = phpArrayText
        .substring(cssStart)
        .match(/\n\s*\[[\w]+\]|\n\s*\)|$/);
      if (nextFieldMatch && nextFieldMatch.index) {
        cssEnd = cssStart + nextFieldMatch.index;
      }

      css = phpArrayText.substring(cssStart, cssEnd).trim();

      // Clean up CSS
      css = css.replace(/\\"/g, '"');
      css = css.replace(/\\\\/g, "\\");
    }

    console.log("🎨 Parsed CSS:", css);

    const pageDetail: PageDetail = {
      id: parseNumericField("id"),
      image: parseField("image"),
      catid: parseNumericField("catid"),
      name: parseField("name"),
      labelTab: parseField("labelTab"),
      title: parseField("title"),
      date: parseField("date"),
      keywords: parseField("keywords"),
      description: parseField("description"),
      descr: parseField("descr"),
      contents: contents,
      css: css,
      link: parseField("link"),
    };

    console.log("✅ Final pageDetail:", {
      ...pageDetail,
      contents: pageDetail.contents.substring(0, 100) + "...",
      css: pageDetail.css.substring(0, 100) + "...",
    });

    return pageDetail;
  } catch (error) {
    console.error("❌ Error parsing PHP Array response:", error);
    return null;
  }
}

/**
 * Helper: Tìm page detail từ service link
 */
export async function getPageDetailByLink(
  serviceLink: string
): Promise<PageDetail | null> {
  try {
    // Cần tìm page ID từ serviceLink
    // Tạm thời return null, sẽ implement logic tìm kiếm
    console.log(`🔍 Finding page detail for service link: ${serviceLink}`);
    return null;
  } catch (error) {
    console.error("❌ Error getting page detail by link:", error);
    return null;
  }
}

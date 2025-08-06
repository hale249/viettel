// lib/NewsApi.ts
import { API_BASE_URL } from './config';

// ===== INTERFACES =====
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
  date: string; // timestamp
  link: string;
}

export interface NewsContent {
  id: number;
  image: string;
  category: string;
  labelTab: string;
  title: string;
  descr: string;
  content: string;
  description: string;
  date: string; // timestamp
  link: string;
}

export interface ListNewsResponse {
  status: number;
  message: string;
  router: string;
  data: {
    tabs: NewsTab[];
    NEWS_LIST: NewsItem[];
  };
}

export interface NewsDetailResponse {
  status: number;
  message: string;
  router: string;
  data: {
    NewsContent: NewsContent;
    relatedNews: NewsItem[];
    sidebarNews: NewsItem[];
    packageData?: Array<{
      id: number;
      style: number;
      imageUrl: string | null;
      packageName: string;
      price: number;
      activationFee: number;
      speed: string;
      link: string;
    }>;
  };
}

// ===== UTILITY FUNCTIONS =====
const fetchWithErrorHandling = async <T>(url: string): Promise<T> => {
  try {
    console.log('🔄 Fetching:', url);
    
    const response = await fetch(url, {
      method: 'GET',
      headers: {
        'Accept': 'application/json',
        'Content-Type': 'application/json',
      },
      cache: 'no-store',
      next: { revalidate: 0 },
    });

    console.log('📡 Response status:', response.status);

    if (!response.ok) {
      throw new Error(`HTTP ${response.status}: ${response.statusText}`);
    }

    const contentType = response.headers.get('content-type');
    if (!contentType?.includes('application/json')) {
      const text = await response.text();
      console.error('🚫 Expected JSON, got:', contentType);
      console.error('🚫 Response:', text.substring(0, 500));
      throw new Error('Server không trả về dữ liệu JSON hợp lệ');
    }

    const result: T = await response.json();
    console.log('✅ Fetch successful');
    return result;
  } catch (error) {
    console.error('🚨 Fetch error:', error);
    throw error;
  }
};

const filterNewsByTab = (newsItems: NewsItem[], tabKey: string): NewsItem[] => {
  if (tabKey === 'tat-ca') {
    return newsItems;
  }
  return newsItems.filter(item => item.labelTab === tabKey);
};

// Extract ID từ slug với nhiều pattern
const extractIdFromSlug = (slug: string): number | null => {
  console.log('🔍 Extracting ID from slug:', slug);
  
  // Nếu slug có format không chuẩn
  if (!slug || slug.includes('_') || slug === 'tintuc_url') {
    console.warn('⚠️ Invalid slug format:', slug);
    return null;
  }
  
  // Pattern 1: "id-title" format (e.g., "40-some-title")
  const idMatch = slug.match(/^(\d+)-/);
  if (idMatch) {
    const id = parseInt(idMatch[1]);
    console.log('✅ Found ID in slug:', id);
    return id;
  }
  
  // Pattern 2: "title-id" format (e.g., "some-title-40")
  const trailingIdMatch = slug.match(/-(\d+)$/);
  if (trailingIdMatch) {
    const id = parseInt(trailingIdMatch[1]);
    console.log('✅ Found trailing ID in slug:', id);
    return id;
  }
  
  // Pattern 3: Just numbers (e.g., "40")
  if (/^\d+$/.test(slug)) {
    const id = parseInt(slug);
    console.log('✅ Slug is pure number:', id);
    return id;
  }
  
  console.warn('⚠️ Could not extract ID from slug:', slug);
  return null;
};

// ===== API FUNCTIONS =====

/**
 * 1. Fetch danh sách tất cả tabs và tin tức tổng quan
 */
export async function fetchListNews(): Promise<{
  tabs: NewsTab[];
  newsByTab: Record<string, NewsItem[]>;
  allNews: NewsItem[];
}> {
  try {
    const result = await fetchWithErrorHandling<ListNewsResponse>(
      `${API_BASE_URL}/ListNews`
    );
    
    // API có thể trả status 0 hoặc 1 nhưng vẫn có data
    if ((result.status === 1 || result.status === 0) && result.data) {
      const apiTabs = result.data.tabs || [];
      const allNews = result.data.NEWS_LIST || [];
      
      // Thêm tab "Tất cả" vào đầu danh sách nếu chưa có
      const hasAllTab = apiTabs.some(tab => tab.key === 'tat-ca');
      const finalTabs: NewsTab[] = hasAllTab 
        ? apiTabs 
        : [{ key: 'tat-ca', label: 'Tất cả' }, ...apiTabs];
      
      // Group news by tab
      const newsByTab: Record<string, NewsItem[]> = {};
      
      finalTabs.forEach(tab => {
        newsByTab[tab.key] = filterNewsByTab(allNews, tab.key);
      });
      
      console.log('📊 ListNews processed:', {
        totalTabs: finalTabs.length,
        totalNews: allNews.length,
        tabKeys: finalTabs.map(t => t.key),
        newsPerTab: Object.entries(newsByTab).map(([key, items]) => `${key}: ${items.length}`)
      });
      
      return {
        tabs: finalTabs,
        newsByTab,
        allNews
      };
    }

    throw new Error(result.message || 'Failed to fetch news list');
  } catch (error) {
    console.error('❌ Error in fetchListNews:', error);
    
    // Fallback data nếu API fail
    const fallbackTabs: NewsTab[] = [
      { key: 'tat-ca', label: 'Tất cả' },
      { key: 'tin-tuc', label: 'Tin tức' },
      { key: 'tin-cong-nghe', label: 'Tin công nghệ' },
      { key: 'danh-gia-san-pham', label: 'Đánh giá sản phẩm' },
      { key: 'huong-dan-su-dung', label: 'Hướng dẫn sử dụng' }
    ];
    
    return {
      tabs: fallbackTabs,
      newsByTab: { 'tat-ca': [] },
      allNews: []
    };
  }
}

/**
 * 2. Tìm news ID từ slug bằng cách search trong ListNews
 */
export async function findNewsIdBySlug(slug: string): Promise<number | null> {
  try {
    console.log('🔍 Searching for slug in ListNews API:', slug);
    
    const response = await fetch(`${API_BASE_URL}/ListNews`);
    if (!response.ok) return null;
    
    const result: ListNewsResponse = await response.json();
    if (result.data?.NEWS_LIST) {
      const newsItem = result.data.NEWS_LIST.find((item: NewsItem) => item.link === slug);
      if (newsItem) {
        console.log('✅ Found news ID from ListNews:', newsItem.id);
        return newsItem.id;
      }
    }
    
    console.warn('⚠️ No matching news found for slug:', slug);
    return null;
  } catch (error) {
    console.error('❌ Error searching for slug:', error);
    return null;
  }
}

/**
 * 3. Fetch chi tiết tin tức theo ID hoặc slug
 */
export async function fetchNewsDetail(newsIdOrSlug: number | string): Promise<{
  content: NewsContent;
  relatedNews: NewsItem[];
  sidebarNews: NewsItem[];
}> {
  try {
    let newsId: number;
    
    if (typeof newsIdOrSlug === 'string') {
      // Try extract ID from slug first
      let extractedId = extractIdFromSlug(newsIdOrSlug);
      
      // If can't extract, search in ListNews
      if (!extractedId) {
        console.log('🔄 ID not found in slug, searching in ListNews API...');
        extractedId = await findNewsIdBySlug(newsIdOrSlug);
      }
      
      if (!extractedId) {
        throw new Error(`Không thể tìm thấy bài viết với slug: ${newsIdOrSlug}`);
      }
      
      newsId = extractedId;
    } else {
      newsId = newsIdOrSlug;
    }

    console.log('📰 Fetching news detail for ID:', newsId);
    
    const result = await fetchWithErrorHandling<NewsDetailResponse>(
      `${API_BASE_URL}/NewsDetailContent?id=${newsId}`
    );
    
    // API có thể trả status 0 hoặc 1 nhưng vẫn có data
    if ((result.status === 1 || result.status === 0) && result.data?.NewsContent) {
      console.log('✅ News detail loaded:', {
        id: result.data.NewsContent.id,
        title: result.data.NewsContent.title,
        relatedCount: result.data.relatedNews?.length || 0,
        sidebarCount: result.data.sidebarNews?.length || 0
      });
      
      return {
        content: result.data.NewsContent,
        relatedNews: result.data.relatedNews || [],
        sidebarNews: result.data.sidebarNews || []
      };
    }

    throw new Error(result.message || 'Không tìm thấy nội dung bài viết');
  } catch (error) {
    console.error('❌ Error fetching news details:', error);
    throw error;
  }
}

/**
 * 4. Get tabs only (lighter request)
 */
export async function fetchNewsTabs(): Promise<NewsTab[]> {
  try {
    const { tabs } = await fetchListNews();
    return tabs;
  } catch (error) {
    console.error('❌ Error fetching tabs:', error);
    return [{ key: 'tat-ca', label: 'Tất cả' }];
  }
}
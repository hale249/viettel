import { API_BASE_URL } from './config';

export interface Slide {
  id: number;
  backgroundImage: string;
  title: string;
  subtitle: string;
  discount: string;
  gift: string;
  ctaText: string;
  link: string;
}

export async function fetchHomeSlides(): Promise<Slide[]> {
  const res = await fetch(`${API_BASE_URL}/home`, {
    cache: 'no-store',
    next: { revalidate: 0 },
  });

  const json = await res.json();
  return json?.data?.home_slide || [];
}
//FEATURE OFFFER
export interface FeaturedOffer {
  id: number;
  image: string;
  alt: string;
  title: string;
  subtitle: string;
  color: string;
  link: string;
}

export async function fetchFeaturedOffers(): Promise<FeaturedOffer[]> {
  const res = await fetch(`${API_BASE_URL}/home`, {
    cache: 'no-store',
    next: { revalidate: 0 }
  });
  const json = await res.json();
  return json?.data?.FeaturedOffers || [];
}
// QUICK ACTION
export interface QuickAction {
  id: number;
  title: string;
  icon: string;         // dạng HTML string
  bgColor: string;
  hoverColor: string;
  link?: string;
}

export async function fetchQuickActions(): Promise<QuickAction[]> {
  const res = await fetch(`${API_BASE_URL}/home`, {
    cache: "no-store",
    next: { revalidate: 0 }
  });

  const json = await res.json();
  return json?.data?.QuickActions || [];
}
// BEAUTIFUL SIM CARDS
export interface BeautifulSimCard {
  id: number;
  image: string;
  alt: string;
  title: string;
  subtitle: string;
  color: string;
  link: string;
}

export async function fetchBeautifulSimCards(): Promise<BeautifulSimCard[]> {
  try {
    const res = await fetch(`${API_BASE_URL}/home`, {
      cache: 'no-store',
      next: { revalidate: 0 }
    });
    
    const json = await res.json();
    return json?.data?.BeautifulSimCards || [];
  } catch (error) {
    console.error('❌ Error fetching beautiful sim cards:', error);
    return [];
  }
}
// DIVERSE SERVICES
export interface DiverseService {
  id: number;
  image: string;
  title: string;
  description: string;
  color: string;
  iconBg: string;
  icon: string;
  link: string;
}

export async function fetchDiverseServices(): Promise<DiverseService[]> {
  try {
    const res = await fetch(`${API_BASE_URL}/home`, {
      cache: 'no-store',
      next: { revalidate: 0 }
    });
    
    const json = await res.json();
    return json?.data?.DiverseServices || [];
  } catch (error) {
    console.error('❌ Error fetching diverse services:', error);
    return [];
  }
}
// MOBILE PLANS
export interface MobileTab {
  id: string;
  label: string;
  active: string;
}

export interface MobilePlan {
  id: number;
  name: string;
  duration: string;
  data: string;
  apps: string;
  icons: string;
  price: number;
  originalPrice: number;
  url: string;
  style: number;
  gradient: string;
}

export interface MobilePlansData {
  tabs: MobileTab[];
  tabcontent: Record<string, MobilePlan[]>;
}

export async function fetchMobilePlans(): Promise<MobilePlansData> {
  try {
    const res = await fetch(`${API_BASE_URL}/home`, {
      cache: 'no-store',
      next: { revalidate: 0 }
    });
    
    const json = await res.json();
    return json?.data?.MobilePlans || { tabs: [], tabcontent: {} };
  } catch (error) {
    console.error('❌ Error fetching mobile plans:', error);
    return { tabs: [], tabcontent: {} };
  }
}

// Format price helper
export const formatPrice = (price: number): string => {
  return new Intl.NumberFormat('vi-VN', {
    style: 'currency',
    currency: 'VND',
    minimumFractionDigits: 0
  }).format(price);
};
// INTERNET TV CAMERA
export interface InternetTab {
  id: string;
  label: string;
  active: boolean;
}

export interface InternetPlan {
  id: number;
  name: string;
  duration: string;
  speed: string;
  description: string;
  features: string;
  price: number;
  originalPrice: number;
  url: string;
  style: number;
  gradient: string;
}

export interface InternetTvCameraData {
  tabs: InternetTab[];
  tabcontent: Record<string, InternetPlan[]>;
}

export async function fetchInternetTvCamera(): Promise<InternetTvCameraData> {
  try {
    const res = await fetch(`${API_BASE_URL}/home`, {
      cache: 'no-store',
      next: { revalidate: 0 }
    });
    
    const json = await res.json();
    return json?.data?.InternetTvCamera || { tabs: [], tabcontent: {} };
  } catch (error) {
    console.error('❌ Error fetching internet TV camera:', error);
    return { tabs: [], tabcontent: {} };
  }
}
// LATEST NEWS - Fixed version
export interface LatestNews {
  id: number;
  image: string;
  category: string | null;
  date: string | null;
  excerpt: string | null;
  title: string;
  link: string;
}

// Format date for news
const formatNewsDate = (timestamp: string | null): string => {
  if (!timestamp) return 'Chưa cập nhật';
  
  try {
    const date = new Date(parseInt(timestamp) * 1000);
    if (isNaN(date.getTime())) return 'Chưa cập nhật';
    
    const day = date.getDate().toString().padStart(2, '0');
    const month = (date.getMonth() + 1).toString().padStart(2, '0');
    const year = date.getFullYear();
    
    return `${day}/${month}/${year}`;
  } catch {
    return 'Chưa cập nhật';
  }
};

export async function fetchLatestNews(): Promise<Array<{
  id: number;
  image: string;
  category: string;
  date: string;
  title: string;
  link: string;
}>> {
  try {
    const res = await fetch(`${API_BASE_URL}/home`, {
      cache: 'no-store',
      next: { revalidate: 0 }
    });
    
    const json = await res.json();
    const news = json?.data?.LatestNews || [];
    
    return news.map((item: LatestNews) => ({
      id: item.id,
      image: item.image || '',
      category: item.category || 'Tin tức',
      date: formatNewsDate(item.date),
      title: item.title,
      link: `/tin-tuc-su-kien/${item.link}`
    }));
  } catch (error) {
    console.error('❌ Error fetching latest news:', error);
    return [];
  }
}
// SMART DEVICES
export interface SmartDevice {
  id: number;
  image: string;
  name: string;
  price: number;
  discount: number;
  badge: string;
  link: string;
}

export async function fetchSmartDevices(): Promise<Array<{
  id: number;
  image: string;
  name: string;
  price: string;
  discount: string;
  badge: string;
  link: string;
  hasDiscount: boolean;
}>> {
  try {
    const res = await fetch(`${API_BASE_URL}/home`, {
      cache: 'no-store',
      next: { revalidate: 0 }
    });
    
    const json = await res.json();
    const devices = json?.data?.SmartDevices || [];
    
    return devices.map((item: SmartDevice) => ({
      id: item.id,
      image: item.image,
      name: item.name,
      price: formatPrice(item.price),
      discount: formatPrice(item.discount),
      badge: item.badge,
      link: `/dien-thoai-thiet-bi/${item.link}`,
      hasDiscount: item.discount > 0 && item.discount < item.price
    }));
  } catch (error) {
    console.error('❌ Error fetching smart devices:', error);
    return [];
  }
}
// CSKH PROGRAMS
export interface CSKHProgram {
  id: number;
  title: string;
  bgColor: string;
  hoverColor: string;
  icon: string;
  link: string;
}

export async function fetchCSKHPrograms(): Promise<CSKHProgram[]> {
  try {
    const res = await fetch(`${API_BASE_URL}/home`, {
      cache: 'no-store',
      next: { revalidate: 0 }
    });
    
    const json = await res.json();
    return json?.data?.CSKHPrograms || [];
  } catch (error) {
    console.error('❌ Error fetching CSKH programs:', error);
    return [];
  }
}
// DIGITAL UTILITIES SUPPORT
export interface DigitalUtility {
  id: number;
  title: string;
  description: string;
  icon: string;
  link: string;
}

export interface SupportOption {
  id: number;
  title: string;
  icon: string;
  link: string;
}

export interface DigitalUtilitiesSupport {
  utilities: DigitalUtility[];
  supportOptions: SupportOption[];
}

export async function fetchDigitalUtilitiesSupport(): Promise<DigitalUtilitiesSupport> {
  try {
    const res = await fetch(`${API_BASE_URL}/home`, {
      cache: 'no-store',
      next: { revalidate: 0 }
    });
    
    const json = await res.json();
    return json?.data?.DigitalUtilitiesSupport || { utilities: [], supportOptions: [] };
  } catch (error) {
    console.error('❌ Error fetching digital utilities support:', error);
    return { utilities: [], supportOptions: [] };
  }
}
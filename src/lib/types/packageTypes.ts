// lib/types/packageTypes.ts - Định nghĩa TypeScript interfaces cho Package APIs

export interface MenuApiResponse {
  status: number;
  message: string;
  router: string;
  data: {
    tree: MenuCategory[];
    map: Record<string, MenuCategoryMap>;
    allcatnew: CategoryItem[];
    allcatpro: CategoryItem[];
    allcatpages: CategoryItem[];
    allcatpackage: PackageCategory[];
    allcatpackagemap: Record<string, PackageCategoryMap>;
  };
}

export interface MenuCategory {
  cat_id: number;
  cat_parent: number;
  cat_name: string;
  cat_status: string;
  cat_desc: string | null;
  cat_icon: string;
  cat_source: string | null;
  cat_iframe: string | null;
  child: MenuCategory[];
}

export interface MenuCategoryMap {
  cat_id: number;
  cat_name: string;
  cat_parent: number;
  child: number[];
}

export interface CategoryItem {
  key: string;
  id: string;
  label: string;
}

export interface PackageCategory {
  cat_id: number;
  cat_parent: number;
  cat_name: string;
  cat_status: string;
  cat_desc: string | null;
  cat_icon: string;
  cat_source: number;
  cat_iframe: string;
  child: PackageCategory[];
}

export interface PackageCategoryMap {
  cat_id: number;
  cat_name: string;
  cat_parent: number;
  child: number[];
}

export interface PackageCatApiResponse {
  status: number;
  message: string;
  router: string;
  data: {
    total: number;
    page: string;
    itempage: number;
    PackageCat: PackageItem[];
  };
}

export interface PackageItem {
  id: number;
  title: string;
  duration: string;
  data: string;
  phone: string;
  sms: string;
  utilities: string;
  price: number;
  url: string;
  style: number;
}

export interface PackageDetailApiResponse {
  status: number;
  message: string;
  router: string;
  data: {
    PackageDetail: PackageDetail;
    similarPackages: SimilarPackage[];
  };
}

export interface PackageDetail {
  id: number;
  style: number;
  cat: string;
  imageUrl: string | null;
  packageName: string;
  price: number;
  activationFee: number;
  speed: string;
  promotion: string;
  highlights: string;
  internetInfo: string;
  tvInfo: string | null;
  link: string;
}

export interface SimilarPackage {
  id: number;
  style: number;
  imageUrl: string | null;
  packageName: string;
  price: number;
  activationFee: number;
  speed: string;
  link: string;
}

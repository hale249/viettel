// lib/PackageMenuApi.ts - API functions để lấy danh mục gói cước từ /api/menu

import { API_BASE_URL } from "./config";
import {
  MenuApiResponse,
  PackageCategory,
  PackageCategoryMap,
} from "./types/packageTypes";

let menuCache: MenuApiResponse["data"] | null = null;
let cacheTimestamp: number | null = null;
const CACHE_DURATION = 5 * 60 * 1000;

export async function getMenuData(): Promise<MenuApiResponse["data"]> {
  if (
    menuCache &&
    cacheTimestamp &&
    Date.now() - cacheTimestamp < CACHE_DURATION
  ) {
    return menuCache;
  }

  try {
    const response = await fetch(`${API_BASE_URL}/menu`, {
      next: { revalidate: 300 },
    });

    if (!response.ok) {
      throw new Error(`Menu API error: ${response.status}`);
    }

    const data: MenuApiResponse = await response.json();

    if (data.status !== 1) {
      throw new Error(`Menu API returned error: ${data.message}`);
    }

    menuCache = data.data;
    cacheTimestamp = Date.now();

    return data.data;
  } catch (error) {
    console.error("Error fetching menu data:", error);
    throw error;
  }
}

export async function getAllPackageCategories(): Promise<PackageCategory[]> {
  const menuData = await getMenuData();
  return menuData.allcatpackage;
}

export async function getPackageCategoriesMap(): Promise<
  Record<string, PackageCategoryMap>
> {
  const menuData = await getMenuData();
  return menuData.allcatpackagemap;
}

export async function getPackageCategoryById(
  categoryId: number
): Promise<PackageCategory | null> {
  const categories = await getAllPackageCategories();

  function findCategory(cats: PackageCategory[]): PackageCategory | null {
    for (const cat of cats) {
      if (cat.cat_id === categoryId) {
        return cat;
      }
      if (cat.child.length > 0) {
        const found = findCategory(cat.child);
        if (found) return found;
      }
    }
    return null;
  }

  return findCategory(categories);
}

export async function getChildPackageCategories(
  parentId: number
): Promise<PackageCategory[]> {
  const category = await getPackageCategoryById(parentId);
  return category?.child || [];
}

export async function getRootPackageCategories(): Promise<PackageCategory[]> {
  const categories = await getAllPackageCategories();
  return categories.filter((cat) => cat.cat_parent === 0);
}

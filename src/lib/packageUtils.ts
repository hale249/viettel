// lib/packageUtils.ts - Utility functions cho package operations

import {
  PackageItem,
  PackageCategory,
  PackageCategoryMap,
} from "./types/packageTypes";

export function formatPrice(price: number): string {
  return price.toLocaleString("vi-VN") + "đ";
}

export function createPackageSlug(title: string): string {
  return title
    .toLowerCase()
    .replace(/[đ]/g, "d")
    .replace(/[àáạảãâầấậẩẫăằắặẳẵ]/g, "a")
    .replace(/[èéẹẻẽêềếệểễ]/g, "e")
    .replace(/[ìíịỉĩ]/g, "i")
    .replace(/[òóọỏõôồốộổỗơờớợởỡ]/g, "o")
    .replace(/[ùúụủũưừứựửữ]/g, "u")
    .replace(/[ỳýỵỷỹ]/g, "y")
    .replace(/[^a-z0-9\s-]/g, "")
    .trim()
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-");
}

export function createCategorySlug(categoryName: string): string {
  return createPackageSlug(categoryName);
}

export function filterPackagesByPrice(
  packages: PackageItem[],
  minPrice?: number,
  maxPrice?: number
): PackageItem[] {
  return packages.filter((pkg) => {
    if (minPrice !== undefined && pkg.price < minPrice) return false;
    if (maxPrice !== undefined && pkg.price > maxPrice) return false;
    return true;
  });
}

export function sortPackagesByPrice(
  packages: PackageItem[],
  ascending: boolean = true
): PackageItem[] {
  return [...packages].sort((a, b) =>
    ascending ? a.price - b.price : b.price - a.price
  );
}

export function getCategoryPath(
  category: PackageCategory,
  categoriesMap: Record<string, PackageCategoryMap>
): string[] {
  const path: string[] = [];
  let currentId = category.cat_id;

  while (currentId && categoriesMap[currentId.toString()]) {
    const cat = categoriesMap[currentId.toString()];
    path.unshift(createCategorySlug(cat.cat_name));
    currentId = cat.cat_parent;
  }

  return path;
}

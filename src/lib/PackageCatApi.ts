// lib/PackageCatApi.ts - API functions để lấy danh sách gói cước từ /api/PackageCat

import { API_BASE_URL } from "./config";
import { PackageCatApiResponse, PackageItem } from "./types/packageTypes";

export async function getPackagesByCategory(
  categoryId: number,
  page: number = 0
): Promise<PackageCatApiResponse["data"]> {
  try {
    const response = await fetch(
      `${API_BASE_URL}/PackageCat?id=${categoryId}&p=${page}`,
      {
        next: { revalidate: 60 },
      }
    );

    if (!response.ok) {
      throw new Error(`PackageCat API error: ${response.status}`);
    }

    const data: PackageCatApiResponse = await response.json();

    if (data.status !== 1) {
      throw new Error(`PackageCat API returned error: ${data.message}`);
    }

    return data.data;
  } catch (error) {
    console.error("Error fetching packages by category:", error);
    throw error;
  }
}

export async function getAllPackagesByCategory(
  categoryId: number
): Promise<PackageItem[]> {
  let allPackages: PackageItem[] = [];
  let page = 0;
  let hasMore = true;

  while (hasMore) {
    const data = await getPackagesByCategory(categoryId, page);
    allPackages = [...allPackages, ...data.PackageCat];

    const currentItems = (page + 1) * data.itempage;
    hasMore = currentItems < data.total;
    page++;
  }

  return allPackages;
}

export async function getPackagesByCategoryWithPagination(
  categoryId: number,
  page: number = 0
): Promise<{
  packages: PackageItem[];
  total: number;
  currentPage: number;
  totalPages: number;
  hasMore: boolean;
}> {
  const data = await getPackagesByCategory(categoryId, page);

  const totalPages = Math.ceil(data.total / data.itempage);
  const hasMore = page + 1 < totalPages;

  return {
    packages: data.PackageCat,
    total: data.total,
    currentPage: parseInt(data.page),
    totalPages,
    hasMore,
  };
}

// lib/PackageDetailApi.ts - API functions để lấy chi tiết gói cước từ /api/PackageDetail

import { API_BASE_URL } from "./config";
import {
  PackageDetailApiResponse,
  PackageDetail,
  SimilarPackage,
} from "./types/packageTypes";

export async function getPackageDetail(
  packageId: number,
  page: number = 0
): Promise<PackageDetailApiResponse["data"]> {
  try {
    const response = await fetch(
      `${API_BASE_URL}/PackageDetail?id=${packageId}&p=${page}`,
      {
        next: { revalidate: 60 },
      }
    );

    if (!response.ok) {
      throw new Error(`PackageDetail API error: ${response.status}`);
    }

    const data: PackageDetailApiResponse = await response.json();

    if (data.status !== 1) {
      throw new Error(`PackageDetail API returned error: ${data.message}`);
    }

    return data.data;
  } catch (error) {
    console.error("Error fetching package detail:", error);
    throw error;
  }
}

export async function getPackageDetailOnly(
  packageId: number
): Promise<PackageDetail> {
  const data = await getPackageDetail(packageId);
  return data.PackageDetail;
}

export async function getSimilarPackages(
  packageId: number
): Promise<SimilarPackage[]> {
  const data = await getPackageDetail(packageId);
  return data.similarPackages;
}

export async function getPackageDetailByUrl(
  url: string
): Promise<PackageDetail | null> {
  // Tìm gói cước theo URL, cần implement logic search
  // Tạm thời return null, cần thêm endpoint search hoặc cache mapping
  return null;
}

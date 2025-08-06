// lib/PackageTabsApi.ts
import { API_BASE_URL } from './config';

// PACKAGE INTERFACES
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

export interface PackageSection {
  [sectionName: string]: PackageItem[];
}

export interface PackageTabsData {
  [tabName: string]: PackageSection;
}

export interface PackageTabsResponse {
  status: number;
  message: string;
  router: string;
  data: {
    PackageTabs: PackageTabsData;
  };
}

/**
 * Lấy danh sách gói cước theo tabs
 */
export async function fetchPackageTabs(): Promise<PackageTabsData> {
  try {
    const response = await fetch(`${API_BASE_URL}/PackageTabs`, {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
      },
      cache: 'no-store',
      next: { revalidate: 0 },
    });

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    const result: PackageTabsResponse = await response.json();
    
    if (result.status !== 1) {
      throw new Error(result.message || 'Failed to fetch package tabs');
    }

    return result.data.PackageTabs;
  } catch (error) {
    console.error('Error fetching package tabs:', error);
    throw error;
  }
}

/**
 * Format giá tiền theo định dạng VN
 */
export function formatPrice(price: number): string {
  return price.toLocaleString('vi-VN') + 'đ';
}
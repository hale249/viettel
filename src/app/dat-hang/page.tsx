"use client";

import React, { useState, useEffect } from "react";
import { useSearchParams } from "next/navigation";
import DangKy from "@/components/dangky/DangKy";
import XacNhanGoiCuoc from "@/components/dangky/XacNhanGoiCuoc";
import { useRouter } from "next/navigation";
import { getAllPackagesByCategory } from "@/lib/PackageCatApi";
import { PackageItem } from "@/lib/types/packageTypes";

export default function Page() {
  const [step, setStep] = useState(1);
  const [selectedPackage, setSelectedPackage] = useState<PackageItem | null>(
    null
  );
  const [loading, setLoading] = useState(true);
  const router = useRouter();
  const searchParams = useSearchParams();

  // Get package and category from URL params
  const packageSlug = searchParams.get("package");
  const category = searchParams.get("category");

  // Find package by slug
  useEffect(() => {
    const findPackage = async () => {
      if (!packageSlug) {
        setLoading(false);
        return;
      }

      try {
        setLoading(true);
        let allPackages: PackageItem[] = [];

        if (category === "internet-truyenhinh") {
          // Search in Internet categories
          const [
            internetPackages,
            comboPackages,
            cameraPackages,
            tvPackages,
            meshPackages,
            highSpeedPackages,
          ] = await Promise.all([
            getAllPackagesByCategory(6), // Internet
            getAllPackagesByCategory(9), // Combo Internet
            getAllPackagesByCategory(8), // Camera
            getAllPackagesByCategory(7), // Truyền hình
            getAllPackagesByCategory(18), // Mesh Wifi
            getAllPackagesByCategory(19), // Internet Tốc Độ Cao
          ]);

          allPackages = [
            ...internetPackages,
            ...comboPackages,
            ...cameraPackages,
            ...tvPackages,
            ...meshPackages,
            ...highSpeedPackages,
          ];
        } else if (category === "di-dong") {
          // Search in Mobile categories
          const [
            diDongPackages,
            hotPackages,
            gtgtPackages,
            quocTePackages,
            mobilePackages,
            g4g5Packages,
            g5Packages,
            hotMobilePackages,
            roamingPackages,
            dcomPackages,
            thirtyDayPackages,
            longDayPackages,
          ] = await Promise.all([
            getAllPackagesByCategory(1), // Gói cước di động (home)
            getAllPackagesByCategory(3), // HOT
            getAllPackagesByCategory(4), // GTGT
            getAllPackagesByCategory(5), // Quốc Tế
            getAllPackagesByCategory(10), // Gói Cước Mobile
            getAllPackagesByCategory(11), // Gói cước 4G/5G
            getAllPackagesByCategory(12), // Gói cước 5G
            getAllPackagesByCategory(13), // Gói cước Hot
            getAllPackagesByCategory(15), // Gói Roaming
            getAllPackagesByCategory(14), // Gói cước Dcom
            getAllPackagesByCategory(16), // Gói 30 ngày
            getAllPackagesByCategory(17), // Gói dài ngày
          ]);

          allPackages = [
            ...diDongPackages,
            ...hotPackages,
            ...gtgtPackages,
            ...quocTePackages,
            ...mobilePackages,
            ...g4g5Packages,
            ...g5Packages,
            ...hotMobilePackages,
            ...roamingPackages,
            ...dcomPackages,
            ...thirtyDayPackages,
            ...longDayPackages,
          ];
        }

        // Find package by slug
        const foundPackage = allPackages.find((pkg) => pkg.url === packageSlug);
        setSelectedPackage(foundPackage || null);
      } catch (error) {
        console.error("Error finding package:", error);
        setSelectedPackage(null);
      } finally {
        setLoading(false);
      }
    };

    findPackage();
  }, [packageSlug, category]);

  // Loading state
  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Đang tải thông tin gói cước...</p>
        </div>
      </div>
    );
  }

  return (
    <>
      {step === 1 && (
        <DangKy
          onNext={() => setStep(2)}
          onBack={() => router.back()}
          selectedPackage={selectedPackage}
        />
      )}
      {step === 2 && (
        <XacNhanGoiCuoc
          onBack={() => setStep(1)}
          selectedPackage={selectedPackage}
        />
      )}
    </>
  );
}

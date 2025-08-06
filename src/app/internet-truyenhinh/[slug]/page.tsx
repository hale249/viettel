import { notFound } from "next/navigation";
import PackageDetail from "@/components/didong/PackageDetail";
import { getAllPackagesByCategory } from "@/lib/PackageCatApi";
import { PackageItem } from "@/lib/types/packageTypes";

// Generate static params cho Internet categories
export async function generateStaticParams() {
  try {
    // Lấy gói từ tất cả categories internet: Internet(6), Combo(9), Camera(8), TV(7), Mesh(18), HighSpeed(19)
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

    const allPackages = [
      ...internetPackages,
      ...comboPackages,
      ...cameraPackages,
      ...tvPackages,
      ...meshPackages,
      ...highSpeedPackages,
    ];

    return allPackages.map((pkg) => ({
      slug: pkg.url,
    }));
  } catch (error) {
    console.error("Error generating static params:", error);
    return [];
  }
}

// Find package by slug từ tất cả Internet categories
async function findPackageBySlug(slug: string): Promise<PackageItem | null> {
  try {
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

    const allPackages = [
      ...internetPackages,
      ...comboPackages,
      ...cameraPackages,
      ...tvPackages,
      ...meshPackages,
      ...highSpeedPackages,
    ];

    return allPackages.find((pkg) => pkg.url === slug) || null;
  } catch (error) {
    console.error("Error finding package by slug:", error);
    return null;
  }
}

interface PageProps {
  params: {
    slug: string;
  };
}

export default async function InternetTruyenHinhPackageDetailPage({
  params,
}: PageProps) {
  const { slug } = params;

  // Tìm package theo slug
  const packageItem = await findPackageBySlug(slug);

  if (!packageItem) {
    notFound();
  }

  // Sử dụng PackageDetail component chung với packageId
  return <PackageDetail packageId={packageItem.id} />;
}

// Metadata cho SEO
export async function generateMetadata({ params }: PageProps) {
  const { slug } = params;
  const packageItem = await findPackageBySlug(slug);

  if (!packageItem) {
    return {
      title: "Gói cước không tìm thấy",
    };
  }

  return {
    title: `${packageItem.title} - Internet Truyền Hình Viettel`,
    description: `Chi tiết gói cước ${packageItem.title} với tốc độ ${
      packageItem.data
    }. Giá chỉ từ ${packageItem.price.toLocaleString("vi-VN")}đ/tháng.`,
  };
}

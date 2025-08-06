// components/didong/PackageTabs.tsx
"use client";

import { useState, useEffect } from "react";
import PackageCard from "@/components/didong/PackageCard";
import { fetchPackageTabs, formatPrice, type PackageTabsData } from "@/lib/PackageTabsApi";

export type PackageCardProps = {
  id?: number;
  title: string;
  duration: string;
  data: string;
  phone: string;
  sms?: string;
  utilities?: string;
  price: string;
  url?: string;
  style?: number;
};

const PackagesTabs = () => {
  // API States
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [apiData, setApiData] = useState<PackageTabsData | null>(null);
  
  // UI States
  const [activeTab, setActiveTab] = useState<string>("");
  const [activeFilter, setActiveFilter] = useState<string>("Tất cả");

  // Fetch data from API
  useEffect(() => {
    const loadPackageData = async () => {
      try {
        setLoading(true);
        setError(null);
        const data = await fetchPackageTabs();
        setApiData(data);
        
        // Set tab đầu tiên làm active tab
        const firstTab = Object.keys(data)[0];
        if (firstTab) {
          setActiveTab(firstTab);
        }
      } catch (err) {
        console.error('Error fetching package tabs:', err);
        setError(err instanceof Error ? err.message : 'Không thể tải danh sách gói cước');
      } finally {
        setLoading(false);
      }
    };

    loadPackageData();
  }, []);

  // Convert API data to component format
  const convertedPackages = apiData ? Object.fromEntries(
    Object.entries(apiData).map(([tabName, sections]) => [
      tabName,
      Object.fromEntries(
        Object.entries(sections).map(([sectionName, packages]) => [
          sectionName,
          packages.map(pkg => ({
            id: pkg.id,
            title: pkg.title,
            duration: pkg.duration,
            data: pkg.data,
            phone: pkg.phone,
            sms: pkg.sms,
            utilities: pkg.utilities,
            price: formatPrice(pkg.price),
            url: pkg.url,
            style: pkg.style
          }))
        ])
      )
    ])
  ) : {};

  // Filter logic
  const getFilteredSections = () => {
    if (!convertedPackages[activeTab]) return {};
    
    if (activeFilter === "Tất cả") {
      return convertedPackages[activeTab];
    }
    
    const filtered: Record<string, PackageCardProps[]> = {};
    Object.entries(convertedPackages[activeTab]).forEach(([sectionName, packageList]) => {
      if (activeFilter === "30 ngày" && sectionName.toLowerCase().includes("30")) {
        filtered[sectionName] = packageList;
      } else if (activeFilter === "Dài ngày" && sectionName.toLowerCase().includes("dài")) {
        filtered[sectionName] = packageList;
      }
    });
    
    return filtered;
  };

  // Loading state
  if (loading) {
    return (
      <div className="container mx-auto px-4">
        <div className="flex justify-center items-center py-20">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
          <span className="ml-3 text-gray-600">Đang tải dữ liệu...</span>
        </div>
      </div>
    );
  }

  // Error state
  if (error || !apiData) {
    return (
      <div className="container mx-auto px-4">
        <div className="flex justify-center items-center py-20">
          <div className="text-center">
            <div className="text-red-500 text-6xl mb-4">⚠️</div>
            <h2 className="text-xl font-semibold text-gray-900 mb-2">Không thể tải danh sách gói cước</h2>
            <p className="text-gray-600 mb-4">{error}</p>
            <button 
              onClick={() => window.location.reload()} 
              className="px-6 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 transition"
            >
              Thử lại
            </button>
          </div>
        </div>
      </div>
    );
  }

  const filteredSections = getFilteredSections();

  return (
    <div className="container mx-auto px-4">
      {/* Tabs */}
      <div className="flex flex-wrap justify-center border-b border-gray-200 mb-6 overflow-x-auto">
        {Object.keys(convertedPackages).map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`text-sm whitespace-nowrap font-semibold px-4 py-2 border-b-2 transition-all duration-200 ${
              activeTab === tab
                ? "border-blue-600 text-blue-600"
                : "border-transparent text-gray-700 hover:text-blue-600"
            }`}
          >
            {tab}
          </button>
        ))}
      </div>

      {/* Filter Section */}
      <div className="flex justify-center gap-2 mb-4">
        <button 
          onClick={() => setActiveFilter("Giá")}
          className={`px-4 py-2 border rounded transition-colors ${
            activeFilter === "Giá" 
              ? "border-blue-500 bg-blue-500 text-white" 
              : "hover:bg-gray-50"
          }`}
        >
          Giá
        </button>
        <button 
          onClick={() => setActiveFilter("Tất cả")}
          className={`px-4 py-2 border rounded transition-colors ${
            activeFilter === "Tất cả" 
              ? "border-blue-500 bg-red-500 text-white" 
              : "hover:bg-gray-50"
          }`}
        >
          Tất cả
        </button>
        <button 
          onClick={() => setActiveFilter("30 ngày")}
          className={`px-4 py-2 border rounded transition-colors ${
            activeFilter === "30 ngày" 
              ? "border-blue-500 bg-blue-500 text-white" 
              : "hover:bg-gray-50"
          }`}
        >
          30 ngày
        </button>
        <button 
          onClick={() => setActiveFilter("Dài ngày")}
          className={`px-4 py-2 border rounded transition-colors ${
            activeFilter === "Dài ngày" 
              ? "border-blue-500 bg-blue-500 text-white" 
              : "hover:bg-gray-50"
          }`}
        >
          Dài ngày
        </button>
      </div>

      {/* Sectioned Package List */}
      <div className="space-y-8">
        {Object.entries(filteredSections).map(([section, list]) => (
          <div key={section}>
            <div className="flex justify-between items-center mb-3">
              <h2 className="text-xl font-bold uppercase">{section}</h2>
              <span className="text-sm text-blue-600 font-semibold cursor-pointer hover:text-blue-800 transition-colors">
                Xem tất cả &gt;
              </span>
            </div>
            
            {list.length > 0 ? (
              <div className="grid gap-4 md:grid-cols-3">
                {list.map((pkg, i) => (
                  <PackageCard key={pkg.id || i} {...pkg} />
                ))}
              </div>
            ) : (
              <div className="text-center py-8 text-gray-500">
                Chưa có gói cước nào trong mục này
              </div>
            )}
          </div>
        ))}
      </div>

      {/* Empty state khi filter không có kết quả */}
      {Object.keys(filteredSections).length === 0 && activeFilter !== "Tất cả" && (
        <div className="text-center py-12">
          <div className="text-gray-500 text-lg mb-2">
            Không tìm thấy gói cước phù hợp
          </div>
          <p className="text-gray-400">
            Thử thay đổi bộ lọc để xem thêm gói cước khác
          </p>
          <button 
            onClick={() => setActiveFilter("Tất cả")}
            className="mt-4 px-6 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 transition-colors"
          >
            Xem tất cả gói cước
          </button>
        </div>
      )}
    </div>
  );
};

export default PackagesTabs;
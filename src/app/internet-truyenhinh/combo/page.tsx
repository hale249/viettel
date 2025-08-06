// src/app/internet-truyenhinh/combo-internet/page.tsx
import ComboInternet from "@/components/combo/ComboInternet";
import Breadcrumb from "@/components/common/Breadcrumb";
import ComboCamera from "@/components/combo/ComboInternetCamera";
import WhyChooseViettel from "@/components/combo/WhyChooseViettel";

export default function ComboInternetPage() {
  const breadcrumbItems = [
    { name: "Trang chủ", href: "/" },
    { name: "Internet-TV-Camera", href: "/internet-tv-camera" },
    { name: "Combo Internet", href: "/internet-truyenhinh/combo-internet" },
  ];

  return (
    <main className="min-h-screen bg-[#f8f9fa]">
      <div className="max-w-7xl mx-auto px-4 pt-4">
        <Breadcrumb items={breadcrumbItems} />
      </div>
      <ComboInternet />
      <ComboCamera/>
      <WhyChooseViettel/>
    </main>
  );
}

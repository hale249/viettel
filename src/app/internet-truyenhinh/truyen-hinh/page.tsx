import Breadcrumb from "@/components/common/Breadcrumb";
import TruyenHinhMenu from "@/components/truyenhinh/TruyenHinhMenu";
import SupportOnlineBlock from "@/components/internet/SupportOnline";
import SanPhamFooter from "@/components/internet/SanPhamFooter";

export default function TruyenHinhPage() {
  const breadcrumbItems = [
    { name: "Trang chủ", href: "/" },
    { name: "Internet-TV-Camera", href: "/internet-tv-camera" },
    { name: "TV360" }
  ];

  return (
    <main className="w-full min-h-screen bg-black">
      <div className="pt-3 px-2 max-w-7xl mx-auto">
        <Breadcrumb items={breadcrumbItems} />
      </div>
      <TruyenHinhMenu />
      <SupportOnlineBlock/>
      <SanPhamFooter/>

    </main>
  );
}

import Breadcrumb from "@/components/common/Breadcrumb";
import GoiCuocCamera from "@/components/camera/GoiCuocCamera";
import SupportOnlineBlock from "@/components/internet/SupportOnline";
import ThietBiDiKem from "@/components/camera/ThietBiDiKem";

const breadcrumbItems = [
  { name: "Trang chủ", href: "/" },
  { name: "Internet-TV-Camera", href: "/internet-tv-camera" },
  { name: "Camera", href: "/camera" },
  { name: "Gói Camera", /* active page, không có href */ },
];

export default function CameraComboPage() {
  return (
    <main className="min-h-screen bg-[#f8f8fa]">
      <div className="max-w-7xl mx-auto px-3">
        <div className="pt-6 pb-2">
          <Breadcrumb items={breadcrumbItems} />
        </div>
        <GoiCuocCamera />
        <SupportOnlineBlock/>
        <ThietBiDiKem/>
      </div>
    </main>
  );
}

// app/goicuoc/page.tsx
import PackagesTabs from "@/components/didong/PackageTabs";
import Breadcrumb from "@/components/common/Breadcrumb";

export default function GoiCuocPage() {
  return (
    <div className="max-w-screen-xl mx-auto px-4 py-10">
      <Breadcrumb items={[
        { name: "Trang chủ", href: "/" },
        { name: "Gói cước di động" }
      ]} />
      <PackagesTabs />
    </div>
  );
}

import InternetPackages from "@/components/internet/InternetPackages";
import ViettelHighSpeedSection from "@/components/internet/HighSpeed";
import ComboInternetTVSection from "@/components/internet/ComboInternet";
import SupportOnlineBlock from "@/components/internet/SupportOnline";
import SanPhamFooter from "@/components/internet/SanPhamFooter";

export default function Page() {
  return (
    <main>
      <InternetPackages />
      <ViettelHighSpeedSection/>
      <ComboInternetTVSection/>
      <SupportOnlineBlock/>
      <SanPhamFooter/>
    </main>
  );
}

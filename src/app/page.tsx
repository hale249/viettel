import BeautifulSimCards from "@/components/home/BeautifulSimCards";
import CSKHPrograms from "@/components/home/CSKHPrograms";
import DigitalUtilitiesSupport from "@/components/home/DigitalUtilitiesSupport";
import DiverseServices from "@/components/home/DiverseServices";
import FeaturedOffers from "@/components/home/FeaturedOffers";
import HeroSlider from "@/components/home/HeroSlider";
import InternetTvCamera from "@/components/home/InternetTvCamera";
import LatestNews from "@/components/home/LatestNews";
import MobilePlans from "@/components/home/MobilePlans";
import QuickActions from "@/components/home/QuickActions";
import SmartDevices from "@/components/home/SmartDevices";
import { fetchHomeSlides } from "@/lib/api"; // 👈 Thêm dòng này để gọi API
import { fetchFeaturedOffers } from "@/lib/api";
import { fetchQuickActions } from "@/lib/api";


export default async function HomePage() {
  const slides = await fetchHomeSlides(); // 👈 Gọi API lấy dữ liệu slider
  const featuredOffers = await fetchFeaturedOffers();
  const quickActions = await fetchQuickActions();

  return (
    <main className="bg-white min-h-[600px] py-0">
      <div className="container max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Block 1: Banner/Slider */}
        <section className="pt-6">
          <HeroSlider slides={slides} /> {/* 👈 Truyền dữ liệu vào component */}
          <QuickActions actions={quickActions} />
          <FeaturedOffers offers={featuredOffers} />
          <DiverseServices />
          <MobilePlans />
          <BeautifulSimCards />
          <InternetTvCamera />
          <SmartDevices />
          <CSKHPrograms />
          <LatestNews />
          <DigitalUtilitiesSupport />
        </section>
      </div>
    </main>
  );
}

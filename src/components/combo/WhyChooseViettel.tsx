// components/internet/WhyChooseViettel.tsx
"use client";
import Image from "next/image";

const mainColor = "#1265b6";

export default function WhyChooseViettel() {
  return (
    <section className="relative w-full py-12">
      {/* Background ảnh blur toàn bộ section */}
      <div className="absolute inset-0 w-full h-full overflow-hidden pointer-events-none select-none -z-10">
        <Image
          src="/images/bg-it-advantage-combo.png" // đổi path thành đúng file background blur của bạn
          alt=""
          fill
          style={{ objectFit: "cover" }}
          className="blur-[4px]"
          priority
        />
      </div>
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center rounded-3xl bg-white/80 backdrop-blur-[2px] shadow-lg px-4 md:px-8 py-8 relative z-10">
        <div className="flex-1 md:pr-12">
          <h2 className="text-2xl md:text-3xl font-bold mb-4 text-gray-800">
            Điều gì khiến khách hàng luôn tin tưởng và sử dụng <br />
            <span style={{ color: mainColor }}>Internet Viettel?</span>
          </h2>
          <p className="text-gray-700 md:text-base text-sm leading-relaxed">
            Tốc độ truy cập internet cao và ổn định. Sở hữu hơn 365.000 km cáp quang và nhiều đường truyền cáp quang kết nối quốc tế trên biển và đất liền, đảm bảo tốt nhất dịch vụ cho Khách hàng. Áp dụng các công nghệ tiên tiến nhất nhằm mang lại trải nghiệm tối đa cho Khách hàng trong quá trình sử dụng dịch vụ (mesh wifi, xGPON, Camera AI...)
          </p>
        </div>
        <div className="flex-1 flex justify-center md:justify-end mt-8 md:mt-0 relative">
          <Image
            src="/images/why.png" // ảnh chính bên phải (không blur)
            alt="Internet Viettel"
            width={440}
            height={280}
            className="z-10"
            priority
          />
        </div>
      </div>
    </section>
  );
}

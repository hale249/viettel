"use client";
import Image from "next/image";
import { useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";

// Import 2 card
import GoicuocCard from "@/components/sme/goicuoc";
import ComboCard from "@/components/sme/danhsachcombo";
import GiaiPhapVienThong from "@/components/sme/giaiphapvienthong";
import GiaiPhapIOT from "@/components/sme/GiaiPhapIOT";
import ListNews from "@/components/news/ListNews";

const PACKAGE_LIST = [
  { name: "GÓI CA1", desc: "Cấp mới 1 năm Chữ ký số cho tổ chức kèm USB Token", price: "1.826.000đ" },
  { name: "GÓI CA2", desc: "Cấp mới 2 năm Chữ ký số cho tổ chức kèm USB Token", price: "2.741.000đ" },
  { name: "GÓI CA3", desc: "Cấp mới 3 năm Chữ ký số cho tổ chức kèm USB Token", price: "3.109.000đ" },
  { name: "GÓI CA4", desc: "Cấp mới 4 năm Chữ ký số cho tổ chức kèm USB Token", price: "3.800.000đ" },
];

const TAB_LIST = [
  "VNPTCA", "Sinvoice", "VBKH", "vContract", "vObject", "vServer", "vESS", "Xem thêm"
];

const COMBO_LIST = [
  { service: "VNPT CA + eInvoice", title: "GÓI CẤP MỚI CA 1 NĂM ...", desc: "Cấp mới Chứng thư số 1 năm kèm USB Token combo 300 HĐĐT", price_old: "2.255.000đ", price: "2.079.000đ", discount: "-8%" },
  { service: "VNPT CA + eInvoice", title: "GÓI CẤP MỚI CA 1 NĂM ...", desc: "Cấp mới Chứng thư số 1 năm kèm USB Token combo 500 HĐĐT", price_old: "2.409.000đ", price: "2.222.000đ", discount: "-8%" },
  { service: "VNPT CA + eInvoice", title: "GÓI CẤP MỚI CA2 1 NĂM ...", desc: "Cấp mới Chứng thư số 1 năm kèm USB Token combo 1000 Hóa đơn điện tử", price_old: "2.739.000đ", price: "2.519.000đ", discount: "-8%" },
{ service: "VNPT CA + eInvoice", title: "GÓI CẤP MỚI CA2 1 NĂM ...", desc: "Cấp mới Chứng thư số 1 năm kèm USB Token combo 1000 Hóa đơn điện tử", price_old: "2.739.000đ", price: "2.519.000đ", discount: "-8%" },

];

function TabVNPTCA() {
  return (
    <>
      {/* Banner mô tả */}
      <div
        className="mt-8 rounded bg-cover bg-center p-7 md:p-10"
        style={{ backgroundImage: "url('/images/VNPTbg.jpg')" }}
      >
        <div className="max-w-2xl">
          <h2 className="text-white text-2xl md:text-3xl font-bold mb-2 drop-shadow">
            Chữ ký số - VNPTCA
          </h2>
          <p className="text-white text-base md:text-lg leading-relaxed font-medium mb-2 drop-shadow">
            VNPT CA - Chữ ký số VNPT (hay còn gọi là Chứng thư số VNPT) là dịch vụ giải pháp hiện đại an toàn và bảo mật, toàn bộ thông tin dữ liệu được xử lý mã hóa và đảm bảo tính đầy đủ của doanh nghiệp. Chữ ký số dùng để ký số hóa điện tử thay cho chữ ký tay thông thường trên các loại văn bản hoặc tài liệu số thông qua mạng Internet.
          </p>
          <a
            href="#"
            className="inline-block font-bold text-white text-lg mt-2 underline hover:text-[#ffe454] transition"
          >
            Xem chi tiết dịch vụ &gt;
          </a>
        </div>
      </div>

      {/* GÓI DỊCH VỤ - SLIDER */}
      <div className="w-full flex flex-col md:flex-row gap-8 items-start mt-10">
        {/* Bên trái: Ảnh Token */}
        <div className="w-full md:w-[240px] flex-shrink-0 flex justify-center items-center mb-4 md:mb-0">
          <Image
            src="/images/left.png"
            alt="PKI Token"
            width={300}
            height={430}
            className="object-contain"
          />
        </div>
        {/* Bên phải: Swiper gói dịch vụ */}
        <section className="flex-1 w-full max-w-5xl overflow-hidden">
          <Swiper
            spaceBetween={16}
            slidesPerView={1.1}
            breakpoints={{
              640: { slidesPerView: 2 },
              1024: { slidesPerView: 3 },
              1440: { slidesPerView: 4 }
            }}
            style={{ width: "100%" }}
          >
            {PACKAGE_LIST.map((item, idx) => (
              <SwiperSlide key={idx} className="flex justify-center">
                <GoicuocCard {...item} />
              </SwiperSlide>
            ))}
          </Swiper>
        </section>
      </div>

      {/* DANH SÁCH COMBO LIÊN QUAN - SLIDER */}
      <section className="max-w-7xl mx-auto px-2 overflow-hidden">
        <h3 className="text-2xl md:text-3xl font-bold mb-8">Danh sách combo liên quan</h3>
        <Swiper
          spaceBetween={16}
          slidesPerView="auto"
          breakpoints={{
            640: { slidesPerView: 2 },
            1024: { slidesPerView: 3 },
            1440: { slidesPerView: 4 }
          }}
          style={{ width: "100%" }}
        >
          {COMBO_LIST.map((item, idx) => (
            <SwiperSlide key={idx} className="flex justify-center">
              <ComboCard {...item} />
            </SwiperSlide>
          ))}
        </Swiper>
      </section>
      {/* Thêm GiaiPhapVienThong ngay sau section vừa kết thúc: */}
      <GiaiPhapVienThong />
      <GiaiPhapIOT />
      <ListNews />
    </>
  );
}

export default function VNPHeroTabs() {
  const [tab, setTab] = useState<string>(TAB_LIST[0]);
  return (
    <main className="min-h-screen w-full bg-[#f5f7fa] pb-10">
      <section className="w-full relative mb-8">
        <div className="w-full h-[220px] md:h-[320px] lg:h-[370px] relative overflow-hidden rounded-xl">
          <Image
            src="/banner-demo.jpg"
            alt="VNPT Banner"
            fill
            className="object-cover w-full h-full"
            priority
          />
        </div>
      </section>
      <section className="max-w-7xl mx-auto mb-6 px-2">
        <div className="w-full flex justify-center border-b border-gray-200 bg-white">
          <div className="flex">
            {TAB_LIST.map((item) => (
              <button
                key={item}
                onClick={() => setTab(item)}
                className={`px-8 py-4 text-lg font-semibold transition-all
                  ${
                    tab === item
                      ? "text-[#0057d9] border-b-2 border-[#0057d9] bg-[#e6f6f4] font-bold"
                      : "text-[#0057d9] border-b-2 border-transparent hover:text-[#014d9c]"
                  }
                `}
              >
                {item}
              </button>
            ))}
          </div>
        </div>
        <div>
          {tab === "VNPTCA" && <TabVNPTCA />}
        </div>
      </section>
    </main>
  );
}

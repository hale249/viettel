"use client";
import { useState } from "react";
import Link from "next/link";

// Dữ liệu mẫu từng tab
const TAB_LIST = [
  { key: "voicebrand", label: "Voice Brandname" },
  { key: "mcc", label: "mCC" }
];

const VOICE_BRAND_LIST = [
  {
    name: "GÓI VBN1",
    desc: "Gói sản lượng 100.000 phút gọi nội mạng miễn phí",
    price: "60.000.000đ"
  },
  {
    name: "GÓI VBN2",
    desc: "Gói sản lượng 200.000 phút gọi nội mạng miễn phí",
    price: "100.000.000đ"
  },
  {
    name: "GÓI VBN3",
    desc: "Gói sản lượng 400.000 phút gọi nội mạng miễn phí",
    price: "160.000.000đ"
  }
];

const MCC_LIST = [
  {
    name: "GÓI MCC BASIC",
    desc: "Gói mCC dành cho doanh nghiệp nhỏ vừa, không giới hạn số phút",
    price: "20.000.000đ"
  },
  {
    name: "GÓI MCC PRO",
    desc: "Gói mCC cao cấp, hỗ trợ ghi âm, báo cáo chi tiết",
    price: "50.000.000đ"
  },
    {
    name: "GÓI MCC PRO",
    desc: "Gói mCC cao cấp, hỗ trợ ghi âm, báo cáo chi tiết",
    price: "50.000.000đ"
  }
];

// Card Item chung (style đúng như mẫu)
function TelecomCard({ name, desc, price }: { name: string; desc: string; price: string }) {
  return (
    <div className="w-[320px] min-h-[370px] bg-white rounded-2xl shadow-lg border border-[#e5e7eb] flex flex-col pt-0 relative mx-auto">
      <div className="h-2 rounded-t-2xl bg-gradient-to-r from-[#1d5bbd] to-[#1d5bbc] shadow-sm" />
      <div className="flex-1 flex flex-col px-6 pt-4 pb-6">
        <h3 className="text-2xl font-extrabold mb-1 mt-2">{name}</h3>
        <p className="text-gray-700 text-base mb-3">{desc}</p>
        <div className="text-gray-400 text-sm">Giá gói + Phí khởi tạo</div>
        <div className="text-3xl font-bold text-[#222] my-2">{price}</div>
        <Link
  href="/dat-hang"
  className="w-full mt-2 bg-[#1d5bbd] text-white font-bold rounded-tl-lg rounded-tr-lg rounded-br-lg py-3 text-lg transition duration-300 hover:bg-[#1d5bbd] shadow flex items-center justify-center"
>
  Đăng ký ngay
</Link>
        <div className="flex gap-4 mt-4">
          <button
            className="flex-1 border-2 border-[#1d5bbd] rounded-tl-lg rounded-tr-lg rounded-br-lg px-0 py-2 font-semibold text-[#1d5bbd] bg-white hover:bg-[#fce4e7] transition"
          >
            Nhận tư vấn
          </button>
          <button
            className="flex-1 border-2 border-[#1d5bbd] rounded-tl-lg rounded-tr-lg rounded-br-lg px-0 py-2 font-semibold text-[#1d5bbd] bg-white hover:bg-[#fce4e7] transition"
          >
            Chi tiết
          </button>
        </div>
      </div>
    </div>
  );
}

export default function GiaiPhapVienThong() {
  const [tab, setTab] = useState<string>("voicebrand");
  return (
    <div className="w-full">
      <h2 className="text-3xl md:text-4xl font-extrabold text-center my-6">GIẢI PHÁP VIỄN THÔNG</h2>
      {/* Tabs */}
      <div className="flex items-center justify-center gap-10 border-b mb-2">
        {TAB_LIST.map(t => (
          <button
            key={t.key}
            className={`px-6 py-2 text-lg font-semibold transition-all border-b-2 ${
              tab === t.key
                ? "text-[#ea0029] border-[#ea0029]"
                : "text-gray-800 border-transparent hover:text-[#ea0029]"
            }`}
            onClick={() => setTab(t.key)}
          >
            {t.label}
          </button>
        ))}
      </div>
      {/* Section 1 - Banner mô tả theo tab */}
      <div
        className="w-full rounded-xl mt-3 mb-10 px-6 py-7 md:py-10"
          style={{
    backgroundImage: tab === "voicebrand"
      ? "url('/images/telecom-bg-voice.png')"
      : "url('/images/telecom-bg-mcc.png')",
    backgroundColor: tab === "voicebrand" ? "#1d5bbd" : "#1d5bbd",
    backgroundSize: "cover",
    backgroundPosition: "center",
    color: "#fff",
  }}
      >
        {tab === "voicebrand" ? (
          <>
            <h3 className="text-2xl md:text-3xl font-bold mb-2 text-white">Cuộc gọi thương hiệu - Voice Brand</h3>
            <p className="mb-3 text-white font-medium">
              Voice Brandname hay còn gọi là cuộc gọi thương hiệu. Giải pháp giúp doanh nghiệp có thể hiển thị tên thương hiệu của mình khi gọi điện tới khách hàng...
              {/* Tự thay đoạn này, hoặc lấy đúng text bạn cần */}
            </p>
            <a
              href="#"
              className="inline-block font-bold text-white text-lg mt-2 underline hover:text-[#ffe454] transition"
            >
              Xem chi tiết dịch vụ &gt;
            </a>
          </>
        ) : (
          <>
            <h3 className="text-2xl md:text-3xl font-bold mb-2 text-white">Giải pháp mCC</h3>
            <p className="mb-3 text-white font-medium">
              mCC là hệ thống tổng đài cuộc gọi cloud hiện đại, giúp doanh nghiệp tiết kiệm chi phí, quản lý lịch sử, ghi âm, báo cáo...
            </p>
            <a
              href="#"
              className="inline-block font-bold text-white text-lg mt-2 underline hover:text-[#ffe454] transition"
            >
              Xem chi tiết dịch vụ &gt;
            </a>
          </>
        )}
      </div>
      {/* Section 2 - List card theo tab */}
      <div className="flex flex-wrap gap-8 justify-center">
        {(tab === "voicebrand" ? VOICE_BRAND_LIST : MCC_LIST).map((item, idx) => (
          <TelecomCard key={idx} {...item} />
        ))}
      </div>
    </div>
  );
}

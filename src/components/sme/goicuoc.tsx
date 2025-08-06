// component/sme/goicuoc.tsx
import React from "react";
import Link from "next/link";

type GoicuocProps = {
  name: string;
  desc: string;
  price: string;
};

export default function GoicuocCard({ name, desc, price }: GoicuocProps) {
  return (
    <div className="w-full max-w-[300px] min-h-[430px] bg-white rounded-2xl shadow-lg border border-[#e5e7eb] flex flex-col pt-0">
      {/* Border-top gradient xanh dương */}
      <div className="h-2 rounded-t-2xl bg-gradient-to-r from-[#0096ff] to-[#0057d9]" />
      <div className="flex-1 flex flex-col px-6 pt-4 pb-6">
        <h3 className="text-2xl font-extrabold mb-1 mt-2">{name}</h3>
        <p className="text-gray-700 text-base mb-3">{desc}</p>
        <div className="text-gray-400 text-sm">Giá gói + Phí khởi tạo</div>
        <div className="text-3xl font-bold text-[#222] my-2">{price}</div>
        <Link
  href="/dat-hang"
  className="w-full mt-2 bg-[#1d5bbd] text-white font-bold rounded-tl-lg rounded-tr-lg rounded-br-lg py-3 text-lg transition duration-300 hover:bg-[#0057d9] shadow flex items-center justify-center"
>
  Đăng ký ngay
</Link>
        <div className="flex gap-4 mt-4">
          <button
            className="flex-1 border-2 border-[#0096ff] rounded-tl-lg rounded-tr-lg rounded-br-lg px-0 py-2 font-semibold text-[#0096ff] bg-white hover:bg-[#e6f6f4] transition"
          >
            Nhận tư vấn
          </button>
          <button
            className="flex-1 border-2 border-[#0096ff] rounded-tl-lg rounded-tr-lg rounded-br-lg px-0 py-2 font-semibold text-[#0096ff] bg-white hover:bg-[#e6f6f4] transition"
          >
            Chi tiết
          </button>
        </div>
      </div>
    </div>
  );
}

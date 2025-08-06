// component/sme/danhsachcombo.tsx
import React from "react";
import Link from "next/link";

type ComboProps = {
  service: string;
  title: string;
  desc: string;
  price: string;
  price_old?: string;
  discount?: string;
};

export default function ComboCard({
  service, title, desc, price, price_old, discount
}: ComboProps) {
  return (
    <div className="w-full max-w-[370px] min-h-[370px] bg-white rounded-2xl shadow-lg border border-[#e5e7eb] flex flex-col pt-0 pb-6 relative">
      <div className="h-2 rounded-t-2xl bg-gradient-to-r from-[#0096ff] to-[#0057d9] shadow-sm" />
      <div className="flex-1 flex flex-col px-6 pt-4 pb-6">
        <div className="text-[#0096ff] text-base font-semibold mb-1">{service}</div>
        <h4 className="text-xl font-bold mb-1 uppercase truncate">{title}</h4>
        <p className="text-gray-700 text-sm mb-2">{desc}</p>
        <div className="flex items-center gap-2 text-gray-400 text-base mt-2">
          <span>Giá gói + Phí khởi tạo</span>
          {price_old && (
            <>
              <span className="line-through">{price_old}</span>
              {discount && (
                <span className="ml-1 px-2 py-0.5 bg-[#0096ff] text-white text-xs font-bold rounded">
                  {discount}
                </span>
              )}
            </>
          )}
        </div>
        <div className="text-3xl font-bold text-[#222] my-2">{price}</div>
        <Link
  href="/dat-hang"
  className="w-full mt-2 bg-[#0096ff] text-white font-bold rounded-tl-lg rounded-tr-lg rounded-br-lg py-2 text-lg transition duration-300 hover:bg-[#0057d9] shadow flex items-center justify-center"
>
  Đăng ký ngay
</Link>
        <div className="flex mt-4">
          <button
            className="flex-1 border-2 border-[#0096ff] rounded-tl-lg rounded-tr-lg rounded-br-lg py-2 font-semibold text-[#0096ff]
              bg-white hover:bg-[#e6f6f4] transition"
          >
            Nhận tư vấn
          </button>
        </div>
      </div>
    </div>
  );
}

import React from 'react';

export default function SupportOnlineBlock() {
  return (
    <section
      className="w-full flex items-center justify-start min-h-[320px] py-10"
      style={{
        backgroundImage: "url('/images/bg-it-support.png')",
        backgroundSize: 'cover',
        backgroundPosition: 'center',
      }}
    >
      <div className="w-full max-w-2xl ml-4 md:ml-24">
        <h2 className="text-3xl md:text-4xl font-extrabold uppercase mb-1 leading-tight drop-shadow text-black md:text-white">
          HỖ TRỢ SAU BÁN ONLINE 24/7
        </h2>
        <div className="text-2xl md:text-3xl font-semibold mb-7 uppercase drop-shadow text-black md:text-white">
          Internet - Truyền hình
        </div>
        <div className="flex flex-wrap gap-5 mb-3">
          <a
            href="#"
            className="px-7 py-2 border rounded-full font-semibold text-base transition
              border-[var(--color-primary-600)] text-[var(--color-primary-600)]
              bg-white/80 hover:bg-[var(--color-primary-50)]"
          >
            ĐÓNG CƯỚC TRƯỚC
          </a>
          <a
            href="#"
            className="px-7 py-2 border rounded-full font-semibold text-base transition
              border-[var(--color-primary-600)] text-[var(--color-primary-600)]
              bg-white/80 hover:bg-[var(--color-primary-50)]"
          >
            THANH TOÁN
          </a>
        </div>
        <div>
          <a
            href="#"
            className="px-7 py-2 border rounded-full font-semibold text-base transition
              border-[var(--color-primary-600)] text-[var(--color-primary-600)]
              bg-white/80 hover:bg-[var(--color-primary-50)]"
          >
            HỖ TRỢ DỊCH VỤ
          </a>
        </div>
      </div>
    </section>
  );
}

'use client';

import React from 'react';

type Product = {
  id: string | number;
  name: string;
  price: number | string;
  img: string;
  isNew?: boolean;
};

const products: Product[] = [
  {
    id: 1,
    name: 'Camera trong nhà xoay AI',
    price: '680.000đ',
    img: '/images/samsung.jpg',
    isNew: true,
  },
  {
    id: 2,
    name: 'Camera trong nhà AI 3MP',
    price: '680.000đ',
    img: '/images/samsung.jpg',
    isNew: true,
  },
  {
    id: 3,
    name: 'Camera ngoài trời AI',
    price: '970.000đ',
    img: '/images/samsung.jpg',
  },
  {
    id: 4,
    name: 'Camera ngoài trời AI 3MP',
    price: '970.000đ',
    img: '/images/samsung.jpg',
  },
];

export default function SanPhamFooter() {
  return (
    <section className="w-full py-10 bg-[#fafafa]">
      <h2 className="text-2xl md:text-3xl font-extrabold uppercase text-center mb-10 tracking-wide text-black md:text-[var(--color-primary-700)]">
        Thiết bị đi kèm khi mua Internet - Truyền hình
      </h2>
      <div className="max-w-7xl mx-auto flex flex-wrap justify-center gap-6 px-3">
        {products.map((p) => (
          <div
            key={p.id}
            className="relative bg-white border"
            style={{ borderColor: 'var(--color-primary-100)', width: 270, minWidth: 270, maxWidth: 270 }}
          >
            {p.isNew && (
              <span className="absolute top-4 right-7 bg-[var(--color-primary-600)] text-xs font-bold text-white px-3 py-1 rounded-full z-10 select-none shadow">
                NEW
              </span>
            )}
            <div className="h-[110px] flex items-center justify-center mb-3 w-full">
              <img
                src={p.img}
                alt={p.name}
                className="max-h-[110px] max-w-full object-contain mx-auto"
                loading="lazy"
              />
            </div>
            <div className="text-lg font-semibold text-gray-800 text-center truncate max-w-full px-2 mb-2 uppercase">
              {p.name}
            </div>
            <div className="text-2xl font-extrabold text-[var(--color-primary-600)] mb-1 text-center">
              {p.price}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

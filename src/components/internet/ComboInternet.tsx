'use client';

import React from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import 'swiper/css';
import 'swiper/css/pagination';
import { Pagination } from 'swiper/modules';
import Link from 'next/link';

const combos = [
  {
    code: 'MESHV1H_CAM7',
    img: '/images/combo1.png',
    title: 'MESHV1H_CAM7',
    desc: 'Áp dụng tại Nội thành HNI, HCM. Tặng 1 tháng cước khi đóng cước trước 12 tháng.',
  },
  {
    code: 'MESHV2H_CAM7',
    img: '/images/combo2.png',
    title: 'MESHV2H_CAM7',
    desc: 'Áp dụng tại Nội thành HNI, HCM. Tặng 1 tháng cước khi đóng cước trước 12 tháng.',
  },
  {
    code: 'MESHV3H_CAM7',
    img: '/images/combo3.png',
    title: 'MESHV3H_CAM7',
    desc: 'Áp dụng tại Nội thành HNI, HCM. Tặng 1 tháng cước khi đóng cước trước 12 tháng.',
  },
];

export default function ComboInternetTVBlock() {
  return (
    <section className="w-full bg-white pt-10 pb-14">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center gap-8 px-4">
        <div className="w-full md:w-1/3 flex-shrink-0 flex justify-center">
          <img
            src="/images/why-viettel.png"
            alt="Viettel Internet"
            className="w-[260px] md:w-[320px] h-auto object-contain"
          />
        </div>
        <div className="flex-1 text-center md:text-left">
          <h2
            className="main-title text-xl sm:text-2xl md:text-4xl font-extrabold text-black md:text-[var(--color-primary-700)] text-center md:text-left mb-4 leading-tight"
            style={{ textShadow: 'none' }}
          >
            ĐĂNG KÝ INTERNET CHO NGÔI NHÀ CỦA BẠN
          </h2>
          <p className="text-gray-800 text-base md:text-lg font-normal leading-relaxed">
            Tốc độ truy cập internet cao và ổn định. Sở hữu hơn 365.000 km cáp quang và nhiều đường truyền cáp quang kết nối quốc tế trên biển và đất liền, đảm bảo tốt nhất dịch vụ cho Khách hàng. Áp dụng các công nghệ tiên tiến nhất nhằm mang lại trải nghiệm tối đa cho Khách hàng trong quá trình sử dụng dịch vụ (mesh wifi, xGSPON, Camera AI...)
          </p>
        </div>
      </div>
      <div className="max-w-7xl mx-auto mt-14 px-4">
        <div className="flex items-end justify-between mb-2 flex-wrap gap-2">
          <div>
            <h3
              className="text-2xl md:text-3xl font-extrabold uppercase"
              style={{ color: 'var(--color-primary-700)' }}
            >
              Danh sách gói combo Internet - Truyền hình
            </h3>
            <p className="mt-1 text-gray-700 text-base md:text-lg max-w-2xl">
              Các gói cước tích hợp nhiều dịch vụ trên 01 đường truyền internet, đáp ứng tối đa nhu cầu học tập, giải trí, giám sát bảo vệ cho cả gia đình...với chi phí hợp lý nhất.
            </p>
          </div>
          <a
            href="#"
            className="font-semibold hover:underline text-base md:text-lg md:ml-4"
            style={{ color: 'var(--color-primary-600)' }}
          >
            Xem tất cả
          </a>
        </div>
        <Swiper
          spaceBetween={24}
          slidesPerView={1}
          pagination={{ clickable: true }}
          modules={[Pagination]}
          breakpoints={{
            640: { slidesPerView: 2 },
            1024: { slidesPerView: 3 },
            1440: { slidesPerView: 4 },
          }}
        >
          {combos.map((combo, idx) => (
            <SwiperSlide key={combo.code + '-' + idx}>
              <div
                className="bg-white rounded-2xl shadow-md border overflow-hidden flex flex-col transition hover:shadow-xl"
                style={{ borderColor: 'var(--color-primary-100)' }}
              >
                <div
                  className="w-full aspect-[3/2] flex items-center justify-center"
                  style={{
                    background: `linear-gradient(90deg, var(--color-primary-400), var(--color-primary-600))`,
                  }}
                >
                  <img
                    src={combo.img}
                    alt={combo.title}
                    className="object-contain w-full h-full"
                  />
                </div>
                <div className="p-4 flex flex-col flex-1">
                  <div
                    className="text-lg font-extrabold mb-1 uppercase"
                    style={{ color: 'var(--color-primary-700)' }}
                  >
                    {combo.title}
                  </div>
                  <div className="text-gray-700 text-base flex-1">{combo.desc}</div>
                  <Link
                    href="/dat-hang"
                    className="mt-4 font-semibold rounded-xl py-2 w-full transition text-center"
                    style={{
                      background: 'var(--color-primary-600)',
                      color: '#fff',
                      display: 'block',
                    }}
                  >
                    Đăng ký
                  </Link>
                </div>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </section>
  );
}

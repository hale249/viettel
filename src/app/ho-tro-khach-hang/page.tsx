'use client';

import React from 'react';
import Link from 'next/link';
import { FiSearch } from "react-icons/fi";
import { HiOutlineQuestionMarkCircle } from "react-icons/hi";
import { BsCameraVideo } from "react-icons/bs";
import { FaUserFriends, FaComments } from "react-icons/fa";
import { MdStoreMallDirectory } from "react-icons/md";
import { BiMessageDetail } from "react-icons/bi";
import { IoDocumentTextOutline } from "react-icons/io5";
import { TbWorld } from "react-icons/tb";

export default function HoTroKhachHangPage() {
  return (
    <div className="relative min-h-screen bg-[#f8f9fa] pb-8 overflow-x-hidden">
      {/* Nền đỏ phía sau canvas, bo tròn góc phải trên + góc trái dưới nhẹ */}
      <div className="absolute top-0 left-0 w-full h-[320px] md:h-[340px] bg-[var(--color-primary-600)] 
        rounded-br-[300px] rounded-tl-[80px] z-0 transition-all duration-300"></div>
      
      {/* Main content canvas bo đều góc, nổi trên nền đỏ */}
      <div className="relative z-10 max-w-7xl mx-auto bg-white rounded-2xl shadow px-2 sm:px-6 md:px-12 pt-6 pb-14 mt-6 md:mt-10">
        {/* Breadcrumb */}
        <nav className="text-sm flex items-center gap-2 mb-4 px-1 pt-2">
          <Link href="/" className="hover:underline text-gray-700">Trang chủ</Link>
          <span className="text-gray-400">›</span>
          <span className="font-semibold text-[var(--color-primary-600)]">Hỗ trợ khách hàng</span>
        </nav>
        {/* Tiêu đề */}
        <h1 className="text-2xl md:text-3xl font-extrabold mb-6 text-black md:text-[var(--color-primary-700)]">Hỗ trợ online</h1>
        {/* Grid hỗ trợ online */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-5">
          <Link href="#" className="group relative rounded-xl overflow-hidden border border-[var(--color-primary-100)] bg-white shadow-sm hover:shadow-lg transition">
            <img src="/images/support1.png" alt="" className="w-full h-[150px] md:h-[170px] object-cover group-hover:scale-105 transition-transform duration-300" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
            <div className="absolute left-0 bottom-0 w-full p-4 flex items-center gap-2 z-10">
              <HiOutlineQuestionMarkCircle className="text-white text-xl" />
              <span className="font-semibold text-white text-base">Câu hỏi thường gặp</span>
            </div>
          </Link>
          <Link href="#" className="group relative rounded-xl overflow-hidden border border-[var(--color-primary-100)] bg-white shadow-sm hover:shadow-lg transition">
            <img src="/images/support2.png" alt="" className="w-full h-[150px] md:h-[170px] object-cover group-hover:scale-105 transition-transform duration-300" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
            <div className="absolute left-0 bottom-0 w-full p-4 flex items-center gap-2 z-10">
              <BsCameraVideo className="text-white text-xl" />
              <span className="font-semibold text-white text-base">Video CSKH</span>
            </div>
          </Link>
          <Link href="#" className="group relative rounded-xl overflow-hidden border border-[var(--color-primary-100)] bg-white shadow-sm hover:shadow-lg transition">
            <img src="/images/support3.png" alt="" className="w-full h-[150px] md:h-[170px] object-cover group-hover:scale-105 transition-transform duration-300" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
            <div className="absolute left-0 bottom-0 w-full p-4 flex items-center gap-2 z-10">
              <FaUserFriends className="text-white text-xl" />
              <span className="font-semibold text-white text-base">Cộng đồng Viettel giải đáp online</span>
            </div>
          </Link>
          <Link href="#" className="group relative rounded-xl overflow-hidden border border-[var(--color-primary-100)] bg-white shadow-sm hover:shadow-lg transition">
            <img src="/images/support4.png" alt="" className="w-full h-[150px] md:h-[170px] object-cover group-hover:scale-105 transition-transform duration-300" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
            <div className="absolute left-0 bottom-0 w-full p-4 flex items-center gap-2 z-10">
              <FaComments className="text-white text-xl" />
              <span className="font-semibold text-white text-base">Chat Online</span>
            </div>
          </Link>
          <Link href="#" className="group relative rounded-xl overflow-hidden border border-[var(--color-primary-100)] bg-white shadow-sm hover:shadow-lg transition">
            <img src="/images/support5.png" alt="" className="w-full h-[150px] md:h-[170px] object-cover group-hover:scale-105 transition-transform duration-300" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
            <div className="absolute left-0 bottom-0 w-full p-4 flex items-center gap-2 z-10">
              <MdStoreMallDirectory className="text-white text-xl" />
              <span className="font-semibold text-white text-base">Tìm kiếm cửa hàng</span>
            </div>
          </Link>
        </div>
        {/* Hỗ trợ dịch vụ */}
        <h2 className="text-xl md:text-2xl font-extrabold mb-5 mt-12 text-black md:text-[var(--color-primary-700)]">Hỗ trợ dịch vụ</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-5">
          <Link href="#" className="flex items-center gap-4 bg-white border border-[var(--color-primary-100)] rounded-xl px-5 py-6 shadow-sm hover:shadow-lg transition">
            <BiMessageDetail className="text-2xl text-[var(--color-primary-600)]" />
            <span className="font-semibold text-base text-gray-900">Góp ý sản phẩm dịch vụ</span>
          </Link>
          <Link href="#" className="flex items-center gap-4 bg-white border border-[var(--color-primary-100)] rounded-xl px-5 py-6 shadow-sm hover:shadow-lg transition">
            <FiSearch className="text-2xl text-[var(--color-primary-600)]" />
            <span className="font-semibold text-base text-gray-900">Tra cứu bảo hành</span>
          </Link>
          <Link href="#" className="flex items-center gap-4 bg-white border border-[var(--color-primary-100)] rounded-xl px-5 py-6 shadow-sm hover:shadow-lg transition">
            <IoDocumentTextOutline className="text-2xl text-[var(--color-primary-600)]" />
            <span className="font-semibold text-base text-gray-900">Điều khoản sử dụng và chính sách bảo mật</span>
          </Link>
          <Link href="#" className="flex items-center gap-4 bg-white border border-[var(--color-primary-100)] rounded-xl px-5 py-6 shadow-sm hover:shadow-lg transition">
            <TbWorld className="text-2xl text-[var(--color-primary-600)]" />
            <span className="font-semibold text-base text-gray-900">Tra cứu roaming</span>
          </Link>
        </div>
      </div>
    </div>
  );
}

'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { FiChevronDown } from 'react-icons/fi';
import { FaStore, FaMobileAlt, FaBuilding, FaLaptop, FaTv, FaRegQuestionCircle } from 'react-icons/fa';

const faqTabs = [
  {
    key: 'myviettel',
    label: 'My Viettel',
    icon: <FaRegQuestionCircle className="text-3xl text-[var(--color-primary-600)] mb-2" />,
    questions: [
      {
        q: 'Làm thế nào để kiểm tra các gói Mobile Internet dành cho thuê bao của tôi?',
        a: (
          <>
            <div>
              <b>Cách 1:</b> Đăng nhập tài khoản, vào mục GÓI CƯỚC DATA để xem thông tin gói hiện tại và lưu lượng còn lại.<br />
              <b>Cách 2:</b> Bấm *098# gọi điện thoại để nhận danh sách gói cước.<br />
              <b>Cách 3:</b> Truy cập <a className="underline text-[var(--color-primary-600)]" href="https://vietteltelecom.vn">vietteltelecom.vn</a> đăng nhập tài khoản.<br />
              <b>Cách 4:</b> Liên hệ tổng đài 18008098 để được hỗ trợ.<br />
            </div>
          </>
        ),
      },
      {
        q: 'Cách đăng ký gói cước mới trên My Viettel?',
        a: <>Truy cập My Viettel, vào tab Gói cước &gt; Đăng ký, chọn gói phù hợp và xác nhận.</>,
      },
      // ...thêm 8 câu hỏi khác
    ],
  },
  {
    key: 'shopviettel',
    label: 'Shop Viettel',
    icon: <FaStore className="text-3xl text-[var(--color-primary-600)] mb-2" />,
    questions: [
      { q: 'Shop Viettel là gì?', a: <>Shop Viettel là hệ thống cửa hàng chính thức của Viettel trên toàn quốc.</> },
      // ...thêm 9 câu hỏi khác
    ],
  },
  {
    key: 'ungdungso',
    label: 'Ứng dụng số',
    icon: <FaLaptop className="text-3xl text-[var(--color-primary-600)] mb-2" />,
    questions: [
      { q: 'Ứng dụng số của Viettel gồm những gì?', a: <>Các ứng dụng như My Viettel, TV360, Viettel Money...</> },
      // ...thêm 9 câu hỏi khác
    ],
  },
  {
    key: 'internet',
    label: 'Internet - truyền hình',
    icon: <FaTv className="text-3xl text-[var(--color-primary-600)] mb-2" />,
    questions: [
      { q: 'Cách đăng ký internet mới?', a: <>Liên hệ tổng đài hoặc đăng ký online tại website.</> },
      // ...thêm 9 câu hỏi khác
    ],
  },
  {
    key: 'didong',
    label: 'Di động',
    icon: <FaMobileAlt className="text-3xl text-[var(--color-primary-600)] mb-2" />,
    questions: [
      { q: 'Thủ tục đăng ký sim mới?', a: <>Đến cửa hàng Viettel với CMND/CCCD gốc.</> },
      // ...thêm 9 câu hỏi khác
    ],
  },
  {
    key: 'doanhnghiep',
    label: 'Dịch vụ doanh nghiệp',
    icon: <FaBuilding className="text-3xl text-[var(--color-primary-600)] mb-2" />,
    questions: [
      { q: 'Các gói dịch vụ cho doanh nghiệp?', a: <>Internet cáp quang, truyền hình, tổng đài ảo, Cloud,...</> },
      // ...thêm 9 câu hỏi khác
    ],
  },
];

export default function FAQPage() {
  const [activeTab, setActiveTab] = useState(faqTabs[0].key);
  const [openIdx, setOpenIdx] = useState<number | null>(null);

  const currentTab = faqTabs.find((tab) => tab.key === activeTab);

  return (
    <div className="min-h-screen bg-white pb-10">
      {/* Slider/banner */}
      <div className="relative w-full bg-[#fff] overflow-hidden">
        <img
          src="/images/faq.jpg"
          alt="Banner FAQ"
          className="w-full object-cover max-h-[320px] min-h-[220px]"
          style={{ objectPosition: 'center top' }}
        />
      </div>

      {/* Breadcrumb */}
      <div className="max-w-7xl mx-auto px-4 mt-2 text-sm flex items-center flex-wrap gap-1">
        <Link href="/" className="text-gray-600 hover:underline">Trang chủ</Link>
        <span className="text-gray-400">/</span>
        <span className="text-gray-600">Hỗ trợ khách hàng</span>
        <span className="text-gray-400">/</span>
        <span className="text-[var(--color-primary-600)] font-semibold">Câu hỏi thường gặp</span>
      </div>

      {/* Title */}
      <div className="max-w-7xl mx-auto px-4 mt-8 mb-3">
        <h1 className="text-2xl md:text-3xl font-extrabold text-center uppercase text-black md:text-[var(--color-primary-700)] mb-2">
          CÂU HỎI THƯỜNG GẶP
        </h1>
      </div>

      {/* Tabs */}
      <div className="max-w-7xl mx-auto px-2 mt-4 mb-8 flex flex-wrap justify-center gap-2">
        {faqTabs.map((tab) => (
          <button
            key={tab.key}
            onClick={() => { setActiveTab(tab.key); setOpenIdx(null); }}
            className={`flex flex-col items-center px-5 py-3 rounded-2xl min-w-[110px] max-w-[140px] shadow-sm border border-[var(--color-primary-100)] bg-white transition
              ${activeTab === tab.key ? "border-[var(--color-primary-600)] bg-[var(--color-primary-50)]" : ""}
            `}
          >
            {tab.icon}
            <span className={`text-sm font-semibold mt-1 ${activeTab === tab.key ? "text-[var(--color-primary-700)]" : "text-gray-700"}`}>
              {tab.label}
            </span>
          </button>
        ))}
      </div>

      {/* Accordion */}
      <div className="max-w-3xl mx-auto px-2">
        <div className="bg-white rounded-xl shadow p-3 md:p-5">
          {(currentTab?.questions ?? []).map((item, idx) => (
            <div
              key={idx}
              className={`border-b border-[var(--color-primary-100)] last:border-b-0`}
            >
              <button
                className="w-full flex items-center justify-between py-3 text-base font-semibold text-left group"
                onClick={() => setOpenIdx(openIdx === idx ? null : idx)}
              >
                <span className="text-[var(--color-primary-700)] pr-4">{idx + 1}. {item.q}</span>
                <FiChevronDown className={`ml-auto transition-transform ${openIdx === idx ? 'rotate-180' : ''} text-xl text-[var(--color-primary-400)]`} />
              </button>
              <div
                className={`overflow-hidden transition-all duration-300 ease-in-out ${openIdx === idx ? 'max-h-[300px] opacity-100 py-2' : 'max-h-0 opacity-0 py-0'}`}
              >
                <div className="text-gray-800 pl-7 pr-2 text-base leading-relaxed">
                  {item.a}
                </div>
              </div>
            </div>
          ))}
          {(currentTab?.questions?.length ?? 0) === 0 && (
            <div className="text-gray-600 text-center py-6">Không có câu hỏi nào.</div>
          )}
        </div>
      </div>
    </div>
  );
}

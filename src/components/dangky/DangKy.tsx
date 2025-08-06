'use client';

import React, { useState } from "react";

export default function DangKy({
  onNext,
  onBack,
}: {
  onNext?: () => void;
  onBack?: () => void;
}) {

  const step = 1;
  const [form, setForm] = useState({
    name: "",
    phone: "",
    regType: "new",
    location: "private",
    refCode: "",
    city: "",
    ward: "",
    hamlet: "",
    address: ""
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  return (
    <div className="w-full min-h-screen bg-[#fafafa] py-10">
      <div className="max-w-2xl mx-auto px-4 mb-2">
        <button
          onClick={onBack}
          className="flex items-center text-sm text-blue-600 hover:underline font-medium"
        >
          ← Quay lại
        </button>
      </div>
      {/* Stepper */}
      <div className="max-w-2xl mx-auto mb-6 px-2">
        <div className="flex items-center justify-between">
          <div className="flex flex-col items-center w-1/3">
            <div className={`w-7 h-7 rounded-full flex items-center justify-center font-bold text-white ${step >= 1 ? 'bg-[var(--color-primary-600)]' : 'bg-gray-300'}`}>1</div>
            <span className="mt-1 text-sm font-medium" style={{ color: step >= 1 ? 'var(--color-primary-600)' : '#999' }}>Đăng ký</span>
          </div>
          <div className="w-1/3 flex justify-center">
            <div className={`h-1 w-4/5 rounded bg-[var(--color-primary-600)]`} />
          </div>
          <div className="flex flex-col items-center w-1/3">
            <div className={`w-7 h-7 rounded-full flex items-center justify-center font-bold ${step >= 2 ? 'bg-[var(--color-primary-600)] text-white' : 'bg-gray-300 text-gray-600'}`}>2</div>
            <span className="mt-1 text-sm font-medium" style={{ color: step >= 2 ? 'var(--color-primary-600)' : '#999' }}>Xác nhận</span>
          </div>
          <div className="w-1/3 flex justify-center">
            <div className={`h-1 w-4/5 rounded ${step >= 3 ? 'bg-[var(--color-primary-600)]' : 'bg-gray-300'}`} />
          </div>
          <div className="flex flex-col items-center w-1/3">
            <div className={`w-7 h-7 rounded-full flex items-center justify-center font-bold ${step >= 3 ? 'bg-[var(--color-primary-600)] text-white' : 'bg-gray-300 text-gray-600'}`}>3</div>
            <span className="mt-1 text-sm font-medium" style={{ color: step >= 3 ? 'var(--color-primary-600)' : '#999' }}>Upload</span>
          </div>
        </div>
      </div>

      {/* Title */}
      <div className="max-w-2xl mx-auto mb-8 px-2">
        <h2 className="text-2xl md:text-3xl font-extrabold text-center text-gray-900 tracking-tight uppercase">Thông tin đăng ký</h2>
      </div>

      {/* Form */}
      <form className="max-w-2xl mx-auto bg-white rounded-2xl shadow px-6 py-8">
        {/* Thông tin cá nhân */}
        <div className="mb-6">
          <div className="text-lg font-semibold mb-3">Thông tin cá nhân</div>
          <div className="flex flex-col md:flex-row gap-4">
            <div className="flex-1">
              <input
                type="text"
                name="name"
                placeholder="Họ và tên"
                value={form.name}
                onChange={handleChange}
                className="w-full px-4 py-2 border rounded-lg outline-none text-base"
                required
              />
              <div className="text-[13px] text-[var(--color-primary-600)] mt-1 font-medium">Vui lòng nhập họ tên</div>
            </div>
            <div className="flex-1">
              <input
                type="text"
                name="phone"
                placeholder="Số điện thoại"
                value={form.phone}
                onChange={handleChange}
                className="w-full px-4 py-2 border rounded-lg outline-none text-base"
                required
              />
            </div>
          </div>
        </div>

        {/* Đăng ký dịch vụ */}
        <div className="mb-6">
          <div className="text-lg font-semibold mb-2">Đăng ký dịch vụ</div>
          <div className="flex items-center gap-6 flex-wrap">
            <label className="flex items-center cursor-pointer">
              <input
                type="radio"
                name="regType"
                value="new"
                checked={form.regType === "new"}
                onChange={handleChange}
                className="accent-[var(--color-primary-600)]"
              />
              <span className="ml-2 font-semibold text-[var(--color-primary-600)]">Đăng ký mới</span>
            </label>
            <label className="flex items-center cursor-pointer">
              <input
                type="radio"
                name="regType"
                value="add"
                checked={form.regType === "add"}
                onChange={handleChange}
                className="accent-[var(--color-primary-600)]"
              />
              <span className="ml-2 font-semibold">Đăng ký thêm</span>
            </label>
          </div>
        </div>

        {/* Địa chỉ lắp đặt */}
        <div className="mb-6">
          <div className="text-lg font-semibold mb-2">Địa chỉ lắp đặt</div>
          <div className="flex items-center gap-6 flex-wrap">
            <label className="flex items-center cursor-pointer">
              <input
                type="radio"
                name="location"
                value="private"
                checked={form.location === "private"}
                onChange={handleChange}
                className="accent-[var(--color-primary-600)]"
              />
              <span className="ml-2 font-semibold text-[var(--color-primary-600)]">Nhà riêng</span>
            </label>
            <label className="flex items-center cursor-pointer">
              <input
                type="radio"
                name="location"
                value="apartment"
                checked={form.location === "apartment"}
                onChange={handleChange}
                className="accent-[var(--color-primary-600)]"
              />
              <span className="ml-2 font-semibold">Khu đô thị/ Chung cư</span>
            </label>
          </div>
        </div>

        {/* Mã giới thiệu */}
        <div className="mb-6">
          <div className="text-lg font-semibold mb-2">Mã giới thiệu</div>
          <input
            type="text"
            name="refCode"
            placeholder="Nhập mã giới thiệu"
            value={form.refCode}
            onChange={handleChange}
            className="w-full px-4 py-2 border rounded-lg outline-none text-base"
          />
          <div className="text-[13px] text-gray-600 mt-1">
            Nhập mã giới thiệu của chương trình Lan tỏa dịch vụ Viettel và nhận nhiều ưu đãi lên đến 150.000đ
          </div>
        </div>

        {/* Địa chỉ */}
        <div className="mb-6">
          <div className="text-lg font-semibold mb-2">
            Nhập địa chỉ <span className="text-[var(--color-primary-600)] underline cursor-pointer">Địa giới hành chính cũ</span>
            <span className="ml-2 text-[var(--color-primary-600)] font-semibold flex items-center gap-1">
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2.2} stroke="currentColor" className="w-4 h-4 inline-block text-[var(--color-primary-600)] mr-1"><path strokeLinecap="round" strokeLinejoin="round" d="M16.5 8.25v.75a3.75 3.75 0 01-7.5 0v-.75m10.5 1.5v3.75A2.25 2.25 0 0117.25 16.5h-10.5A2.25 2.25 0 014.5 13.5v-3.75m16.5-1.5a2.25 2.25 0 01-2.25-2.25V7.5A2.25 2.25 0 0016.5 5.25h-9A2.25 2.25 0 005.25 7.5v.75A2.25 2.25 0 013 10.5" /></svg>
              Nhập địa chỉ
            </span>
          </div>
          <div className="flex flex-col md:flex-row gap-4 mb-3">
            <select
              name="city"
              value={form.city}
              onChange={handleChange}
              className="flex-1 px-3 py-2 border rounded-lg text-base"
              required
            >
              <option value="">Chọn Tỉnh/ Thành phố*</option>
              <option value="HN">Hà Nội</option>
              <option value="HCM">TP.Hồ Chí Minh</option>
            </select>
            <select
              name="ward"
              value={form.ward}
              onChange={handleChange}
              className="flex-1 px-3 py-2 border rounded-lg text-base"
              required
            >
              <option value="">Chọn Xã/ Phường*</option>
              <option value="baDinh">Ba Đình</option>
              <option value="cauGiay">Cầu Giấy</option>
            </select>
          </div>
          <div className="flex flex-col md:flex-row gap-4 mb-3">
            <select
              name="hamlet"
              value={form.hamlet}
              onChange={handleChange}
              className="flex-1 px-3 py-2 border rounded-lg text-base"
            >
              <option value="">Chọn Tổ/ Thôn</option>
              <option value="to1">Tổ 1</option>
              <option value="to2">Tổ 2</option>
            </select>
            <input
              type="text"
              name="address"
              placeholder="Địa chỉ chi tiết..."
              value={form.address}
              onChange={handleChange}
              className="flex-1 px-4 py-2 border rounded-lg outline-none text-base"
            />
          </div>
        </div>

        {/* Actions */}
        <div className="flex items-center justify-between mt-10">
          <button
            type="button"
            className="px-7 py-2 border border-gray-400 text-gray-800 rounded-lg font-semibold bg-white hover:bg-gray-100 transition"
          >
            Quay lại
          </button>
          <button
            type="button"
            className="px-7 py-2 rounded-lg font-semibold text-white bg-[var(--color-primary-600)]"
            onClick={onNext}
          >
            Tiếp tục
          </button>
        </div>
      </form>
    </div>
  );
}

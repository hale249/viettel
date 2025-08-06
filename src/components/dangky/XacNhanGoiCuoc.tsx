'use client';

import React, { useState } from "react";
import { FaGift } from "react-icons/fa";
import { FaMoneyBillWave, FaTachometerAlt } from "react-icons/fa";

// Mock data gói cước (có thể truyền qua props nếu muốn động)
const packageInfo = {
  name: "MESHV2_T",
  price: "245.000đ",
  speed: "1000Mbps",
};

const paymentOptions = [
  { id: 1, label: "Đóng 3 tháng", value: "3", fee: undefined },
  { id: 2, label: "Đóng 6 tháng", value: "6", fee: undefined },
  { id: 3, label: "Đóng 12 tháng", value: "12", fee: undefined },
];

export default function XacNhanGoiCuoc({ onBack }: { onBack?: () => void }) {
  const [selectedPayment, setSelectedPayment] = useState("3");
  const [contractType, setContractType] = useState("home");
  const [refCode, setRefCode] = useState("");

  return (
    <div className="w-full min-h-screen bg-[#f6f6f6] flex items-center justify-center py-10">
      <div className="bg-white rounded-2xl shadow-md px-6 py-8 max-w-2xl w-full">
        <h2 className="text-2xl md:text-3xl font-extrabold text-center mb-10 uppercase">
          Thông tin đăng ký
        </h2>

        {/* Thông tin gói cước */}
        <div className="flex flex-col md:flex-row bg-[#fafbfc] rounded-xl border mb-8">
          <div className="flex-1 flex flex-col items-center justify-center py-6 border-b md:border-b-0 md:border-r">
            <span className="text-[var(--color-primary-600)] text-lg font-semibold mb-1">Tên gói</span>
            <div className="flex items-center gap-2 text-2xl font-bold text-gray-900">
              <FaGift className="text-[var(--color-primary-600)]" /> {packageInfo.name}
            </div>
          </div>
          <div className="flex-1 flex flex-col items-center justify-center py-6 border-b md:border-b-0 md:border-r">
            <span className="text-[var(--color-primary-600)] text-lg font-semibold mb-1">Giá gói</span>
            <div className="flex items-center gap-2 text-2xl font-bold text-gray-900">
              <FaMoneyBillWave className="text-[var(--color-primary-600)]" /> {packageInfo.price}
            </div>
          </div>
          <div className="flex-1 flex flex-col items-center justify-center py-6">
            <span className="text-[var(--color-primary-600)] text-lg font-semibold mb-1">Tốc độ</span>
            <div className="flex items-center gap-2 text-2xl font-bold text-gray-900">
              <FaTachometerAlt className="text-[var(--color-primary-600)]" /> {packageInfo.speed}
            </div>
          </div>
        </div>

        {/* Chương trình đóng cước */}
        <div className="mb-6">
          <div className="font-bold mb-2">
            Chương trình đóng cước <span className="text-[var(--color-primary-600)]">*</span>
          </div>
          <div className="flex flex-col gap-3">
            {paymentOptions.map(opt => (
              <label
                key={opt.value}
                className={`flex items-center rounded-xl px-4 py-3 border cursor-pointer transition
                  ${selectedPayment === opt.value
                    ? 'bg-[var(--color-primary-50)] border-[var(--color-primary-600)]'
                    : 'bg-[#f6f6f6] border-gray-200 hover:border-[var(--color-primary-400)]'}
                `}
              >
                <input
                  type="radio"
                  name="payment"
                  value={opt.value}
                  checked={selectedPayment === opt.value}
                  onChange={() => setSelectedPayment(opt.value)}
                  className="accent-[var(--color-primary-600)] mr-3"
                />
                <span className="flex-1 font-semibold">{opt.label}</span>
                <FaGift className="text-[var(--color-primary-600)] text-lg mr-2" />
                <span className="text-gray-600 text-sm">Phí lắp đặt: {opt.fee ? opt.fee + "đ" : "undefined"} </span>
                <span className="ml-3 text-[var(--color-primary-600)] font-bold">đ</span>
              </label>
            ))}
          </div>
        </div>

        {/* Hình thức ký hợp đồng */}
        <div className="mb-6">
          <div className="font-bold mb-2">Hình thức ký hợp đồng</div>
          <div className="flex gap-6 flex-wrap">
            <label className="flex items-center cursor-pointer">
              <input
                type="radio"
                name="contractType"
                value="online"
                checked={contractType === "online"}
                onChange={() => setContractType("online")}
                className="accent-[var(--color-primary-600)]"
              />
              <span className="ml-2 font-semibold">Ký hợp đồng online</span>
            </label>
            <label className="flex items-center cursor-pointer">
              <input
                type="radio"
                name="contractType"
                value="home"
                checked={contractType === "home"}
                onChange={() => setContractType("home")}
                className="accent-[var(--color-primary-600)]"
              />
              <span className="ml-2 font-semibold text-[var(--color-primary-600)]">Ký hợp đồng tại nhà</span>
            </label>
          </div>
        </div>

        {/* Mã giới thiệu */}
        <div className="mb-6">
          <div className="font-bold mb-2">Mã giới thiệu</div>
          <input
            type="text"
            name="refCode"
            placeholder="Nhập mã giới thiệu"
            value={refCode}
            onChange={e => setRefCode(e.target.value)}
            className="w-full px-4 py-2 border rounded-lg outline-none text-base"
          />
          <div className="text-[13px] text-gray-600 mt-1">
            Nhập mã giới thiệu của chương trình Lan tỏa dịch vụ Viettel và nhận nhiều ưu đãi lên đến 150.000đ
          </div>
        </div>

        {/* Action */}
        <div className="flex justify-between mt-10">
          {onBack && (
            <button
              type="button"
              className="px-7 py-2 border rounded-lg font-semibold text-[var(--color-primary-600)] border-[var(--color-primary-600)] bg-white"
              onClick={onBack}
            >
              Quay lại
            </button>
          )}
          <button className="px-10 py-2 rounded-lg font-semibold text-white bg-[var(--color-primary-600)] hover:bg-[var(--color-primary-hover)] transition">
            Tiếp tục
          </button>
        </div>
      </div>
    </div>
  );
}

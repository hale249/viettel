"use client";

import React from "react";
import ServicesInter from "@/components/didong/ServicesInter";
import BreadCrumb from "@/components/common/Breadcrumb";

const breadcrumbItems = [
  { name: "Trang chủ", href: "/" },
  { name: "Di động", href: "/didong" },
  { name: "Dịch vụ quốc tế", href: "/didong/dich-vu-quoc-te" },
];

const ServicesInterPage = () => {
  return (
    <main className="bg-white">
      <div className="max-w-7xl mx-auto px-3 pt-8 sm:px-4 lg:px-8">
        <BreadCrumb items={breadcrumbItems} />
        <h1 className="text-xl sm:text-2xl lg:text-3xl font-bold mb-4 sm:mb-6 text-gray-900">
          Dịch vụ quốc tế
        </h1>
      </div>
      <ServicesInter />
    </main>
  );
};

export default ServicesInterPage;
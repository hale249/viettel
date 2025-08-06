"use client"
import React from 'react';
import { Phone, Award, Shield, MapPin } from 'lucide-react';
import Link from "next/link";

interface FeatureProps {
  icon: React.ReactNode;
  title: string;
  description: string;
}

const Feature: React.FC<FeatureProps> = ({ icon, title, description }) => (
  <div className="flex flex-col items-center text-center p-4 sm:p-6">
    <div className="w-12 h-12 sm:w-16 sm:h-16 bg-primary-100 rounded-full flex items-center justify-center mb-3 sm:mb-4">
      <div className="text-primary-600 text-xl sm:text-2xl">
        {icon}
      </div>
    </div>
    <h3 className="font-semibold text-gray-800 mb-2 text-xs sm:text-sm leading-tight">
      {title}
    </h3>
    <p className="text-gray-600 text-xs leading-relaxed">
      {description}
    </p>
  </div>
);

const ViettelCAComponent: React.FC = () => {
  const features = [
    {
      icon: <div className="w-6 h-6 sm:w-8 sm:h-8 border-4 border-primary-600 rounded-full relative">
        <div className="absolute top-0.5 left-0.5 w-1.5 h-1.5 sm:w-2 sm:h-2 bg-primary-600 rounded-full"></div>
        <div className="absolute top-1.5 left-3 w-2 h-0.5 sm:w-3 sm:h-1 bg-primary-600 rounded"></div>
        <div className="absolute top-3 left-0.5 w-3 h-0.5 sm:w-4 sm:h-1 bg-primary-600 rounded"></div>
      </div>,
      title: "Thương hiệu uy tín, sự lựa chọn hàng đầu của các doanh nghiệp, tổ chức.",
      description: ""
    },
    {
      icon: <Award className="w-6 h-6 sm:w-8 sm:h-8" />,
      title: "Tự hào là nhà cung cấp dịch vụ Chứng thư Chữ ký số hàng đầu Việt Nam.",
      description: ""
    },
    {
      icon: <Shield className="w-6 h-6 sm:w-8 sm:h-8" />,
      title: "Hệ sinh thái các sản phẩm dịch vụ đa dạng đáp ứng mọi nhu cầu của Doanh nghiệp.",
      description: ""
    },
    {
      icon: <MapPin className="w-6 h-6 sm:w-8 sm:h-8" />,
      title: "Hỗ trợ tại 63 Tỉnh/TP.",
      description: ""
    }
  ];

  return (
    <div className="bg-white min-h-screen">
      {/* Header Section */}
      <div className="bg-gradient-to-r from-primary-50 to-white px-3 sm:px-6 py-6 sm:py-8">
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-col lg:flex-row items-center gap-6 sm:gap-8">
            {/* Left side - Image */}
            <div className="flex-shrink-0">
              <div className="w-64 h-64 sm:w-80 sm:h-80 rounded-2xl overflow-hidden">
                <img 
                  src="/images/icon-ca-sign.png" 
                  alt="Viettel CA Digital Signature" 
                  className="w-full h-full object-contain"
                />
              </div>
            </div>

            {/* Right side - Content */}
            <div className="flex-1 text-center lg:text-left">
              <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-primary-600 mb-4 sm:mb-6">
                CHỮ KÝ SỐ VIETTEL CA LÀ GÌ?
              </h1>
              <p className="text-gray-700 mb-6 sm:mb-8 leading-relaxed text-sm sm:text-base">
                Viettel CA - Chữ ký số Viettel (hay còn gọi là Chứng thư số Viettel) là 
                dịch vụ giải pháp hiện đại an toàn và bảo mật, toàn bộ thông tin dữ 
                liệu được xử lý mã hóa và đảm bảo tính đầy đủ của doanh nghiệp. Chữ 
                ký số dùng để ký số hóa điện tử thay cho chữ ký tay thông thường trên 
                các loại văn bản hoặc tài liệu số thông qua mạng Internet.
              </p>
              <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center lg:justify-start">
                <div className="flex items-center justify-center gap-2 text-primary-600 border-2 border-primary-600 px-4 sm:px-6 py-2.5 sm:py-3 rounded-lg text-sm sm:text-base">
                  <Phone className="w-4 h-4 sm:w-5 sm:h-5" />
                  <span className="font-semibold">Liên hệ</span>
                  <span className="font-bold">18008168</span>
                </div>
                <Link
  href="/dat-hang"
  className="bg-primary-600 text-white px-6 sm:px-8 py-2.5 sm:py-3 rounded-lg font-semibold hover:bg-primary-700 transition-colors text-sm sm:text-base flex items-center justify-center"
>
  Đăng ký ngay
</Link>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Features Section */}
      <div className="py-12 sm:py-16 bg-gray-50">
        <div className="max-w-6xl mx-auto px-3 sm:px-6">
          <h2 className="text-2xl sm:text-3xl font-bold text-center text-gray-800 mb-8 sm:mb-12">
            TẠI SAO PHẢI LỰA CHỌN VIETTEL CA?
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
            {features.map((feature, index) => (
              <Feature
                key={index}
                icon={feature.icon}
                title={feature.title}
                description={feature.description}
              />
            ))}
          </div>
        </div>
      </div>

      {/* Product Features Section */}
      <div className="py-12 sm:py-16">
        <div className="max-w-7xl mx-auto px-3 sm:px-6">
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-center text-gray-800 mb-12 sm:mb-16">
            TÍNH NĂNG SẢN PHẨM
          </h2>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-0 rounded-2xl overflow-hidden shadow-lg">
            {/* Feature 1 */}
            <div className="bg-primary-200 p-6 sm:p-8 lg:p-12 flex items-center">
              <div className="flex flex-col sm:flex-row items-center sm:items-start gap-4 sm:gap-8">
                <div className="w-16 h-16 sm:w-20 sm:h-20 bg-white rounded-2xl flex items-center justify-center flex-shrink-0">
                  <div className="text-primary-600 text-2xl sm:text-3xl">
                    <svg viewBox="0 0 24 24" className="w-6 h-6 sm:w-8 sm:h-8" fill="currentColor">
                      <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1 17.93c-3.94-.49-7-3.85-7-7.93 0-.62.08-1.21.21-1.79L9 15v1c0 1.1.9 2 2 2v1.93zm6.9-2.54c-.26-.81-1-1.39-1.9-1.39h-1v-3c0-.55-.45-1-1-1H8v-2h2c.55 0 1-.45 1-1V7h2c1.1 0 2-.9 2-2v-.41c2.93 1.19 5 4.06 5 7.41 0 2.08-.8 3.97-2.1 5.39z"/>
                    </svg>
                  </div>
                </div>
                <div className="text-gray-800 text-center sm:text-left">
                  <h3 className="text-lg sm:text-xl font-bold mb-2">
                    Công nghệ duy nhất có tính pháp lý, được pháp luật công nhận
                  </h3>
                  <p className="text-xs sm:text-sm text-gray-600">
                    Luật Giao dịch điện tử 2005 51/2005/QH11 và Nghị định 130/2018/NĐ-CP
                  </p>
                </div>
              </div>
            </div>

            {/* Feature 2 */}
            <div className="bg-primary-600 p-6 sm:p-8 lg:p-12 flex items-center">
              <div className="flex flex-col sm:flex-row items-center sm:items-start gap-4 sm:gap-8">
                <div className="w-16 h-16 sm:w-20 sm:h-20 bg-white rounded-2xl flex items-center justify-center flex-shrink-0">
                  <div className="text-primary-600 text-2xl sm:text-3xl">
                    <svg viewBox="0 0 24 24" className="w-6 h-6 sm:w-8 sm:h-8" fill="currentColor">
                      <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 3c1.66 0 3 1.34 3 3s-1.34 3-3 3-3-1.34-3-3 1.34-3 3-3zm0 14.2c-2.5 0-4.71-1.28-6-3.22.03-1.99 4-3.08 6-3.08 1.99 0 5.97 1.09 6 3.08-1.29 1.94-3.5 3.22-6 3.22z"/>
                    </svg>
                  </div>
                </div>
                <div className="text-white text-center sm:text-left">
                  <h3 className="text-lg sm:text-xl font-bold mb-2">
                    Đạt tiêu chuẩn quốc tế về bảo mật
                  </h3>
                  <p className="text-xs sm:text-sm text-primary-100">
                    Áp dụng các công nghệ mới nhất. Được phát triển bởi đội ngũ kỹ sư CNTT giỏi nhất. Hệ thống có nhiều lớp bảo mật cao cấp.
                  </p>
                </div>
              </div>
            </div>

            {/* Feature 3 */}
            <div className="bg-primary-800 p-6 sm:p-8 lg:p-12 flex items-center">
              <div className="flex flex-col sm:flex-row items-center sm:items-start gap-4 sm:gap-8">
                <div className="w-16 h-16 sm:w-20 sm:h-20 bg-white rounded-2xl flex items-center justify-center flex-shrink-0">
                  <div className="text-primary-600 text-2xl sm:text-3xl">
                    <svg viewBox="0 0 24 24" className="w-6 h-6 sm:w-8 sm:h-8" fill="currentColor">
                      <path d="M18 8h-1V6c0-2.76-2.24-5-5-5S7 3.24 7 6v2H6c-1.1 0-2 .9-2 2v10c0 1.1.9 2 2 2h12c1.1 0 2-.9 2-2V10c0-1.1-.9-2-2-2zM9 6c0-1.66 1.34-3 3-3s3 1.34 3 3v2H9V6zm9 14H6V10h12v10zm-6-3c1.1 0 2-.9 2-2s-.9-2-2-2-2 .9-2 2 .9 2 2 2z"/>
                    </svg>
                  </div>
                </div>
                <div className="text-white text-center sm:text-left">
                  <h3 className="text-lg sm:text-xl font-bold mb-2">
                    Hỗ trợ nhiều giao dịch điện tử
                  </h3>
                  <p className="text-xs sm:text-sm text-primary-100">
                    Tích hợp với nhiều dịch vụ, giao dịch điện tử. Kế thật thuế điện tử, Hải quan điện tử, Hóa đơn điện tử, BHXH điện tử...
                  </p>
                </div>
              </div>
            </div>

            {/* Feature 4 */}
            <div className="bg-primary-900 p-6 sm:p-8 lg:p-12 flex items-center">
              <div className="flex flex-col sm:flex-row items-center sm:items-start gap-4 sm:gap-8">
                <div className="w-16 h-16 sm:w-20 sm:h-20 bg-white rounded-2xl flex items-center justify-center flex-shrink-0">
                  <div className="text-primary-600 text-2xl sm:text-3xl">
                    <svg viewBox="0 0 24 24" className="w-6 h-6 sm:w-8 sm:h-8" fill="currentColor">
                      <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
                    </svg>
                  </div>
                </div>
                <div className="text-white text-center sm:text-left">
                  <h3 className="text-lg sm:text-xl font-bold mb-2">
                    Giao dịch điện tử được đảm bảo an toàn tuyệt đối, thực hiện nhanh chóng.
                  </h3>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Advantages Section */}
      <div className="py-12 sm:py-16 bg-gray-50">
        <div className="max-w-6xl mx-auto px-3 sm:px-6">
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-center text-gray-800 mb-12 sm:mb-16">
            ƯU ĐIỂM VƯỢT TRỘI
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
            {/* Advantage 1 */}
            <div className="bg-gray-200 p-6 sm:p-8 rounded-2xl text-center hover:shadow-lg transition-shadow duration-300">
              <div className="w-12 h-12 sm:w-16 sm:h-16 bg-white rounded-full flex items-center justify-center mx-auto mb-4 sm:mb-6">
                <div className="w-8 h-8 sm:w-12 sm:h-12 border-2 border-primary-500 rounded-full flex items-center justify-center">
                  <svg viewBox="0 0 24 24" className="w-4 h-4 sm:w-6 sm:h-6 text-primary-500" fill="currentColor">
                    <path d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"/>
                  </svg>
                </div>
              </div>
              <h3 className="font-bold text-gray-800 mb-4 text-xs sm:text-sm leading-tight">
                Bền cạnh ký số bằng USB Token truyền thống, Viettel- CA có thể ký trên mọi thiết bị di động, chỉ cần có sóng Viettel.
              </h3>
            </div>

            {/* Advantage 2 */}
            <div className="bg-gray-200 p-6 sm:p-8 rounded-2xl text-center hover:shadow-lg transition-shadow duration-300">
              <div className="w-12 h-12 sm:w-16 sm:h-16 bg-white rounded-full flex items-center justify-center mx-auto mb-4 sm:mb-6">
                <div className="w-8 h-8 sm:w-12 sm:h-12 border-2 border-primary-500 rounded-full flex items-center justify-center">
                  <svg viewBox="0 0 24 24" className="w-4 h-4 sm:w-6 sm:h-6 text-primary-500" fill="currentColor">
                    <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm3.5 6L12 10.5 8.5 8 12 5.5 15.5 8zM12 17.5L8.5 15 12 12.5 15.5 15 12 17.5z"/>
                  </svg>
                </div>
              </div>
              <h3 className="font-bold text-gray-800 mb-4 text-xs sm:text-sm leading-tight">
                Mạng lưới kênh bán rộng khắp, đội ngũ hỗ trợ đông đảo, tổng đài CSKH 24/7.
              </h3>
            </div>

            {/* Advantage 3 */}
            <div className="bg-gray-200 p-6 sm:p-8 rounded-2xl text-center hover:shadow-lg transition-shadow duration-300">
              <div className="w-12 h-12 sm:w-16 sm:h-16 bg-white rounded-full flex items-center justify-center mx-auto mb-4 sm:mb-6">
                <div className="w-8 h-8 sm:w-12 sm:h-12 border-2 border-primary-500 rounded-full flex items-center justify-center">
                  <svg viewBox="0 0 24 24" className="w-4 h-4 sm:w-6 sm:h-6 text-primary-500" fill="currentColor">
                    <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
                  </svg>
                </div>
              </div>
              <h3 className="font-bold text-gray-800 mb-4 text-xs sm:text-sm leading-tight">
                Quy trình cấp phát chứng thư số nhanh nhất: Trong vòng 24h.
              </h3>
            </div>

            {/* Advantage 4 */}
            <div className="bg-gray-200 p-6 sm:p-8 rounded-2xl text-center hover:shadow-lg transition-shadow duration-300">
              <div className="w-12 h-12 sm:w-16 sm:h-16 bg-white rounded-full flex items-center justify-center mx-auto mb-4 sm:mb-6">
                <div className="w-8 h-8 sm:w-12 sm:h-12 border-2 border-primary-500 rounded-full flex items-center justify-center">
                  <svg viewBox="0 0 24 24" className="w-4 h-4 sm:w-6 sm:h-6 text-primary-500" fill="currentColor">
                    <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"/>
                  </svg>
                </div>
              </div>
              <h3 className="font-bold text-gray-800 mb-4 text-xs sm:text-sm leading-tight">
                Kết nối với nhiều phần mềm nghiệp vụ.
              </h3>
            </div>
          </div>
        </div>
      </div>

      <style jsx>{`
        /* Primary color utilities */
        .text-primary-100 { color: var(--color-primary-100, #E8F4FD); }
        .text-primary-500 { color: var(--color-primary-500, #0A65B7); }
        .text-primary-600 { color: var(--color-primary-600, #084B87); }
        .bg-primary-50 { background-color: var(--color-primary-50, #F0F8FF); }
        .bg-primary-100 { background-color: var(--color-primary-100, #E8F4FD); }
        .bg-primary-200 { background-color: var(--color-primary-200, #D1E9FB); }
        .bg-primary-600 { background-color: var(--color-primary-600, #084B87); }
        .bg-primary-700 { background-color: var(--color-primary-700, #073A6B); }
        .bg-primary-800 { background-color: var(--color-primary-800, #05284F); }
        .bg-primary-900 { background-color: var(--color-primary-900, #031633); }
        .border-primary-500 { border-color: var(--color-primary-500, #0A65B7); }
        .border-primary-600 { border-color: var(--color-primary-600, #084B87); }
        
        .hover\\:bg-primary-700:hover { background-color: var(--color-primary-700, #073A6B); }
      `}</style>
    </div>
  );
};

export default ViettelCAComponent;
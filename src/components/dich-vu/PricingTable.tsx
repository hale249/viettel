'use client';
import React, { useState } from 'react';
import Link from "next/link";


interface PricingPlan {
  id: string;
  title: string;
  price: string;
  description: string;
  features: string[];
}

const PricingTable: React.FC = () => {
  const [activeTab, setActiveTab] = useState('organization');
  const [hsmActiveTab, setHsmActiveTab] = useState('organization');
  const [mobileCAActiveTab, setMobileCAActiveTab] = useState('organization');

  const organizationPlans: PricingPlan[] = [
    {
      id: 'ca1',
      title: 'GÓI CA1 GH',
      price: '1.276.000đ',
      description: 'Gia hạn 1 năm Chữ ký số cho tổ chức',
      features: [
        'Phí hòa mạng: 0đ',
        'Phí lắp đặt: 0đ',
        'Thời gian sử dụng: 12 tháng',
        'Thuế VAT: Đã gồm',
        'Thiết bị USB TOKEN: Không',
        'Loại đăng ký: Gia hạn'
      ]
    },
    {
      id: 'ca2',
      title: 'GÓI CA2 GH',
      price: '2.191.000đ',
      description: 'Gia hạn 2 năm Chữ ký số cho tổ chức',
      features: [
        'Phí hòa mạng: 0đ',
        'Phí lắp đặt: 0đ',
        'Thời gian sử dụng: 24 tháng',
        'Thuế VAT: Đã gồm',
        'Thiết bị USB TOKEN: Không',
        'Loại đăng ký: Gia hạn'
      ]
    },
    {
      id: 'ca3',
      title: 'GÓI CA3 GH',
      price: '2.909.000đ',
      description: 'Gia hạn 3 năm Chữ ký số cho tổ chức',
      features: [
        'Phí hòa mạng: 0đ',
        'Phí lắp đặt: 0đ',
        'Thời gian sử dụng: 36 tháng',
        'Thuế VAT: Đã gồm',
        'Thiết bị USB TOKEN: Không',
        'Loại đăng ký: Gia hạn'
      ]
    }
  ];

  const individualPlans: PricingPlan[] = [
    {
      id: 'cacn1',
      title: 'GÓI CACN1',
      price: '1.045.000đ',
      description: 'Cấp mới Chữ ký số USB TOKEN 1 năm dành cho cá nhân',
      features: [
        'Phí hòa mạng: 0đ',
        'Phí lắp đặt: 0đ',
        'Thời gian sử dụng: 12 tháng',
        'Thuế VAT: Đã gồm',
        'Thiết bị USB TOKEN: Có',
        'Loại đăng ký: Đăng ký mới'
      ]
    },
    {
      id: 'cacn2',
      title: 'GÓI CACN2',
      price: '1.391.500đ',
      description: 'Cấp mới Chữ ký số USB TOKEN 2 năm dành cho cá nhân',
      features: [
        'Phí hòa mạng: 0đ',
        'Phí lắp đặt: 0đ',
        'Thời gian sử dụng: 24 tháng',
        'Thuế VAT: Đã gồm',
        'Thiết bị USB TOKEN: Có',
        'Loại đăng ký: Đăng ký mới'
      ]
    },
    {
      id: 'cacn3',
      title: 'GÓI CACN3',
      price: '1.573.000đ',
      description: 'Cấp mới Chữ ký số USB TOKEN 3 năm dành cho cá nhân',
      features: [
        'Phí hòa mạng: 0đ',
        'Phí lắp đặt: 0đ',
        'Thời gian sử dụng: 36 tháng',
        'Thuế VAT: Đã gồm',
        'Thiết bị USB TOKEN: Có',
        'Loại đăng ký: Đăng ký mới'
      ]
    }
  ];

  const comboPlans: PricingPlan[] = [
    {
      id: 'combo1',
      title: 'GÓI COMBO CẤP MỚI CA 18 THÁNG VÀ BẢO HIỂM XÃ HỘI',
      price: '',
      description: 'Gói combo cấp mới đồng thời Viettel CA 18 tháng và Bảo hiểm xã hội',
      features: []
    },
    {
      id: 'combo2',
      title: 'GÓI COMBO CẤP MỚI CA 33 THÁNG VÀ BẢO HIỂM XÃ HỘI',
      price: '',
      description: 'Gói combo cấp mới đồng thời Viettel CA 33 tháng và Bảo hiểm xã hội',
      features: []
    },
    {
      id: 'combo3',
      title: 'GÓI COMBO CẤP MỚI CA 48 THÁNG VÀ BẢO HIỂM XÃ HỘI',
      price: '',
      description: 'Gói combo cấp mới đồng thời Viettel CA 48 tháng và Bảo hiểm xã hội',
      features: []
    }
  ];

  const hsmOrgPlans: PricingPlan[] = [
    {
      id: 'hsm1',
      title: 'GÓI HSM1',
      price: '4.900.000đ',
      description: 'Cấp mới Chữ ký số HSM 1 năm dành cho khách hàng tổ chức',
      features: [
        'Phí hòa mạng: 0đ',
        'Phí lắp đặt: 0đ',
        'Thời gian sử dụng: 12 tháng',
        'Thuế VAT: Đã gồm',
        'Thiết bị: Không',
        'Loại đăng ký: Đăng ký mới'
      ]
    },
    {
      id: 'hsm2',
      title: 'GÓI HSM2',
      price: '9.250.000đ',
      description: 'Cấp mới Chữ ký số HSM 2 năm dành cho khách hàng tổ chức',
      features: [
        'Phí hòa mạng: 0đ',
        'Phí lắp đặt: 0đ',
        'Thời gian sử dụng: 24 tháng',
        'Thuế VAT: Đã gồm',
        'Thiết bị: Không',
        'Loại đăng ký: Đăng ký mới'
      ]
    },
    {
      id: 'hsm3',
      title: 'GÓI HSM3',
      price: '13.200.000đ',
      description: 'Cấp mới Chữ ký số HSM 3 năm dành cho khách hàng tổ chức',
      features: [
        'Phí hòa mạng: 0đ',
        'Phí lắp đặt: 0đ',
        'Thời gian sử dụng: 36 tháng',
        'Thuế VAT: Đã gồm',
        'Thiết bị: Không',
        'Loại đăng ký: Đăng ký mới'
      ]
    }
  ];

  const hsmIndPlans: PricingPlan[] = [
    {
      id: 'hsm1-cn',
      title: 'GÓI HSM1 CN',
      price: '3.900.000đ',
      description: 'Cấp mới Chữ ký số HSM 1 năm dành cho cá nhân',
      features: [
        'Phí hòa mạng: 0đ',
        'Phí lắp đặt: 0đ',
        'Thời gian sử dụng: 12 tháng',
        'Thuế VAT: Đã gồm',
        'Thiết bị: Không',
        'Loại đăng ký: Đăng ký mới'
      ]
    },
    {
      id: 'hsm2-cn',
      title: 'GÓI HSM2 CN',
      price: '7.250.000đ',
      description: 'Cấp mới Chữ ký số HSM 2 năm dành cho cá nhân',
      features: [
        'Phí hòa mạng: 0đ',
        'Phí lắp đặt: 0đ',
        'Thời gian sử dụng: 24 tháng',
        'Thuế VAT: Đã gồm',
        'Thiết bị: Không',
        'Loại đăng ký: Đăng ký mới'
      ]
    },
    {
      id: 'hsm3-cn',
      title: 'GÓI HSM3 CN',
      price: '10.200.000đ',
      description: 'Cấp mới Chữ ký số HSM 3 năm dành cho cá nhân',
      features: [
        'Phí hòa mạng: 0đ',
        'Phí lắp đặt: 0đ',
        'Thời gian sử dụng: 36 tháng',
        'Thuế VAT: Đã gồm',
        'Thiết bị: Không',
        'Loại đăng ký: Đăng ký mới'
      ]
    }
  ];

  const mobileCAOrgPlans: PricingPlan[] = [
    {
      id: 'mca1',
      title: 'GÓI MCA1 GH',
      price: '539.000đ',
      description: 'Gia hạn Chữ ký số Mobile CA 1 năm cho tổ chức',
      features: [
        'Phí hòa mạng: 0đ',
        'Phí lắp đặt: 0đ',
        'Thời gian sử dụng: 12 tháng',
        'Thuế VAT: Đã gồm',
        'Thiết bị: Không',
        'Loại đăng ký: Gia hạn'
      ]
    },
    {
      id: 'mca2',
      title: 'GÓI MCA2 GH',
      price: '989.000đ',
      description: 'Gia hạn Chữ ký số Mobile CA 2 năm cho tổ chức',
      features: [
        'Phí hòa mạng: 0đ',
        'Phí lắp đặt: 0đ',
        'Thời gian sử dụng: 24 tháng',
        'Thuế VAT: Đã gồm',
        'Thiết bị: Không',
        'Loại đăng ký: Gia hạn'
      ]
    },
    {
      id: 'mca3',
      title: 'GÓI MCA3 GH',
      price: '1.439.000đ',
      description: 'Gia hạn Chữ ký số Mobile CA 3 năm cho tổ chức',
      features: [
        'Phí hòa mạng: 0đ',
        'Phí lắp đặt: 0đ',
        'Thời gian sử dụng: 36 tháng',
        'Thuế VAT: Đã gồm',
        'Thiết bị: Không',
        'Loại đăng ký: Gia hạn'
      ]
    }
  ];

  const mobileCAIndPlans: PricingPlan[] = [
    {
      id: 'mca1-cn',
      title: 'GÓI MCA1 CN',
      price: '439.000đ',
      description: 'Gia hạn Chữ ký số Mobile CA 1 năm cho cá nhân',
      features: [
        'Phí hòa mạng: 0đ',
        'Phí lắp đặt: 0đ',
        'Thời gian sử dụng: 12 tháng',
        'Thuế VAT: Đã gồm',
        'Thiết bị: Không',
        'Loại đăng ký: Gia hạn'
      ]
    },
    {
      id: 'mca2-cn',
      title: 'GÓI MCA2 CN',
      price: '789.000đ',
      description: 'Gia hạn Chữ ký số Mobile CA 2 năm cho cá nhân',
      features: [
        'Phí hòa mạng: 0đ',
        'Phí lắp đặt: 0đ',
        'Thời gian sử dụng: 24 tháng',
        'Thuế VAT: Đã gồm',
        'Thiết bị: Không',
        'Loại đăng ký: Gia hạn'
      ]
    },
    {
      id: 'mca3-cn',
      title: 'GÓI MCA3 CN',
      price: '1.139.000đ',
      description: 'Gia hạn Chữ ký số Mobile CA 3 năm cho cá nhân',
      features: [
        'Phí hòa mạng: 0đ',
        'Phí lắp đặt: 0đ',
        'Thời gian sử dụng: 36 tháng',
        'Thuế VAT: Đã gồm',
        'Thiết bị: Không',
        'Loại đăng ký: Gia hạn'
      ]
    }
  ];

  const getCurrentPlans = () => {
    switch (activeTab) {
      case 'organization':
        return organizationPlans;
      case 'individual':
        return individualPlans;
      case 'combo':
        return comboPlans;
      default:
        return organizationPlans;
    }
  };

  const isComboTab = activeTab === 'combo';

  return (
    <div className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <h2 className="text-4xl font-bold text-center text-gray-800 mb-4">
          BẢNG GIÁ/ CHÍNH SÁCH
        </h2>
        
        <div className="text-center mb-12">
          <div className="inline-block border-2 border-blue-600 rounded-full p-1">
            <span className="text-gray-600 px-4">CHÍNH SÁCH </span>
            <span className="text-blue-600 font-bold">CHỮ KÝ SỐ VIETTEL</span>
          </div>
        </div>

        {/* Tab Navigation */}
        <div className="flex justify-center mb-12">
          <div className="bg-gray-200 rounded-full p-1 inline-flex">
            <button
              onClick={() => setActiveTab('organization')}
              className={`px-8 py-3 rounded-full font-semibold transition-all ${
                activeTab === 'organization'
                  ? 'bg-blue-600 text-white'
                  : 'text-gray-600 hover:text-blue-600'
              }`}
            >
              TỔ CHỨC
            </button>
            <button
              onClick={() => setActiveTab('individual')}
              className={`px-8 py-3 rounded-full font-semibold transition-all ${
                activeTab === 'individual'
                  ? 'bg-blue-600 text-white'
                  : 'text-gray-600 hover:text-blue-600'
              }`}
            >
              CÁ NHÂN
            </button>
            <button
              onClick={() => setActiveTab('combo')}
              className={`px-8 py-3 rounded-full font-semibold transition-all relative ${
                activeTab === 'combo'
                  ? 'bg-blue-600 text-white'
                  : 'text-gray-600 hover:text-blue-600'
              }`}
            >
              COMBO
              <span className="absolute -top-2 -right-2 bg-blue-600 text-white text-xs px-2 py-1 rounded-full">
                Tiết kiệm tới 15%
              </span>
            </button>
          </div>
        </div>

        {/* Combo Service Options */}
        {isComboTab && (
          <div className="mb-8">
            <div className="flex justify-center items-center gap-8 mb-8">
              <span className="text-gray-700 font-medium">Dịch vụ combo</span>
              <label className="flex items-center gap-2">
                <input type="radio" name="service" className="text-blue-600" />
                <span className="text-gray-600">sInvoice</span>
                <button className="text-blue-600 underline text-sm">Tìm hiểu</button>
              </label>
              <label className="flex items-center gap-2">
                <input type="radio" name="service" defaultChecked className="text-blue-600" />
                <span className="text-gray-600">BHXH</span>
                <button className="text-blue-600 underline text-sm">Tìm hiểu</button>
              </label>
            </div>
            <h3 className="text-2xl font-bold text-gray-800 mb-8">ĐĂNG KÝ MỚI</h3>
          </div>
        )}

        {/* Pricing Cards */}
        <div className={`grid gap-8 ${isComboTab ? 'grid-cols-1 max-w-4xl mx-auto' : 'grid-cols-1 md:grid-cols-3'}`}>
          {getCurrentPlans().map((plan) => (
            <div
              key={plan.id}
              className={`border-2 border-gray-200 rounded-2xl p-8 ${
                isComboTab 
                  ? 'border-l-4 border-l-blue-600 flex justify-between items-center' 
                  : 'text-center'
              }`}
            >
              {isComboTab ? (
                <>
                  <div className="flex-1">
                    <h3 className="text-xl font-bold text-gray-800 mb-3">
                      {plan.title}
                    </h3>
                    <p className="text-gray-600 text-sm">
                      {plan.description}
                    </p>
                  </div>
                  <button className="bg-blue-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-blue-700 transition-colors">
                    Chọn
                  </button>
                </>
              ) : (
                <>
                  <h3 className="text-xl font-bold text-gray-500 mb-6">
                    {plan.title}
                  </h3>
                  <div className="mb-6">
                    <div className="text-3xl font-bold text-blue-600 mb-2">
                      {plan.price}
                    </div>
                    <p className="text-gray-600 text-sm">
                      {plan.description}
                    </p>
                  </div>
                  <div className="space-y-3 mb-8 text-left">
                    {plan.features.map((feature, index) => (
                      <div key={index} className="flex items-center gap-2">
                        <div className="w-2 h-2 bg-gray-400 rounded-full flex-shrink-0"></div>
                        <span className="text-gray-600 text-sm">{feature}</span>
                      </div>
                    ))}
                  </div>
                  <Link
  href="/dat-hang"
  className="w-full bg-blue-600 text-white py-3 rounded-lg font-semibold hover:bg-blue-700 transition-colors flex items-center justify-center"
>
  Đăng ký ngay
</Link>
                </>
              )}
            </div>
          ))}
        </div>

        {/* HSM Certificate Section */}
        <div className="mt-20 mb-16">
          <div className="text-center mb-12">
            <div className="inline-block border-2 border-blue-600 rounded-full p-1">
              <span className="text-gray-600 px-4">CHỨNG THƯ SỐ </span>
              <span className="text-blue-600 font-bold">HSM</span>
            </div>
          </div>

          {/* HSM Tab Navigation */}
          <div className="flex justify-center mb-12">
            <div className="bg-gray-200 rounded-full p-1 inline-flex">
              <button
                onClick={() => setHsmActiveTab('organization')}
                className={`px-8 py-3 rounded-full font-semibold transition-all ${
                  hsmActiveTab === 'organization'
                    ? 'bg-blue-600 text-white'
                    : 'text-gray-600 hover:text-blue-600'
                }`}
              >
                TỔ CHỨC
              </button>
              <button
                onClick={() => setHsmActiveTab('individual')}
                className={`px-8 py-3 rounded-full font-semibold transition-all ${
                  hsmActiveTab === 'individual'
                    ? 'bg-blue-600 text-white'
                    : 'text-gray-600 hover:text-blue-600'
                }`}
              >
                CÁ NHÂN
              </button>
            </div>
          </div>

          {/* HSM Pricing Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-20">
            {(hsmActiveTab === 'organization' ? hsmOrgPlans : hsmIndPlans).map((plan) => (
              <div key={plan.id} className="border-2 border-gray-200 rounded-2xl p-8 text-center">
                <h3 className="text-xl font-bold text-gray-500 mb-6">
                  {plan.title}
                </h3>
                <div className="mb-6">
                  <div className="text-3xl font-bold text-blue-600 mb-2">
                    {plan.price}
                  </div>
                  <p className="text-gray-600 text-sm">
                    {plan.description}
                  </p>
                </div>
                <div className="space-y-3 mb-8 text-left">
                  {plan.features.map((feature, index) => (
                    <div key={index} className="flex items-center gap-2">
                      <div className="w-2 h-2 bg-gray-400 rounded-full flex-shrink-0"></div>
                      <span className="text-gray-600 text-sm">{feature}</span>
                    </div>
                  ))}
                </div>
                <Link
  href="/dat-hang"
  className="w-full bg-blue-600 text-white py-3 rounded-lg font-semibold hover:bg-blue-700 transition-colors flex items-center justify-center"
>
  Đăng ký ngay
</Link>
              </div>
            ))}
          </div>
        </div>

        {/* Mobile CA Section */}
        <div className="mb-16">
          <div className="text-center mb-12">
            <div className="inline-block border-2 border-blue-600 rounded-full p-1">
              <span className="text-gray-600 px-4">CHỨNG THƯ SỐ </span>
              <span className="text-blue-600 font-bold">MOBILE CA</span>
            </div>
          </div>

          {/* Mobile CA Tab Navigation */}
          <div className="flex justify-center mb-12">
            <div className="bg-gray-200 rounded-full p-1 inline-flex">
              <button
                onClick={() => setMobileCAActiveTab('organization')}
                className={`px-8 py-3 rounded-full font-semibold transition-all ${
                  mobileCAActiveTab === 'organization'
                    ? 'bg-blue-600 text-white'
                    : 'text-gray-600 hover:text-blue-600'
                }`}
              >
                TỔ CHỨC
              </button>
              <button
                onClick={() => setMobileCAActiveTab('individual')}
                className={`px-8 py-3 rounded-full font-semibold transition-all ${
                  mobileCAActiveTab === 'individual'
                    ? 'bg-blue-600 text-white'
                    : 'text-gray-600 hover:text-blue-600'
                }`}
              >
                CÁ NHÂN
              </button>
            </div>
          </div>

          {/* Mobile CA Pricing Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {(mobileCAActiveTab === 'organization' ? mobileCAOrgPlans : mobileCAIndPlans).map((plan) => (
              <div key={plan.id} className="border-2 border-gray-200 rounded-2xl p-8 text-center">
                <h3 className="text-xl font-bold text-gray-500 mb-6">
                  {plan.title}
                </h3>
                <div className="mb-6">
                  <div className="text-3xl font-bold text-blue-600 mb-2">
                    {plan.price}
                  </div>
                  <p className="text-gray-600 text-sm">
                    {plan.description}
                  </p>
                </div>
                <div className="space-y-3 mb-8 text-left">
                  {plan.features.map((feature, index) => (
                    <div key={index} className="flex items-center gap-2">
                      <div className="w-2 h-2 bg-gray-400 rounded-full flex-shrink-0"></div>
                      <span className="text-gray-600 text-sm">{feature}</span>
                    </div>
                  ))}
                </div>
                <Link
  href="/dat-hang"
  className="w-full bg-blue-600 text-white py-3 rounded-lg font-semibold hover:bg-blue-700 transition-colors flex items-center justify-center"
>
  Đăng ký ngay
</Link>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default PricingTable;
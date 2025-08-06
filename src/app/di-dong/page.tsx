"use client";
import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import Link from 'next/link';

// Types
interface Package {
  id: string;
  name: string;
  price: number;
  data: string;
  sms?: string;
  call?: string;
  validity: string;
  description?: string;
  isPopular?: boolean;
  features?: string[];
}

interface GTGTService {
  id: string;
  name: string;
  price: number;
  description: string;
  image: string;
  features?: string[];
}

interface InternationalService {
  id: string;
  name: string;
  description: string;
  image: string;
}

// Mock data
const mockDataPackages: Package[] = [
  {
    id: 'sd30s',
    name: 'Gói cước độc quyền SD30S',
    price: 30000,
    data: '2GB/ngày',
    validity: '30 ngày',
    description: 'Gói cước độc quyền với ưu đãi hấp dẫn',
    features: ['Miễn phí gọi nội mạng', 'Data tốc độ cao', 'Ưu đãi đặc biệt']
  },
  {
    id: 'dc5',
    name: 'DC5',
    price: 5000,
    data: '1GB trong 24h',
    validity: '24h kể từ thời điểm đăng ký',
    description: 'Gói data ngắn hạn tiện lợi'
  },
  {
    id: 'd10',
    name: 'D10',
    price: 10000,
    data: '3GB trong 24h',
    validity: '24h kể từ thời điểm đăng ký',
    description: 'Gói data ngắn hạn dung lượng lớn'
  },
  {
    id: 'd15',
    name: 'D15',
    price: 15000,
    data: '5GB trong 24h',
    validity: '24h kể từ thời điểm đăng ký',
    description: 'Gói data ngắn hạn cao cấp'
  },
  {
    id: 'gs070',
    name: 'GS070',
    price: 70000,
    data: '1GB/ngày',
    validity: '30 ngày',
    isPopular: true
  },
  {
    id: 'gs090',
    name: 'GS090',
    price: 90000,
    data: '1.5GB/ngày',
    validity: '30 ngày'
  }
];

const mockSimPackages: Package[] = [
  {
    id: 'sd70',
    name: 'SD70',
    price: 70000,
    data: '1GB/ngày',
    validity: '30 ngày',
    description: 'Chính sách gói cước: 70.000 đồng'
  },
  {
    id: 'v90b',
    name: 'V90B',
    price: 90000,
    data: '1.5GB/ngày',
    validity: '30 ngày',
    description: 'Chính sách gói cước: 90.000 đồng'
  },
  {
    id: 'mxh100',
    name: 'MXH100',
    price: 100000,
    data: '2GB/ngày',
    validity: '30 ngày',
    description: 'Chính sách gói cước: 100.000 đồng'
  }
];

const mockGTGTServices: GTGTService[] = [
  {
    id: 'mca',
    name: 'MCA',
    price: 5000,
    description: 'Những bản nhạc chất lượng cao',
    image: '/images/services/mca.jpg',
  },
  {
    id: 'mytv',
    name: 'MyTV',
    price: 10000,
    description: 'Xem phim chất lượng HD',
    image: '/images/services/mytv.jpg',
  },
  {
    id: 'game',
    name: 'Game',
    price: 1000,
    description: 'Trò chơi di động',
    image: '/images/services/game.jpg',
  }
];

const mockInternationalServices: InternationalService[] = [
  {
    id: 'roaming',
    name: 'Chuyển vùng quốc tế',
    description: 'Kết nối toàn cầu',
    image: '/images/services/roaming.jpg'
  },
  {
    id: 'international-call',
    name: 'Thoại quốc tế',
    description: 'Gọi quốc tế giá rẻ',
    image: '/images/services/international-call.jpg'
  },
  {
    id: 'international-sms',
    name: 'Nhắn tin quốc tế',
    description: 'SMS toàn cầu',
    image: '/images/services/international-sms.jpg'
  }
];

const DiDongPage = () => {
  const [, setDataPackages] = useState<Package[]>(mockDataPackages);
  const [simPackages, setSimPackages] = useState<Package[]>(mockSimPackages);
  const [gtgtServices, setGtgtServices] = useState<GTGTService[]>(mockGTGTServices);
  const [internationalServices, setInternationalServices] = useState<InternationalService[]>(mockInternationalServices);
  const [loading, setLoading] = useState(false);
  const [activePackageTab, setActivePackageTab] = useState('4g5g');

  // API functions
  const fetchDataPackages = async () => {
    setLoading(true);
    try {
      setTimeout(() => {
        setDataPackages(mockDataPackages);
        setLoading(false);
      }, 500);
    } catch (error) {
      console.error('Error fetching data packages:', error);
      setLoading(false);
    }
  };

  const fetchSimPackages = async () => {
    try {
      setSimPackages(mockSimPackages);
    } catch (error) {
      console.error('Error fetching sim packages:', error);
    }
  };

  const fetchGTGTServices = async () => {
    try {
      setGtgtServices(mockGTGTServices);
    } catch (error) {
      console.error('Error fetching GTGT services:', error);
    }
  };

  const fetchInternationalServices = async () => {
    try {
      setInternationalServices(mockInternationalServices);
    } catch (error) {
      console.error('Error fetching international services:', error);
    }
  };

  useEffect(() => {
    fetchDataPackages();
    fetchSimPackages();
    fetchGTGTServices();
    fetchInternationalServices();
  }, []);

  const handleRegister = async (packageId: string) => {
    try {
      console.log('Đăng ký gói:', packageId);
    } catch (error) {
      console.error('Error registering package:', error);
    }
  };

  const handleViewDetails = (serviceId: string) => {
    window.location.href = `/di-dong/${serviceId}`;
  };

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('vi-VN').format(price);
  };

  const packageTabs = [
    { id: '4g5g', label: 'Gói cước 4G/5G' },
    { id: '5g', label: 'Gói cước 5G' },
    { id: 'hot', label: 'Gói cước Hot' },
    { id: 'dcom', label: 'Gói cước Dcom' },
    { id: 'roaming', label: 'Gói Roaming' }
  ];

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Đang tải...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Breadcrumb */}
      <div className="bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3">
          <div className="flex items-center text-sm text-gray-500">
            <Link href="/" className="hover:text-blue-600 transition-colors">Trang chủ</Link>
            <span className="mx-2">›</span>
            <span className="text-gray-800 font-medium">Di động</span>
          </div>
        </div>
      </div>

      {/* Hero Section */}
      <section className="bg-gradient-to-br from-red-600 via-red-600 to-red-700 text-white relative overflow-hidden rounded-3xl mx-4 mt-4">
        <div className="absolute inset-0">
          <div className="absolute inset-0 bg-gradient-to-r from-red-600/95 to-red-700/90"></div>
          {/* Decorative curves */}
          <div className="absolute top-0 right-0 w-1/2 h-full">
            <svg viewBox="0 0 400 300" className="w-full h-full opacity-20">
              <path d="M0,0 Q200,150 400,0 L400,300 L0,300 Z" fill="white" fillOpacity="0.1"/>
            </svg>
          </div>
        </div>
        
        <div className="relative max-w-7xl mx-auto px-6 lg:px-8 py-12">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-center">
            <div className="lg:col-span-2">
              <h1 className="text-4xl lg:text-5xl font-bold mb-3">Dịch vụ di động</h1>
              <p className="text-lg mb-8 opacity-90">Kết nối không giới hạn, theo cách của bạn.</p>
              
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                <Link href="/di-dong/goi-cuoc" className="bg-white text-red-600 hover:bg-red-50 transition-all duration-300 px-6 py-4 group shadow-lg relative overflow-hidden" style={{borderRadius: '1rem 1rem 1rem 0'}}>
                  <div className="absolute inset-0 bg-blue-600 transform -translate-x-full group-hover:translate-x-0 transition-transform duration-300 ease-out"></div>
                  <div className="flex items-center relative z-10 group-hover:text-white transition-colors duration-300">
                    <div className="w-8 h-8 bg-red-100 rounded-lg flex items-center justify-center mr-3 group-hover:bg-white/20 transition-colors">
                      <i className="fas fa-signal text-red-600 text-sm group-hover:text-white transition-colors duration-300"></i>
                    </div>
                    <span className="text-sm font-semibold text-gray-800 group-hover:text-white transition-colors duration-300">Gói cước di động</span>
                  </div>
                </Link>
                <Link href="/di-dong/dich-vu-sms" className="bg-white text-red-600 hover:bg-red-50 transition-all duration-300 px-6 py-4 group shadow-lg relative overflow-hidden" style={{borderRadius: '1rem 1rem 1rem 0'}}>
                  <div className="absolute inset-0 bg-blue-600 transform -translate-x-full group-hover:translate-x-0 transition-transform duration-300 ease-out"></div>
                  <div className="flex items-center relative z-10 group-hover:text-white transition-colors duration-300">
                    <div className="w-8 h-8 bg-red-100 rounded-lg flex items-center justify-center mr-3 group-hover:bg-white/20 transition-colors">
                      <i className="fas fa-sim-card text-red-600 text-sm group-hover:text-white transition-colors duration-300"></i>
                    </div>
                    <span className="text-sm font-semibold text-gray-800 group-hover:text-white transition-colors duration-300">Dịch vụ SIM số</span>
                  </div>
                </Link>
                <Link href="/di-dong/dich-vu-gtgt" className="bg-white text-red-600 hover:bg-red-50 transition-all duration-300 px-6 py-4 group shadow-lg relative overflow-hidden" style={{borderRadius: '1rem 1rem 1rem 0'}}>
                  <div className="absolute inset-0 bg-blue-600 transform -translate-x-full group-hover:translate-x-0 transition-transform duration-300 ease-out"></div>
                  <div className="flex items-center relative z-10 group-hover:text-white transition-colors duration-300">
                    <div className="w-8 h-8 bg-red-100 rounded-lg flex items-center justify-center mr-3 group-hover:bg-white/20 transition-colors">
                      <i className="fas fa-gamepad text-red-600 text-sm group-hover:text-white transition-colors duration-300"></i>
                    </div>
                    <span className="text-sm font-semibold text-gray-800 group-hover:text-white transition-colors duration-300">Dịch vụ GTGT</span>
                  </div>
                </Link>
                <Link href="/di-dong/dich-vu-quoc-te" className="bg-white text-red-600 hover:bg-red-50 transition-all duration-300 px-6 py-4 group shadow-lg relative overflow-hidden" style={{borderRadius: '1rem 1rem 1rem 0'}}>
                  <div className="absolute inset-0 bg-blue-600 transform -translate-x-full group-hover:translate-x-0 transition-transform duration-300 ease-out"></div>
                  <div className="flex items-center relative z-10 group-hover:text-white transition-colors duration-300">
                    <div className="w-8 h-8 bg-red-100 rounded-lg flex items-center justify-center mr-3 group-hover:bg-white/20 transition-colors">
                      <i className="fas fa-globe text-red-600 text-sm group-hover:text-white transition-colors duration-300"></i>
                    </div>
                    <span className="text-sm font-semibold text-gray-800 group-hover:text-white transition-colors duration-300">Dịch vụ quốc tế</span>
                  </div>
                </Link>
              </div>
            </div>
            
            <div className="hidden lg:block">
              <div className="relative">
                <div className="w-64 h-64 bg-white/10 rounded-full flex items-center justify-center backdrop-blur-sm">
                  <Image
                    src="/images/hero-mobile.png"
                    alt="Dịch vụ di động"
                    width={200}
                    height={200}
                    className="rounded-2xl shadow-2xl"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Data Packages Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-2">
              Gói cước di động theo nhu cầu
            </h2>
            <div className="inline-flex items-center text-blue-600 font-medium">
              <i className="fas fa-chevron-right mr-2"></i>
            </div>
          </div>
          
          {/* Package Tabs */}
          <div className="flex justify-center mb-12">
            <div className="flex space-x-1 bg-gray-100 p-1 rounded-lg overflow-x-auto">
              {packageTabs.map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActivePackageTab(tab.id)}
                  className={`px-4 py-2 rounded-md text-sm font-medium transition-all duration-200 whitespace-nowrap ${
                    activePackageTab === tab.id
                      ? 'bg-blue-600 text-white shadow-sm'
                      : 'text-gray-600 hover:text-blue-600 hover:bg-white'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {/* Featured Package */}
            <div className="bg-white rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 overflow-hidden border border-gray-200 relative">
              <div className="relative">
                <Image
                  src="/images/packages/sd30s.jpg"
                  alt="SD30S"
                  width={400}
                  height={200}
                  className="w-full h-48 object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
                <div className="absolute bottom-4 left-4 text-white">
                  <div className="text-sm font-medium opacity-90">Gói cước độc quyền</div>
                  <div className="text-2xl font-bold">SD30S</div>
                  <div className="text-lg">30.000đ có 2GB/ngày</div>
                </div>
              </div>
              <div className="p-6">
                <div className="flex gap-3">
                  <button 
                    onClick={() => handleRegister('sd30s')}
                    className="flex-1 bg-blue-600 hover:bg-blue-700 text-white py-3 px-4 font-medium transition-all duration-200 relative overflow-hidden group"
                    style={{borderRadius: '0.5rem 0.5rem 0.5rem 0'}}
                  >
                    <div className="absolute inset-0 bg-blue-700 transform -translate-x-full group-hover:translate-x-0 transition-transform duration-300 ease-out"></div>
                    <span className="relative z-10">Đăng ký</span>
                  </button>
                  <button 
                    onClick={() => handleViewDetails('sd30s')}
                    className="px-4 py-3 border border-gray-300 text-gray-700 hover:bg-gray-50 transition-all duration-200 relative overflow-hidden group"
                    style={{borderRadius: '0.5rem 0.5rem 0.5rem 0'}}
                  >
                    <div className="absolute inset-0 bg-blue-600 transform -translate-x-full group-hover:translate-x-0 transition-transform duration-300 ease-out"></div>
                    <span className="relative z-10 group-hover:text-white transition-colors duration-300">Xem chi tiết</span>
                  </button>
                </div>
              </div>
            </div>

            {/* Regular Packages */}
            {[
              { id: 'dc5', name: 'DC5', price: 5000, data: '1GB trong 24h', validity: '24h kể từ thời điểm đăng ký', color: 'bg-blue-600' },
              { id: 'd10', name: 'D10', price: 10000, data: '3GB trong 24h', validity: '24h kể từ thời điểm đăng ký', color: 'bg-blue-600' },
              { id: 'd15', name: 'D15', price: 15000, data: '5GB trong 24h', validity: '24h kể từ thời điểm đăng ký', color: 'bg-blue-600' }
            ].map((pkg) => (
              <div key={pkg.id} className="bg-white shadow-lg hover:shadow-xl transition-all duration-300 overflow-hidden border border-gray-200" style={{borderRadius: '1rem 1rem 1rem 0'}}>
                <div className={`${pkg.color} text-white p-6 relative`}>
                  <div className="flex items-center justify-between mb-2">
                    <h3 className="text-xl font-bold">{pkg.name}</h3>
                    <i className="fas fa-phone-alt text-lg"></i>
                  </div>
                  <div className="text-sm opacity-90">{pkg.validity}</div>
                </div>
                
                <div className="p-6">
                  <div className="text-center mb-6">
                    <div className="text-sm text-gray-600 mb-2">{pkg.data}</div>
                    <div className="text-3xl font-bold text-gray-900 mb-1">
                      {formatPrice(pkg.price)}đ
                    </div>
                  </div>
                  
                  <div className="flex gap-3">
                    <button 
                      onClick={() => handleRegister(pkg.id)}
                      className="flex-1 bg-white border border-gray-300 text-gray-700 py-3 px-4 hover:bg-gray-50 transition-all duration-200 relative overflow-hidden group"
                      style={{borderRadius: '0.5rem 0.5rem 0.5rem 0'}}
                    >
                      <div className="absolute inset-0 bg-blue-600 transform -translate-x-full group-hover:translate-x-0 transition-transform duration-300 ease-out"></div>
                      <span className="relative z-10 group-hover:text-white transition-colors duration-300">Đăng ký</span>
                    </button>
                    <button 
                      onClick={() => handleViewDetails(pkg.id)}
                      className="px-4 py-3 text-blue-600 hover:text-blue-700 transition-all duration-200"
                    >
                      Xem chi tiết
                      <i className="fas fa-chevron-right ml-1"></i>
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Sim Packages Section */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-6">
              Gói cước kèm Sim
            </h2>
            
            <div className="inline-flex bg-white rounded-lg shadow-sm p-1">
              <button className="bg-blue-600 text-white px-6 py-2 rounded-md font-medium">
                Trả trước
              </button>
              <button className="text-gray-600 hover:text-blue-600 px-6 py-2 font-medium">
                Trả sau
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {simPackages.map((pkg) => (
              <div key={pkg.id} className="bg-white shadow-lg hover:shadow-xl transition-all duration-300 overflow-hidden border border-gray-200" style={{borderRadius: '1rem 1rem 1rem 0'}}>
                <div className="bg-blue-600 text-white p-6">
                  <div className="flex items-center justify-between mb-2">
                    <h3 className="text-xl font-bold">{pkg.name}</h3>
                    <i className="fas fa-sim-card text-lg"></i>
                  </div>
                  <div className="text-sm opacity-90">{pkg.validity}</div>
                </div>
                
                <div className="p-6">
                  <div className="text-center mb-6">
                    <div className="text-sm text-gray-600 mb-2">{pkg.data}</div>
                    <div className="text-3xl font-bold text-gray-900 mb-1">
                      {formatPrice(pkg.price)}đ
                    </div>
                  </div>
                  
                  {pkg.description && (
                    <div className="text-sm text-gray-600 mb-6 text-center">
                      {pkg.description}
                    </div>
                  )}
                  
                  <div className="flex gap-3">
                    <button 
                      onClick={() => handleRegister(pkg.id)}
                      className="flex-1 bg-white border border-gray-300 text-gray-700 py-3 px-4 hover:bg-gray-50 transition-all duration-200 relative overflow-hidden group"
                      style={{borderRadius: '0.5rem 0.5rem 0.5rem 0'}}
                    >
                      <div className="absolute inset-0 bg-blue-600 transform -translate-x-full group-hover:translate-x-0 transition-transform duration-300 ease-out"></div>
                      <span className="relative z-10 group-hover:text-white transition-colors duration-300">Đăng ký</span>
                    </button>
                    <button 
                      onClick={() => handleViewDetails(pkg.id)}
                      className="px-4 py-3 text-blue-600 hover:text-blue-700 transition-all duration-200"
                    >
                      Xem chi tiết
                      <i className="fas fa-chevron-right ml-1"></i>
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Transfer Services */}
      <section className="py-8 bg-blue-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-center space-x-12">
            <div className="flex items-center text-blue-600 group cursor-pointer">
              <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center mr-3 group-hover:bg-blue-200 transition-colors">
                <i className="fas fa-phone-alt text-sm"></i>
              </div>
              <span className="font-medium">Chuyển sang trả sau</span>
            </div>
            <div className="flex items-center text-blue-600 group cursor-pointer">
              <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center mr-3 group-hover:bg-blue-200 transition-colors">
                <i className="fas fa-mobile-alt text-sm"></i>
              </div>
              <span className="font-medium">Chuyển mạng giữ số</span>
            </div>
          </div>
        </div>
      </section>

      {/* GTGT Services Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-6">
              Dịch vụ GTGT đa dạng
            </h2>
            
            <div className="flex justify-center flex-wrap gap-6 text-sm">
              <span className="text-gray-600 hover:text-blue-600 cursor-pointer transition-colors">Trò chơi</span>
              <span className="text-gray-600 hover:text-blue-600 cursor-pointer transition-colors">Dịch vụ HOT</span>
              <span className="text-gray-600 hover:text-blue-600 cursor-pointer transition-colors">Âm nhạc</span>
              <span className="text-gray-600 hover:text-blue-600 cursor-pointer transition-colors">Tin tức</span>
              <span className="text-gray-600 hover:text-blue-600 cursor-pointer transition-colors">Giải trí</span>
              <span className="text-gray-600 hover:text-blue-600 cursor-pointer transition-colors">Tiện ích</span>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {gtgtServices.map((service) => (
              <div key={service.id} className="bg-white shadow-lg hover:shadow-xl transition-all duration-300 overflow-hidden border border-gray-200" style={{borderRadius: '1rem 1rem 1rem 0'}}>
                <div className="relative h-32 bg-gradient-to-br from-blue-500 to-blue-600 flex items-center justify-center">
                  <div className="text-white text-center">
                    <div className="text-2xl font-bold mb-1">{service.name}</div>
                    <div className="text-sm opacity-90">{service.description}</div>
                  </div>
                </div>
                <div className="p-6">
                  <div className="flex items-center justify-between">
                    <span className="text-2xl font-bold text-blue-600">
                      {formatPrice(service.price)}đ
                    </span>
                    <button 
                      onClick={() => handleRegister(service.id)}
                      className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 font-medium transition-all duration-200 relative overflow-hidden group"
                      style={{borderRadius: '0.5rem 0.5rem 0.5rem 0'}}
                    >
                      <div className="absolute inset-0 bg-blue-700 transform -translate-x-full group-hover:translate-x-0 transition-transform duration-300 ease-out"></div>
                      <span className="relative z-10">Đăng ký</span>
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* International Services Section */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-6">
              Dịch vụ quốc tế
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {internationalServices.map((service) => (
              <div key={service.id} className="bg-white shadow-lg hover:shadow-xl transition-all duration-300 overflow-hidden border border-gray-200" style={{borderRadius: '1rem 1rem 1rem 0'}}>
                <div className="relative h-48 bg-gradient-to-br from-blue-500 to-blue-600 flex items-center justify-center">
                  <div className="text-white text-center">
                    <i className="fas fa-globe text-4xl mb-4"></i>
                    <div className="text-xl font-bold">{service.name}</div>
                  </div>
                </div>
                <div className="p-6">
                  <p className="text-gray-600 mb-6 text-center">{service.description}</p>
                  <button 
                    onClick={() => handleViewDetails(service.id)}
                    className="w-full bg-blue-600 hover:bg-blue-700 text-white py-3 font-medium transition-all duration-200 relative overflow-hidden group"
                    style={{borderRadius: '0.5rem 0.5rem 0.5rem 0'}}
                  >
                    <div className="absolute inset-0 bg-blue-700 transform -translate-x-full group-hover:translate-x-0 transition-transform duration-300 ease-out"></div>
                    <span className="relative z-10">Xem chi tiết</span>
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default DiDongPage;
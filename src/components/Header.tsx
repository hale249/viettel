"use client";
import React, { useState } from 'react';
import Link from "next/link";

const Header = () => {
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [isHelpDropdownOpen, setIsHelpDropdownOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeMobileSubmenu, setActiveMobileSubmenu] = useState<string | null>(null);

  const toggleMobileSubmenu = (submenu: string) => {
    setActiveMobileSubmenu(activeMobileSubmenu === submenu ? null : submenu);
  };

  return (
    <header className="w-full bg-white shadow-sm relative">
      {/* Content Container */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <div className="flex-shrink-0 flex items-center">
            <Link href="/" className="text-primary-600 font-bold text-xl sm:text-2xl">
              viettel
              <div className="text-xs text-gray-600 -mt-1">telecom</div>
            </Link>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center space-x-6 xl:space-x-8">
            <Link href="/" className="text-gray-700 hover:text-primary-600 px-3 py-2 text-sm font-semibold transition-colors">
              Trang chủ
            </Link>
            
            <div className="relative">
              <Link href="/tin-tuc-su-kien" className="flex items-center space-x-1 text-gray-700 hover:text-primary-600 px-3 py-2 text-sm font-semibold transition-colors">
                <span>Tin tức sự kiện</span>
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </Link>
            </div>
            
            <div 
              className="relative group"
              onMouseEnter={() => setIsDropdownOpen(true)}
              onMouseLeave={() => setIsDropdownOpen(false)}
            >
              <button className="flex items-center space-x-1 text-gray-700 hover:text-primary-600 px-3 py-2 text-sm font-semibold transition-colors border-b-2 border-primary-600">
                <span>Sản phẩm dịch vụ</span>
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </button>
            </div>
            
            <div 
  className="relative group"
  onMouseEnter={() => setIsHelpDropdownOpen(true)}
  onMouseLeave={() => setIsHelpDropdownOpen(false)}
>
  <button className="flex items-center space-x-1 text-gray-700 hover:text-primary-600 px-3 py-2 text-sm font-semibold transition-colors">
    <span>Hỗ trợ khách hàng</span>
    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
    </svg>
  </button>
</div>
          </nav>

          {/* Right side actions */}
          <div className="flex items-center space-x-4">
            <button className="p-2 text-gray-400 hover:text-gray-600 transition-colors">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
            </button>

            {/* Mobile menu button */}
            <div className="lg:hidden">
              <button 
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                className="p-2 text-gray-400 hover:text-gray-600 transition-colors"
              >
                {isMobileMenuOpen ? (
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                ) : (
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                  </svg>
                )}
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Desktop Mega Menu - Full Width Background */}
      <div 
        className="absolute top-full left-0 w-full bg-white shadow-2xl z-50 transition-all duration-300 border-t border-gray-100 hidden lg:block"
        onMouseEnter={() => setIsDropdownOpen(true)}
        onMouseLeave={() => setIsDropdownOpen(false)}
        style={{
          opacity: isDropdownOpen ? 1 : 0,
          visibility: isDropdownOpen ? 'visible' : 'hidden',
          transform: isDropdownOpen ? 'translateY(0)' : 'translateY(-10px)'
        }}
      >
        {/* Content Container Inside */}
        <div className="max-w-7xl mx-auto px-6 py-10">
          <div className="grid grid-cols-2 xl:grid-cols-5 gap-8">
            
            {/* Di động */}
            <div className="group">
              <div className="flex items-center mb-6 p-4 bg-gradient-to-r from-primary-50 to-primary-100 rounded-xl transition-all group-hover:shadow-md">
                <div className="w-12 h-12 bg-gradient-to-r from-primary-500 to-primary-600 rounded-xl flex items-center justify-center mr-3 shadow-lg">
                  <span className="text-white font-bold text-sm">5G</span>
                </div>
                <h3 className="font-bold text-gray-900 text-base">Di động</h3>
              </div>
              <div className="space-y-2 pl-2">
                <Link href="/di-dong/packages" className="block text-gray-600 hover:text-primary-600 hover:bg-primary-50 px-3 py-2 rounded-lg transition-all text-sm">Gói cước</Link>
                <Link href="/dien-thoai-thiet-bi" className="block text-gray-600 hover:text-primary-600 hover:bg-primary-50 px-3 py-2 rounded-lg transition-all text-sm">Điện thoại và sim</Link>
                <Link href="/di-dong/dich-vu-quoc-te" className="block text-gray-600 hover:text-primary-600 hover:bg-primary-50 px-3 py-2 rounded-lg transition-all text-sm">Dịch vụ quốc tế</Link>
              </div>
            </div>

            {/* Internet - TV - Camera */}
            <div className="group">
              <div className="flex items-center mb-6 p-4 bg-gradient-to-r from-primary-50 to-primary-100 rounded-xl transition-all group-hover:shadow-md">
                <div className="w-12 h-12 bg-gradient-to-r from-primary-500 to-primary-600 rounded-xl flex items-center justify-center mr-3 shadow-lg">
                  <svg className="w-6 h-6 text-white" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M21,6H3A1,1 0 0,0 2,7V17A1,1 0 0,0 3,18H21A1,1 0 0,0 22,17V7A1,1 0 0,0 21,6M20,16H4V8H20V16Z"/>
                  </svg>
                </div>
                <h3 className="font-bold text-gray-900 text-base">Internet - TV - Camera</h3>
              </div>
              <div className="space-y-2 pl-2">
                <Link href="internet-truyenhinh/internet" className="block text-gray-600 hover:text-primary-600 hover:bg-primary-50 px-3 py-2 rounded-lg transition-all text-sm">Internet</Link>
                <Link href="/internet-truyenhinh/truyen-hinh" className="block text-gray-600 hover:text-primary-600 hover:bg-primary-50 px-3 py-2 rounded-lg transition-all text-sm">Truyền hình MyTV</Link>
                <Link href="/internet-truyenhinh/camera" className="block text-gray-600 hover:text-primary-600 hover:bg-primary-50 px-3 py-2 rounded-lg transition-all text-sm">Camera</Link>
                <Link href="/internet-truyenhinh/combo" className="block text-gray-600 hover:text-primary-600 hover:bg-primary-50 px-3 py-2 rounded-lg transition-all text-sm">Combo</Link>
              </div>
            </div>

            {/* Thiết bị */}
            <div className="group">
              <div className="flex items-center mb-6 p-4 bg-gradient-to-r from-primary-50 to-primary-100 rounded-xl transition-all group-hover:shadow-md">
                <div className="w-12 h-12 bg-gradient-to-r from-primary-500 to-primary-600 rounded-xl flex items-center justify-center mr-3 shadow-lg">
                  <svg className="w-6 h-6 text-white" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M17,7H22V17H17V19A1,1 0 0,0 18,20H20V22H4V20H6A1,1 0 0,0 7,19V17H2V7H7C7,6.31 7.18,5.65 7.5,5.1L4.5,2.1L5.91,0.68L8.91,3.68C9.61,3.25 10.43,3 11.33,3H12.67C13.57,3 14.39,3.25 15.09,3.68L18.09,0.68L19.5,2.1L16.5,5.1C16.82,5.65 17,6.31 17,7M15,7A3,3 0 0,0 12,4A3,3 0 0,0 9,7H15M9,17H15V19H9V17Z"/>
                  </svg>
                </div>
                <h3 className="font-bold text-gray-900 text-base">Thiết bị</h3>
              </div>
              <div className="space-y-2 pl-2">
                <Link href="/dien-thoai-thiet-bi" className="block text-gray-600 hover:text-primary-600 hover:bg-primary-50 px-3 py-2 rounded-lg transition-all text-sm">Camera, Box truyền hình, Mesh</Link>
              </div>
            </div>

            {/* Dịch vụ doanh nghiệp */}
            <div className="group xl:col-span-1 col-span-2">
              <div className="flex items-center mb-6 p-4 bg-gradient-to-r from-primary-50 to-primary-100 rounded-xl transition-all group-hover:shadow-md">
                <div className="w-12 h-12 bg-gradient-to-r from-primary-500 to-primary-600 rounded-xl flex items-center justify-center mr-3 shadow-lg">
                  <svg className="w-6 h-6 text-white" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12,7V3H2V21H22V7H12M6,19H4V17H6V19M6,15H4V13H6V15M6,11H4V9H6V11M6,7H4V5H6V7M10,19H8V17H10V19M10,15H8V13H10V15M10,11H8V9H10V11M10,7H8V5H10V7M20,19H12V17H14V15H12V13H14V11H12V9H20V19M18,11H16V13H18V11M18,15H16V17H18V15Z"/>
                  </svg>
                </div>
                <h3 className="font-bold text-gray-900 text-base">Dịch vụ doanh nghiệp</h3>
              </div>
              <div className="grid grid-cols-1 xl:grid-cols-1 gap-4">
                <div>
                  <Link href="/giai-phap" className="text-sm font-semibold text-gray-800 mb-2 px-3">Công nghệ thông tin</Link>
                  <div className="space-y-1 mb-4">
                    <Link href="/giai-phap/demo" className="block text-xs text-gray-600 hover:text-primary-600 hover:bg-primary-50 px-3 py-1 rounded transition-all">VNPT-CA</Link>
                    <Link href="/giai-phap/demo" className="block text-xs text-gray-600 hover:text-primary-600 hover:bg-primary-50 px-3 py-1 rounded transition-all">VNPT-BHXH</Link>
                    <Link href="/giai-phap/demo" className="block text-xs text-gray-600 hover:text-primary-600 hover:bg-primary-50 px-3 py-1 rounded transition-all">VNPT-Invoice</Link>
                    <Link href="/giai-phap/demo" className="block text-xs text-gray-600 hover:text-primary-600 hover:bg-primary-50 px-3 py-1 rounded transition-all">VNPT-eKYC</Link>
                    <Link href="/giai-phap/demo" className="block text-xs text-gray-600 hover:text-primary-600 hover:bg-primary-50 px-3 py-1 rounded transition-all">VNPT-eContract</Link>
                  </div>
                </div>
                <div>
                  <Link href="/giai-phap" className="text-sm font-semibold text-gray-800 mb-2 px-3">Giải pháp viễn thông</Link>
                  <div className="space-y-1">
                    <Link href="/giai-phap/demo" className="block text-xs text-gray-600 hover:text-primary-600 hover:bg-primary-50 px-3 py-1 rounded transition-all">VNPT-SD-WAN</Link>
                    <Link href="/giai-phap/demo" className="block text-xs text-gray-600 hover:text-primary-600 hover:bg-primary-50 px-3 py-1 rounded transition-all">VNPT-VCC</Link>
                    <Link href="/giai-phap/demo" className="block text-xs text-gray-600 hover:text-primary-600 hover:bg-primary-50 px-3 py-1 rounded transition-all">Voice BrandName</Link>
                    <Link href="/giai-phap/demo" className="block text-xs text-gray-600 hover:text-primary-600 hover:bg-primary-50 px-3 py-1 rounded transition-all">Internet Leased Line</Link>
                  </div>
                </div>
              </div>
            </div>

            {/* Chuyển đổi số */}
            <div className="group xl:col-span-1 col-span-2">
              <div className="flex items-center mb-6 p-4 bg-gradient-to-r from-primary-50 to-primary-100 rounded-xl transition-all group-hover:shadow-md">
                <div className="w-12 h-12 bg-gradient-to-r from-primary-500 to-primary-600 rounded-xl flex items-center justify-center mr-3 shadow-lg">
                  <svg className="w-6 h-6 text-white" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M13,9H18.5L13,3.5V9M6,2H14L20,8V20A2,2 0 0,1 18,22H6C4.89,22 4,21.1 4,20V4C4,2.89 4.89,2 6,2M15,18V16H6V18H15M18,14V12H6V14H18Z"/>
                  </svg>
                </div>
                <h3 className="font-bold text-gray-900 text-base">Chuyển đổi số</h3>
              </div>
              <div className="grid grid-cols-1 xl:grid-cols-1 gap-4">
                <div>
                  <Link href="/giai-phap" className="text-sm font-semibold text-gray-800 mb-2 px-3">Chính phủ điện tử</Link>
                  <div className="space-y-1 mb-4">
                    <Link href="/giai-phap/demo" className="block text-xs text-gray-600 hover:text-primary-600 hover:bg-primary-50 px-3 py-1 rounded transition-all">VNPT-iOffice</Link>
                    <Link href="/giai-phap/demo" className="block text-xs text-gray-600 hover:text-primary-600 hover:bg-primary-50 px-3 py-1 rounded transition-all">VNPT-iGate</Link>
                    <Link href="/giai-phap/demo" className="block text-xs text-gray-600 hover:text-primary-600 hover:bg-primary-50 px-3 py-1 rounded transition-all">VNPT-Portal</Link>
                  </div>
                </div>
                <div>
                  <Link href="/giai-phap" className="text-sm font-semibold text-gray-800 mb-2 px-3">Giáo dục & Y tế</Link>
                  <div className="space-y-1">
                    <Link href="/giai-phap/demo" className="block text-xs text-gray-600 hover:text-primary-600 hover:bg-primary-50 px-3 py-1 rounded transition-all">vnEDU</Link>
                    <Link href="/giai-phap/demo" className="block text-xs text-gray-600 hover:text-primary-600 hover:bg-primary-50 px-3 py-1 rounded transition-all">VNPT HIS</Link>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Bottom Links */}
          <div className="mt-8 pt-6 border-t border-gray-100">
            <div className="flex flex-wrap gap-6 text-sm">
              <Link href="/ho-tro-khach-hang/cau-hoi-thuong-gap" className="text-gray-600 hover:text-primary-600 transition-colors">Câu hỏi thường gặp</Link>
              <Link href="/ho-tro-khach-hang/cua-hang" className="text-gray-600 hover:text-primary-600 transition-colors">Cửa hàng</Link>
              <Link href="/ho-tro-khach-hang/chat-online" className="text-gray-600 hover:text-primary-600 transition-colors">Chat online</Link>
              <Link href="/ho-tro-khach-hang/tai-ve" className="text-gray-600 hover:text-primary-600 transition-colors">Tải về</Link>
            </div>
          </div>
        </div>
      </div>
      {/* Desktop Help Dropdown Menu */}
      <div 
        className="absolute top-full left-0 w-full bg-white shadow-lg z-50 transition-all duration-300 border-t border-gray-100 hidden lg:block"
        onMouseEnter={() => setIsHelpDropdownOpen(true)}
        onMouseLeave={() => setIsHelpDropdownOpen(false)}
        style={{
          opacity: isHelpDropdownOpen ? 1 : 0,
          visibility: isHelpDropdownOpen ? 'visible' : 'hidden',
          transform: isHelpDropdownOpen ? 'translateY(0)' : 'translateY(-10px)'
        }}
      >
        <div className="max-w-7xl mx-auto px-6 py-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            
            {/* Menu con 1 */}
            <div className="bg-blue-50 rounded-lg p-6">
              <div className="flex items-center mb-4">
                <div className="w-12 h-12 bg-gradient-to-r from-primary-500 to-primary-600 rounded-xl flex items-center justify-center mr-3 shadow-lg">
                  <svg className="w-6 h-6 text-white" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12,3C6.5,3 2,6.58 2,11C2.05,13.15 3.06,15.17 4.75,16.5C4.75,17.1 4.33,18.67 2,21C4.37,20.89 6.64,20 8.47,18.5C9.61,18.83 10.81,19 12,19C17.5,19 22,15.42 22,11C22,6.58 17.5,3 12,3M12,17C7.58,17 4,14.31 4,11C4,7.69 7.58,5 12,5C16.42,5 20,7.69 20,11C20,14.31 16.42,17 12,17Z"/>
                  </svg>
                </div>
                <h3 className="font-bold text-gray-900 text-base">Tư vấn khách hàng</h3>
              </div>
              <div className="space-y-2 pl-2">
                <Link href="#" className="block text-gray-600 hover:text-primary-600 hover:bg-primary-50 px-3 py-2 rounded-lg transition-all text-sm">Cửa hàng gần nhất</Link>
                <Link href="#" className="block text-gray-600 hover:text-primary-600 hover:bg-primary-50 px-3 py-2 rounded-lg transition-all text-sm">Tổng đài hỗ trợ</Link>
                <Link href="#" className="block text-gray-600 hover:text-primary-600 hover:bg-primary-50 px-3 py-2 rounded-lg transition-all text-sm">Chat trực tuyến</Link>
              </div>
            </div>

            {/* Menu con 2 */}
            <div className="bg-blue-50 rounded-lg p-6">
              <div className="flex items-center mb-4">
                <div className="w-12 h-12 bg-gradient-to-r from-primary-500 to-primary-600 rounded-xl flex items-center justify-center mr-3 shadow-lg">
                  <svg className="w-6 h-6 text-white" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12,15.5A3.5,3.5 0 0,1 8.5,12A3.5,3.5 0 0,1 12,8.5A3.5,3.5 0 0,1 15.5,12A3.5,3.5 0 0,1 12,15.5M19.43,12.97C19.47,12.65 19.5,12.33 19.5,12C19.5,11.67 19.47,11.34 19.43,11L21.54,9.37C21.73,9.22 21.78,8.95 21.66,8.73L19.66,5.27C19.54,5.05 19.27,4.96 19.05,5.05L16.56,6.05C16.04,5.66 15.5,5.32 14.87,5.07L14.5,2.42C14.46,2.18 14.25,2 14,2H10C9.75,2 9.54,2.18 9.5,2.42L9.13,5.07C8.5,5.32 7.96,5.66 7.44,6.05L4.95,5.05C4.73,4.96 4.46,5.05 4.34,5.27L2.34,8.73C2.21,8.95 2.27,9.22 2.46,9.37L4.57,11C4.53,11.34 4.5,11.67 4.5,12C4.5,12.33 4.53,12.65 4.57,12.97L2.46,14.63C2.27,14.78 2.21,15.05 2.34,15.27L4.34,18.73C4.46,18.95 4.73,19.03 4.95,18.95L7.44,17.94C7.96,18.34 8.5,18.68 9.13,18.93L9.5,21.58C9.54,21.82 9.75,22 10,22H14C14.25,22 14.46,21.82 14.5,21.58L14.87,18.93C15.5,18.67 16.04,18.34 16.56,17.94L19.05,18.95C19.27,19.03 19.54,18.95 19.66,18.73L21.66,15.27C21.78,15.05 21.73,14.78 21.54,14.63L19.43,12.97Z"/>
                  </svg>
                </div>
                <h3 className="font-bold text-gray-900 text-base">Tài liệu & Hướng dẫn</h3>
              </div>
              <div className="space-y-2 pl-2">
                <Link href="/tai-ve" className="block text-gray-600 hover:text-primary-600 hover:bg-primary-50 px-3 py-2 rounded-lg transition-all text-sm">Tải Về</Link>
                <Link href="#" className="block text-gray-600 hover:text-primary-600 hover:bg-primary-50 px-3 py-2 rounded-lg transition-all text-sm">Video hướng dẫn</Link>
                <Link href="/ho-tro-khach-hang/cau-hoi-thuong-gap" className="block text-gray-600 hover:text-primary-600 hover:bg-primary-50 px-3 py-2 rounded-lg transition-all text-sm">Câu hỏi thường gặp</Link>
              </div>
            </div>
          </div>
        </div>
      </div>
      {/* Mobile Menu - Full Width Background */}
      <div 
        className={`lg:hidden absolute top-full left-0 w-full bg-white shadow-2xl z-50 transition-all duration-300 border-t border-gray-100 ${
          isMobileMenuOpen ? 'opacity-100 visible' : 'opacity-0 invisible'
        }`}
        style={{
          transform: isMobileMenuOpen ? 'translateY(0)' : 'translateY(-10px)'
        }}
      >
        {/* Content Container Inside */}
        <div className="max-w-7xl mx-auto px-4 py-6">
          <div className="max-h-96 overflow-y-auto">
            <div className="space-y-4">
              
              <div className="border-b border-gray-100 pb-4">
                <Link href="/" className="w-full flex items-center justify-between text-gray-700 hover:text-primary-600 py-3 text-sm font-medium transition-colors">
                  <span>Trang chủ</span>
                </Link>
              </div>
              
              <div className="border-b border-gray-100 pb-4">
                <Link href="/tin-tuc" className="w-full flex items-center justify-between text-gray-700 hover:text-primary-600 py-3 text-sm font-medium transition-colors">
                  <span>Tin tức sự kiện</span>
                </Link>
              </div>

              <div className="border-b border-gray-100 pb-4">
                <button 
                  onClick={() => toggleMobileSubmenu('products')}
                  className="w-full flex items-center justify-between text-gray-700 hover:text-primary-600 py-3 text-sm font-medium transition-colors"
                >
                  <span>Sản phẩm dịch vụ</span>
                  <svg 
                    className={`w-4 h-4 transition-transform ${activeMobileSubmenu === 'products' ? 'rotate-180' : ''}`} 
                    fill="none" 
                    stroke="currentColor" 
                    viewBox="0 0 24 24"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                </button>
                
                {activeMobileSubmenu === 'products' && (
                  <div className="mt-3 space-y-3 pl-4">
                    {/* Di động */}
                    <div className="bg-primary-50 rounded-lg p-3">
                      <h4 className="font-semibold text-gray-900 mb-2 text-sm">Di động</h4>
                      <div className="space-y-1">
                        <Link href="/di-dong/packages" className="block text-xs text-gray-600 hover:text-primary-600 py-1">Gói cước</Link>
                        <Link href="/dien-thoai-thiet-bi" className="block text-xs text-gray-600 hover:text-primary-600 py-1">Điện thoại và sim</Link>
                        <Link href="/di-dong/dich-vu-quoc-te" className="block text-xs text-gray-600 hover:text-primary-600 py-1">Dịch vụ quốc tế</Link>
                      </div>
                    </div>

                    {/* Internet - TV - Camera */}
                    <div className="bg-primary-50 rounded-lg p-3">
                      <h4 className="font-semibold text-gray-900 mb-2 text-sm">Internet - TV - Camera</h4>
                      <div className="space-y-1">
                        <Link href="/internet" className="block text-xs text-gray-600 hover:text-primary-600 py-1">Internet</Link>
                        <Link href="/truyen-hinh-mytv" className="block text-xs text-gray-600 hover:text-primary-600 py-1">Truyền hình MyTV</Link>
                        <Link href="/camera" className="block text-xs text-gray-600 hover:text-primary-600 py-1">Camera</Link>
                        <Link href="/combo" className="block text-xs text-gray-600 hover:text-primary-600 py-1">Combo</Link>
                      </div>
                    </div>

                    {/* Thiết bị */}
                    <div className="bg-primary-50 rounded-lg p-3">
                      <h4 className="font-semibold text-gray-900 mb-2 text-sm">Thiết bị</h4>
                      <div className="space-y-1">
                        <Link href="/thiet-bi/camera-box-mesh" className="block text-xs text-gray-600 hover:text-primary-600 py-1">Camera, Box truyền hình, Mesh</Link>
                      </div>
                    </div>

                    {/* Doanh nghiệp */}
                    <div className="bg-primary-50 rounded-lg p-3">
                      <h4 className="font-semibold text-gray-900 mb-2 text-sm">Dịch vụ doanh nghiệp</h4>
                      <div className="space-y-1">
                        <Link href="/giai-phap/demo" className="block text-xs text-gray-600 hover:text-primary-600 py-1">VNPT-CA</Link>
                        <Link href="/giai-phap/demo" className="block text-xs text-gray-600 hover:text-primary-600 py-1">VNPT-Invoice</Link>
                        <Link href="/giai-phap/demo" className="block text-xs text-gray-600 hover:text-primary-600 py-1">VNPT-VCC</Link>
                        <Link href="/giai-phap/demo" className="block text-xs text-gray-600 hover:text-primary-600 py-1">Internet Leased Line</Link>
                      </div>
                    </div>

                    {/* Chuyển đổi số */}
                    <div className="bg-primary-50 rounded-lg p-3">
                      <h4 className="font-semibold text-gray-900 mb-2 text-sm">Chuyển đổi số</h4>
                      <div className="space-y-1">
                        <Link href="/giai-phap/demo" className="block text-xs text-gray-600 hover:text-primary-600 py-1">VNPT-iOffice</Link>
                        <Link href="/giai-phap/demo" className="block text-xs text-gray-600 hover:text-primary-600 py-1">vnEDU</Link>
                        <Link href="/giai-phap/demo" className="block text-xs text-gray-600 hover:text-primary-600 py-1">VNPT HIS</Link>
                      </div>
                    </div>
                  </div>
                )}
              </div>

              {/* Hỗ trợ khách hàng */}
              <div className="border-b border-gray-100 pb-4">
                <button 
                  onClick={() => toggleMobileSubmenu('support')}
                  className="w-full flex items-center justify-between text-gray-700 hover:text-primary-600 py-3 text-sm font-medium transition-colors"
                >
                  <span>Hỗ trợ khách hàng</span>
                  <svg 
                    className={`w-4 h-4 transition-transform ${activeMobileSubmenu === 'support' ? 'rotate-180' : ''}`} 
                    fill="none" 
                    stroke="currentColor" 
                    viewBox="0 0 24 24"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                </button>
                
                {activeMobileSubmenu === 'support' && (
                  <div className="mt-3 space-y-1 pl-4">
                    <Link href="/ho-tro-khach-hang/cau-hoi-thuong-gap" className="block text-xs text-gray-600 hover:text-primary-600 py-1">Câu hỏi thường gặp</Link>
                    <Link href="/ho-tro-khach-hang/cua-hang" className="block text-xs text-gray-600 hover:text-primary-600 py-1">Cửa hàng</Link>
                    <Link href="/ho-tro-khach-hang/chat-online" className="block text-xs text-gray-600 hover:text-primary-600 py-1">Chat online</Link>
                    <Link href="/tai-ve" className="block text-xs text-gray-600 hover:text-primary-600 py-1">Tải về</Link>
                  </div>
                )}
              </div>

            </div>
          </div>
        </div>
      </div>

      <style jsx>{`
        /* Primary color utilities */
        .text-primary-600 { color: var(--color-primary-600, #084B87); }
        .bg-primary-50 { background-color: var(--color-primary-50, #F0F8FF); }
        .bg-primary-100 { background-color: var(--color-primary-100, #E8F4FD); }
        .bg-primary-500 { background-color: var(--color-primary-500, #0A65B7); }
        .bg-primary-600 { background-color: var(--color-primary-600, #084B87); }
        .border-primary-600 { border-color: var(--color-primary-600, #084B87); }
        
        .hover\\:text-primary-600:hover { color: var(--color-primary-600, #084B87); }
        .hover\\:bg-primary-50:hover { background-color: var(--color-primary-50, #F0F8FF); }
        
        .from-primary-50 { --tw-gradient-from: var(--color-primary-50, #F0F8FF); }
        .to-primary-100 { --tw-gradient-to: var(--color-primary-100, #E8F4FD); }
        .from-primary-500 { --tw-gradient-from: var(--color-primary-500, #0A65B7); }
        .to-primary-600 { --tw-gradient-to: var(--color-primary-600, #084B87); }
      `}</style>
    </header>
  );
};

export default Header;
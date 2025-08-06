"use client";
import React, { useState } from 'react';
import Image from 'next/image';

// Define types for better type safety
type AboutTabKey = 'overview' | 'history' | 'mission' | 'network' | 'awards';
type QualityTabKey = 'overview' | 'network' | 'customer' | 'innovation' | 'security';
type MainTabKey = 'about' | 'quality';

interface ContentItem {
  title: string;
  content: string[];
}

interface SidebarTab {
  id: string;
  label: string;
}

const AboutPage = () => {
  const [activeMainTab, setActiveMainTab] = useState<MainTabKey>('about');
  const [activeSidebarTab, setActiveSidebarTab] = useState<string>('overview');

  const aboutContent: Record<AboutTabKey, ContentItem> = {
    overview: {
      title: "Danh hiệu - Giải thương quốc tế",
      content: [
        "• Top 15 doanh nghiệp viễn thông phát triển nhanh nhất thế giới",
        "• Xếp thứ 28 trên top 150 nhà mạng có giá trị nhất thế giới, với giá trị thương hiệu đạt 5,8 tỷ USD, đứng số 1 tại Đông Nam Á và thứ 5 tại Châu Á",
        "• Chứng nhận 'Best in Test' từ Công ty đo kiểm viễn thông hàng đầu thế giới Umlaut 2020",
        "• Giải Bạc sản phẩm viễn thông mới xuất sắc nhất của giải thương Kinh doanh quốc tế 2020 cho gói data siêu tốc ST15K",
        "• Nhà cung cấp dịch vụ cơ bản tại các thị trường đang phát triển năm 2019 và Nhà cung cấp dịch vụ data di động tốt nhất Việt Nam – 2019 (Frost & Sullivan)",
        "• Giải bạc hạng mục 'Dịch vụ khách hàng mới của năm' trong hệ thống giải thưởng quốc tế Stevie Awards 2014 cho Dịch vụ tổng đài tiếng dân tộc."
      ]
    },
    history: {
      title: "Lịch sử phát triển",
      content: [
        "• 1995: Thành lập Tổng công ty Bưu chính Viễn thông Việt Nam",
        "• 2003: Chuyển đổi thành Tập đoàn Bưu chính Viễn thông Việt Nam (VNPT)",
        "• 2009: Ra mắt thương hiệu Viettel với slogan 'Tiên phong số hóa'",
        "• 2012: Mở rộng ra thị trường quốc tế với Viettel Global",
        "• 2015: Triển khai mạng 4G trên toàn quốc",
        "• 2020: Thương mại hóa mạng 5G đầu tiên tại Việt Nam",
        "• 2023: Trở thành nhà mạng số 1 Việt Nam về chất lượng dịch vụ"
      ]
    },
    mission: {
      title: "Sứ mệnh & Tầm nhìn",
      content: [
        "• Sứ mệnh: Kết nối mọi người, mọi lúc, mọi nơi với công nghệ tiên tiến nhất",
        "• Tầm nhìn: Trở thành nhà cung cấp dịch vụ số hàng đầu khu vực",
        "• Giá trị cốt lõi: Khách hàng là trung tâm, Đổi mới sáng tạo, Chính trực minh bạch",
        "• Cam kết: Mang đến trải nghiệm tốt nhất cho khách hàng",
        "• Phát triển bền vững: Hài hòa lợi ích doanh nghiệp và xã hội",
        "• Trách nhiệm xã hội: Đóng góp tích cực cho sự phát triển của cộng đồng"
      ]
    },
    network: {
      title: "Mạng lưới & Hạ tầng",
      content: [
        "• Phủ sóng 100% các tỉnh thành trên toàn quốc",
        "• Hệ thống trạm BTS: Hơn 70,000 trạm phủ sóng",
        "• Mạng lưới cáp quang: 500,000 km cáp quang trên toàn quốc",
        "• Hạ tầng 5G: Triển khai tại 63 tỉnh thành",
        "• Data Center: 15 trung tâm dữ liệu hiện đại",
        "• Mạng lưới quốc tế: Kết nối 200+ quốc gia và vùng lãnh thổ"
      ]
    },
    awards: {
      title: "Giải thưởng & Chứng nhận",
      content: [
        "• Chứng nhận ISO 9001:2015 về hệ thống quản lý chất lượng",
        "• Chứng nhận ISO 27001:2013 về an toàn thông tin",
        "• Giải thưởng 'Doanh nghiệp viễn thông xuất sắc châu Á 2023'",
        "• Top 10 nhà mạng di động tốt nhất thế giới (OpenSignal 2023)",
        "• Giải thưởng 'Sản phẩm công nghệ số xuất sắc' năm 2022",
        "• Chứng nhận Green IT từ Bộ Thông tin và Truyền thông"
      ]
    }
  };

  const serviceQualityContent: Record<QualityTabKey, ContentItem> = {
    overview: {
      title: "Chất lượng dịch vụ tổng quan",
      content: [
        "• Tỷ lệ hài lòng khách hàng: 98.5% (2023)",
        "• Thời gian phản hồi trung bình: < 30 giây",
        "• Độ phủ sóng 4G: 99.8% dân số",
        "• Độ phủ sóng 5G: 85% dân số tại các thành phố lớn",
        "• Chất lượng cuộc gọi: 99.9% thành công",
        "• Tốc độ Internet: Trung bình 50Mbps trên toàn quốc"
      ]
    },
    network: {
      title: "Chất lượng mạng lưới",
      content: [
        "• Độ ổn định mạng: 99.95% uptime",
        "• Latency trung bình: < 20ms trong nước",
        "• Băng thông quốc tế: 2.5 Tbps",
        "• Tỷ lệ rớt cuộc gọi: < 0.1%",
        "• Chất lượng video streaming: 4K/8K hỗ trợ đầy đủ",
        "• Gaming latency: < 10ms cho game online"
      ]
    },
    customer: {
      title: "Dịch vụ khách hàng",
      content: [
        "• Tổng đài 24/7: 18001260 - miễn phí",
        "• Thời gian chờ trung bình: < 15 giây",
        "• Tỷ lệ giải quyết ngay lần đầu: 85%",
        "• Kênh hỗ trợ: Hotline, Chat, Email, App",
        "• Đánh giá trung bình: 4.8/5 sao",
        "• Nhân viên được đào tạo chuyên nghiệp"
      ]
    },
    innovation: {
      title: "Đổi mới & Công nghệ",
      content: [
        "• Đầu tư R&D: 5% doanh thu hàng năm",
        "• Công nghệ AI: Tích hợp trong 80% dịch vụ",
        "• IoT Platform: Hỗ trợ 10 triệu thiết bị",
        "• Cloud Computing: 15 data center hiện đại",
        "• Blockchain: Triển khai trong thanh toán số",
        "• 5G Innovation Lab: Nghiên cứu ứng dụng mới"
      ]
    },
    security: {
      title: "An toàn & Bảo mật",
      content: [
        "• Chứng nhận ISO 27001:2013",
        "• Hệ thống giám sát 24/7",
        "• Mã hóa end-to-end cho tất cả dữ liệu",
        "• Tuân thủ GDPR và luật bảo vệ dữ liệu",
        "• SOC (Security Operations Center) hiện đại",
        "• Định kỳ kiểm tra bảo mật hàng quý"
      ]
    }
  };

  const getCurrentContent = (): ContentItem => {
    if (activeMainTab === 'about') {
      return aboutContent[activeSidebarTab as AboutTabKey] || aboutContent.overview;
    } else {
      return serviceQualityContent[activeSidebarTab as QualityTabKey] || serviceQualityContent.overview;
    }
  };

  const getSidebarTabs = (): SidebarTab[] => {
    if (activeMainTab === 'about') {
      return [
        { id: 'overview', label: 'Tổng quan' },
        { id: 'history', label: 'Lịch sử' },
        { id: 'mission', label: 'Sứ mệnh' },
        { id: 'network', label: 'Mạng lưới' },
        { id: 'awards', label: 'Giải thưởng' }
      ];
    } else {
      return [
        { id: 'overview', label: 'Tổng quan' },
        { id: 'network', label: 'Mạng lưới' },
        { id: 'customer', label: 'Khách hàng' },
        { id: 'innovation', label: 'Đổi mới' },
        { id: 'security', label: 'Bảo mật' }
      ];
    }
  };

  const handleMainTabChange = (tab: MainTabKey) => {
    setActiveMainTab(tab);
    setActiveSidebarTab('overview'); // Reset to overview when switching main tabs
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <div className="relative h-96 md:h-[500px] overflow-hidden">
        <Image
          src="/images/about/vnpt-headquarters.jpg"
          alt="VNPT Headquarters"
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-black/30"></div>
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="text-center text-white">
            <h1 className="text-4xl md:text-6xl font-bold mb-4">VNPT</h1>
            <p className="text-xl md:text-2xl">Tiên phong số hóa - Kết nối tương lai</p>
          </div>
        </div>
      </div>

      {/* Main Tabs */}
      <div className="bg-white border-b">
        <div className="max-w-7xl mx-auto">
          <div className="flex">
            <button
              onClick={() => handleMainTabChange('about')}
              className={`flex-1 py-4 px-6 text-center font-semibold transition-all duration-300 ${
                activeMainTab === 'about'
                  ? 'bg-red-600 text-white'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              <div className="flex items-center justify-center">
                <svg className="w-5 h-5 mr-2" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 2L2 7v10c0 5.55 3.84 9.739 9 11 5.16-1.261 9-5.45 9-11V7l-10-5z"/>
                </svg>
                GIỚI THIỆU CHUNG
              </div>
            </button>
            <button
              onClick={() => handleMainTabChange('quality')}
              className={`flex-1 py-4 px-6 text-center font-semibold transition-all duration-300 ${
                activeMainTab === 'quality'
                  ? 'bg-red-600 text-white'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              <div className="flex items-center justify-center">
                <svg className="w-5 h-5 mr-2" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
                </svg>
                CHẤT LƯỢNG DỊCH VỤ
              </div>
            </button>
          </div>
        </div>
      </div>

      {/* Content Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          
          {/* Main Content */}
          <div className="lg:col-span-3">
            <div className="bg-white rounded-2xl shadow-lg p-8">
              <h2 className="text-3xl font-bold text-gray-900 mb-8">
                {getCurrentContent().title}
              </h2>
              
              <div className="space-y-4">
                {getCurrentContent().content.map((item: string, index: number) => (
                  <div key={index} className="flex items-start">
                    <div className="flex-shrink-0 w-2 h-2 bg-blue-600 rounded-full mt-3 mr-4"></div>
                    <p className="text-gray-700 leading-relaxed text-lg">
                      {item.replace('•', '').trim()}
                    </p>
                  </div>
                ))}
              </div>

              {/* Stats Cards */}
              <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="bg-gradient-to-r from-blue-50 to-blue-100 rounded-xl p-6 text-center">
                  <div className="text-3xl font-bold text-blue-600 mb-2">70M+</div>
                  <div className="text-gray-700 font-medium">Thuê bao di động</div>
                </div>
                <div className="bg-gradient-to-r from-green-50 to-green-100 rounded-xl p-6 text-center">
                  <div className="text-3xl font-bold text-green-600 mb-2">15M+</div>
                  <div className="text-gray-700 font-medium">Thuê bao Internet</div>
                </div>
                <div className="bg-gradient-to-r from-purple-50 to-purple-100 rounded-xl p-6 text-center">
                  <div className="text-3xl font-bold text-purple-600 mb-2">63/63</div>
                  <div className="text-gray-700 font-medium">Tỉnh thành phủ sóng</div>
                </div>
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-2xl shadow-lg p-6 sticky top-8">
              <h3 className="text-lg font-bold text-gray-900 mb-6">
                Danh mục
              </h3>
              
              <div className="space-y-2">
                {getSidebarTabs().map((tab) => (
                  <button
                    key={tab.id}
                    onClick={() => setActiveSidebarTab(tab.id)}
                    className={`w-full text-left px-4 py-3 rounded-lg transition-all duration-300 ${
                      activeSidebarTab === tab.id
                        ? 'bg-blue-600 text-white shadow-md'
                        : 'text-gray-700 hover:bg-blue-50 hover:text-blue-600'
                    }`}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>

              {/* Contact Info */}
              <div className="mt-8 pt-6 border-t border-gray-200">
                <h4 className="font-semibold text-gray-900 mb-4">Liên hệ</h4>
                <div className="space-y-3">
                  <div className="flex items-center text-sm text-gray-600">
                    <svg className="w-4 h-4 mr-2" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M6.62,10.79C8.06,13.62 10.38,15.94 13.21,17.38L15.41,15.18C15.69,14.9 16.08,14.82 16.43,14.93C17.55,15.3 18.75,15.5 20,15.5A1,1 0 0,1 21,16.5V20A1,1 0 0,1 20,21A17,17 0 0,1 3,4A1,1 0 0,1 4,3H7.5A1,1 0 0,1 8.5,4C8.5,5.25 8.7,6.45 9.07,7.57C9.18,7.92 9.1,8.31 8.82,8.59L6.62,10.79Z"/>
                    </svg>
                    18001260
                  </div>
                  <div className="flex items-center text-sm text-gray-600">
                    <svg className="w-4 h-4 mr-2" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M20,8L12,13L4,8V6L12,11L20,6M20,4H4C2.89,4 2,4.89 2,6V18A2,2 0 0,0 4,20H20A2,2 0 0,0 22,18V6C22,4.89 21.1,4 20,4Z"/>
                    </svg>
                    info@vnpt.vn
                  </div>
                  <div className="flex items-start text-sm text-gray-600">
                    <svg className="w-4 h-4 mr-2 mt-0.5" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M12,11.5A2.5,2.5 0 0,1 9.5,9A2.5,2.5 0 0,1 12,6.5A2.5,2.5 0 0,1 14.5,9A2.5,2.5 0 0,1 12,11.5M12,2A7,7 0 0,0 5,9C5,14.25 12,22 12,22C12,22 19,14.25 19,9A7,7 0 0,0 12,2Z"/>
                    </svg>
                    <span>57 Huỳnh Thúc Kháng, Đống Đa, Hà Nội</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};

export default AboutPage;
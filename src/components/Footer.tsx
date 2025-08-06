"use client";

export default function Footer() {
  return (
    <footer className="bg-white border-t-0 text-sm text-gray-700 mt-16">
      {/* Phần thông tin và menu chính */}
      <div className="container max-w-7xl mx-auto px-4 py-8">
        {/* Logo + mô tả */}
        <div className="flex flex-col md:flex-row md:items-start md:gap-6">
          <div className="mb-6 md:mb-0 md:w-1/4 flex-shrink-0">
            <div className="flex items-center gap-3 mb-3">
              {/* Logo: thay ảnh nếu có */}
              <span className="text-red-600 font-bold text-2xl leading-none">viettel</span>
              <span className="text-xs text-gray-600 font-normal">telecom</span>
            </div>
            <div className="font-semibold">
              Website mua sắm online chính thức của Viettel Telecom.
            </div>
            <div className="mt-2 text-xs text-gray-500">
              Cơ quan chủ quản: Tổng Công ty Viễn thông Viettel (Viettel Telecom) - Chi nhánh Tập đoàn Công nghiệp - Viễn thông Quân đội.<br />
              Mã số doanh nghiệp: 0100109106-011 do Sở KH&ĐT TP Hà Nội cấp lần đầu ngày 18/07/2005, sửa đổi lần thứ 16 ngày 14/02/2025.<br />
              Chịu trách nhiệm nội dung: Ông Hoàng Trung Thành.
            </div>
          </div>
          {/* Menu các cột */}
          <div className="flex-1 grid grid-cols-2 md:grid-cols-4 gap-6">
            {/* Sản phẩm dịch vụ */}
            <div>
              <h4 className="font-bold mb-3 text-base text-gray-900">Sản phẩm dịch vụ</h4>
              <ul className="space-y-1">
                <li><a href="#" className="hover:underline">Dịch vụ Di động</a></li>
                <li><a href="#" className="hover:underline">Internet - Truyền hình</a></li>
                <li><a href="#" className="hover:underline">Điện thoại - Thiết bị thông minh</a></li>
                <li><a href="#" className="hover:underline">Dịch vụ quốc tế</a></li>
                <li><a href="#" className="hover:underline">Dịch vụ KH SME</a></li>
                <li><a href="#" className="hover:underline">Ứng dụng số</a></li>
              </ul>
            </div>
            {/* Tiện ích My Viettel */}
            <div>
              <h4 className="font-bold mb-3 text-base text-gray-900">Tiện ích My Viettel</h4>
              <ul className="space-y-1">
                <li><a href="#" className="hover:underline">Quản lý thông tin tài khoản</a></li>
                <li><a href="#" className="hover:underline">Chuyển sang trả sau</a></li>
                <li><a href="#" className="hover:underline">Đổi sim</a></li>
                <li><a href="#" className="hover:underline">Lan tỏa dịch vụ</a></li>
                <li><a href="#" className="hover:underline">Tìm kiếm cửa hàng Viettel</a></li>
                <li><a href="#" className="hover:underline">Chuẩn hóa thông tin</a></li>
                <li><a href="#" className="hover:underline">Tra cứu Nghị định 49</a></li>
                <li><a href="#" className="hover:underline">Đơn hàng của bạn</a></li>
              </ul>
            </div>
            {/* Tiện ích thanh toán & Viettel++ */}
            <div>
              <h4 className="font-bold mb-3 text-base text-gray-900">Tiện ích thanh toán</h4>
              <ul className="space-y-1 mb-3">
                <li><a href="#" className="hover:underline">Thanh toán cước/ Nạp tiền</a></li>
                <li><a href="#" className="hover:underline">Tra cứu Hóa đơn điện tử</a></li>
                <li><a href="#" className="hover:underline">Nạp thẻ cào</a></li>
              </ul>
              <h4 className="font-bold mb-2 text-base text-gray-900">Viettel++</h4>
              <ul className="space-y-1">
                <li><a href="#" className="hover:underline">Giới thiệu Viettel++</a></li>
                <li><a href="#" className="hover:underline">Thông tin hội viên</a></li>
                <li><a href="#" className="hover:underline">Ưu đãi chương trình</a></li>
              </ul>
            </div>
            {/* Điều khoản & Điều kiện sử dụng */}
            <div>
              <h4 className="font-bold mb-3 text-base text-gray-900">Điều khoản & Điều kiện sử dụng</h4>
              <ul className="space-y-1">
                <li><a href="#" className="hover:underline">Quản Lý Chất lượng Dịch vụ</a></li>
                <li><a href="#" className="hover:underline">Quy chế hoạt động TMĐT</a></li>
                <li><a href="#" className="hover:underline">Quy trình mua bán</a></li>
                <li><a href="#" className="hover:underline">Chính sách vận chuyển</a></li>
                <li><a href="#" className="hover:underline">Chính sách thanh toán</a></li>
                <li><a href="#" className="hover:underline">Chính sách đổi trả</a></li>
                <li><a href="#" className="hover:underline">Chính sách bảo mật</a></li>
                <li><a href="#" className="hover:underline">Chính sách giải quyết khiếu nại</a></li>
              </ul>
            </div>
          </div>
        </div>
      </div>
      {/* Social + Icon cuối trang */}
      <div className="container max-w-7xl mx-auto px-4 py-6">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div className="flex gap-3 mb-2 md:mb-0">
            {/* Social icons (thay icon svg nếu có, hoặc img trong public/) */}
            <a href="#" aria-label="Facebook" className="w-10 h-10 flex items-center justify-center rounded-full bg-blue-100 hover:bg-blue-200 text-blue-600">
              {/* <img src="/facebook.svg" ... /> */}
              <svg width={22} height={22} fill="currentColor" viewBox="0 0 24 24"><path d="M15.667 7.567h2.093V4.574A24.81 24.81 0 0 0 15.72 4.5C13.3 4.5 11.713 6.035 11.713 8.844v1.39H9v3.24h2.713V21h3.317v-7.526h2.236l.356-3.24h-2.592v-1.03c0-.937.252-1.567 1.638-1.567z" /></svg>
            </a>
            <a href="#" aria-label="Youtube" className="w-10 h-10 flex items-center justify-center rounded-full bg-red-100 hover:bg-red-200 text-red-600">
              <svg width={22} height={22} fill="currentColor" viewBox="0 0 24 24"><path d="M21.545 6.414a2.785 2.785 0 0 0-1.959-1.963C17.288 4 12 4 12 4s-5.288 0-7.586.451A2.785 2.785 0 0 0 2.454 6.414C2 8.712 2 12 2 12s0 3.288.454 5.586a2.785 2.785 0 0 0 1.959 1.963C6.712 20 12 20 12 20s5.288 0 7.586-.451a2.785 2.785 0 0 0 1.959-1.963C22 15.288 22 12 22 12s0-3.288-.455-5.586zM10 15.464V8.536L16.182 12 10 15.464z" /></svg>
            </a>
            <a href="#" aria-label="Zalo" className="w-10 h-10 flex items-center justify-center rounded-full bg-blue-50 hover:bg-blue-100 text-blue-500">
              {/* SVG hoặc img */}
              <svg width={22} height={22} fill="currentColor" viewBox="0 0 32 32"><ellipse cx="16" cy="16" rx="16" ry="16"/><text x="8" y="23" fill="#fff" fontSize="13" fontWeight="bold">Zalo</text></svg>
            </a>
          </div>
          <div className="flex gap-3 flex-wrap">
            {/* Icon chứng nhận, tuỳ ý đổi link/icon */}
            <img src="/cert1.png" alt="BQP" className="h-8" />
            <img src="/cert2.png" alt="BQP" className="h-8" />
            <img src="/cert3.png" alt="BCT" className="h-8" />
          </div>
        </div>
        {/* Bản quyền + logo nhỏ phải dưới cùng */}
        <div className="flex items-center justify-between mt-6 text-xs text-gray-400">
          <span>© Viettel Telecom 2015. All rights reserved.</span>
          <img src="/footer-logo-right.png" alt="Logo" className="h-8" />
        </div>
      </div>
    </footer>
  );
}

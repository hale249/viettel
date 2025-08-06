'use client';

type AppItem = {
  title: string;
  desc: string;
  img: string;
  link: string;
  large?: boolean;
};

const apps: AppItem[] = [
  {
    title: 'iMuzik',
    desc: 'Dịch vụ Imuzik nhạc chờ là dịch vụ cho phép cài đặt các bản nhạc, ca khúc hoặc những âm thanh độc đáo để người gọi đến được thưởng thức trong khi chờ người nghe nhấc máy. Với kho âm nhạc sống động, đa sắc màu bao gồm đầy đủ các thể loại âm nhạc trong và ngoài nước: nhạc trẻ, nhạc cách mạng, nhạc ngẫu hứng vui...',
    img: '/images/imuzik.png',
    link: '#',
    large: true,
  },
  {
    title: 'TV360',
    desc: 'TV360 là sản phẩm dịch vụ xem Truyền hình Online mọi lúc, mọi nơi. - Gần 200 kênh truyền hình trong nước & quốc tế, hơn 100.000+ VOD đặc sắc...',
    img: '/images/tv360.png',
    link: '#',
  },
  {
    title: 'My Viettel',
    desc: 'Ứng dụng My Viettel tích hợp các tiện ích tuyệt vời nhất cho khách hàng: Tra cứu thông tin, thanh toán, quản lý dịch vụ, đăng ký ưu đãi...',
    img: '/images/myviettel.png',
    link: '#',
  },
];

export default function UngDungSo() {
  return (
    <div className="w-full max-w-6xl mx-auto mt-8">
      <h2 className="text-2xl font-bold text-center mb-6">GIỚI THIỆU ỨNG DỤNG SỐ</h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="md:row-span-2 rounded-tl-[32px] rounded-tr-none rounded-bl-none rounded-br-[32px] bg-white border border-[#E41D32] flex flex-col overflow-hidden shadow-md"
             style={{ gridRow: 'span 2 / span 2' }}>
          <div className="h-48 md:h-56 w-full flex items-end">
            <img
              src={apps[0].img}
              alt={apps[0].title}
              className="w-full h-full object-cover"
            />
          </div>
          <div className="p-5 flex-1 flex flex-col">
            <h3 className="font-semibold text-lg mb-1">{apps[0].title}</h3>
            <p className="text-sm text-gray-700 mb-3 flex-1">{apps[0].desc}</p>
            <a href={apps[0].link} className="text-[#E41D32] font-semibold hover:underline mt-auto">
              Xem chi tiết
            </a>
          </div>
        </div>
        {apps.slice(1).map((item) => (
          <div
            key={item.title}
            className="rounded-tl-[32px] rounded-tr-none rounded-bl-none rounded-br-[32px] bg-white border border-[#E41D32] flex overflow-hidden shadow-md"
          >
            <div className="w-[40%] flex-shrink-0 h-full flex items-center justify-center p-3">
              <img src={item.img} alt={item.title} className="w-full h-20 object-contain" />
            </div>
            <div className="flex-1 p-4 flex flex-col">
              <h3 className="font-semibold text-lg mb-1">{item.title}</h3>
              <p className="text-sm text-gray-700 mb-2 line-clamp-2">{item.desc}</p>
              <a href={item.link} className="text-[#E41D32] font-semibold hover:underline mt-auto">
                Xem chi tiết
              </a>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

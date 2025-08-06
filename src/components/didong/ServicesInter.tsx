"use client";

import Image from "next/image";

const services = [
  {
    title: "Chuyển vùng quốc tế",
    image: "/images/newsdemo.png",
    href: "#",
  },
  {
    title: "Thoại quốc tế",
    image: "/images/newsdemo.png",
    href: "#",
  },
  {
    title: "Nhắn tin quốc tế",
    image: "/images/newsdemo.png",
    href: "#",
  },
];

const ServicesInter = () => {
  return (
    <div className="relative bg-gray-50 py-8 sm:py-12 lg:py-16">
      {/* Background wave */}
      <div className="absolute top-0 left-0 w-full overflow-hidden leading-[0]">
        <svg
          className="relative block w-full h-[40px] sm:h-[60px]"
          xmlns="http://www.w3.org/2000/svg"
          preserveAspectRatio="none"
          viewBox="0 0 1200 120"
        >
          <path
            d="M0,0V46.29c47.76,22,103.78,39,162,39,96.57,0,154.45-42.24,255-45,96.41-2.66,134.27,29.67,231,29,74.52-.51,119.12-27.16,205-35,50.86-4.77,98.38-1.24,147,8V0Z"
            className="fill-white"
          ></path>
        </svg>
      </div>

      <div className="max-w-7xl mx-auto px-3 sm:px-4 lg:px-8 z-10 relative">
        <h2 className="text-xl sm:text-2xl lg:text-3xl font-bold text-center mb-6 sm:mb-8 lg:mb-10 text-gray-900">
          Dịch vụ quốc tế
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 lg:gap-8">
          {services.map((item, idx) => (
            <div
              key={idx}
              className="bg-white rounded-xl sm:rounded-2xl overflow-hidden shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 border border-gray-100"
              style={{borderRadius: '1rem 1rem 1rem 0'}}
            >
              <div className="relative overflow-hidden">
                <Image
                  src={item.image}
                  alt={item.title}
                  width={500}
                  height={300}
                  className="w-full h-40 sm:h-48 lg:h-52 object-cover transition-transform duration-500 hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 hover:opacity-100 transition-opacity duration-300"></div>
              </div>
              <div className="p-4 sm:p-5 lg:p-6">
                <h3 className="text-base sm:text-lg font-semibold mb-3 sm:mb-4 text-gray-900 leading-tight">
                  {item.title}
                </h3>
                <a 
                  href={item.href} 
                  className="inline-flex items-center text-primary-600 text-sm sm:text-base font-medium hover:text-primary-700 transition-colors duration-300 group"
                >
                  Xem chi tiết
                  <svg 
                    className="w-4 h-4 ml-1 transform group-hover:translate-x-1 transition-transform duration-300" 
                    fill="none" 
                    stroke="currentColor" 
                    viewBox="0 0 24 24"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </a>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom Action */}
        <div className="text-center mt-8 sm:mt-10 lg:mt-12">
          <button className="bg-gradient-to-r from-primary-500 to-primary-600 text-white px-6 sm:px-8 py-3 sm:py-4 rounded-xl font-medium text-sm sm:text-base hover:from-primary-600 hover:to-primary-700 transition-all duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 group">
            Xem tất cả dịch vụ quốc tế
            <svg className="w-4 h-4 inline-block ml-2 transform group-hover:translate-x-1 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </button>
        </div>
      </div>

      <style jsx>{`
        /* Primary color utilities */
        .text-primary-600 { color: var(--color-primary-600, #084B87); }
        .text-primary-700 { color: var(--color-primary-700, #073A6B); }
        .bg-primary-500 { background-color: var(--color-primary-500, #0A65B7); }
        .bg-primary-600 { background-color: var(--color-primary-600, #084B87); }
        .bg-primary-700 { background-color: var(--color-primary-700, #073A6B); }
        
        .hover\\:text-primary-700:hover { color: var(--color-primary-700, #073A6B); }
        .hover\\:from-primary-600:hover { --tw-gradient-from: var(--color-primary-600, #084B87); }
        .hover\\:to-primary-700:hover { --tw-gradient-to: var(--color-primary-700, #073A6B); }
        
        .from-primary-500 { --tw-gradient-from: var(--color-primary-500, #0A65B7); }
        .to-primary-600 { --tw-gradient-to: var(--color-primary-600, #084B87); }
      `}</style>
    </div>
  );
};

export default ServicesInter;
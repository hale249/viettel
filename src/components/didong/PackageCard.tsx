import { FC } from "react";
import { FaWifi, FaPhone, FaSms, FaDotCircle } from "react-icons/fa";
import Link from "next/link";

export type PackageCardProps = {
  title: string;
  duration: string;
  data: string;
  phone: string;
  sms?: string;
  utilities?: string;
  price: string;
};

const PackageCard: FC<PackageCardProps> = ({
  title,
  duration,
  data,
  phone,
  sms,
  utilities,
  price,
}) => {
  return (
    <div className="bg-white rounded-[28px] rounded-bl-none shadow-sm border border-gray-200 overflow-hidden w-full flex flex-col justify-between">
      {/* Header */}
      <div className="bg-gradient-to-r from-[#0A65B7] to-[#0A65C7] px-4 py-3 text-white font-bold text-lg">
        {title} - {duration}
      </div>

      {/* Nội dung */}
      <div className="p-4 flex-1 space-y-2 text-sm text-gray-800">
        <div className="flex items-start gap-2">
          <FaWifi className="mt-1" />
          <span>
            Data: <strong>{data}</strong>
          </span>
        </div>

        <div className="flex items-start gap-2">
          <FaPhone className="mt-1" />
          <span>
            Thoại: <strong>{phone}</strong>
          </span>
        </div>

        {sms && (
          <div className="flex items-start gap-2">
            <FaSms className="mt-1" />
            <span>
              SMS: <strong>{sms}</strong>
            </span>
          </div>
        )}

        {utilities && (
          <div className="flex items-start gap-2">
            <FaDotCircle className="mt-1" />
            <span>
              Tiện ích: <strong>{utilities}</strong>
            </span>
          </div>
        )}
      </div>

      {/* Giá & nút */}
      <div className="p-4 border-t border-gray-100 text-center">
        <p className="text-xl font-semibold mb-3">{price}</p>
        <div className="flex justify-center gap-6 text-sm">
          <Link
  href="/dat-hang"
  className="border border-gray-400 px-4 py-1 rounded-tl-lg rounded-tr-lg rounded-br-lg transition hover:bg-gray-100 flex items-center justify-center"
>
  Đăng ký
</Link>
          <Link href="packages/demo" className="text-blue-600 hover:underline">Xem chi tiết</Link>
        </div>
      </div>
    </div>
  );
};

export default PackageCard;

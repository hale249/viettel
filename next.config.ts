import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    domains: ["viettel.socdo.com"], // 👈 cho phép tải ảnh từ domain backend
  },
};

export default nextConfig;

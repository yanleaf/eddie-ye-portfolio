import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    // 之後接後台 / CMS 時，把圖片來源網域加在這裡，例如：
    // remotePatterns: [{ protocol: "https", hostname: "images.example.com" }],
    remotePatterns: [],
  },
};

export default nextConfig;

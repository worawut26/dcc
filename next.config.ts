import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true,
  images: {
    unoptimized: true, // จำเป็นสำหรับ static export — Next.js Image Optimization ต้องการ server
  },
};

export default nextConfig;

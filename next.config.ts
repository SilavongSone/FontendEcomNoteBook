import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "res.cloudinary.com", // ใส่ domain จริงของ Cloudinary
        port: "",
        pathname: "/**", // รองรับทุก path
      },
      {
        protocol: "http",
        hostname: "example.com", // ถ้าใช้ example.com จริง
        port: "",
        pathname: "/images/**",
      },
    ],
  },
};

export default nextConfig;

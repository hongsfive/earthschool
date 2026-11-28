import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // 새 노래 그림책 영상 썸네일(유튜브)
  images: {
    remotePatterns: [{ protocol: 'https', hostname: 'i.ytimg.com' }],
  },
};

export default nextConfig;

import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  async redirects() {
    return [
      { source: "/gift/psn", destination: "/cartes-cadeaux", permanent: false },
      { source: "/gift/roblox", destination: "/cartes-cadeaux", permanent: false },
    ];
  },
};

export default nextConfig;

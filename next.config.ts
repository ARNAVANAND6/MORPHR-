import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  // Sample product art is SVG. Remove this once you switch to real product photos.
  images: { unoptimized: true },
};

export default nextConfig;

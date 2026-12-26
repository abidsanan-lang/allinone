import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Every page on this site is prerendered at build time, so Cache Components is not needed.
  poweredByHeader: false,
  // CSS travels inside the page, so slow phones do not wait for a second download before showing it.
  experimental: { inlineCss: true },
  images: {
    formats: ["image/avif", "image/webp"],
    // Few sizes on purpose: each photo is resized once and then served from cache to everyone.
    deviceSizes: [640, 828, 1080, 1440, 1920],
    imageSizes: [96, 160, 256, 384],
    qualities: [70, 75],
    minimumCacheTTL: 2678400,
  },
  turbopack: {
    root: __dirname,
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;

import path from 'node:path';

/** @type {import('next').NextConfig} */
const nextConfig = {
  // Every page on this site is static content built from src/data, so the
  // classic static prerender is used rather than Cache Components.
  cacheComponents: false,

  // A package-lock.json in a parent folder confuses workspace detection.
  turbopack: {
    root: path.resolve(import.meta.dirname),
  },

  images: {
    formats: ['image/avif', 'image/webp'],
    qualities: [75, 85],
  },

  poweredByHeader: false,
};

export default nextConfig;

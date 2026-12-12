import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  output: 'export',
  trailingSlash: true,
  basePath: (process.env.NEXT_PUBLIC_BASE_PATH || '').replace(/\/+$/, '') || undefined,
  images: { unoptimized: true },
  reactStrictMode: true,
  poweredByHeader: false,
  experimental: {
    globalNotFound: true,
  },
};

export default nextConfig;

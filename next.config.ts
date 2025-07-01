import type { NextConfig } from "next";

const isProduction = process.env.NODE_ENV === 'production';

const nextConfig: NextConfig = {
  // basePath: isProduction ? '/ignitebox' : '',
  output: 'export',
};

export default nextConfig;

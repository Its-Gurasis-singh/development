/** @type {import('next').NextConfig} */
const nextConfig = {
  // Fully static, frontend-only export -> ./out (no server, no API routes, no env vars)
  output: 'export',
  images: { unoptimized: true },
  trailingSlash: true,
  reactStrictMode: true,
};

export default nextConfig;

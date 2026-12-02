/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'export',
  basePath: '/apsi',
  trailingSlash: true,
  images: {
    unoptimized: true,
  },
}

export default nextConfig

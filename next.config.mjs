/** @type {import('next').NextConfig} */
const basePath = process.env.NEXT_PUBLIC_BASE_PATH || ''

const nextConfig = {
  distDir: '.next',
  output: 'export',
  trailingSlash: true,
  reactStrictMode: true,
  ...(basePath
    ? {
        basePath,
        assetPrefix: basePath
      }
    : {}),
  images: {
    unoptimized: true
  },
  experimental: {
    // Désactive le "Segment Explorer" des Next DevTools (bug RSC manifest -> crash runtime)
    devtoolSegmentExplorer: false
  }
}

export default nextConfig


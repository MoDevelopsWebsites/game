/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  eslint: {
    // Skip ESLint during builds to focus on functionality
    ignoreDuringBuilds: true,
  },
}

module.exports = nextConfig

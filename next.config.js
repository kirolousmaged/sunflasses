/** @type {import('next').NextConfig} */
const nextConfig = {
  // Next.js 15+: top-level key (was experimental.serverComponentsExternalPackages in v14)
  serverExternalPackages: ['@prisma/client', 'prisma', 'bcryptjs'],
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'framerusercontent.com',
        pathname: '/**',
      },
      {
        protocol: 'https',
        hostname: 'placehold.co',
        pathname: '/**',
      },
      {
        protocol: 'https',
        hostname: '*.public.blob.vercel-storage.com',
        pathname: '/**',
      },
    ],
  },
}

module.exports = nextConfig

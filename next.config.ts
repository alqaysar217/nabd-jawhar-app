import type {NextConfig} from 'next';

const nextConfig: NextConfig = {
  /* config options here */
  typescript: {
    ignoreBuildErrors: true,
  },
  eslint: {
    ignoreDuringBuilds: true,
  },
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'placehold.co',
        port: '',
        pathname: '/**',
      },
      {
        protocol: 'https',
        hostname: 'images.unsplash.com',
        port: '',
        pathname: '/**',
      },
      {
        protocol: 'https',
        hostname: 'picsum.photos',
        port: '',
        pathname: '/**',
      },
      // ------------------------------------------
      // 🛑 الإضافة المطلوبة لروابط Google Drive
      {
        protocol: 'https',
        hostname: 'drive.google.com', // النطاق الأساسي للرابط المباشر
        port: '',
        pathname: '/**',
      },
      {
        protocol: 'https',
        hostname: 'lh3.googleusercontent.com', // نطاق قد تستخدمه Google لمعالجة الصور
        port: '',
        pathname: '/**',
      },
      // ------------------------------------------
    ],
  },
};

export default nextConfig;
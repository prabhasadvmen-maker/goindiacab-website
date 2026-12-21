import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  devIndicators: false,
  // Smaller HTML/JS responses
  compress: true,
  poweredByHeader: false,
  images: {
    qualities: [60, 75, 90],
    // AVIF first (smallest), WebP fallback
    formats: ['image/avif', 'image/webp'],
    // Optimised images are cached for 30 days instead of re-generated every minute
    minimumCacheTTL: 60 * 60 * 24 * 30,
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'www.goindiacab.com',
      },
      {
        protocol: 'https',
        hostname: 'images.unsplash.com',
      },
      {
        protocol: 'https',
        hostname: 'pub-advmenngo.r2.dev',
      },
    ],
  },
  onDemandEntries: {
    maxInactiveAge: 60 * 1000,
    pagesBufferLength: 5,
  },
  async redirects() {
    // Two pages competed for the same search; the older one now lives at the main Delhi page.
    return [{ source: '/best-cab-service-in-delhi', destination: '/cab-service-in-delhi', permanent: true }];
  },
  async rewrites() {
    return [
      { source: '/car-rental-in-:slug', destination: '/services/car-rental/:slug' },
      { source: '/:slug-taxi-service', destination: '/services/taxi-service-city/:slug' },
      { source: '/airport-taxi-in-:slug', destination: '/services/airport-taxi/:slug' },
      { source: '/tempo-traveller-in-:slug', destination: '/services/tempo-traveller/:slug' },
      { source: '/minibus-for-rent-in-:slug', destination: '/services/minibus-rent/:slug' },
      { source: '/minibus-for-hire-in-:slug', destination: '/services/minibus-hire/:slug' },
      { source: '/mini-bus-in-:slug', destination: '/services/mini-bus/:slug' },
      { source: '/cab-service-in-:slug', destination: '/services/cab-service/:slug' },
      { source: '/taxi-service-in-:slug', destination: '/services/taxi-service/:slug' },
      // The Agra and Nainital URLs have their own pages in cityPages; without this exclusion `next dev` shows the generic route page for it.
      { source: '/delhi-to-:slug((?!agra-cab-service$).*)', destination: '/services/delhi-to/:slug' },
    ];
  },
};

export default nextConfig;

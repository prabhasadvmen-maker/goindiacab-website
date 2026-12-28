import type { NextConfig } from "next";

import { legacyRedirects, legacyPrefixRedirects, duplicateRedirects } from "./src/data/legacyRedirects";

const nextConfig: NextConfig = {
  // Two root layouts (site and country pages) need one shared 404 page.
  experimental: { globalNotFound: true },
  devIndicators: false,
  // Smaller HTML/JS responses
  compress: true,
  poweredByHeader: false,
  images: {
    // Vercel's image optimisation quota ran out (402 on new sizes), so serve the files as they are.
    unoptimized: true,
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
  async headers() {
    return [{ source: '/:path*', headers: [
      { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
      { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=(self)' },
    ] }];
  },
  async redirects() {
    // Two pages competed for the same search; the older one now lives at the main Delhi page.
    // These country pages used to live at English /en-xx/ URLs that Google still lists. They are now
    // written in each market's language, so the old addresses go to the new ones (301 keeps their ranking).
    const moved: [string, string][] = [
      ['en-at', 'de-at'], ['en-de', 'de-de'], ['en-ch', 'de-ch'], ['en-fr', 'fr-fr'], ['en-be', 'nl-be'],
      ['en-mu', 'fr-mu'], ['en-it', 'it-it'], ['en-es', 'es-es'], ['en-nl', 'nl-nl'], ['en-pl', 'pl-pl'],
      ['en-se', 'sv-se'], ['en-jp', 'ja-jp'], ['en-ae', 'ar-ae'],
    ];
    return [
      // One address for Google: the bare domain goes to www.
      { source: '/:path*', has: [{ type: 'host' as const, value: 'goindiacab.com' }], destination: 'https://www.goindiacab.com/:path*', permanent: true },
      // Two Haridwar cab pages competed for the same search; the stronger one stays.
      { source: '/popular-routes/cab-service-in-haridwar', destination: '/popular-routes/best-cab-service-in-haridwar', permanent: true },
      // Two Jaipur cab pages: the popular-routes one is the page that stays.
      { source: '/cab-service-in-jaipur', destination: '/popular-routes/cab-service-in-jaipur', permanent: true },
      { source: '/best-cab-service-in-delhi', destination: '/cab-service-in-delhi', permanent: true },
      ...moved.map(([from, to]) => ({
        source: `/${from}/private-car-with-driver-delhi-india`,
        destination: `/${to}/private-car-with-driver-delhi-india`,
        permanent: true,
      })),
      ...[...legacyRedirects, ...legacyPrefixRedirects, ...duplicateRedirects].map(([source, destination]) => ({ source, destination, permanent: true })),
    ];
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
      // Varanasi has its own page in cityPages, same as the Agra route below.
      { source: '/cab-service-in-:slug((?!varanasi$).*)', destination: '/services/cab-service/:slug' },
      { source: '/taxi-service-in-:slug', destination: '/services/taxi-service/:slug' },
      // The Agra and Nainital URLs have their own pages in cityPages; without this exclusion `next dev` shows the generic route page for it.
      { source: '/delhi-to-:slug((?!agra-cab-service$).*)', destination: '/services/delhi-to/:slug' },
    ];
  },
};

export default nextConfig;

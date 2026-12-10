import { MetadataRoute } from 'next';
import { siteConfig } from '@/src/config/site';
import { outstationRoutes, popularRoutes } from '@/src/data/routes';
import { delhiRoutes } from '@/src/data/delhiRoutes';
import { ROUTE_ALIASES } from '@/src/lib/routePages';
import { CLUSTER_SLUGS } from '@/src/data/agraCluster';
import { NCR_SLUGS } from '@/src/data/ncrTaxi';
import { cabServiceLocalities, taxiServiceLocalities } from '@/src/data/localities';
import { blogs } from '@/src/data/blogs';
import { canonicalPath } from '@/src/lib/localityPages';
import { internationalPages, internationalHref } from '@/src/data/internationalPages';
import { DELHI_CLUSTER_SLUGS, delhiClusterHref } from '@/src/data/delhiCluster';
import { CHAR_DHAM_SLUGS, charDhamHref } from '@/src/data/charDham';
import { GOLDEN_TRIANGLE_SLUGS, gtHref } from '@/src/data/goldenTriangle';

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = siteConfig.url;
  
  const staticPages = [
    '',
    '/about-us',
    '/contact-us',
    '/taxi',
    '/blogs',
    '/popular-routes',
    '/9-seater-tempo-traveller-in-delhi',
    '/12-seater-tempo-traveller-in-delhi',
    '/16-seater-tempo-traveller-in-delhi',
    '/20-seater-tempo-traveller-in-delhi',
    '/22-seater-tempo-traveller-in-delhi',
    '/26-seater-tempo-traveller-in-delhi',
    '/bus-rental-in-delhi',
    '/best-cab-service-in-delhi',
    ...CLUSTER_SLUGS.map((s) => `/${s}`),
    ...NCR_SLUGS.map((s) => `/${s}`),
    '/tempo-traveller-on-rent-in-delhi',
    ...DELHI_CLUSTER_SLUGS.map(delhiClusterHref),
    ...CHAR_DHAM_SLUGS.map(charDhamHref),
    ...GOLDEN_TRIANGLE_SLUGS.map(gtHref),
    '/privacy-policy',
    '/terms-conditions',
    '/delhi-jaipur-same-day-tour',
    '/international-cab-service',
  ].map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date(),
    changeFrequency: 'weekly' as const,
    priority: route === '' ? 1 : 0.8,
  }));

  const outstationPages = outstationRoutes.map((route) => ({
    url: `${baseUrl}/taxi/${route.slug}`,
    lastModified: new Date(),
    changeFrequency: 'weekly' as const,
    priority: 0.7,
  }));

  const popularRoutePages = popularRoutes.map((route) => ({
    url: `${baseUrl}/popular-routes/${route.slug}`,
    lastModified: new Date(),
    changeFrequency: 'weekly' as const,
    priority: 0.7,
  }));
  
  const cabLocalityPages = cabServiceLocalities.map((loc) => ({
    url: `${baseUrl}/cab-service-in-${loc.slug}`,
    lastModified: new Date(),
    changeFrequency: 'monthly' as const,
    priority: 0.6,
  }));

  // skip taxi URLs whose canonical points at the cab-service page
  const taxiLocalityPages = taxiServiceLocalities.filter((loc) => canonicalPath(loc.slug, 'taxi') === `/taxi-service-in-${loc.slug}`).map((loc) => ({
    url: `${baseUrl}/taxi-service-in-${loc.slug}`,
    lastModified: new Date(),
    changeFrequency: 'monthly' as const,
    priority: 0.6,
  }));

  const blogPages = blogs.map((blog) => ({
    url: `${baseUrl}/blog/${blog.slug}`,
    lastModified: new Date(),
    changeFrequency: 'monthly' as const,
    priority: 0.6,
  }));

  // skip alias URLs whose canonical points at another route URL
  const delhiRoutePages = delhiRoutes.filter((route) => !(route.slug in ROUTE_ALIASES)).map((route) => ({
    url: `${baseUrl}/delhi-to-${route.slug}`,
    lastModified: new Date(),
    changeFrequency: 'weekly' as const,
    priority: 0.7,
  }));

  const internationalCountryPages = internationalPages.map((p) => ({
    url: `${baseUrl}${internationalHref(p.locale)}`,
    lastModified: new Date(),
    changeFrequency: 'monthly' as const,
    priority: 0.7,
  }));

  return [
    ...staticPages,
    ...internationalCountryPages,
    ...outstationPages,
    ...popularRoutePages,
    ...cabLocalityPages,
    ...taxiLocalityPages,
    ...blogPages,
    ...delhiRoutePages,
  ];
}
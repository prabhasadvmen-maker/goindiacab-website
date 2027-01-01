import { ZH_CLUSTER_SLUGS, zhClusterHref } from "@/src/data/zhCnCluster"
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
import { EN_SG_CLUSTER_SLUGS, enSgClusterHref } from '@/src/data/enSgCluster';
import { EN_GB_CLUSTER_SLUGS, enGbClusterHref } from '@/src/data/enGbCluster';
import { EN_CA_CLUSTER_SLUGS, enCaClusterHref } from '@/src/data/enCaCluster';
import { EN_AU_CLUSTER_SLUGS, enAuClusterHref } from '@/src/data/enAuCluster';
import { EN_AE_CLUSTER_SLUGS, enAeClusterHref } from '@/src/data/enAeCluster';
import { EN_LK_CLUSTER_SLUGS, enLkClusterHref } from '@/src/data/enLkCluster';
import { SV_SE_CLUSTER_SLUGS, svSeClusterHref } from '@/src/data/svSeCluster';
import { VI_VN_CLUSTER_SLUGS, viVnClusterHref } from '@/src/data/viVnCluster';
import { EN_IE_CLUSTER_SLUGS, enIeClusterHref } from '@/src/data/enIeCluster';
import { EN_ZA_CLUSTER_SLUGS, enZaClusterHref } from '@/src/data/enZaCluster';
import { ZH_HK_CLUSTER_SLUGS, zhHkClusterHref } from '@/src/data/zhHkCluster';
import { EN_HK_CLUSTER_SLUGS, enHkClusterHref } from '@/src/data/enHkCluster';
import { KO_KR_CLUSTER_SLUGS, koKrClusterHref } from '@/src/data/koKrCluster';
import { PT_BR_CLUSTER_SLUGS, ptBrClusterHref } from '@/src/data/ptBrCluster';
import { JA_JP_CLUSTER_SLUGS, jaJpClusterHref } from '@/src/data/jaJpCluster';
import { EN_MY_CLUSTER_SLUGS, enMyClusterHref } from '@/src/data/enMyCluster';
import { IT_IT_CLUSTER_SLUGS, itItClusterHref } from '@/src/data/itItCluster';
import { CH_CLUSTER_PATHS } from '@/src/data/chCluster';
import { EN_NP_CLUSTER_SLUGS, enNpClusterHref } from '@/src/data/enNpCluster';
import { TH_CLUSTER_PATHS } from '@/src/data/thThCluster';
import { RU_CLUSTER_PATHS } from '@/src/data/ruRuCluster';
import { EN_SA_CLUSTER_PATHS } from '@/src/data/enSaCluster';
import { SA_CLUSTER_PATHS } from '@/src/data/arSaCluster';
import { FR_FR_CLUSTER_SLUGS, frFrClusterHref } from '@/src/data/frFrCluster';
import { EN_NZ_CLUSTER_SLUGS, enNzClusterHref } from '@/src/data/enNzCluster';
import { NL_NL_CLUSTER_SLUGS, nlNlClusterHref } from '@/src/data/nlNlCluster';
import { DE_DE_CLUSTER_SLUGS, deDeClusterHref } from '@/src/data/deDeCluster';
import { FR_MU_CLUSTER_SLUGS, frMuClusterHref } from '@/src/data/frMuCluster';
import { EN_US_CLUSTER_SLUGS, enUsClusterHref } from '@/src/data/enUsCluster';

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = siteConfig.url;
  
  const staticPages = [
    '',
    '/about-us',
    '/agra-to-fatehpur-sikri-taxi',
    '/dehradun-airport-to-char-dham-taxi',
    '/dehradun-to-kedarnath-taxi',
    '/dehradun-to-badrinath-taxi',
    '/dehradun-to-kedarnath-badrinath-taxi',
    '/dehradun-to-yamunotri-gangotri-taxi',
    '/dehradun-to-char-dham-helicopter-connection',
    '/dehradun-to-char-dham-sedan-taxi',
    '/dehradun-to-char-dham-ertiga-taxi',
    '/dehradun-to-char-dham-innova-crysta-taxi',
    '/dehradun-to-char-dham-tempo-traveller',
    '/dehradun-to-char-dham-urbania',
    '/haridwar-to-kedarnath-taxi',
    '/haridwar-to-badrinath-taxi',
    '/haridwar-to-kedarnath-badrinath-taxi',
    '/haridwar-to-gangotri-taxi',
    '/haridwar-to-yamunotri-taxi',
    '/haridwar-to-yamunotri-gangotri-taxi',
    '/haridwar-to-char-dham-tempo-traveller',
    '/haridwar-to-char-dham-innova-crysta-taxi',
    '/haridwar-to-char-dham-sedan-taxi',
    '/haridwar-to-char-dham-ertiga-taxi',
    '/haridwar-to-char-dham-urbania',
    '/char-dham-yatra-taxi-service-from-mumbai',
    '/char-dham-yatra-taxi-service-from-bangalore',
    '/char-dham-yatra-taxi-service-from-hyderabad',
    '/char-dham-yatra-taxi-service-from-pune',
    '/char-dham-yatra-taxi-service-from-kolkata',
    '/char-dham-yatra-taxi-service-from-ahmedabad',
    '/char-dham-yatra-taxi-service-from-jaipur',
    '/char-dham-yatra-taxi-service-from-agra',
    '/char-dham-yatra-taxi-service-from-rajkot',
    '/char-dham-yatra-taxi-service-from-surat',
    '/contact-us',
    '/taxi',
    '/blogs',
    '/go-india-cab-the-perfect-travel-partner-for-nris-and-international-tourists',
    '/popular-routes',
    '/9-seater-tempo-traveller-in-delhi',
    '/12-seater-tempo-traveller-in-delhi',
    '/16-seater-tempo-traveller-in-delhi',
    '/20-seater-tempo-traveller-in-delhi',
    '/22-seater-tempo-traveller-in-delhi',
    '/26-seater-tempo-traveller-in-delhi',
    '/bus-rental-in-delhi',
    ...CLUSTER_SLUGS.map((s) => `/${s}`),
    ...NCR_SLUGS.map((s) => `/${s}`),
    '/tempo-traveller-on-rent-in-delhi',
    ...DELHI_CLUSTER_SLUGS.map(delhiClusterHref),
    ...CHAR_DHAM_SLUGS.map(charDhamHref),
    ...GOLDEN_TRIANGLE_SLUGS.map(gtHref),
    ...EN_US_CLUSTER_SLUGS.map(enUsClusterHref),
    ...EN_SG_CLUSTER_SLUGS.map(enSgClusterHref),
    ...EN_GB_CLUSTER_SLUGS.map(enGbClusterHref),
    ...EN_CA_CLUSTER_SLUGS.map(enCaClusterHref),
    ...EN_AU_CLUSTER_SLUGS.map(enAuClusterHref),
    ...EN_AE_CLUSTER_SLUGS.map(enAeClusterHref),
    ...EN_MY_CLUSTER_SLUGS.map(enMyClusterHref),
    ...EN_LK_CLUSTER_SLUGS.map(enLkClusterHref),
    ...EN_IE_CLUSTER_SLUGS.map(enIeClusterHref),
    ...EN_ZA_CLUSTER_SLUGS.map(enZaClusterHref),
    ...EN_HK_CLUSTER_SLUGS.map(enHkClusterHref),
    ...ZH_HK_CLUSTER_SLUGS.map(zhHkClusterHref),
    ...SV_SE_CLUSTER_SLUGS.map(svSeClusterHref),
    ...VI_VN_CLUSTER_SLUGS.map(viVnClusterHref),
    ...KO_KR_CLUSTER_SLUGS.map(koKrClusterHref),
    ...PT_BR_CLUSTER_SLUGS.map(ptBrClusterHref),
    ...JA_JP_CLUSTER_SLUGS.map(jaJpClusterHref),
    ...IT_IT_CLUSTER_SLUGS.map(itItClusterHref),
    ...CH_CLUSTER_PATHS,
    ...EN_NP_CLUSTER_SLUGS.map(enNpClusterHref),
    ...TH_CLUSTER_PATHS,
    ...RU_CLUSTER_PATHS,
    ...SA_CLUSTER_PATHS,
    ...EN_SA_CLUSTER_PATHS,
    ...FR_FR_CLUSTER_SLUGS.map(frFrClusterHref),
    ...EN_NZ_CLUSTER_SLUGS.map(enNzClusterHref),
    ...NL_NL_CLUSTER_SLUGS.map(nlNlClusterHref),
    ...DE_DE_CLUSTER_SLUGS.map(deDeClusterHref),
    ...FR_MU_CLUSTER_SLUGS.map(frMuClusterHref),
    ...ZH_CLUSTER_SLUGS.map(zhClusterHref),
    '/privacy-policy',
    '/terms-conditions',
    '/delhi-jaipur-same-day-tour',
    '/international-cab-service',
    '/cab-service-in-mumbai',
    '/cab-service-in-surat',
    '/cab-service-in-vadodara',
    '/cab-service-in-rajkot',
    '/cab-service-in-gandhinagar',
    '/cab-service-in-bhuj',
    '/cab-service-in-somnath',
    '/cab-service-in-dwarka',
    '/cab-service-in-jamnagar',
    '/cab-service-in-bhavnagar',
    '/cab-service-in-junagadh',
    '/cab-service-in-porbandar',
    '/cab-service-in-anand',
    '/cab-service-in-bharuch',
    '/cab-service-in-vapi',
    '/cab-service-in-valsad',
    '/cab-service-in-navsari',
    '/cab-service-in-mehsana',
    '/cab-service-in-palanpur',
    '/cab-service-in-morbi',
    '/cab-service-in-nadiad',
    '/cab-service-in-surendranagar',
    '/cab-service-in-ekta-nagar',
    '/outstation-cabs-in-hyderabad',
    '/cab-service-in-bangalore',
    '/cab-service-in-amritsar',
    '/cab-service-in-udaipur',
    '/cab-service-in-jodhpur',
    '/cab-service-in-jaisalmer',
    '/cab-service-in-ajmer',
    '/cab-service-in-pushkar',
    '/cab-service-in-bikaner',
    '/cab-service-in-kota',
    '/cab-service-in-mount-abu',
    '/cab-service-in-alwar',
    '/cab-service-in-bharatpur',
    '/cab-service-in-ranthambore',
    '/cab-service-in-chittorgarh',
    '/cab-service-in-jalandhar',
    '/cab-service-in-ludhiana',
    '/cab-service-in-ambala',
    '/cab-service-in-kanpur',
    '/cab-service-in-azamgarh',
    '/cab-service-in-lucknow',
    '/local-taxi-service-in-chandigarh',
    '/chandigarh-airport-taxi-service',
    '/outstation-cab-from-chandigarh',
    '/one-way-taxi-service-in-chandigarh',
    '/round-trip-taxi-from-chandigarh',
    '/chandigarh-sightseeing-taxi',
    '/chandigarh-railway-station-taxi',
    '/chandigarh-tricity-cab-service',
    '/chandigarh-to-delhi-cab-service',
    '/chandigarh-to-shimla-cab-service',
    '/chandigarh-to-manali-cab-service',
    '/chandigarh-to-amritsar-cab-service',
    '/chandigarh-to-kasauli-cab-service',
    '/chandigarh-to-dharamshala-cab-service',
    '/chandigarh-to-dalhousie-cab-service',
    '/chandigarh-to-haridwar-cab-service',
    '/chandigarh-to-dehradun-cab-service',
    '/chandigarh-to-jaipur-cab-service',
    '/chandigarh-to-rishikesh-cab-service',
    '/chandigarh-to-mussoorie-cab-service',
    '/sedan-taxi-in-chandigarh',
    '/swift-dzire-on-rent-in-chandigarh',
    '/ertiga-on-rent-in-chandigarh',
    '/innova-crysta-on-rent-in-chandigarh',
    '/innova-hycross-on-rent-in-chandigarh',
    '/tempo-traveller-on-rent-in-chandigarh',
    '/chandigarh-to-shimla-manali-tour-package',
    '/chandigarh-to-himachal-taxi-tour',
    '/chandigarh-to-punjab-taxi-tour',
    '/family-tour-cab-in-chandigarh',
    '/corporate-taxi-service-in-chandigarh',
    '/wedding-car-rental-in-chandigarh',
  ].map((route) => ({
    url: `${baseUrl}${route}`,
    changeFrequency: 'weekly' as const,
    priority: route === '' ? 1 : 0.8,
  }));

  const outstationPages = outstationRoutes.map((route) => ({
    url: `${baseUrl}/taxi/${route.slug}`,
    changeFrequency: 'weekly' as const,
    priority: 0.7,
  }));

  const popularRoutePages = popularRoutes.map((route) => ({
    url: `${baseUrl}/popular-routes/${route.slug}`,
    changeFrequency: 'weekly' as const,
    priority: 0.7,
  }));
  
  const cabLocalityPages = cabServiceLocalities.filter((loc) => loc.slug !== 'jaipur').map((loc) => ({
    url: `${baseUrl}/cab-service-in-${loc.slug}`,
    changeFrequency: 'monthly' as const,
    priority: 0.6,
  }));

  // skip taxi URLs whose canonical points at the cab-service page
  const taxiLocalityPages = taxiServiceLocalities.filter((loc) => canonicalPath(loc.slug, 'taxi') === `/taxi-service-in-${loc.slug}`).map((loc) => ({
    url: `${baseUrl}/taxi-service-in-${loc.slug}`,
    changeFrequency: 'monthly' as const,
    priority: 0.6,
  }));

  const blogPages = blogs.map((blog) => ({
    url: `${baseUrl}/blog/${blog.slug}`,
    changeFrequency: 'monthly' as const,
    priority: 0.6,
  }));

  // skip alias URLs whose canonical points at another route URL
  const delhiRoutePages = delhiRoutes.filter((route) => !(route.slug in ROUTE_ALIASES)).map((route) => ({
    url: `${baseUrl}/delhi-to-${route.slug}`,
    changeFrequency: 'weekly' as const,
    priority: 0.7,
  }));

  const internationalCountryPages = internationalPages.map((p) => ({
    url: `${baseUrl}${internationalHref(p.locale)}`,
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
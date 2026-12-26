import type { Metadata } from "next"
import { siteConfig } from "@/src/config/site"
import { routeDocContent as generatedRouteDocs } from "@/src/data/routeDocContent"
import { routeDocExtra } from "@/src/data/routeDocExtra"
import { delhiRoutes } from "@/src/data/delhiRoutes"
import { delhiShimlaDoc } from "@/src/data/delhiShimlaDoc"
import { delhiManaliDoc } from "@/src/data/delhiManaliDoc"
import { delhiKasolDoc } from "@/src/data/delhiKasolDoc"
import { delhiHaridwarDoc } from "@/src/data/delhiHaridwarDoc"
import { delhiRishikeshDoc } from "@/src/data/delhiRishikeshDoc"
import { delhiMussoorieDoc } from "@/src/data/delhiMussoorieDoc"
import { delhiCorbettDoc } from "@/src/data/delhiCorbettDoc"
import { delhiAuliDoc } from "@/src/data/delhiAuliDoc"
import { delhiKausaniDoc } from "@/src/data/delhiKausaniDoc"
import { delhiRanikhetDoc } from "@/src/data/delhiRanikhetDoc"
import { delhiLansdowneDoc } from "@/src/data/delhiLansdowneDoc"
import { delhiKulluDoc } from "@/src/data/delhiKulluDoc"
import { delhiDharamshalaDoc } from "@/src/data/delhiDharamshalaDoc"
import { delhiMcleodganjDoc } from "@/src/data/delhiMcleodganjDoc"
import { delhiDalhousieDoc } from "@/src/data/delhiDalhousieDoc"
import { delhiPalampurDoc } from "@/src/data/delhiPalampurDoc"
import { delhiChambaDoc } from "@/src/data/delhiChambaDoc"
import { delhiJammuDoc } from "@/src/data/delhiJammuDoc"
import { delhiKatraDoc } from "@/src/data/delhiKatraDoc"
import { delhiSrinagarDoc } from "@/src/data/delhiSrinagarDoc"
import { delhiLudhianaDoc } from "@/src/data/delhiLudhianaDoc"
import { delhiJalandharDoc } from "@/src/data/delhiJalandharDoc"
import { delhiAmritsarDoc } from "@/src/data/delhiAmritsarDoc"
import { delhiJaisalmerDoc } from "@/src/data/delhiJaisalmerDoc"
import { delhiJodhpurDoc } from "@/src/data/delhiJodhpurDoc"
import { delhiUdaipurDoc } from "@/src/data/delhiUdaipurDoc"
import { delhiPushkarDoc } from "@/src/data/delhiPushkarDoc"
import { delhiAjmerDoc } from "@/src/data/delhiAjmerDoc"
import { delhiLucknowDoc } from "@/src/data/delhiLucknowDoc"
import { delhiPrayagrajDoc } from "@/src/data/delhiPrayagrajDoc"
import { delhiVaranasiDoc } from "@/src/data/delhiVaranasiDoc"
import { delhiAyodhyaDoc } from "@/src/data/delhiAyodhyaDoc"
import { delhiVrindavanDoc } from "@/src/data/delhiVrindavanDoc"
import { delhiMathuraDoc } from "@/src/data/delhiMathuraDoc"
import type { FAQ, RouteDocContent } from "@/src/types"

/** Generated docs plus hand-written ones (routeDocExtra) for destinations the doc does not cover. */
export const routeDocContent: Record<string, RouteDocContent> = {
  ...generatedRouteDocs,
  ...routeDocExtra,
  "mathura-cab-service": delhiMathuraDoc,
  "vrindavan-cab-service": delhiVrindavanDoc,
  "ayodhya-cab-service": delhiAyodhyaDoc,
  "varanasi-cab-service": delhiVaranasiDoc,
  "prayagraj-cab-service": delhiPrayagrajDoc,
  "lucknow-cab-service": delhiLucknowDoc,
  "ajmer-cab-service": delhiAjmerDoc,
  "pushkar-cab-service": delhiPushkarDoc,
  "udaipur-cab-service": delhiUdaipurDoc,
  "jodhpur-cab-service": delhiJodhpurDoc,
  "jaisalmer-cab-service": delhiJaisalmerDoc,
  "amritsar-cab-service": delhiAmritsarDoc,
  "jalandhar-cab-service": delhiJalandharDoc,
  "ludhiana-cab-service": delhiLudhianaDoc,
  "shimla-cab": delhiShimlaDoc(routeDocExtra["shimla-cab"]),
  "manali-cab": delhiManaliDoc(routeDocExtra["manali-cab"]),
  "kasol-cab-service": delhiKasolDoc(generatedRouteDocs["kasol-cab-service"]),
  "haridwar-cab-service": delhiHaridwarDoc(generatedRouteDocs["haridwar-cab-service"]),
  "rishikesh-cab": delhiRishikeshDoc(generatedRouteDocs["rishikesh-cab"]),
  "mussoorie-cab-service": delhiMussoorieDoc(generatedRouteDocs["mussoorie-cab-service"]),
  "jim-corbett-cab-service": delhiCorbettDoc(generatedRouteDocs["jim-corbett-cab-service"]),
  "auli-cab-service": delhiAuliDoc(generatedRouteDocs["auli-cab-service"]),
  "kausani-cab-service": delhiKausaniDoc(generatedRouteDocs["kausani-cab-service"]),
  "ranikhet-cab-service": delhiRanikhetDoc(generatedRouteDocs["ranikhet-cab-service"]),
  "lansdowne-cab-service": delhiLansdowneDoc(generatedRouteDocs["lansdowne-cab-service"]),
  "kullu-cab": delhiKulluDoc(generatedRouteDocs["kullu-cab"]),
  "jammu-cab-service": delhiJammuDoc(),
  "katra-cab-service": delhiKatraDoc(),
  "srinagar-cab-service": delhiSrinagarDoc(),
  "chamba-cab-service": delhiChambaDoc(generatedRouteDocs["chamba-cab-service"]),
  "palampur-cab-service": delhiPalampurDoc(generatedRouteDocs["palampur-cab-service"]),
  "dalhousie-cab-service": delhiDalhousieDoc(generatedRouteDocs["dalhousie-cab-service"]),
  "mcleodganj-cab": delhiMcleodganjDoc(generatedRouteDocs["mcleodganj-cab"]),
  "dharamshala-cab-service": delhiDharamshalaDoc(routeDocExtra["dharamshala-cab-service"]),
  // Hero title only; the rest of the page is still the generated copy.
  "spiti-valley-cab-service": { ...generatedRouteDocs["spiti-valley-cab-service"], h1: "Spiti by Road from Delhi: Hire a Mountain Taxi with Driver" },
}

/**
 * Some destinations have two URLs (e.g. /delhi-to-jaipur-cab and
 * /delhi-to-jaipur-cab-service). Both render the doc content; the alias
 * points its canonical at the main URL, which is the one the rest of the
 * site already links to.
 */
export const ROUTE_ALIASES: Record<string, string> = {
  "dalhousie-cab": "dalhousie-cab-service",
  "kasol-cab": "kasol-cab-service",
  "mussoorie-cab": "mussoorie-cab-service",
  "nainital-cab": "nainital-cab-service",
  "jaipur-cab-service": "jaipur-cab",
  "rishikesh-cab-service": "rishikesh-cab",
  // destinations without doc copy that also have two URLs
  "shimla-cab-service": "shimla-cab",
  "manali-cab-service": "manali-cab",
  "chandigarh-cab-service": "chandigarh-cab",
  "dharamshala-cab": "dharamshala-cab-service",
}

/** Hub page for each state, under /taxi. */
export const STATE_HUBS: Record<string, { label: string; href: string }> = {
  "Himachal Pradesh": { label: "Delhi to Himachal Taxi Service", href: "/taxi/delhi-to-himachal-taxi-service" },
  Uttarakhand: { label: "Uttarakhand Taxi Service from Delhi", href: "/taxi/uttarakhand-taxi-service-from-delhi" },
  Rajasthan: { label: "Rajasthan Taxi Service from Delhi", href: "/taxi/rajasthan-taxi-service-from-delhi" },
  "Uttar Pradesh": { label: "Uttar Pradesh Taxi Service from Delhi", href: "/taxi/uttar-pradesh-taxi-service-from-delhi" },
  Punjab: { label: "Punjab Taxi Service from Delhi", href: "/taxi/punjab-taxi-service-from-delhi" },
  "Jammu & Kashmir": { label: "Jammu & Kashmir Taxi Service from Delhi", href: "/taxi/jammu-kashmir-taxi-service-from-delhi" },
}

/**
 * Every /delhi-to-<slug> destination page (main URL only), grouped by the
 * state hub (/taxi/<hub>) it belongs to. Hubs list these as spokes and each
 * destination page links back to its hub.
 */
export const HUB_DESTINATIONS: Record<string, { state: string; slugs: string[] }> = {
  "delhi-to-himachal-taxi-service": {
    state: "Himachal Pradesh",
    slugs: ["shimla-cab", "manali-cab", "dharamshala-cab-service", "mcleodganj-cab", "dalhousie-cab-service", "kullu-cab", "kasol-cab-service", "chamba-cab-service", "palampur-cab-service", "spiti-valley-cab-service"],
  },
  "uttarakhand-taxi-service-from-delhi": {
    state: "Uttarakhand",
    slugs: ["haridwar-cab-service", "rishikesh-cab", "dehradun-cab-service", "mussoorie-cab-service", "nainital-cab-service", "jim-corbett-cab-service", "lansdowne-cab-service", "ranikhet-cab-service", "kausani-cab-service", "auli-cab-service", "kedarnath-cab-service", "badrinath-cab-service", "gangotri-cab-service", "yamunotri-cab-service"],
  },
  "rajasthan-taxi-service-from-delhi": {
    state: "Rajasthan",
    slugs: ["jaipur-cab", "khatu-shyam-cab-service", "ajmer-cab-service", "pushkar-cab-service", "bikaner-cab-service", "jodhpur-cab-service", "udaipur-cab-service", "chittorgarh-cab-service", "mount-abu-cab-service", "jaisalmer-cab-service"],
  },
  "uttar-pradesh-taxi-service-from-delhi": {
    state: "Uttar Pradesh",
    slugs: ["agra-cab-service", "mathura-cab-service", "vrindavan-cab-service", "lucknow-cab-service", "ayodhya-cab-service", "prayagraj-cab-service", "varanasi-cab-service"],
  },
  "punjab-taxi-service-from-delhi": {
    state: "Punjab",
    slugs: ["chandigarh-cab", "ludhiana-cab-service", "jalandhar-cab-service", "amritsar-cab-service"],
  },
  "jammu-kashmir-taxi-service-from-delhi": {
    state: "Jammu & Kashmir",
    slugs: ["jammu-cab-service", "katra-cab-service", "srinagar-cab-service"],
  },
}

export type DestinationLink = { slug: string; href: string; name: string; distance: string; duration: string; fare: string }

/** Card data for a destination: doc facts first, then the route list (skipping "..." placeholders). */
export function destinationLink(slug: string): DestinationLink | null {
  const main = canonicalRouteSlug(slug)
  const doc = routeDocContent[main]
  const entries = delhiRoutes.filter((r) => canonicalRouteSlug(r.slug) === main)
  if (!doc && !entries.length) return null
  const real = entries.find((r) => r.distance !== "...") ?? entries[0]
  const fare = doc ? startingFare(doc) : real?.fare && real.fare !== "..." ? real.fare.replace(/\s+/g, "") : ""
  return {
    slug: main,
    href: routeHref(main),
    name: doc?.destination ?? real.to,
    distance: doc?.distance ?? (real.distance !== "..." ? real.distance : ""),
    duration: doc?.travelTime ?? (real.duration !== "..." ? real.duration : ""),
    fare,
  }
}

export function hubDestinations(hubSlug: string): DestinationLink[] {
  return (HUB_DESTINATIONS[hubSlug]?.slugs ?? []).map(destinationLink).filter((d): d is DestinationLink => Boolean(d))
}

/** The hub a destination page belongs to, if any. */
export function hubForRoute(slug: string): { hubSlug: string; state: string; label: string; href: string } | null {
  const main = canonicalRouteSlug(slug)
  for (const [hubSlug, { state, slugs }] of Object.entries(HUB_DESTINATIONS)) {
    if (slugs.includes(main)) return { hubSlug, state, ...STATE_HUBS[state] }
  }
  return null
}

/** Local cab pages that exist for a destination city. */
export const DESTINATION_CITY_PAGES: Record<string, { label: string; href: string }> = {
  Haridwar: { label: "Local Cab Service in Haridwar", href: "/popular-routes/best-cab-service-in-haridwar" },
  Dehradun: { label: "Local Cab Service in Dehradun", href: "/popular-routes/cab-service-in-dehradun" },
  Jaipur: { label: "Local Cab Service in Jaipur", href: "/popular-routes/cab-service-in-jaipur" },
  Chandigarh: { label: "Local Cab Service in Chandigarh", href: "/popular-routes/cab-service-in-chandigarh" },
  Ayodhya: { label: "Local Cab Service in Ayodhya", href: "/popular-routes/cab-service-in-ayodhya" },
  Lucknow: { label: "Local Cab Service in Lucknow", href: "/cab-service-in-lucknow" },
}

/** Local cab pages inside Uttar Pradesh, linked from every Uttar Pradesh route page. */
export const UP_CITY_PAGES: { label: string; href: string }[] = [
  { label: "Cab Service in Varanasi", href: "/popular-routes/cab-service-in-varanasi" },
  { label: "Cab Service in Agra", href: "/popular-routes/cab-service-in-agra" },
  { label: "Cab Service in Ayodhya", href: "/popular-routes/cab-service-in-ayodhya" },
  { label: "Cab Service in Lucknow", href: "/cab-service-in-lucknow" },
  { label: "Cab Service in Kanpur", href: "/cab-service-in-kanpur" },
  { label: "Cab Service in Azamgarh", href: "/cab-service-in-azamgarh" },
  { label: "Best Cab Service in Noida", href: "/popular-routes/best-cab-service-in-noida" },
]

export const canonicalRouteSlug = (slug: string) => ROUTE_ALIASES[slug] ?? slug

export const routeHref = (slug: string) => `/delhi-to-${canonicalRouteSlug(slug)}`

/** The doc content for a URL slug, following aliases. */
export function routeDoc(slug: string): RouteDocContent | undefined {
  return routeDocContent[canonicalRouteSlug(slug)]
}

export const hasRouteDoc = (slug: string) => Boolean(routeDoc(slug))

/** "₹8,500 – ₹10,000" -> "₹8,500" */
export const lowFare = (range?: string) => (range ? range.split(/\s*[–-]\s*/)[0].trim() : "")

/** Lowest one-way fare across all car types. */
export function startingFare(doc: RouteDocContent): string {
  const nums = doc.fareTable.map((r) => Number(lowFare(r.oneWay).replace(/[^\d]/g, ""))).filter((n) => n > 0)
  if (!nums.length) return ""
  return `₹${Math.min(...nums).toLocaleString("en-IN")}`
}

/** Doc FAQs, plus a route question when the doc has none (AEO). */
export function routeFaqs(doc: RouteDocContent): FAQ[] {
  const faqs = [...doc.faqs]
  const dest = doc.destination
  if (doc.roads.length && !faqs.some((f) => /\broute\b|which way|via\b/i.test(f.question))) {
    faqs.push({
      question: `What is the road route from Delhi to ${dest}?`,
      answer: `The usual road route is ${doc.roads[0]}${doc.roads[1] ? `. Another option is ${doc.roads[1]}` : ""}. The drive covers about ${doc.distance} and takes around ${doc.travelTime}.`,
    })
  }
  return faqs
}

export function routeMetadata(slug: string): Metadata | null {
  const doc = routeDoc(slug)
  if (!doc) return null
  const dest = doc.destination
  const fare = startingFare(doc)
  const url = `${siteConfig.url}${routeHref(slug)}`
  const title = doc.metaTitle ?? `Delhi to ${dest} Cab – One Way & Round Trip Taxi${fare ? ` from ${fare}` : ""}`
  const via = doc.roads[0]?.split(/\s*→\s*/).slice(1, 3).join(", ")
  const description = doc.metaDescription ??
    `Book a Delhi to ${dest} cab with Go India Cab${fare ? ` from ${fare} one way` : ""}. ` +
    `${doc.distance}, about ${doc.travelTime}${via ? ` via ${via}` : ""}. Sedan, SUV & Innova, doorstep pickup, 24×7. Call ${siteConfig.phone.booking1}.`
  return {
    title,
    description,
    keywords: doc.metaKeywords ?? [
      `delhi to ${dest.toLowerCase()} cab`,
      `delhi to ${dest.toLowerCase()} taxi`,
      `delhi to ${dest.toLowerCase()} taxi fare`,
      `delhi to ${dest.toLowerCase()} one way cab`,
      `delhi to ${dest.toLowerCase()} distance`,
      `${dest.toLowerCase()} cab booking from delhi`,
    ],
    alternates: { canonical: url },
    openGraph: { images: [{ url: "/goindiacab-logo-wide.png" }],
      title,
      description,
      url,
      type: "website",
      siteName: siteConfig.fullName,
      locale: "en_IN",
    },
    twitter: { card: "summary_large_image", title, description },
    other: {
      "geo.region": "IN-DL",
      "geo.placename": doc.region === dest ? `Delhi to ${dest}` : `Delhi to ${dest}, ${doc.region ?? doc.state}`,
    },
  }
}

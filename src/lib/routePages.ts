import type { Metadata } from "next"
import { siteConfig } from "@/src/config/site"
import { routeDocContent } from "@/src/data/routeDocContent"
import type { FAQ, RouteDocContent } from "@/src/types"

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
}

/** Hub page for each state, under /popular-routes. */
export const STATE_HUBS: Record<string, { label: string; href: string }> = {
  "Himachal Pradesh": { label: "Delhi to Himachal Taxi Service", href: "/popular-routes/delhi-to-himachal-taxi-service" },
  Uttarakhand: { label: "Uttarakhand Taxi Service from Delhi", href: "/popular-routes/uttarakhand-taxi-service-from-delhi" },
  Rajasthan: { label: "Rajasthan Taxi Service from Delhi", href: "/popular-routes/rajasthan-taxi-service-from-delhi" },
}

/** Local cab pages that exist for a destination city. */
export const DESTINATION_CITY_PAGES: Record<string, { label: string; href: string }> = {
  Haridwar: { label: "Local Cab Service in Haridwar", href: "/popular-routes/cab-service-in-haridwar" },
  Dehradun: { label: "Local Cab Service in Dehradun", href: "/popular-routes/cab-service-in-dehradun" },
  Jaipur: { label: "Local Cab Service in Jaipur", href: "/popular-routes/cab-service-in-jaipur" },
}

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

/** Other doc routes in the same state, nearest first by distance. */
export function relatedRoutes(slug: string): { slug: string; href: string; doc: RouteDocContent }[] {
  const self = canonicalRouteSlug(slug)
  const doc = routeDocContent[self]
  const km = (d: RouteDocContent) => Number(d.distance.match(/\d+/)?.[0] ?? 0)
  return Object.entries(routeDocContent)
    .filter(([s, d]) => s !== self && d.state === doc?.state)
    .sort(([, a], [, b]) => Math.abs(km(a) - km(doc)) - Math.abs(km(b) - km(doc)))
    .map(([s, d]) => ({ slug: s, href: routeHref(s), doc: d }))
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
  const title = `Delhi to ${dest} Cab – One Way & Round Trip Taxi${fare ? ` from ${fare}` : ""}`
  const via = doc.roads[0]?.split(/\s*→\s*/).slice(1, 3).join(", ")
  const description =
    `Book a Delhi to ${dest} cab with Go India Cab${fare ? ` from ${fare} one way` : ""}. ` +
    `${doc.distance}, about ${doc.travelTime}${via ? ` via ${via}` : ""}. Sedan, SUV & Innova, doorstep pickup, 24×7. Call ${siteConfig.phone.booking1}.`
  return {
    title,
    description,
    keywords: [
      `delhi to ${dest.toLowerCase()} cab`,
      `delhi to ${dest.toLowerCase()} taxi`,
      `delhi to ${dest.toLowerCase()} taxi fare`,
      `delhi to ${dest.toLowerCase()} one way cab`,
      `delhi to ${dest.toLowerCase()} distance`,
      `${dest.toLowerCase()} cab booking from delhi`,
    ],
    alternates: { canonical: url },
    openGraph: {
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
      "geo.placename": `Delhi to ${dest}, ${doc.state}`,
    },
  }
}

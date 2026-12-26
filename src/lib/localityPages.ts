import type { Metadata } from "next"
import { siteConfig } from "@/src/config/site"
import { cabServiceLocalities, taxiServiceLocalities } from "@/src/data/localities"
import { locationDocContent } from "@/src/data/locationDocContent"
import { localityGeo } from "@/src/data/localityGeo"
import type { FAQ, LocationDocContent } from "@/src/types"

export type LocalityKind = "cab" | "taxi"

const cabSlugs = new Set(cabServiceLocalities.map((l) => l.slug))
const taxiSlugs = new Set(taxiServiceLocalities.map((l) => l.slug))

/** Live URL of a locality page; cab-service pages win when both exist. */
export function localityHref(slug: string): string | null {
  if (cabSlugs.has(slug)) return `/cab-service-in-${slug}`
  if (taxiSlugs.has(slug)) return `/taxi-service-in-${slug}`
  return null
}

export function localityName(slug: string): string {
  return (
    locationDocContent[slug]?.area ??
    cabServiceLocalities.find((l) => l.slug === slug)?.area ??
    taxiServiceLocalities.find((l) => l.slug === slug)?.area ??
    slug
  )
}

/** The page that should be indexed for this area (shalimar-bagh exists on both URLs). */
export function canonicalPath(slug: string, kind: LocalityKind): string {
  if (kind === "taxi" && cabSlugs.has(slug) && locationDocContent[slug]) return `/cab-service-in-${slug}`
  return `/${kind}-service-in-${slug}`
}

export function hasDocContent(slug: string): boolean {
  return Boolean(locationDocContent[slug])
}

export function serviceLabel(kind: LocalityKind) {
  return kind === "cab" ? "Cab Service" : "Taxi Service"
}

export function startingFare(doc: LocationDocContent): string {
  return doc.fareTable[0]?.pkg80km ?? "₹1,600"
}

export function localityMetadata(slug: string, kind: LocalityKind): Metadata | null {
  const doc = locationDocContent[slug]
  if (!doc) return null
  const geo = localityGeo[slug]
  const area = doc.area
  const label = serviceLabel(kind)
  const title = `${label} in ${area}, Delhi | 24×7 Local Taxi from ${startingFare(doc)}`
  const description =
    `Book ${label.toLowerCase()} in ${area}, Delhi 24×7. Local taxi from ${startingFare(doc)} (80 km/8 hrs), ` +
    `airport transfers & outstation cabs in sedan, SUV or tempo traveller. Call ${siteConfig.phone.booking1}.`
  const url = `${siteConfig.url}${canonicalPath(slug, kind)}`
  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: { images: [{ url: "/goindiacab-logo-wide.png" }],
      title,
      description,
      url,
      siteName: siteConfig.fullName,
      type: "website",
      locale: "en_IN",
    },
    twitter: { card: "summary_large_image", title, description },
    other: geo
      ? {
          "geo.region": "IN-DL",
          "geo.placename": `${area}, ${geo.zone}`,
        }
      : undefined,
  }
}

/** Doc FAQs plus a few local questions built from the GEO facts. */
export function localityFaqs(slug: string, kind: LocalityKind): FAQ[] {
  const doc = locationDocContent[slug]
  if (!doc) return []
  const geo = localityGeo[slug]
  const area = doc.area
  const label = serviceLabel(kind).toLowerCase()
  const extra: FAQ[] = [
    {
      question: `Can I book a cab from ${area} to Delhi Airport (IGI)?`,
      answer:
        `Yes. Go India Cab arranges pickups from ${area} to all IGI Airport terminals and drops from the airport to ${area}, 24×7. ` +
        `Share your flight time and terminal when booking so the driver can plan for traffic.`,
    },
  ]
  if (geo) {
    extra.push(
      {
        question: `Which pickup points do you cover in and around ${area}?`,
        answer:
          `We pick up from any address in ${area} (PIN ${geo.pincode}) and from nearby points such as ${geo.landmarks.slice(0, 3).join(", ")}. ` +
          `Metro riders can also be picked up near ${geo.metro[0]}.`,
      },
      {
        question: `Is the ${label} in ${area} available for outstation trips?`,
        answer:
          `Yes. From ${area} you can book one-way or round-trip cabs to Agra, Jaipur, Haridwar, Rishikesh, Shimla, Manali and other cities. ` +
          `Share your destination and travel dates for a fare quote, and confirm what it includes (tolls, parking, state taxes, driver allowance) before booking.`,
      },
    )
  }
  return [...doc.faqs, ...extra]
}

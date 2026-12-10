// Which slugs the generic service templates (car-rental-in-*, airport-taxi-in-*, tempo-traveller-in-*,
// minibus-*, mini-bus-in-*, *-taxi-service) and the root [slug] fallback may render.
//
// These templates used to render any slug with a 200 status, so mistyped or made-up URLs became thin
// "soft 404" pages. A slug is now served only if it names a place the site already knows about:
// a Delhi locality, a city on one of our routes, or an NCR city. Everything else returns a real 404.
import { cabServiceLocalities, taxiServiceLocalities } from "@/src/data/localities"
import { outstationRoutes, popularRoutes } from "@/src/data/routes"
import { delhiRoutes } from "@/src/data/delhiRoutes"
import { NCR_PAGES } from "@/src/data/ncrTaxi"

export const placeSlug = (s: string) =>
  s
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")

const names = [
  ...cabServiceLocalities.map((l) => l.slug),
  ...taxiServiceLocalities.map((l) => l.slug),
  ...[...outstationRoutes, ...popularRoutes].flatMap((r) => [r.from, r.to]),
  ...delhiRoutes.flatMap((r) => [r.from, r.to]),
  ...Object.values(NCR_PAGES).map((p) => p.city),
  // NCR spellings used in older links
  "noida",
  "greater-noida",
  "gurugram",
  "gurgaon",
]

/** Slugs of places the site already covers. */
export const KNOWN_PLACES: ReadonlySet<string> = new Set(names.map(placeSlug).filter((s) => s && s !== "..."))

/** Root-level legacy URLs that are linked from the site and still use the generic fallback page. */
export const LEGACY_ROOT_SLUGS: ReadonlySet<string> = new Set([
  // linked from the home page ("Read our guide for NRIs and international visitors")
  "go-india-cab-the-perfect-travel-partner-for-nris-and-international-tourists",
])

/** For the `/:slug-taxi-service` template: "delhi-to-agra" style slugs are allowed when every place in them is known. */
export function isKnownPlaceSlug(slug: string): boolean {
  if (KNOWN_PLACES.has(slug)) return true
  const parts = slug.split("-to-")
  return parts.length === 2 && parts.every((p) => KNOWN_PLACES.has(p))
}

import type { GTGroup, GTPage } from "./types"
import { EXISTING } from "./shared"
import { pillarPage } from "./pillar"
import { routePages } from "./routes"
import { itineraryPages } from "./itineraries"
import { airportPages } from "./airport"
import { vehiclePages } from "./vehicles"
import { internationalPages } from "./international"
import { extensionPages } from "./ext"

const all: GTPage[] = [pillarPage, ...routePages, ...itineraryPages, ...airportPages, ...vehiclePages, ...internationalPages, ...extensionPages]

export const GOLDEN_TRIANGLE: Record<string, GTPage> = Object.fromEntries(all.map((p) => [p.slug, p]))
export const GOLDEN_TRIANGLE_SLUGS = all.map((p) => p.slug)
export const gtHref = (slug: string) => `/${slug}`

/** Anything a Golden Triangle page may link to by slug: its own pages plus the existing route pages. */
export type GTLink = { slug: string; label: string; href: string; group: GTGroup }
const existingLinks: GTLink[] = [
  { ...EXISTING.delhiAgra, group: "route" },
  { ...EXISTING.delhiJaipur, group: "route" },
  { ...EXISTING.airportAgra, group: "airport" },
]
export const GT_LINKS: Record<string, GTLink> = Object.fromEntries([
  ...all.map((p) => [p.slug, { slug: p.slug, label: p.label, href: gtHref(p.slug), group: p.group }]),
  ...existingLinks.map((l) => [l.slug, l]),
])

const bySlugs = (g: GTGroup) => all.filter((p) => p.group === g).map((p) => p.slug)

/** Cluster pages grouped for the pillar page's link hub (existing route pages included). */
export const GT_GROUPS: { group: GTGroup; title: string; slugs: string[] }[] = [
  { group: "route", title: "Golden Triangle Routes", slugs: [EXISTING.delhiAgra.slug, EXISTING.delhiJaipur.slug, ...bySlugs("route")] },
  { group: "itinerary", title: "Itineraries by Duration", slugs: bySlugs("itinerary") },
  { group: "airport", title: "Airport Transfers", slugs: [EXISTING.airportAgra.slug, ...bySlugs("airport")] },
  { group: "vehicle", title: "Choose Your Car", slugs: bySlugs("vehicle") },
  { group: "international", title: "For International Travellers", slugs: bySlugs("international") },
  { group: "extension", title: "Golden Triangle with Extra Destinations", slugs: bySlugs("extension") },
]

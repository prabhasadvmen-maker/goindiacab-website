import type { CharDhamGroup, CharDhamPage } from "./types"
import { pillarPage } from "./pillar"
import { routePagesA } from "./routesA"
import { routePagesB } from "./routesB"
import { dhamPages } from "./dhams"
import { vehiclePages } from "./vehicles"
import { infoPagesA } from "./infoA"
import { infoPagesB } from "./infoB"

const all: CharDhamPage[] = [pillarPage, ...routePagesA, ...routePagesB, ...dhamPages, ...vehiclePages, ...infoPagesA, ...infoPagesB]

export const CHAR_DHAM: Record<string, CharDhamPage> = Object.fromEntries(all.map((p) => [p.slug, p]))
export const CHAR_DHAM_SLUGS = all.map((p) => p.slug)
export const charDhamHref = (slug: string) => `/${slug}`

const bySlugs = (g: CharDhamGroup) => all.filter((p) => p.group === g).map((p) => p.slug)

/** Cluster pages grouped for the pillar page's link hub. */
export const CHAR_DHAM_GROUPS: { group: CharDhamGroup; title: string; slugs: string[] }[] = [
  { group: "route", title: "Char Dham Taxi by Starting City", slugs: bySlugs("route") },
  { group: "dham", title: "Taxi for Each Dham", slugs: bySlugs("dham") },
  { group: "vehicle", title: "Choose Your Vehicle", slugs: bySlugs("vehicle") },
  { group: "info", title: "Route, Itinerary and Fare Guides", slugs: bySlugs("info") },
]

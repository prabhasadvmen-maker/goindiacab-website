import type { NcrTaxiPage } from "./types"
import { gurgaon } from "./gurgaon"
import { ghaziabad } from "./ghaziabad"
import { faridabad } from "./faridabad"

export const NCR_PAGES: Record<string, NcrTaxiPage> = Object.fromEntries(
  [gurgaon, ghaziabad, faridabad].map((p) => [p.slug, p])
)

export const NCR_SLUGS = Object.keys(NCR_PAGES)

/** Other NCR city pages, shown on every NCR page (sibling links). */
export const NCR_LINKS: { label: string; href: string }[] = [
  ...NCR_SLUGS.map((s) => ({ label: NCR_PAGES[s].label, href: `/${s}` })),
  { label: "Cab Service in Noida", href: "/popular-routes/cab-service-in-noida" },
  { label: "Cab Service in Delhi", href: "/cab-service-in-delhi" },
]

/** NCR page for a city name used elsewhere (e.g. the "<city> to Agra" pages). */
export const NCR_BY_CITY: Record<string, string> = Object.fromEntries(
  Object.values(NCR_PAGES).map((p) => [p.city.toLowerCase(), `/${p.slug}`])
)

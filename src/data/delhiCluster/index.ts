import type { DelhiClusterPage } from "./types"
import { tempoPages } from "./tempo"
import { carPages } from "./cars"

// Delhi SEO cluster (14 pages at /delhi/<slug>): 6 Tempo Traveller pages linked from
// /tempo-traveller-on-rent-in-delhi and 8 vehicle pages linked from /car-rental-in-delhi.
const all: DelhiClusterPage[] = [...tempoPages, ...carPages]

export const DELHI_CLUSTER: Record<string, DelhiClusterPage> = Object.fromEntries(all.map((p) => [p.slug, p]))
export const DELHI_CLUSTER_SLUGS = all.map((p) => p.slug)
export const TEMPO_SLUGS = tempoPages.map((p) => p.slug)
export const CAR_SLUGS = carPages.map((p) => p.slug)
export const delhiClusterHref = (slug: string) => `/delhi/${slug}`

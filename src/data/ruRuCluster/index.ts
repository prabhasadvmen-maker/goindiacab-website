import type { RuPage } from "./shared"
import { airport } from "./airport"
import { taj } from "./taj"
import { triangle } from "./triangle"
import { jaipur } from "./jaipur"
import { rishikesh } from "./rishikesh"
import { himalaya } from "./himalaya"
import { group } from "./group"
import { goa } from "./goa"
import { varanasi } from "./varanasi"

export const RU_PUBLISHED = "2026-12-30"
/** Russian taxi guides on /ru-ru. */
export const ruClusterPages: RuPage[] = [airport, taj, triangle, jaipur, rishikesh, himalaya, group, goa, varanasi]
export const ruClusterHref = (slug: string) => `/ru-ru/${slug}`
export const getRuCluster = (slug: string) => ruClusterPages.find((p) => p.slug === slug)
export const RU_CLUSTER_PATHS = ruClusterPages.map((p) => ruClusterHref(p.slug))

import type { FrPage } from "./shared"
import { HUB } from "./shared"
import { rajasthan } from "./rajasthan"
import { triangle } from "./triangle"
import { nord } from "./nord"
import { quand } from "./quand"
import { visa } from "./visa"

export const FR_HUB_PATH = HUB
export const FR_PUBLISHED = "2026-12-29"

/** French typography: no line break before : ; ? ! € % or inside a number. */
const NB = "\u00A0"
const nb = <T,>(v: T): T => {
  if (typeof v === "string") return v.replace(/ ([:;?!€%»])/g, NB + "$1").replace(/« /g, "«" + NB).replace(/(\d) (?=\d{3}(?!\d))/g, "$1" + NB) as T
  if (Array.isArray(v)) return v.map(nb) as T
  if (v && typeof v === "object") return Object.fromEntries(Object.entries(v).map(([k, x]) => [k, nb(x)])) as T
  return v
}

export const frFrClusterPages: FrPage[] = [rajasthan, triangle, nord, quand, visa].map(nb)
export const FR_FR_CLUSTER_SLUGS = frFrClusterPages.map((p) => p.slug)
export const frFrClusterHref = (slug: string) => `/fr-fr/${slug}`
export const getFrFrCluster = (slug: string) => frFrClusterPages.find((p) => p.slug === slug)

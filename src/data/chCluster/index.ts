import { DE_HUB, FR_HUB, type ChPage } from "./shared"
import { visumCh } from "./visum"
import { rundreiseCh } from "./rundreise"
import { gruppeCh } from "./gruppe"
import { wetterCh } from "./wetter"
import { visaCh } from "./visa"
import { nordCh } from "./nord"

export type ChLang = "de" | "fr"
export const CH_HUB_PATH: Record<ChLang, string> = { de: DE_HUB, fr: FR_HUB }
export const CH_PUBLISHED = "2026-12-30"
/** Guides for Switzerland: German on /de-ch, French on /fr-ch. */
export const chClusterPages: Record<ChLang, ChPage[]> = {
  de: [rundreiseCh, gruppeCh, visumCh, wetterCh],
  fr: [nordCh, visaCh],
}
export const chClusterHref = (lang: ChLang, slug: string) => `/${lang}-ch/${slug}`
export const getChCluster = (lang: ChLang, slug: string) => chClusterPages[lang].find((p) => p.slug === slug)
export const CH_CLUSTER_PATHS = (["de", "fr"] as const).flatMap((l) => chClusterPages[l].map((p) => chClusterHref(l, p.slug)))

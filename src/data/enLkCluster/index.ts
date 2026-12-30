import type { LkPage } from "./shared"
import { HUB } from "./shared"
import { dambadiva } from "./dambadiva"
import { visa } from "./visa"
import { delhi } from "./delhi"
import { tajMahal } from "./tajMahal"
import { hills } from "./hills"
import { tourCost } from "./tourCost"

export const LK_HUB_PATH = HUB
export const LK_PUBLISHED = "2026-12-29"
export const enLkClusterPages: LkPage[] = [dambadiva, visa, delhi, tajMahal, hills, tourCost]
export const EN_LK_CLUSTER_SLUGS = enLkClusterPages.map((p) => p.slug)
export const enLkClusterHref = (slug: string) => `/en-lk/${slug}`
export const getEnLkCluster = (slug: string) => enLkClusterPages.find((p) => p.slug === slug)

import type { JpPage } from "./shared"
import { HUB } from "./shared"
import { visa } from "./visa"
import { tajMahal } from "./tajMahal"
import { buddhist } from "./buddhist"
import { business } from "./business"
import { delhi } from "./delhi"
import { goldenTriangle } from "./goldenTriangle"
import { costSafety } from "./costSafety"

export const JP_HUB_PATH = HUB
export const JP_PUBLISHED = "2026-12-29"
export const jaJpClusterPages: JpPage[] = [business, tajMahal, buddhist, visa, delhi, goldenTriangle, costSafety]
export const JA_JP_CLUSTER_SLUGS = jaJpClusterPages.map((p) => p.slug)
export const jaJpClusterHref = (slug: string) => `/ja-jp/${slug}`
export const getJaJpCluster = (slug: string) => jaJpClusterPages.find((p) => p.slug === slug)

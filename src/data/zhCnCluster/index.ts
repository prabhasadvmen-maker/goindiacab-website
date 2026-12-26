import type { ClusterPage } from "@/src/data/enUsCluster/types"
import { visa } from "./visa"
import { goldenTriangle } from "./goldenTriangle"
import { business } from "./business"
import { safety } from "./safety"
import { buddhist } from "./buddhist"
import { moreGoldenTriangle, moreBusinessZh, moreSafety, moreBuddhist } from "./more"

export const ZH_HUB_PATH = "/zh-cn/private-car-with-driver-delhi-india"
export const ZH_PUBLISHED = "2026-12-26"
// Extra sections go in before each page's closing section.
const extend = (page: ClusterPage, more: ClusterPage["sections"]): ClusterPage => ({ ...page, sections: [...page.sections.slice(0, -1), ...more, ...page.sections.slice(-1)] })

export const zhCnClusterPages: ClusterPage[] = [visa, extend(goldenTriangle, moreGoldenTriangle), extend(business, moreBusinessZh), extend(safety, moreSafety), extend(buddhist, moreBuddhist)]
export const ZH_CLUSTER_SLUGS = zhCnClusterPages.map((p) => p.slug)
export const zhClusterHref = (slug: string) => `/zh-cn/${slug}`
export const getZhCnCluster = (slug: string) => zhCnClusterPages.find((p) => p.slug === slug)

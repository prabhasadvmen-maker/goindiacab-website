import { buddhist } from "./buddhist"
import { cost } from "./cost"
import { ganges } from "./ganges"
import { group } from "./group"
import type { ZhHkPage } from "./shared"

/** Traditional Chinese guides for Hong Kong. The main page for Hong Kong is in English (HK_HUB_PATH). */
export const zhHkClusterPages: ZhHkPage[] = [group, cost, buddhist, ganges]
export const ZH_HK_PUBLISHED = "2027-01-01"
export const ZH_HK_CLUSTER_SLUGS = zhHkClusterPages.map((p) => p.slug)
export const zhHkClusterHref = (slug: string) => `/zh-hk/${slug}`
export const getZhHkCluster = (slug: string) => zhHkClusterPages.find((p) => p.slug === slug)

import type { MyPage } from "./shared"
import { HUB } from "./shared"
import { visa } from "./visa"
import { tajMahal } from "./tajMahal"
import { goldenTriangle } from "./goldenTriangle"
import { delhi } from "./delhi"
import { varanasi } from "./varanasi"
import { manali } from "./manali"

export const MY_HUB_PATH = HUB
export const MY_PUBLISHED = "2026-12-29"
export const enMyClusterPages: MyPage[] = [visa, tajMahal, goldenTriangle, delhi, varanasi, manali]
export const EN_MY_CLUSTER_SLUGS = enMyClusterPages.map((p) => p.slug)
export const enMyClusterHref = (slug: string) => `/en-my/${slug}`
export const getEnMyCluster = (slug: string) => enMyClusterPages.find((p) => p.slug === slug)

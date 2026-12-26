import type { ClusterPage } from "@/src/data/enUsCluster/types"
import { varanasi } from "./varanasi"
import { ayodhya } from "./ayodhya"
import { haridwar } from "./haridwar"
import { taxiAgra } from "./taxiAgra"
import { visa } from "./visa"
import { moreVaranasi, moreAyodhya, moreHaridwar, moreTaxi, moreVisa } from "./more"
import { finalVaranasi, finalAyodhya, finalHaridwar, finalTaxi, finalVisa } from "./final"
import { lastVaranasi, lastAyodhya, lastHaridwar, lastTaxi, lastVisa } from "./last"
import { HUB } from "./shared"

// Extra sections go before the closing section of each page.
const join = (page: ClusterPage, more: ClusterPage["sections"]): ClusterPage => ({
  ...page,
  sections: [...page.sections.slice(0, -1), ...more, ...page.sections.slice(-1)],
})

export const MU_HUB_PATH = HUB
export const MU_PUBLISHED = "2026-12-26"
export const frMuClusterPages: ClusterPage[] = [
  join(join(join(varanasi, moreVaranasi), finalVaranasi), lastVaranasi),
  join(join(join(ayodhya, moreAyodhya), finalAyodhya), lastAyodhya),
  join(join(join(haridwar, moreHaridwar), finalHaridwar), lastHaridwar),
  join(join(join(taxiAgra, moreTaxi), finalTaxi), lastTaxi),
  join(join(join(visa, moreVisa), finalVisa), lastVisa),
]
export const FR_MU_CLUSTER_SLUGS = frMuClusterPages.map((p) => p.slug)
export const frMuClusterHref = (slug: string) => `/fr-mu/${slug}`
export const getFrMuCluster = (slug: string) => frMuClusterPages.find((p) => p.slug === slug)

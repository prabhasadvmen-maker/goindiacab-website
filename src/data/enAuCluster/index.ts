import type { ClusterPage } from "@/src/data/enUsCluster/types"
import { visa } from "./visa"
import { triangle } from "./goldenTriangle"
import { punjab } from "./punjab"
import { moreVisa } from "./moreVisa"
import { moreTriangle } from "./moreTriangle"
import { morePunjab } from "./morePunjab"
import { lastTriangle, lastPunjab } from "./lastTwo"
import { HUB } from "./shared"

// Extra sections go before the closing section; extra FAQs after the first set.
const join = (page: ClusterPage, more: Pick<ClusterPage, "sections" | "faqs">): ClusterPage => ({
  ...page,
  sections: [...page.sections.slice(0, -1), ...more.sections, ...page.sections.slice(-1)],
  faqs: [...page.faqs, ...more.faqs],
})

export const AU_HUB_PATH = HUB
export const AU_PUBLISHED = "2026-12-26"
export const enAuClusterPages: ClusterPage[] = [join(visa, moreVisa), join(join(triangle, moreTriangle), lastTriangle), join(join(punjab, morePunjab), lastPunjab)]
export const EN_AU_CLUSTER_SLUGS = enAuClusterPages.map((p) => p.slug)
export const enAuClusterHref = (slug: string) => `/en-au/${slug}`
export const getEnAuCluster = (slug: string) => enAuClusterPages.find((p) => p.slug === slug)

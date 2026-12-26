import type { ClusterPage } from "@/src/data/enUsCluster/types"
import { visa } from "./visa"
import { triangle } from "./triangle"
import { punjab } from "./punjab"
import { rishikesh } from "./rishikesh"
import { moreVisa, moreTriangle } from "./moreVisaTriangle"
import { morePunjab, moreRishikesh } from "./morePunjabRishikesh"
import { finalVisa, finalTriangle, finalPunjab, finalRishikesh } from "./final"
import { extraVisa, extraTriangle, extraPunjab, extraRishikesh } from "./extra"
import { HUB } from "./shared"

// Extra sections go before the closing section; extra FAQs after the first set.
const join = (page: ClusterPage, more: Pick<ClusterPage, "sections" | "faqs">): ClusterPage => ({
  ...page,
  sections: [...page.sections.slice(0, -1), ...more.sections, ...page.sections.slice(-1)],
  faqs: [...page.faqs, ...more.faqs],
})

export const NZ_HUB_PATH = HUB
export const NZ_PUBLISHED = "2026-12-26"
export const enNzClusterPages: ClusterPage[] = [
  join(join(join(visa, moreVisa), finalVisa), extraVisa),
  join(join(join(triangle, moreTriangle), finalTriangle), extraTriangle),
  join(join(join(punjab, morePunjab), finalPunjab), extraPunjab),
  join(join(join(rishikesh, moreRishikesh), finalRishikesh), extraRishikesh),
]
export const EN_NZ_CLUSTER_SLUGS = enNzClusterPages.map((p) => p.slug)
export const enNzClusterHref = (slug: string) => `/en-nz/${slug}`
export const getEnNzCluster = (slug: string) => enNzClusterPages.find((p) => p.slug === slug)

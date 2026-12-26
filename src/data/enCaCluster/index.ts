import type { ClusterPage } from "@/src/data/enUsCluster/types"
import { punjab } from "./punjab"
import { airport } from "./airport"
import { visa } from "./visa"
import { goldenTemple } from "./goldenTemple"
import { morePunjab, moreAirport } from "./morePunjabAirport"
import { moreVisa, moreTemple } from "./moreVisaTemple"
import { lastAirport, lastVisa, lastTemple } from "./lastThree"
import { triangle } from "./goldenTriangle"
import { HUB } from "./shared"

// Extra sections go before the closing section; extra FAQs after the first set.
const join = (page: ClusterPage, more: Pick<ClusterPage, "sections" | "faqs">): ClusterPage => ({
  ...page,
  sections: [...page.sections.slice(0, -1), ...more.sections, ...page.sections.slice(-1)],
  faqs: [...page.faqs, ...more.faqs],
})

export const CA_HUB_PATH = HUB
export const CA_PUBLISHED = "2026-12-26"
export const enCaClusterPages: ClusterPage[] = [join(punjab, morePunjab), join(join(airport, moreAirport), lastAirport), join(join(visa, moreVisa), lastVisa), join(join(goldenTemple, moreTemple), lastTemple), triangle]
export const EN_CA_CLUSTER_SLUGS = enCaClusterPages.map((p) => p.slug)
export const enCaClusterHref = (slug: string) => `/en-ca/${slug}`
export const getEnCaCluster = (slug: string) => enCaClusterPages.find((p) => p.slug === slug)

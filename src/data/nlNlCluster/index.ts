import type { ClusterPage } from "@/src/data/enUsCluster/types"
import { taxiAgra } from "./taxiAgra"
import { goudenDriehoek } from "./goudenDriehoek"
import { rajasthan } from "./rajasthan"
import { visum } from "./visum"
import { moreTaxiAgra } from "./moreTaxiAgra"
import { moreDriehoek } from "./moreDriehoek"
import { moreRajasthan } from "./moreRajasthan"
import { moreVisum } from "./moreVisum"
import { lastTaxiAgra, lastDriehoek, lastRajasthan, lastVisum } from "./lastOnes"
import { topDriehoek, topRajasthan, topVisum } from "./topUp"
import { HUB } from "./shared"

// Extra sections go before the closing section; extra FAQs after the first set.
const join = (page: ClusterPage, more: Pick<ClusterPage, "sections" | "faqs">): ClusterPage => ({
  ...page,
  sections: [...page.sections.slice(0, -1), ...more.sections, ...page.sections.slice(-1)],
  faqs: [...page.faqs, ...more.faqs],
})

export const NL_HUB_PATH = HUB
export const NL_PUBLISHED = "2026-12-26"
export const nlNlClusterPages: ClusterPage[] = [
  join(join(taxiAgra, moreTaxiAgra), lastTaxiAgra),
  join(join(join(goudenDriehoek, moreDriehoek), lastDriehoek), topDriehoek),
  join(join(join(rajasthan, moreRajasthan), lastRajasthan), topRajasthan),
  join(join(join(visum, moreVisum), lastVisum), topVisum),
]
export const NL_NL_CLUSTER_SLUGS = nlNlClusterPages.map((p) => p.slug)
export const nlNlClusterHref = (slug: string) => `/nl-nl/${slug}`
export const getNlNlCluster = (slug: string) => nlNlClusterPages.find((p) => p.slug === slug)

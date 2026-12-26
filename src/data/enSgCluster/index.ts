import type { ClusterPage } from "@/src/data/enUsCluster/types"
import { visa } from "./visa"
import { goldenTriangle } from "./goldenTriangle"
import { tajDayTrip } from "./tajDayTrip"
import { driverCost } from "./driverCost"
import { charDham } from "./charDham"
import { amritsar } from "./amritsar"
import { jaipur } from "./jaipur"
import { business } from "./business"
import { moreCharDham } from "./moreCharDham"
import { moreAmritsar } from "./moreAmritsar"
import { moreJaipur } from "./moreJaipur"
import { moreBusiness } from "./moreBusiness"
import { finalCharDham, finalAmritsar, finalJaipur, finalBusiness } from "./finalSections"
import { moreVisa, moreTriangle } from "./moreVisaTriangle"
import { moreTaj } from "./moreTaj"
import { moreCost } from "./moreCost"
import { lastTriangle, lastTaj, lastCost } from "./lastSections"

// The extra sections sit before each page's closing section.
const join = (page: ClusterPage, more: Pick<ClusterPage, "sections" | "faqs">): ClusterPage => ({
  ...page,
  sections: [...page.sections.slice(0, -1), ...more.sections, ...page.sections.slice(-1)],
  faqs: [...page.faqs, ...more.faqs],
})

export const SG_HUB_PATH = "/en-sg/private-car-with-driver-delhi-india"
export const SG_PUBLISHED = "2026-12-26"
export const enSgClusterPages: ClusterPage[] = [join(visa, moreVisa), join(join(goldenTriangle, moreTriangle), lastTriangle), join(join(tajDayTrip, moreTaj), lastTaj), join(join(driverCost, moreCost), lastCost), join(join(charDham, moreCharDham), finalCharDham), join(join(amritsar, moreAmritsar), finalAmritsar), join(join(jaipur, moreJaipur), finalJaipur), join(join(business, moreBusiness), finalBusiness)]
export const EN_SG_CLUSTER_SLUGS = enSgClusterPages.map((x) => x.slug)
export const enSgClusterHref = (slug: string) => `/en-sg/${slug}`
export const getEnSgCluster = (slug: string) => enSgClusterPages.find((x) => x.slug === slug)

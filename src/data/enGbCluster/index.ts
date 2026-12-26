import type { ClusterPage } from "@/src/data/enUsCluster/types"
import { punjab } from "./punjab"
import { airport } from "./airport"
import { delhiTaxi } from "./delhiTaxi"
import { goldenTriangle } from "./goldenTriangle"
import { morePunjab, moreAirport } from "./morePunjabAirport"
import { moreDelhi, moreTriangle } from "./moreDelhiTriangle"
import { lastAirport, lastDelhi, lastTriangle } from "./lastSections"
import { agra } from "./agra"
import { hills } from "./hills"
import { visa } from "./visa"
import { moreAgra, moreHills, moreVisa } from "./moreThree"
import { finalAgra, finalHills, finalVisa } from "./finalThree"

// The extra sections sit before each page's closing section.
const join = (page: ClusterPage, more: Pick<ClusterPage, "sections" | "faqs">): ClusterPage => ({
  ...page,
  sections: [...page.sections.slice(0, -1), ...more.sections, ...page.sections.slice(-1)],
  faqs: [...page.faqs, ...more.faqs],
})

export const UK_HUB_PATH = "/en-gb/private-car-with-driver-delhi-india"
export const UK_PUBLISHED = "2026-12-26"
export const enGbClusterPages: ClusterPage[] = [join(punjab, morePunjab), join(join(airport, moreAirport), lastAirport), join(join(delhiTaxi, moreDelhi), lastDelhi), join(join(goldenTriangle, moreTriangle), lastTriangle), join(join(agra, moreAgra), finalAgra), join(join(hills, moreHills), finalHills), join(join(visa, moreVisa), finalVisa)]
export const EN_GB_CLUSTER_SLUGS = enGbClusterPages.map((x) => x.slug)
export const enGbClusterHref = (slug: string) => `/en-gb/${slug}`
export const getEnGbCluster = (slug: string) => enGbClusterPages.find((x) => x.slug === slug)

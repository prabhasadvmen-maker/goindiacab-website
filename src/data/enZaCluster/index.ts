import type { ZaPage } from "./shared"
import { HUB } from "./shared"
import { visa } from "./visa"
import { tajMahal } from "./tajMahal"
import { goldenTriangle } from "./goldenTriangle"
import { groupTours } from "./groupTours"
import { indiaTours } from "./indiaTours"
import { airport } from "./airport"
import { temples } from "./temples"
import { krishna } from "./krishna"
import { rajasthan } from "./rajasthan"

export const ZA_HUB_PATH = HUB
export const ZA_PUBLISHED = "2027-01-01"
export const enZaClusterPages: ZaPage[] = [
  visa, airport, indiaTours, tajMahal, goldenTriangle, rajasthan, temples, krishna, groupTours,
]
export const EN_ZA_CLUSTER_SLUGS = enZaClusterPages.map((p) => p.slug)
export const enZaClusterHref = (slug: string) => `/en-za/${slug}`
export const getEnZaCluster = (slug: string) => enZaClusterPages.find((p) => p.slug === slug)

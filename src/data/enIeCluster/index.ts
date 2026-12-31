import type { IePage } from "./shared"
import { HUB } from "./shared"
import { visa } from "./visa"
import { airport } from "./airport"
import { tajMahal } from "./tajMahal"
import { goldenTriangle } from "./goldenTriangle"
import { rajasthan } from "./rajasthan"
import { punjab } from "./punjab"
import { rishikesh } from "./rishikesh"
import { groupTour } from "./groupTour"

export const IE_HUB_PATH = HUB
export const IE_PUBLISHED = "2026-12-31"
export const enIeClusterPages: IePage[] = [visa, airport, tajMahal, goldenTriangle, rajasthan, punjab, rishikesh, groupTour]
export const EN_IE_CLUSTER_SLUGS = enIeClusterPages.map((p) => p.slug)
export const enIeClusterHref = (slug: string) => `/en-ie/${slug}`
export const getEnIeCluster = (slug: string) => enIeClusterPages.find((p) => p.slug === slug)

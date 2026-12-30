import type { AePage } from "./shared"
import { HUB } from "./shared"
import { visa } from "./visa"
import { tajMahal } from "./tajMahal"
import { goldenTriangle } from "./goldenTriangle"
import { jaipur } from "./jaipur"
import { shimlaManali } from "./shimlaManali"
import { ajmer } from "./ajmer"
import { punjab } from "./punjab"
import { airport } from "./airport"
import { indiaTrip } from "./indiaTrip"
import { delhiPlaces } from "./delhiPlaces"

export const AE_HUB_PATH = HUB
export const AE_PUBLISHED = "2026-12-29"
export const enAeClusterPages: AePage[] = [
  visa, airport, delhiPlaces, tajMahal, goldenTriangle, jaipur, ajmer, punjab, shimlaManali, indiaTrip,
]
export const EN_AE_CLUSTER_SLUGS = enAeClusterPages.map((p) => p.slug)
export const enAeClusterHref = (slug: string) => `/en-ae/${slug}`
export const getEnAeCluster = (slug: string) => enAeClusterPages.find((p) => p.slug === slug)

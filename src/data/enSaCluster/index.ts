import type { AePage } from "@/src/data/enAeCluster/shared"
import { punjabLucknow } from "./punjabLucknow"

export { HUB as SA_HUB_PATH } from "@/src/data/arSaCluster/shared"
export const EN_SA_PUBLISHED = "2026-12-31"
/** English taxi guides for Indians living in Saudi Arabia, on /en-sa. */
export const enSaClusterPages: AePage[] = [punjabLucknow]
export const enSaClusterHref = (slug: string) => `/en-sa/${slug}`
export const getEnSaCluster = (slug: string) => enSaClusterPages.find((p) => p.slug === slug)
export const EN_SA_CLUSTER_PATHS = enSaClusterPages.map((p) => enSaClusterHref(p.slug))

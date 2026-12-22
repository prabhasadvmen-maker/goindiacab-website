import type { ClusterPage } from "./types"
import { pagesA } from "./pagesA"
import { pagesB } from "./pagesB"
import { pagesC } from "./pagesC"
import { pagesD } from "./pagesD"
import { pagesE } from "./pagesE"

export type { ClusterPage } from "./types"

export const US_HUB_PATH = "/en-us/private-car-with-driver-delhi-india"
export const enUsClusterPages: ClusterPage[] = [...pagesA, ...pagesB, ...pagesC, ...pagesD, ...pagesE]
export const EN_US_CLUSTER_SLUGS = enUsClusterPages.map((x) => x.slug)
export const enUsClusterHref = (slug: string) => `/en-us/${slug}`
export const getEnUsCluster = (slug: string) => enUsClusterPages.find((x) => x.slug === slug)

import type { DePage } from "./shared"
import { HUB } from "./shared"
import { rajasthan } from "./rajasthan"
import { reisezeit } from "./reisezeit"
import { visum } from "./visum"
import { taxiAgra } from "./taxiAgra"
import { nordindien } from "./nordindien"
import { flughafenDelhi } from "./flughafenDelhi"
import { rishikesh } from "./rishikesh"

export const DE_HUB_PATH = HUB
export const DE_PUBLISHED = "2026-12-29"
export const deDeClusterPages: DePage[] = [nordindien, rajasthan, taxiAgra, flughafenDelhi, rishikesh, reisezeit, visum]
export const DE_DE_CLUSTER_SLUGS = deDeClusterPages.map((p) => p.slug)
export const deDeClusterHref = (slug: string) => `/de-de/${slug}`
export const getDeDeCluster = (slug: string) => deDeClusterPages.find((p) => p.slug === slug)

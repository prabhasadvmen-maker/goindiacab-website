import { airport } from "./airport"
import { rajasthan } from "./rajasthan"
import { HUB, type HkPage } from "./shared"
import { tajMahal } from "./tajMahal"
import { visa } from "./visa"

/** English guides for travellers from Hong Kong. Written for Hong Kong, not copied from another country page. */
export const enHkClusterPages: HkPage[] = [visa, airport, tajMahal, rajasthan]
export const HK_HUB_PATH = HUB
export const HK_PUBLISHED = "2027-01-01"
export const EN_HK_CLUSTER_SLUGS = enHkClusterPages.map((p) => p.slug)
export const enHkClusterHref = (slug: string) => `/en-hk/${slug}`
export const getEnHkCluster = (slug: string) => enHkClusterPages.find((p) => p.slug === slug)

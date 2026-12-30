import type { ItPage } from "./shared"
import { HUB } from "./shared"
import { gruppo } from "./viaggiGruppo"
import { delhi } from "./delhi"
import { nord } from "./nord"
import { quando } from "./quando"
import { rajasthan } from "./rajasthan"
import { triangolo } from "./triangolo"
import { varanasi } from "./varanasi"
import { visto } from "./visto"

export const IT_HUB_PATH = HUB
export const IT_PUBLISHED = "2026-12-30"

export const itItClusterPages: ItPage[] = [gruppo, triangolo, rajasthan, nord, delhi, varanasi, quando, visto]
export const IT_IT_CLUSTER_SLUGS = itItClusterPages.map((p) => p.slug)
export const itItClusterHref = (slug: string) => `/it-it/${slug}`
export const getItItCluster = (slug: string) => itItClusterPages.find((p) => p.slug === slug)

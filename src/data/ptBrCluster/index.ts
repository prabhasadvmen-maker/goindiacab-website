import { HUB, type BrPage } from "./shared"
import { tajMahal } from "./tajMahal"
import { trip } from "./trip"
import { visa } from "./visa"
import { varanasi } from "./varanasi"
import { yoga } from "./yoga"
import { jaipur } from "./jaipur"
import { group } from "./group"
import { vrindavan } from "./vrindavan"

export const BR_HUB_PATH = HUB
export const BR_PUBLISHED = "2027-01-01"
export const ptBrClusterPages: BrPage[] = [tajMahal, trip, visa, varanasi, yoga, jaipur, group, vrindavan]
export const PT_BR_CLUSTER_SLUGS = ptBrClusterPages.map((p) => p.slug)
export const ptBrClusterHref = (slug: string) => `/pt-br/${slug}`
export const getPtBrCluster = (slug: string) => ptBrClusterPages.find((p) => p.slug === slug)

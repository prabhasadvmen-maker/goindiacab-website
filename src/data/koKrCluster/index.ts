import { HUB, type KrPage } from "./shared"
import { tajMahal } from "./tajMahal"
import { visa } from "./visa"
import { indiaTour } from "./indiaTour"
import { varanasi } from "./varanasi"
import { pilgrimage } from "./pilgrimage"
import { goldenTriangle } from "./goldenTriangle"
import { business } from "./business"
import { yoga } from "./yoga"

export const KR_HUB_PATH = HUB
export const KR_PUBLISHED = "2027-01-01"
export const koKrClusterPages: KrPage[] = [tajMahal, visa, indiaTour, varanasi, pilgrimage, goldenTriangle, business, yoga]
export const KO_KR_CLUSTER_SLUGS = koKrClusterPages.map((p) => p.slug)
export const koKrClusterHref = (slug: string) => `/ko-kr/${slug}`
export const getKoKrCluster = (slug: string) => koKrClusterPages.find((p) => p.slug === slug)

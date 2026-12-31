import type { SaPage } from "./shared"
import { tajMahal } from "./tajMahal"
import { airport } from "./airport"
import { visa } from "./visa"
import { kashmir } from "./kashmir"
import { delhi } from "./delhi"
import { jaipur } from "./jaipur"
import { shimla } from "./shimla"
import { hospital } from "./hospital"
import { group } from "./group"

export const SA_PUBLISHED = "2026-12-31"
/** Arabic taxi guides on /ar-sa. */
export const saClusterPages: SaPage[] = [visa, airport, tajMahal, delhi, jaipur, shimla, kashmir, hospital, group]
export const saClusterHref = (slug: string) => `/ar-sa/${slug}`
export const getSaCluster = (slug: string) => saClusterPages.find((p) => p.slug === slug)
export const SA_CLUSTER_PATHS = saClusterPages.map((p) => saClusterHref(p.slug))

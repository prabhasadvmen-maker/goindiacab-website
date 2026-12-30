import type { ThPage } from "./shared"
import { groupTh } from "./group"
import { buddhistTh } from "./buddhist"
import { visaTh } from "./visa"
import { tajTh } from "./taj"
import { varanasiTh } from "./varanasi"
import { costTh } from "./cost"
import { weatherTh } from "./weather"
import { kashmirTh } from "./kashmir"

export const TH_PUBLISHED = "2026-12-30"
/** Thai guides on /th-th. */
export const thClusterPages: ThPage[] = [groupTh, buddhistTh, visaTh, tajTh, varanasiTh, costTh, weatherTh, kashmirTh]
export const thClusterHref = (slug: string) => `/th-th/${slug}`
export const getThCluster = (slug: string) => thClusterPages.find((p) => p.slug === slug)
export const TH_CLUSTER_PATHS = thClusterPages.map((p) => thClusterHref(p.slug))

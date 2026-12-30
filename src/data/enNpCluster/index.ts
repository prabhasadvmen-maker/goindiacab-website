import type { NpPage } from "./shared"
import { HUB } from "./shared"
import { road } from "./road"
import { sunauli } from "./sunauli"
import { tour } from "./tour"
import { charDham } from "./charDham"
import { ayodhya } from "./ayodhya"
import { hospital } from "./hospital"
import { haridwar } from "./haridwar"
import { taj } from "./taj"
import { rajasthan } from "./rajasthan"

export const NP_HUB_PATH = HUB
export const NP_PUBLISHED = "2026-12-30"
export const enNpClusterPages: NpPage[] = [road, sunauli, tour, charDham, ayodhya, hospital, haridwar, taj, rajasthan]
export const EN_NP_CLUSTER_SLUGS = enNpClusterPages.map((p) => p.slug)
export const enNpClusterHref = (slug: string) => `/en-np/${slug}`
export const getEnNpCluster = (slug: string) => enNpClusterPages.find((p) => p.slug === slug)

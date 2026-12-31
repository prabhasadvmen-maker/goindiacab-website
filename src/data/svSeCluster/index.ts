import type { SePage } from "./shared"
import { HUB } from "./shared"
import { visum } from "./visum"
import { tajMahal } from "./tajMahal"
import { gruppresa } from "./gruppresa"
import { gylleneTriangeln } from "./gylleneTriangeln"
import { rajasthan } from "./rajasthan"
import { flygplats } from "./flygplats"
import { vader } from "./vader"
import { yogaresa } from "./yogaresa"

export const SE_HUB_PATH = HUB
export const SE_PUBLISHED = "2026-12-31"
export const svSeClusterPages: SePage[] = [visum, tajMahal, gruppresa, gylleneTriangeln, rajasthan, flygplats, vader, yogaresa]
export const SV_SE_CLUSTER_SLUGS = svSeClusterPages.map((p) => p.slug)
export const svSeClusterHref = (slug: string) => `/sv-se/${slug}`
export const getSvSeCluster = (slug: string) => svSeClusterPages.find((p) => p.slug === slug)

import { p, type ClusterPage, type Block } from "@/src/data/enUsCluster/types"
import type { GuestPhoto } from "@/src/data/intlPhotos"

/** Section with an optional photo that sits beside the text of the same topic (never in a section with a table). */
export type DeSection = ClusterPage["sections"][number] & { photo?: GuestPhoto }
export type DePage = Omit<ClusterPage, "photos" | "photoAt" | "sections" | "related"> & { hero: GuestPhoto; /** Information page: no Service schema. */ guide?: boolean; /** Tagline on its own line below the H1 instead of after a dash. */ h1Stacked?: boolean; sections: DeSection[] }

export const S = (heading: string, ...blocks: (string | Block)[]): DeSection => ({
  heading,
  blocks: blocks.map((b) => (typeof b === "string" ? p(b) : b)),
})
export const Q = (question: string, answer: string) => ({ question, answer })
export const HUB = "/de-de/private-car-with-driver-delhi-india"
export const WA = "https://wa.me/919792000555"

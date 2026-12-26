import { p, type ClusterPage, type Block } from "@/src/data/enUsCluster/types"
import type { GuestPhoto } from "@/src/data/intlPhotos"

export const S = (heading: string, ...blocks: (string | Block)[]): ClusterPage["sections"][number] => ({
  heading,
  blocks: blocks.map((b) => (typeof b === "string" ? p(b) : b)),
})
export const Q = (question: string, answer: string) => ({ question, answer })
export const F = (photo: GuestPhoto, caption: string, alt: string): GuestPhoto => ({ ...photo, caption, alt })
export const HUB = "/fr-mu/private-car-with-driver-delhi-india"
export const WA = "https://wa.me/919792000555"

import type { Block } from "@/src/data/enUsCluster/types"
import type { AePage } from "@/src/data/enAeCluster/shared"

export { S, Q } from "@/src/data/enAeCluster/shared"
/** Same page shape as the UAE guides, plus short facts under the hero text and the part of the hero photo to keep in view. */
export type SePage = AePage & { heroPoints: string[]; heroPos?: string }
export const HUB = "/sv-se/private-car-with-driver-delhi-india"
export const WA = "https://wa.me/919792000555"

/** Photo by its full path under public/, with its real size, honest caption and alt text. */
export const img = (src: string, width: number, height: number, caption: string, alt: string) => ({ src, width, height, caption, alt })

/** Ticked list. BlockView draws it, but the shared Block type does not list it. */
export const ul = (...items: string[]) => ({ t: "ul", items }) as unknown as Block

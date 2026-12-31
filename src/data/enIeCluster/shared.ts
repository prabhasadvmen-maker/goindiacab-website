import type { AePage } from "@/src/data/enAeCluster/shared"

export { S, Q } from "@/src/data/enAeCluster/shared"
/** Same page shape as the UAE guides. */
export type IePage = AePage
export const HUB = "/en-ie/private-car-with-driver-delhi-india"
export const WA = "https://wa.me/919792000555"

/** Photo by its full path under public/, with its real size, honest caption and alt text. */
export const img = (src: string, width: number, height: number, caption: string, alt: string) => ({ src, width, height, caption, alt })

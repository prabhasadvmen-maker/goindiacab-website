import type { AePage } from "@/src/data/enAeCluster/shared"

export { S, Q } from "@/src/data/enAeCluster/shared"
/** Same page shape as the UAE guides. */
export type MyPage = AePage
export const HUB = "/en-my/private-car-with-driver-delhi-india"
export const WA = "https://wa.me/919792000555"

/** Photo from public/my with its real size, honest caption and alt text. */
export const img = (name: string, width: number, height: number, caption: string, alt: string) => ({ src: `/my/${name}.webp`, width, height, caption, alt })

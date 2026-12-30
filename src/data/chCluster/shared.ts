import type { DePage } from "@/src/data/deDeCluster/shared"
import { CH_PHOTOS } from "./photos"

export { S, Q } from "@/src/data/deDeCluster/shared"

/** Same page shape as the German guides: every photo sits beside the section it belongs to. */
export type ChPage = DePage
export const DE_HUB = "/de-ch/private-car-with-driver-delhi-india"
export const FR_HUB = "/fr-ch/private-car-with-driver-delhi-india"
export const WA = "https://wa.me/919792000555"
export const EVISA = "https://indianvisaonline.gov.in/evisa/"
export const img = (name: keyof typeof CH_PHOTOS, caption: string, alt: string) => ({ src: `/${name}.webp`, width: CH_PHOTOS[name][0], height: CH_PHOTOS[name][1], caption, alt })

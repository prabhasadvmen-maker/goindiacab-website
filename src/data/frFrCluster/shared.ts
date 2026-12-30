import { p, type Block } from "@/src/data/enUsCluster/types"
import type { DePage, DeSection } from "@/src/data/deDeCluster/shared"
import { FR_PHOTOS } from "./photos"

/** Same page shape as the German guides: every photo sits beside the section it belongs to. */
export type FrPage = DePage
export const S = (heading: string, ...blocks: (string | Block)[]): DeSection => ({
  heading,
  blocks: blocks.map((b) => (typeof b === "string" ? p(b) : b)),
})
export const Q = (question: string, answer: string) => ({ question, answer })
export const HUB = "/fr-fr/private-car-with-driver-delhi-india"
export const WA = "https://wa.me/919792000555"
export const img = (name: keyof typeof FR_PHOTOS, caption: string, alt: string) => ({ src: `/fr/${name}.webp`, width: FR_PHOTOS[name][0], height: FR_PHOTOS[name][1], caption, alt })

/** Internal links used in the running text of all five guides. */
export const L = {
  raj: "/fr-fr/circuit-rajasthan-avec-chauffeur",
  visa: "/fr-fr/visa-inde-pour-francais",
  nord: "/fr-fr/circuit-inde-du-nord",
  tri: "/fr-fr/triangle-d-or-inde",
  quand: "/fr-fr/quand-partir-en-inde",
}

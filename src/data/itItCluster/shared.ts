import { p, type Block } from "@/src/data/enUsCluster/types"
import type { DePage, DeSection } from "@/src/data/deDeCluster/shared"
import { IT_PHOTOS } from "./photos"

/** Same page shape as the German guides: every photo sits beside the section it belongs to. */
export type ItPage = DePage
export const S = (heading: string, ...blocks: (string | Block)[]): DeSection => ({
  heading,
  blocks: blocks.map((b) => (typeof b === "string" ? p(b) : b)),
})
export const Q = (question: string, answer: string) => ({ question, answer })
export const HUB = "/it-it/private-car-with-driver-delhi-india"
export const WA = "https://wa.me/919792000555"
export const img = (name: keyof typeof IT_PHOTOS, caption: string, alt: string) => ({ src: name.endsWith(".jpg") ? `/${name}` : `/${name}.webp`, width: IT_PHOTOS[name][0], height: IT_PHOTOS[name][1], caption, alt })

import { p, type Block } from "@/src/data/enUsCluster/types"
import type { DePage, DeSection } from "@/src/data/deDeCluster/shared"

/** Same page shape as the German guides: every photo sits beside the section it belongs to. */
export type AePage = DePage & { /** Second H1 line continues the first without a colon. */ h1Plain?: boolean }
export type AeSection = DeSection

export const S = (heading: string, ...blocks: (string | Block)[]): AeSection => ({
  heading,
  blocks: blocks.map((b) => (typeof b === "string" ? p(b) : b)),
})
export const Q = (question: string, answer: string) => ({ question, answer })
/** The UAE main page is in English but keeps its indexed /ar-ae/ address. */
export const HUB = "/ar-ae/private-car-with-driver-delhi-india"
export const WA = "https://wa.me/919792000555"

/** Photo from public/uae with its real size, honest caption and alt text. */
export const img = (name: string, width: number, height: number, caption: string, alt: string) => ({ src: `/uae/${name}.webp`, width, height, caption, alt })

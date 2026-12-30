import type { AePage } from "@/src/data/enAeCluster/shared"

export { S, Q } from "@/src/data/enAeCluster/shared"
/** Same page shape as the UAE guides. */
export type LkPage = AePage
export const HUB = "/en-lk/private-car-with-driver-delhi-india"
export const WA = "https://wa.me/919792000555"

/** Addresses of the six guides, for links between them. */
export const L = {
  dambadiva: "/en-lk/dambadiva-tour-from-sri-lanka",
  visa: "/en-lk/india-visa-for-sri-lankans",
  delhi: "/en-lk/delhi-trip-from-sri-lanka",
  taj: "/en-lk/taj-mahal-tour-from-sri-lanka",
  hills: "/en-lk/shimla-manali-tour-from-sri-lanka",
  cost: "/en-lk/india-tour-packages-from-sri-lanka",
} as const

/** Photo by its path under public/, with its real size, honest caption and alt text. */
export const img = (path: string, width: number, height: number, caption: string, alt: string) => ({ src: `/${path}.webp`, width, height, caption, alt })

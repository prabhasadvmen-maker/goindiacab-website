import type { AePage } from "@/src/data/enAeCluster/shared"

export { S, Q } from "@/src/data/enAeCluster/shared"
/** Same page shape as the UAE guides. The word on these pages is "cab", by the owner's choice. */
export type BrPage = AePage
export const HUB = "/pt-br/private-car-with-driver-delhi-india"
export const WA = "https://wa.me/919792000555"

/** Addresses of the Brazilian guides, used for links inside the text. */
export const L = {
  taj: "/pt-br/cab-taj-mahal-agra",
  trip: "/pt-br/viagem-india-preco-roteiro",
  visa: "/pt-br/visto-india-cab-aeroporto",
  ganges: "/pt-br/cab-varanasi-rio-ganges",
  yoga: "/pt-br/cab-rishikesh-yoga-india",
  jaipur: "/pt-br/cab-jaipur-triangulo-dourado",
  group: "/pt-br/cab-van-grupo-india",
  krishna: "/pt-br/cab-vrindavan-hare-krishna",
}

/** R$ 1 = ₹16.36 (1 January 2027), the same rate as "br" in src/data/intl/fleet.ts. */
const fmt = (n: number) => String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g, ".")
export const real = (rupees: number) => `R$\u00a0${fmt(rupees / 16.36)}`
export const fare = (rupees: number) => `₹${fmt(rupees)} (${real(rupees)})`

/** Photo by its full path under public/, with its real size, honest caption and alt text. */
export const img = (src: string, width: number, height: number, caption: string, alt: string) => ({ src, width, height, caption, alt })

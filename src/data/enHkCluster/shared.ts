import type { AePage } from "@/src/data/enAeCluster/shared"

export { S, Q } from "@/src/data/enAeCluster/shared"
/** Same page shape as the South African and UAE guides. */
export type HkPage = AePage
export const HUB = "/en-hk/private-car-with-driver-delhi-india"
export const WA = "https://wa.me/919792000555"
/** Sister pages for Hong Kong. The word on these pages is "cab", not "taxi". */
export const L = {
  visa: "/en-hk/india-visa-hong-kong-cab",
  airport: "/en-hk/delhi-airport-cab-hong-kong-flights",
  taj: "/en-hk/taj-mahal-tour-by-cab",
  rajasthan: "/en-hk/rajasthan-trip-by-cab",
}

/** HK$1 = ₹11.93 (1 January 2027), the same rate as "hk" in src/data/intl/fleet.ts. */
const fmt = (n: number) => String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g, ",")
export const hkd = (rupees: number) => `HK$${fmt(rupees / 11.93)}`
export const fare = (rupees: number) => `₹${fmt(rupees)} (${hkd(rupees)})`

/** Photo by its full path under public/, with its real size, honest caption and alt text. */
export const img = (src: string, width: number, height: number, caption: string, alt: string) => ({ src, width, height, caption, alt })

import type { AePage } from "@/src/data/enAeCluster/shared"

export { S, Q } from "@/src/data/enAeCluster/shared"
/** Same page shape as the UAE guides. */
export type ZaPage = AePage
export const HUB = "/en-za/private-car-with-driver-delhi-india"
export const WA = "https://wa.me/919792000555"
export const VISA = "/en-za/india-visa-for-south-africans"
export const TAJ = "/en-za/taj-mahal-taxi-from-delhi"
export const TRIANGLE = "/en-za/golden-triangle-india-tour"
export const GROUP = "/en-za/india-group-tours-minibus-hire"

/** R1 = ₹5.18 (1 January 2027), the same rate as "za" in src/data/intl/fleet.ts. */
const fmt = (n: number) => String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g, ",")
export const rand = (rupees: number) => `R${fmt(rupees / 5.18)}`
export const fare = (rupees: number) => `₹${fmt(rupees)} (${rand(rupees)})`

/** Photo by its full path under public/, with its real size, honest caption and alt text. */
export const img = (src: string, width: number, height: number, caption: string, alt: string) => ({ src, width, height, caption, alt })
export const TOURS = "/en-za/india-tours-from-south-africa"
export const AIRPORT = "/en-za/delhi-airport-taxi-from-south-africa"
export const TEMPLES = "/en-za/varanasi-ayodhya-temple-tour-taxi"
export const KRISHNA = "/en-za/vrindavan-haridwar-rishikesh-taxi"
export const RAJASTHAN = "/en-za/rajasthan-taxi-tour"

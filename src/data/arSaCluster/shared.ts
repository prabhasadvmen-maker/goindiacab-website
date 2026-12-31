import type { AePage } from "@/src/data/enAeCluster/shared"

export { S, Q } from "@/src/data/enAeCluster/shared"
export { h3, ol, table } from "@/src/data/enUsCluster/types"
export { fleetTable } from "@/src/data/intl/fleet"
/** Same page shape as the UAE, Nepal and Russian guides. */
export type SaPage = AePage
export const HUB = "/ar-sa/private-car-with-driver-delhi-india"
export const TAJ = "/ar-sa/delhi-to-taj-mahal-taxi"
export const AIRPORT = "/ar-sa/delhi-airport-taxi"
export const VISA = "/ar-sa/india-visa-for-saudis"
export const KASHMIR = "/ar-sa/delhi-to-kashmir-cab"
export const DELHI = "/ar-sa/delhi-sightseeing-taxi"
export const JAIPUR = "/ar-sa/delhi-to-jaipur-ajmer-taxi"
export const SHIMLA = "/ar-sa/delhi-to-shimla-manali-taxi"
export const HOSPITAL = "/ar-sa/delhi-hospital-taxi"
export const GROUP = "/ar-sa/tempo-traveller-family-group"
export const WA = "https://wa.me/919792000555"

// 1 SAR ≈ ₹25.00 (market rate, 31 December 2026), the same rate as on the Saudi main page.
const SAR = 25
const n = (x: number) => String(Math.round(x)).replace(/\B(?=(\d{3})+(?!\d))/g, ",")
export const sar = (rupees: number) => n(rupees / SAR) + " ريال"
export const both = (rupees: number) => "₹" + n(rupees) + " (" + sar(rupees) + ")"
export const RATE_NOTE = "الريال للتقدير فقط: كل ريال يساوي نحو ₹25 بسعر السوق في 31 ديسمبر 2026."

/** In right-to-left text a rupee sign after an Arabic word jumps to the wrong side; an LRM keeps "₹2,000" in order. */
export const rupeesLtr = <T,>(value: T): T => JSON.parse(JSON.stringify(value).replace(/₹/g, "\u200e₹"))

/** Photo by its path under public/, with its real size, honest caption and alt text. */
export const img = (path: string, width: number, height: number, caption: string, alt: string) => ({ src: `/${path}`, width, height, caption, alt })

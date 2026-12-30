import type { AePage } from "@/src/data/enAeCluster/shared"
import { table } from "@/src/data/enUsCluster/types"

export { S, Q } from "@/src/data/enAeCluster/shared"
export { h3, ol, table } from "@/src/data/enUsCluster/types"
export { fleetTable } from "@/src/data/intl/fleet"
/** Same page shape as the UAE and Sri Lanka guides. */
export type NpPage = AePage
export const HUB = "/en-np/private-car-with-driver-delhi-india"
export const WA = "https://wa.me/919792000555"

/** Addresses of the nine guides, for links between them. */
export const N = {
  road: "/en-np/kathmandu-to-delhi-by-road",
  sunauli: "/en-np/sunauli-to-gorakhpur-taxi",
  tour: "/en-np/india-tour-package-from-nepal",
  chardham: "/en-np/char-dham-yatra-from-nepal",
  ayodhya: "/en-np/ayodhya-varanasi-from-nepal",
  hospital: "/en-np/delhi-hospital-taxi-from-nepal",
  haridwar: "/en-np/haridwar-vrindavan-from-nepal",
  taj: "/en-np/taj-mahal-agra-from-nepal",
  rajasthan: "/en-np/agra-rajasthan-tour-from-nepal",
} as const

// NPR 1.6 = ₹1 (fixed peg).
const num = (x: number) => String(Math.round(x)).replace(/\B(?=(\d{3})+(?!\d))/g, ",")
export const npr = (rupees: number) => "NPR " + num(rupees * 1.6)
export const both = (rupees: number) => "₹" + num(rupees) + " (" + npr(rupees) + ")"

const FLEET: [string, string, number][] = [
  ["Sedan (Dzire, Etios)", "2–3", 11],
  ["Maruti Ertiga, Kia Carens", "3–4", 14],
  ["Toyota Innova Crysta", "4–5", 16],
  ["Tempo Traveller, 9 seats", "6–7", 20],
  ["Tempo Traveller, 12 seats", "8–10", 22],
  ["Tempo Traveller, 16 seats", "11–14", 25],
  ["Tempo Traveller, 20 seats", "15–18", 28],
  ["Tempo Traveller, 26 seats", "19–24", 32],
]
/** Published per-km rates: at least 250 km a day, plus ₹500 a day for the driver. */
export const tripFare = (perKm: number, km: number, days: number) => Math.max(km, days * 250) * perKm + days * 500
/** Whole fleet priced for named trips, e.g. ["Delhi – Agra – Jaipur, 5 days", 1250, 5]. */
export const tripTable = (trips: [string, number, number][], caption: string) =>
  table(
    ["Vehicle", "People with bags", ...trips.map((t) => t[0])],
    FLEET.map(([name, people, rate]) => [name, people, ...trips.map(([, km, days]) => both(tripFare(rate, km, days)))]),
    caption
  )
/** Full-day cars inside Delhi NCR. */
export const cityTable = (caption: string) =>
  table(
    ["Cab", "Seats", "8 hours / 80 km", "10 hours / 100 km"],
    [
      ["Sedan (Dzire, Etios)", "4", both(2000), both(2400)],
      ["Maruti Ertiga", "6", both(2500), both(3000)],
      ["Toyota Innova", "6", both(3000), both(3500)],
      ["Innova Crysta", "6", both(3500), both(4000)],
      ["Tempo Traveller, 12 seats", "12", both(5500), both(6000)],
      ["Tempo Traveller, 16 seats", "16", both(6000), both(6800)],
    ],
    caption
  )

/** Photo by its path under public/, with its real size, honest caption and alt text. */
export const img = (path: string, width: number, height: number, caption: string, alt: string) => ({ src: `/${path}`, width, height, caption, alt })

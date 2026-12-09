// Fares taken from Go India Cab's existing pages (approved: "old page se rate nikal lo").
// Tempo Traveller per-km: /tempo-traveller-on-rent-in-delhi. Tempo local packages and the ₹500/day
// driver allowance: /tempo-traveller-on-rent-for-weddings-in-delhi and the 12/16-seater pages.
// Luxury/Maharaja variant ranges: /12-seater- and /16-seater-tempo-traveller-in-delhi.
// Cars: the Delhi local packages and outstation rates in public/llms.txt.
import type { Block } from "./types"

export const WA = "https://wa.me/919792000555"
export const TEMPO_MAIN = { label: "Tempo Traveller on Rent in Delhi", href: "/tempo-traveller-on-rent-in-delhi" }
export const CAR_MAIN = { label: "Car Rental Service in Delhi", href: "/car-rental-in-delhi" }

export const TEMPO = [
  { seats: 9, perKm: 24, local: "₹4,500 – ₹5,000", href: "/9-seater-tempo-traveller-in-delhi" },
  { seats: 12, perKm: 26, local: "₹5,500 – ₹6,000", href: "/12-seater-tempo-traveller-in-delhi" },
  { seats: 16, perKm: 28, local: "₹6,500 – ₹7,000", href: "/16-seater-tempo-traveller-in-delhi" },
  { seats: 20, perKm: 30, local: "₹7,500 – ₹8,500", href: "/20-seater-tempo-traveller-in-delhi" },
  { seats: 22, perKm: 32, local: "On quote", href: "/22-seater-tempo-traveller-in-delhi" },
  { seats: 26, perKm: 34, local: "On quote", href: "/26-seater-tempo-traveller-in-delhi" },
]

export const DRIVER_ALLOWANCE = "₹500 per day"

export const inr = (n: number) => `₹${n.toLocaleString("en-IN")}`

/** Standard Tempo Traveller fares; pass seat counts to show a subset. */
export function tempoTable(seats?: number[], caption?: string): Block {
  const rows = TEMPO.filter((t) => !seats || seats.includes(t.seats)).map((t) => [
    `[${t.seats} Seater](${t.href})`,
    `₹${t.perKm}/km`,
    t.local,
  ])
  return {
    t: "table",
    head: ["Tempo Traveller", "Outstation (per km)", "Local Delhi (8 hrs / 80 km)"],
    rows,
    caption: caption ?? "Standard variant fares from our Tempo Traveller pages. Driver allowance (₹500 per day), tolls, parking, state entry tax and GST are extra unless your quote says otherwise.",
  }
}

/** Estimate for a route: km × rate, rounded to the nearest ₹100. */
export const est = (km: number, rate: number) => inr(Math.round((km * rate) / 100) * 100)

export const CAR_LOCAL = [
  { name: "Dzire / Etios (sedan)", seats: "4", p80: 2000, p100: 2400, extra: 12 },
  { name: "Maruti Ertiga", seats: "6", p80: 2500, p100: 3000, extra: 15 },
  { name: "Toyota Innova", seats: "6–7", p80: 3000, p100: 3500, extra: 18 },
  { name: "Innova Crysta", seats: "6–7", p80: 3500, p100: 4000, extra: 20 },
  { name: "Innova Hycross", seats: "6–7", p80: 3800, p100: 4300, extra: 22 },
]

export function carLocalTable(names?: string[], caption?: string): Block {
  return {
    t: "table",
    head: ["Vehicle", "Seats", "8 hrs / 80 km", "10 hrs / 100 km", "Extra km"],
    rows: CAR_LOCAL.filter((c) => !names || names.includes(c.name)).map((c) => [c.name, c.seats, inr(c.p80), inr(c.p100), `₹${c.extra}/km`]),
    caption: caption ?? "Local Delhi packages. Tolls, parking, state entry tax, night charges and GST are extra unless your quote says otherwise.",
  }
}

export const CAR_OUT = { sedan: 11, suv: 14, crysta: 16 }

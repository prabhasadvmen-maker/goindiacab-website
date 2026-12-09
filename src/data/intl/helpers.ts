import type { PageBlock } from "@/src/data/internationalPages"

// Block builders for the Tier A country pages. Inline text supports **bold** and [label](/href).
export const p = (text: string): PageBlock => ({ t: "p", text })
export const h3 = (text: string): PageBlock => ({ t: "h3", text })
export const ul = (...items: string[]): PageBlock => ({ t: "ul", items })
export const ol = (...items: string[]): PageBlock => ({ t: "ol", items })
export const table = (head: string[], rows: string[][], caption?: string): PageBlock => ({ t: "table", head, rows, caption })

// Published Go India Cab rates (same figures as the Delhi pages and llms.txt). Only the labels are translated.
export type RateLabels = {
  vehicle: string
  seats: string
  pkg80: string // "8 hrs / 80 km"
  pkg100: string // "10 hrs / 100 km"
  extraKm: string
  perKm: string
  localCaption: string
  outCaption: string
  tempo: string // "Tempo Traveller"
  seatsWord: string // "seats"
}

export function localRates(l: RateLabels): PageBlock {
  return table(
    [l.vehicle, l.seats, l.pkg80, l.pkg100, l.extraKm],
    [
      ["Dzire / Etios (sedan)", "4", "₹2,000", "₹2,400", "₹12/km"],
      ["Maruti Ertiga", "6", "₹2,500", "₹3,000", "₹15/km"],
      ["Toyota Innova", "6", "₹3,000", "₹3,500", "₹18/km"],
      ["Innova Crysta", "6", "₹3,500", "₹4,000", "₹20/km"],
      ["Innova Hycross", "6", "₹3,800", "₹4,300", "₹22/km"],
      [`${l.tempo} (12 ${l.seatsWord})`, "12", "₹5,500", "₹6,000", "₹25/km"],
      [`${l.tempo} (16 ${l.seatsWord})`, "16", "₹6,000", "₹6,800", "₹28/km"],
    ],
    l.localCaption
  )
}

export function outstationRates(l: RateLabels): PageBlock {
  return table(
    [l.vehicle, l.seats, l.perKm],
    [
      ["Sedan (Dzire / Etios)", "4", "₹11/km"],
      ["SUV (Ertiga / Carens)", "6", "₹14/km"],
      ["Innova Crysta", "6–7", "₹16/km"],
      [l.tempo, "9 / 12 / 16 / 20 / 26", "₹20 / ₹22 / ₹25 / ₹28 / ₹32"],
    ],
    l.outCaption
  )
}

export const EN_RATES: RateLabels = {
  vehicle: "Vehicle",
  seats: "Seats",
  pkg80: "8 hrs / 80 km",
  pkg100: "10 hrs / 100 km",
  extraKm: "Extra km",
  perKm: "Rate per km",
  localCaption: "Local packages in Delhi NCR, published rates in Indian rupees. Tolls, parking, state entry tax, night charges and GST are extra unless stated in your quote.",
  outCaption: "Outstation per-km rates in Indian rupees. Driver allowance, tolls and state tax are listed separately in the fare breakup.",
  tempo: "Tempo Traveller",
  seatsWord: "seats",
}

export const WA = "https://wa.me/919792000555"
export const TEL = "tel:+919792000555"

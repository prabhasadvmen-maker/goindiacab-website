// Shared facts, fares and links for the Golden Triangle (Delhi – Agra – Jaipur) cluster.
//
// Fares: per-km outstation rates published in public/llms.txt and already used by the Delhi → Agra
// cluster (src/data/agraCluster/facts.ts): sedan ₹11, Ertiga/Carens ₹14, Innova Crysta ₹16.
// Estimates below are km × rate only, rounded to ₹100. Driver allowance, tolls, parking, state
// entry tax, night charge and GST are extra and itemised in the written quote.
//
// Route facts checked in December 2026: Delhi–Agra and Delhi Airport–Agra distances, Yamuna
// Expressway car toll and Taj Mahal rules from the existing Agra cluster; Agra–Jaipur ≈240 km via
// NH-21 (Bharatpur, Dausa) with Fatehpur Sikri ≈40 km from Agra and Chand Baori (Abhaneri) ≈8 km off
// the highway, ≈90–95 km before Jaipur; the Jaipur–Bandikui link to the Delhi–Mumbai Expressway
// (opened 2025); Red Fort open on all days from February 2026 (ASI order).
import type { Block } from "./types"
import { inr } from "@/src/data/delhiCluster/rates"

export { WA } from "@/src/data/delhiCluster/rates"

export const PILLAR = { label: "Golden Triangle Taxi", href: "/golden-triangle-taxi" }

/** Existing pages this cluster links to (not recreated). */
export const EXISTING = {
  delhiAgra: { slug: "delhi-to-agra-cab-service", label: "Delhi to Agra Cab", href: "/delhi-to-agra-cab-service" },
  delhiJaipur: { slug: "delhi-to-jaipur-cab", label: "Delhi to Jaipur Cab", href: "/delhi-to-jaipur-cab" },
  airportAgra: { slug: "delhi-airport-to-agra-taxi", label: "Delhi Airport to Agra Taxi", href: "/delhi-airport-to-agra-taxi" },
} as const

/** Per-km outstation rates for cars. */
export const RATE = { sedan: 11, ertiga: 14, crysta: 16 }

export const VEHICLE = {
  sedan: { name: "Sedan (Dzire / Etios)", seats: "4", bags: "2 large suitcases", href: "/golden-triangle-sedan-taxi" },
  ertiga: { name: "Ertiga / Carens", seats: "6", bags: "3–4 medium bags", href: "/golden-triangle-ertiga-taxi" },
  crysta: { name: "Innova Crysta", seats: "6–7", bags: "4–5 bags", href: "/golden-triangle-innova-crysta-taxi" },
}

/** Approximate road distances (km) and drive times used across the cluster. */
export const LEG = {
  delhiAgra: { km: "≈230", time: "3.5–4 h", road: "Yamuna Expressway" },
  agraJaipur: { km: "≈240", time: "4.5–5 h", road: "NH-21 via Bharatpur and Dausa" },
  jaipurDelhi: { km: "≈270–290", time: "4.5–6 h", road: "NH-48 or the Delhi–Mumbai Expressway link" },
  airportAgra: { km: "≈235–250", time: "4–4.5 h", road: "via Noida and the Yamuna Expressway" },
  airportJaipur: { km: "≈265–275", time: "4.5–5.5 h", road: "NH-48 via Gurugram and Neemrana" },
}

/** Yamuna Expressway car toll across its three plazas (from the Agra cluster). */
export const YAMUNA_TOLL = 415

export const round100 = (n: number) => Math.round(n / 100) * 100
export const est = (km: number, rate: number) => inr(round100(km * rate))
export const range = (lo: number, hi: number, rate: number) => `${est(lo, rate)} – ${est(hi, rate)}`

/** Estimate table for a km range across the three cars. */
export function fareTable(lo: number, hi: number, caption: string, linkVehicles = true): Block {
  const rows = (Object.keys(VEHICLE) as (keyof typeof VEHICLE)[]).map((k) => [
    linkVehicles ? `[${VEHICLE[k].name}](${VEHICLE[k].href})` : VEHICLE[k].name,
    VEHICLE[k].seats,
    `₹${RATE[k]}/km`,
    lo === hi ? est(lo, RATE[k]) : range(lo, hi, RATE[k]),
  ])
  return {
    t: "table",
    head: ["Vehicle", "Passengers", "Rate", lo === hi ? `Estimate (~${lo} km)` : `Estimate (${lo}–${hi} km)`],
    rows,
    caption,
  }
}

export const EXTRAS_NOTE: Block = {
  t: "note",
  text: "Estimates are distance × per-km rate only. The written quote adds driver allowance for nights away from Delhi, tolls, parking, state entry tax where it applies, a night charge for driving between 10 PM and 6 AM, and GST. On multi-day trips the quote also states any minimum daily km. Nothing is booked until you accept that quote.",
}

export const TAJ_NOTE: Block = {
  t: "note",
  text: "The Taj Mahal is closed to general visitors on Fridays. Cars cannot drive up to the gates: the driver drops you at the Shilpgram or East Gate parking, and electric buses or golf carts cover the last stretch.",
}

// Shared facts, fares and links for the Char Dham cluster.
//
// Fares: per-km rates come from Go India Cab's existing pages (approved: "old page se rate nikal lo"),
// the same rates used in src/data/delhiCluster/rates.ts. Estimates below are km × rate only.
// Delhi → Dham starting fares are the ones listed on the existing /delhi-to-*-cab-service pages
// (src/data/delhiRoutes.ts).
//
// Route facts were checked in December 2026 against: registrationandtouristcare.uk.gov.in (yatra
// registration), greencard.uk.gov.in (Green Card / trip card for commercial vehicles),
// heliyatra.irctc.co.in (Kedarnath helicopter, Phata / Sersi / Guptkashi), the Uttarakhand health
// advisory and AIIMS Rishikesh medical advisory (altitudes), the DoT short code 1364 (yatra helpline)
// and published road distances. Distances are given as ranges because sources and routes differ.
import type { Block } from "./types"
import { TEMPO } from "@/src/data/delhiCluster/rates"
import { T } from "@/src/lib/fareZones"

export { WA } from "@/src/data/delhiCluster/rates"

export const PILLAR = { label: "Char Dham Yatra Taxi Service", href: "/char-dham-yatra-taxi-service" }

// Zone pricing: Yamunotri, Gangotri, Kedarnath and Badrinath are fare zones (default +70% on the per-km
// rate, set by the SuperAdmin in the admin panel). Every price on these pages is written as a token
// (see src/lib/fareZones.ts) and filled in with the live zone % when the page renders. RATE below is the
// normal rate; never print it directly, use T.rate(RATE.x) or the helpers in this file.

/** Normal per-km outstation rates (cars from /car-rental pages, Tempo from /tempo-traveller-on-rent-in-delhi). */
export const RATE = { sedan: 11, ertiga: 14, crysta: 16, tempo9: 24, tempo12: 26, tempo16: 28, tempo20: 30 }

export const TEMPO_DRIVER_ALLOWANCE = "₹500 per day"

/** Delhi → Dham one-way starting fares from the existing /delhi-to-*-cab-service pages, with each Dham's zone surcharge. */
export const DELHI_DROP_FARE = {
  yamunotri: `₹${T.amount(7000, "yamunotri")}`,
  gangotri: `₹${T.amount(8000, "gangotri")}`,
  kedarnath: `₹${T.amount(7000, "kedarnath")}`,
  badrinath: `₹${T.amount(8500, "badrinath")}`,
}

/** Older cab pages for each Dham (kept live; linked for one-way drops). */
export const OLD_CAB = {
  yamunotri: "/delhi-to-yamunotri-cab-service",
  gangotri: "/delhi-to-gangotri-cab-service",
  kedarnath: "/delhi-to-kedarnath-cab-service",
  badrinath: "/delhi-to-badrinath-cab-service",
}

/** "₹33,700 – ₹39,300" for a km range at a per-km rate, with the zone surcharge, rounded to ₹100 (filled in at render). */
export const fareRange = (kmLo: number, kmHi: number, rate: number, zone?: string) => T.range(kmLo, kmHi, rate, zone)

/** Approximate total km of each trip (ranges, because route choices change the total). */
export const KM = {
  delhiCircuit: [1800, 2100],
  haridwarCircuit: [1350, 1600],
  rishikeshCircuit: [1300, 1550],
  dehradunCircuit: [1300, 1550],
  delhiDoDham: [1200, 1300],
  delhiKedarnath: [900, 1000],
  delhiBadrinath: [1050, 1100],
  delhiGangotri: [1000, 1050],
  delhiYamunotri: [850, 900],
} as const

export type KmKey = keyof typeof KM

const VEHICLES: { name: string; seats: string; rate: number; href: string }[] = [
  { name: "Sedan (Dzire / Etios)", seats: "4", rate: RATE.sedan, href: "/char-dham-yatra-sedan-taxi" },
  { name: "Ertiga / Carens", seats: "6", rate: RATE.ertiga, href: "/char-dham-yatra-ertiga-taxi" },
  { name: "Innova Crysta", seats: "6–7", rate: RATE.crysta, href: "/char-dham-yatra-innova-crysta-taxi" },
  { name: "Tempo Traveller 12 seater", seats: "12", rate: RATE.tempo12, href: "/char-dham-yatra-tempo-traveller" },
]

/** Fare estimate table for one trip: every vehicle at its per-km rate. */
export function estimateTable(key: KmKey, caption?: string, linkVehicles = true): Block {
  const [lo, hi] = KM[key]
  return {
    t: "table",
    head: ["Vehicle", "Seats", "Rate", `Estimate for ${lo.toLocaleString("en-IN")}–${hi.toLocaleString("en-IN")} km`],
    rows: VEHICLES.map((v) => [linkVehicles ? `[${v.name}](${v.href})` : v.name, v.seats, `₹${T.rate(v.rate)}/km`, fareRange(lo, hi, v.rate)]),
    caption:
      caption ??
      "Estimate = approximate km × per-km rate, rounded to ₹100. Driver allowance, tolls, parking, Uttarakhand state tax for an outside-state taxi and GST are extra and listed separately in your written quote. Your final bill follows the actual km driven.",
  }
}

/** Per-km rate card for all vehicles including the Tempo Traveller sizes. */
export function rateCard(caption?: string): Block {
  const rows: string[][] = [
    ["[Sedan (Dzire / Etios)](/char-dham-yatra-sedan-taxi)", "4", `₹${T.rate(RATE.sedan)}/km`],
    ["[Ertiga / Carens](/char-dham-yatra-ertiga-taxi)", "6", `₹${T.rate(RATE.ertiga)}/km`],
    ["[Innova Crysta](/char-dham-yatra-innova-crysta-taxi)", "6–7", `₹${T.rate(RATE.crysta)}/km`],
    ...TEMPO.filter((t) => t.seats <= 20).map((t) => [`[Tempo Traveller ${t.seats} seater](/char-dham-yatra-tempo-traveller)`, String(t.seats), `₹${T.rate(t.perKm)}/km`]),
  ]
  return {
    t: "table",
    head: ["Vehicle", "Seats", "Outstation rate"],
    rows,
    caption:
      caption ??
      `Rates from our car rental and Tempo Traveller pages. Tempo Traveller driver allowance is ${TEMPO_DRIVER_ALLOWANCE}; car driver allowance, tolls, parking, state tax and GST are shown in the quote.`,
  }
}

/** Facts used across pages (approximate; see the source note at the top of this file). */
export const FACT = {
  order: "Yamunotri → Gangotri → Kedarnath → Badrinath",
  altitude: { yamunotri: "about 3,235 m", gangotri: "about 3,415 m", kedarnath: "about 3,580 m", badrinath: "about 3,130 m" },
  registration: "registrationandtouristcare.uk.gov.in",
  heli: "heliyatra.irctc.co.in",
  greencard: "greencard.uk.gov.in",
  helpline: "1364 (from outside Uttarakhand: 0135-1364)",
}

/** Standard "registration and paperwork" note used on commercial pages. */
export const REGISTRATION_NOTE: Block = {
  t: "note",
  text: "Every pilgrim must register for the Char Dham Yatra with Uttarakhand Tourism before travelling: online at **registrationandtouristcare.uk.gov.in**, on the Tourist Care Uttarakhand app, or at the offline counters the state opens in Haridwar and Rishikesh during the season. Share your registration group ID with us: a commercial taxi needs it to generate its trip card on the Uttarakhand Green Card portal.",
}

/** Standard Kedarnath access note (taxis stop at Sonprayag). */
export const KEDARNATH_NOTE: Block = {
  t: "note",
  text: "No taxi reaches the Kedarnath temple. Private and outside taxis stop at **Sonprayag**; a local shuttle covers the 5 km to Gaurikund, and from there it is a trek of about 16 km (on foot, pony, palki or pithu). The alternative is a helicopter from Phata, Sersi or Guptkashi, booked only on IRCTC HeliYatra (heliyatra.irctc.co.in).",
}

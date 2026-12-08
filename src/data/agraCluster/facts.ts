// Single source of numbers used across the Delhi → Agra cluster.
// Per-km rates are Go India Cab's published outstation rates (see public/llms.txt).
// Toll: YEIDA per-plaza car fares — Jewar ₹120, Mathura ₹155, Agra ₹140.

export const MAIN = { href: "/delhi-to-agra-cab-service", label: "Delhi to Agra Cab Service" }

export const RATE = {
  sedan: 11,
  suv: 14,
  crysta: 16,
  tempo9: 20,
  tempo12: 22,
  tempo16: 25,
  tempo20: 28,
  tempo26: 32,
} as const

export const ONE_WAY_KM = 230
export const SAME_DAY_KM = 500 // 2 × 230 km + ~40 km of local Agra driving

const round100 = (n: number) => Math.round(n / 100) * 100
export const inr = (n: number) => `₹${n.toLocaleString("en-IN")}`
export const est = (km: number, rate: number) => inr(round100(km * rate))

export const TOLL = {
  jewar: 120,
  mathura: 155,
  agra: 140,
  totalCar: 415,
}

export const VEHICLES = [
  { key: "sedan", name: "Sedan (Dzire / Etios)", seats: "4", bags: "2 large", rate: RATE.sedan, href: "/delhi-to-agra-sedan-taxi" },
  { key: "suv", name: "Ertiga / Carens", seats: "6", bags: "3–4 medium", rate: RATE.suv, href: "/delhi-to-agra-ertiga-taxi" },
  { key: "crysta", name: "Innova Crysta", seats: "6–7", bags: "4–5", rate: RATE.crysta, href: "/delhi-to-agra-innova-crysta-taxi" },
  { key: "tempo12", name: "Tempo Traveller (12 seats)", seats: "12", bags: "10", rate: RATE.tempo12, href: "/delhi-to-agra-tempo-traveller" },
] as const

/** Vehicle-wise one-way and same-day return estimates as table rows. */
export function fareRows(): string[][] {
  return VEHICLES.map((v) => [
    `[${v.name}](${v.href})`,
    v.seats,
    `₹${v.rate}/km`,
    est(ONE_WAY_KM, v.rate),
    est(SAME_DAY_KM, v.rate),
  ])
}
export const FARE_HEAD = ["Vehicle", "Seats", "Rate", "One way (~230 km)", "Same-day return (~500 km)"]

import type { Block, GTPage } from "./types"
import { EXISTING, EXTRAS_NOTE, RATE, est, range } from "./shared"
import { GT_IMG } from "./pillar"
import { crysta } from "./innovaCrysta"
import { ertiga } from "./ertigaTaxi"
import { sedan } from "./sedanTaxi"

const PLANS: [string, string, number, number][] = [
  ["[3 days](/golden-triangle-3-days)", "Agra, Jaipur", 780, 850],
  ["[4 days](/golden-triangle-4-days)", "Delhi, Agra, Jaipur", 820, 900],
  ["[5 days](/golden-triangle-5-days)", "+ 2nd night in Jaipur", 880, 960],
  ["[6 days](/golden-triangle-6-days)", "Airport to airport", 950, 1050],
]

/** Golden Triangle estimates by duration for one car. */
function planTable(rate: number, name: string): Block {
  return {
    t: "table",
    head: ["Plan", "Nights", "Approx. km", `${name} estimate`],
    rows: PLANS.map(([plan, nights, lo, hi]) => [plan, nights, `${lo}–${hi.toLocaleString("en-IN")}`, range(lo, hi, rate)]),
    caption: `km × ₹${rate}/km. Driver allowance, tolls, parking, state entry tax and GST are extra.`,
  }
}

export const vehiclePages: GTPage[] = [sedan, ertiga, crysta]

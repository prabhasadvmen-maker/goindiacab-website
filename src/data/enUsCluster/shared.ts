import { table, type Block } from "./types"

export const WA = "https://wa.me/919792000555"

// Published Go India Cab rates, the same figures as the Delhi pages and the US page.
export const localRatesTable = (): Block =>
  table(
    ["Vehicle", "Seats", "8 hrs / 80 km", "10 hrs / 100 km", "Extra km"],
    [
      ["Dzire / Etios (sedan)", "4", "₹2,000", "₹2,400", "₹12/km"],
      ["Maruti Ertiga", "6", "₹2,500", "₹3,000", "₹15/km"],
      ["Toyota Innova", "6", "₹3,000", "₹3,500", "₹18/km"],
      ["Innova Crysta", "6", "₹3,500", "₹4,000", "₹20/km"],
      ["Innova Hycross", "6", "₹3,800", "₹4,300", "₹22/km"],
      ["Tempo Traveller (12 seats)", "12", "₹5,500", "₹6,000", "₹25/km"],
      ["Tempo Traveller (16 seats)", "16", "₹6,000", "₹6,800", "₹28/km"],
    ],
    "Local packages in Delhi NCR, published rates in Indian rupees. Tolls, parking, state entry tax, night charges and GST are extra unless your quote says otherwise."
  )

export const outstationRatesTable = (): Block =>
  table(
    ["Vehicle", "Seats", "Rate per km"],
    [
      ["Sedan (Dzire / Etios)", "4", "₹11/km"],
      ["SUV (Ertiga / Carens)", "6", "₹14/km"],
      ["Innova Crysta", "6–7", "₹16/km"],
      ["Tempo Traveller", "9 / 12 / 16 / 20 / 26", "₹20 / ₹22 / ₹25 / ₹28 / ₹32"],
    ],
    "Outstation per-km rates in Indian rupees. Driver allowance, tolls and state tax are listed separately in the fare breakup."
  )

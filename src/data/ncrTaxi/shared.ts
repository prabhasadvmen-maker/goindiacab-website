import type { Block } from "@/src/data/agraCluster/types"

// Published Go India Cab rates (same as the Delhi locality pages and llms.txt).
export const LOCAL_FARE: Block = {
  t: "table",
  caption: "Local packages, published rates. Tolls, parking and state entry tax are extra and listed before you confirm.",
  head: ["Vehicle", "Seats", "8 hrs / 80 km", "10 hrs / 100 km", "Extra km"],
  rows: [
    ["Wagon-R / Santro", "3 + driver", "₹1,600", "₹2,000", "₹10/km"],
    ["Dzire / Etios", "4 + driver", "₹2,000", "₹2,400", "₹12/km"],
    ["Maruti Ertiga", "6 + driver", "₹2,500", "₹3,000", "₹15/km"],
    ["Toyota Innova", "6 + driver", "₹3,000", "₹3,500", "₹18/km"],
    ["Innova Crysta", "6 + driver", "₹3,500", "₹4,000", "₹20/km"],
    ["Innova Hycross", "6 + driver", "₹3,800", "₹4,300", "₹22/km"],
    ["Tempo Traveller", "12 seats", "₹5,500", "₹6,000", "₹25/km"],
    ["Tempo Traveller", "16 seats", "₹6,000", "₹6,800", "₹28/km"],
  ],
}

export const OUTSTATION_RATES: Block = {
  t: "table",
  caption: "Outstation per-km rates, published. Driver allowance, tolls and state tax are shown separately in the fare breakup.",
  head: ["Vehicle", "Seats", "Rate per km"],
  rows: [
    ["Sedan (Dzire / Etios)", "4", "₹11/km"],
    ["SUV (Ertiga / Carens)", "6", "₹14/km"],
    ["Innova Crysta", "6–7", "₹16/km"],
    ["Tempo Traveller", "9 / 12 / 16 / 20 / 26", "₹20 / ₹22 / ₹25 / ₹28 / ₹32 per km"],
  ],
}

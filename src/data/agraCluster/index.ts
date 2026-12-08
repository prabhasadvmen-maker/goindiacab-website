import type { ClusterPage } from "./types"
import { bookingPages } from "./booking"
import { vehiclePages } from "./vehicles"
import { locationPages } from "./locations"
import { infoPages } from "./info"
import { extrasA } from "./extrasA"
import { extrasB } from "./extrasB"
import { extrasC } from "./extrasC"
import { extrasD } from "./extrasD"
import { extrasE } from "./extrasE"
import { extrasF } from "./extrasF"

const extrasList = [extrasA, extrasB, extrasC, extrasD, extrasE, extrasF]

/** Base page content plus its extra sections and FAQs. */
const all: ClusterPage[] = [...bookingPages, ...vehiclePages, ...locationPages, ...infoPages].map((p) => {
  const xs = extrasList.map((e) => e[p.slug]).filter(Boolean)
  return {
    ...p,
    sections: [...p.sections, ...xs.flatMap((x) => x.sections)],
    faqs: [...p.faqs, ...xs.flatMap((x) => x.faqs)],
  }
})

export const CLUSTER: Record<string, ClusterPage> = Object.fromEntries(all.map((p) => [p.slug, p]))
export const CLUSTER_SLUGS = all.map((p) => p.slug)

export const CLUSTER_GROUPS = [
  {
    title: "Explore Delhi to Agra Taxi Services",
    slugs: [
      "delhi-to-agra-one-way-taxi",
      "delhi-to-agra-round-trip-taxi",
      "delhi-to-agra-taxi-fare",
      "delhi-to-agra-same-day-return-taxi",
      "delhi-to-agra-private-cab",
      "delhi-to-agra-sedan-taxi",
      "delhi-to-agra-ertiga-taxi",
      "delhi-to-agra-innova-crysta-taxi",
      "delhi-to-agra-tempo-traveller",
      "delhi-airport-to-agra-taxi",
      "noida-to-agra-taxi",
      "gurgaon-to-agra-taxi",
      "ghaziabad-to-agra-taxi",
      "faridabad-to-agra-taxi",
    ],
  },
  {
    title: "Delhi to Agra Travel Information",
    slugs: [
      "delhi-to-agra-distance",
      "delhi-to-agra-route-map",
      "delhi-to-agra-toll-charges",
      "delhi-to-agra-one-day-trip-guide",
      "best-time-to-visit-taj-mahal-from-delhi",
      "delhi-to-agra-travel-guide",
    ],
  },
]

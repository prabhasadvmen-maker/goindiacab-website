import { p, ol, table, type Block, type Section } from "@/src/data/enUsCluster/types"
import { CP } from "@/src/data/city/photos"
import type { GuestPhoto } from "@/src/data/intlPhotos"
import { mk, COVER, roundTripFares } from "./helpers"

type Row = string[]
export type RouteCfg = {
  slug: string
  h1?: string
  dest: string
  km: number
  hours: string
  mapTo: string
  cover?: { src: string; alt: string; contain?: boolean }
  metaTitle: string
  metaDescription: string
  keywords: string[]
  intro: string
  quickA: string
  tagline: string
  variant: 0 | 1 | 2
  links: string[]
  photos: Record<number, GuestPhoto>
  overview: { heading: string; p1: string; stretches: Row[]; p2?: string }
  fareNote: string
  timing: { heading: string; paras: string[]; table?: { head: string[]; rows: Row[]; caption: string } }
  car: { heading: string; rows: Row[]; para: string }
  sights: { heading: string; head: string[]; rows: Row[]; paras: string[] }
  extra: Section[]
  season: { rows: Row[]; para: string }
  itinerary: { heading: string; items: string[]; para: string }
  tips: { heading: string; items: string[] }
  faqs: { question: string; answer: string }[]
}

const FARE_LISTS: string[][] = [
  ["**Distance charge** on the kilometers driven.", "**Driver allowance** for each night away.", "**Tolls** at current rates; this page prints no amount.", "**Parking** at stops and at your destination.", "**State taxes** where a border is crossed.", "**Night charge** for very late driving.", "**GST** as applicable."],
  ["**Kilometers** covered between pickup and drop, with a daily minimum on multi-day trips.", "**Driver's daily allowance** when the trip includes an overnight halt.", "**Toll plazas** on the route, shown at current rates.", "**Parking and local entry fees** at your stops.", "**State tax or permit charges,** only where your route needs them.", "**Late-night supplement,** stated before you confirm.", "**GST,** added as it applies."],
  ["**The distance** you travel, priced at your car's per-km rate.", "**Allowance for the driver** on nights spent away from base.", "**Highway tolls** at the rates in force on your date.", "**Parking** wherever your plan needs it.", "**Border taxes** if the trip crosses into another state.", "**Night driving extra,** if any, listed in advance.", "**GST** where applicable."],
]
const BOOK: string[][] = [
  ["Enter Chandigarh and DEST in the search box.", "Choose One Way or Round Trip, then pick a car.", "Read the fare lines and pay the advance.", "Share the number of people and the bags.", "Receive the driver's name, phone number and car plate before you travel."],
  ["Type Chandigarh as the pickup and DEST as the drop.", "Select your trip type and the car that fits your group.", "Go through the itemised fare and pay the advance to confirm.", "Tell us about any stop, early start or special request.", "Keep the driver details we send; they arrive before the ride."],
  ["Put your Chandigarh pickup and the DEST drop into the search form.", "Decide between one-way and round trip, and choose the vehicle.", "Check every fare line, then pay the advance.", "Send the head-count, luggage and any side trip you want.", "Expect the driver's name, number and plate ahead of your trip."],
]

export function routePage(c: RouteCfg) {
  const v = c.variant
  const sections: Section[] = []
  sections.push({ heading: c.overview.heading, blocks: [p(c.overview.p1), table(["Stretch", "Approximate distance from Chandigarh", "What to know"], c.overview.stretches, "Approximate distances; the exact route varies with your pickup and drop."), ...(c.overview.p2 ? [p(c.overview.p2)] : [])] })
  sections.push({ heading: `Chandigarh to ${c.dest} taxi fare: indicative figures`, blocks: [p(c.fareNote), roundTripFares(c.km), p("For a one-way drop, availability and the fare vary by date. Enter the route in the search box, and the quote appears before you pay.")] })
  const tb: Block[] = c.timing.paras.map((t) => p(t))
  if (c.timing.table) tb.splice(1, 0, table(c.timing.table.head, c.timing.table.rows, c.timing.table.caption))
  sections.push({ heading: c.timing.heading, blocks: tb })
  sections.push({ heading: c.car.heading, blocks: [table(["Car", "Suits", "Why"], c.car.rows, "We confirm the exact car when your booking is accepted."), p(c.car.para)] })
  sections.push({ heading: c.sights.heading, blocks: [table(c.sights.head, c.sights.rows, "Approximate figures; opening hours and conditions vary."), ...c.sights.paras.map((t) => p(t))] })
  sections.push(...c.extra)
  sections.push({ heading: `Best time to travel to ${c.dest}`, blocks: [table(["Months", "What to expect", "Cab planning"], c.season.rows, "General patterns; weather changes daily."), p(c.season.para)] })
  sections.push({ heading: c.itinerary.heading, blocks: [ol(...c.itinerary.items), p(c.itinerary.para)] })
  sections.push({ heading: c.tips.heading, blocks: [ol(...c.tips.items)] })
  sections.push({ heading: "What the fare shows", blocks: [ol(...FARE_LISTS[v])] })
  sections.push({ heading: `How to book your Chandigarh to ${c.dest} cab`, blocks: [ol(...BOOK[v].map((s) => s.replace("DEST", c.dest))), p("For the full range of services, visit the [best cab service in Chandigarh](/popular-routes/best-cab-service-in-chandigarh) page.")] })
  return mk({
    slug: c.slug,
    name: `Chandigarh to ${c.dest} cab`,
    h1: c.h1 ?? `Chandigarh to ${c.dest} Cab Service`,
    tagline: c.tagline,
    metaTitle: c.metaTitle,
    metaDescription: c.metaDescription,
    keywords: c.keywords,
    intro: c.intro,
    quick: { q: `How far is ${c.dest} from Chandigarh by cab?`, a: c.quickA },
    cover: c.cover ?? COVER.chd,
    mapFrom: "Chandigarh",
    mapTo: c.mapTo,
    mapTitle: `Chandigarh to ${c.dest} Route Map`,
    ctaLabel: `Get Chandigarh to ${c.dest} Fare`,
    serviceName: `Chandigarh to ${c.dest} cab service`,
    crumb: `Chandigarh to ${c.dest} cab service`,
    vehiclesTitle: `Cars for Chandigarh to ${c.dest}`,
    faqTitle: `Chandigarh to ${c.dest} cab: frequently asked questions`,
    offers: [`One-way drop to ${c.dest}`, `Round trip to ${c.dest}`, `${c.dest} sightseeing taxi`, `Chandigarh airport to ${c.dest} taxi`],
    photos: c.photos,
    links: c.links,
    sections,
    faqs: c.faqs,
  })
}
export { CP }

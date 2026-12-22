import { p, ol, table, type Section } from "@/src/data/enUsCluster/types"
import { CP } from "@/src/data/city/photos"
import type { GuestPhoto } from "@/src/data/intlPhotos"
import { mk, COVER, roundTripFares } from "./helpers"

export type VehCfg = {
  slug: string; name: string; h1: string; tagline: string
  metaTitle: string; metaDescription: string; keywords: string[]
  intro: string; quickQ: string; quickA: string
  cover: { src: string; alt: string; contain?: boolean }
  links: string[]; photos: Record<number, GuestPhoto>
  offers: string[]
  rate: string // e.g. "₹11"
  sections: Section[]
  faqs: { question: string; answer: string }[]
  fareHeading: string; farePara: string; fareKm: number; fareKmNote: string
  bookHeading: string
}

export function vehPage(c: VehCfg) {
  const sections: Section[] = [
    ...c.sections.slice(0, 2),
    { heading: c.fareHeading, blocks: [
      p(c.farePara),
      table(["Item", "Published figure"], [["Per-km rate for this class of car", c.rate + " per km"], ["Booking advance", "15% to confirm"], ["Tolls, parking, state taxes", "Shown as separate lines at current rates"]], "Published rate; the exact quote appears before you pay."),
      roundTripFares(c.fareKm, c.fareKmNote),
    ] },
    ...c.sections.slice(2),
    { heading: c.bookHeading, blocks: [
      ol("Open the search box and enter your pickup and drop.", "Select the trip type and the car class.", "Read the fare lines and pay the 15% advance.", "Add your passenger count, luggage and any special request.", "Receive the driver's name, phone number and car number before the trip."),
      p("The [best cab service in Chandigarh](/popular-routes/best-cab-service-in-chandigarh) page lists every service and route in one place."),
    ] },
  ]
  return mk({
    slug: c.slug, name: c.name, h1: c.h1, tagline: c.tagline,
    metaTitle: c.metaTitle, metaDescription: c.metaDescription, keywords: c.keywords,
    intro: c.intro, quick: { q: c.quickQ, a: c.quickA },
    cover: c.cover, ctaLabel: "Check Fare for This Car",
    serviceName: c.name, crumb: c.name,
    vehiclesTitle: "Cars Available from Chandigarh",
    faqTitle: `${c.name}: frequently asked questions`,
    offers: c.offers, photos: c.photos, links: c.links, sections, faqs: c.faqs,
  })
}
export { CP, COVER }

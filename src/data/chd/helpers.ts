import { table, type Block, type Section } from "@/src/data/enUsCluster/types"
import { CP } from "@/src/data/city/photos"
import type { CityPageData } from "@/src/data/city/types"
import { PILLAR, chdHref, chdLabel } from "./registry"
import { vary, varySections } from "./vary"

const inr = (n: number) => "₹" + n.toLocaleString("en-IN")

/** Indicative round-trip distance charge: twice the route distance at the published per-km rate. */
export function roundTripFares(km: number, caption?: string): Block {
  const rows = [
    ["Sedan (Dzire or Etios)", "4", "₹11", inr(2 * km * 11)],
    ["Ertiga or Carens", "6", "₹14", inr(2 * km * 14)],
    ["Innova Crysta", "6", "₹16", inr(2 * km * 16)],
    ["Tempo Traveller", "12", "₹26", inr(2 * km * 26)],
  ]
  return table(
    ["Car", "Seats", "Rate per km", `Round trip, ${km} km each way`],
    rows,
    caption ?? "Indicative distance charge for a round trip: twice the route distance at the published per-km rate. Driver allowance, tolls, parking and state taxes are listed separately, and hill routes may be quoted differently."
  )
}

type Spec = {
  slug: string
  name: string
  h1: string
  tagline: string
  metaTitle: string
  metaDescription: string
  keywords: string[]
  intro: string
  quick: { q: string; a: string }
  cover: { src: string; alt: string; contain?: boolean }
  mapTo?: string
  mapFrom?: string
  mapTitle?: string
  ctaLabel: string
  moreHref?: string
  moreLabel?: string
  serviceName: string
  crumb: string
  vehiclesTitle: string
  faqTitle: string
  offers: string[]
  photos: CityPageData["photos"]
  links: string[]
  sections: Section[]
  faqs: CityPageData["faqs"]
}

export function mk(s: Spec): CityPageData {
  const related = [
    { label: PILLAR.label, href: PILLAR.href, note: "the main Chandigarh page with fares and guides" },
    ...s.links.map((l) => ({ label: chdLabel(l), href: chdHref(l), note: "related Chandigarh page" })),
  ]
  return {
    path: chdHref(s.slug),
    name: s.name,
    state: "Chandigarh",
    metaTitle: s.metaTitle,
    metaDescription: s.metaDescription,
    keywords: s.keywords,
    h1: s.h1,
    h1Tagline: s.tagline,
    intro: s.intro,
    quick: s.quick,
    hero: CP.innova,
    photos: s.photos,
    offers: s.offers,
    related,
    sections: varySections(s.sections, s.slug),
    faqs: s.faqs.map((f) => ({ ...f, answer: vary(f.answer, s.slug) })),
    layout: "route",
    route: {
      badge: "Go India Cab – Chandigarh",
      cover: s.cover,
      mapFrom: s.mapFrom ?? "Chandigarh",
      mapTo: s.mapTo,
      mapTitle: s.mapTitle,
      moreHref: s.moreHref ?? PILLAR.href,
      moreLabel: s.moreLabel ?? "Chandigarh cab fares and guides",
      ctaLabel: s.ctaLabel,
    },
    serviceName: s.serviceName,
    crumb: s.crumb,
    faqTitle: s.faqTitle,
    vehiclesTitle: s.vehiclesTitle,
  }
}

export const COVER = {
  chd: { src: "/popular-outstation/chandigarh-1-scaled-1.jpg.webp", alt: "Chandigarh cab services by Go India Cab" },
  sedan: { src: "/vehicles/sedan.png", alt: "White sedan cab for Chandigarh trips", contain: true },
  ertiga: { src: "/vehicles/ertiga.png", alt: "Ertiga cab for family trips from Chandigarh", contain: true },
  innova: { src: "/vehicles/innova-crysta-cab.png", alt: "Innova Crysta cab for Chandigarh and hill trips", contain: true },
  van: { src: "/hyderabad-photos/force-urbania-white-group-van-sunset.jpg", alt: "White group van for Chandigarh group and wedding trips" },
  tempo: { src: "/mumbai-photos/tempo-traveller-interior-seats-led-lights.jpg", alt: "Inside a Tempo Traveller used for group trips from Chandigarh" },
  guests: { src: "/uttarakhand-photos/guests-and-driver-beside-white-toyota-go-india-cab.jpg", alt: "Guests with their Go India Cab driver before a trip from Chandigarh" },
}

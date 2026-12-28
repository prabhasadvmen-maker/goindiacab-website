import type { Section } from "@/src/data/enUsCluster/types"
import type { GuestPhoto } from "@/src/data/intlPhotos"

export type CityPageData = {
  path: string
  name: string
  state: string
  metaTitle: string
  metaDescription: string
  keywords: string[]
  /** Line shown over the hero picture, under the booking form. */
  heroHeading?: string
  h1: string
  h1Tagline: string
  intro: string
  quick: { q: string; a: string }
  hero: GuestPhoto
  photos: Record<number, GuestPhoto>
  offers: string[]
  related: { label: string; href: string; note: string }[]
  sections: Section[]
  faqs: { question: string; answer: string }[]
  /** "route" uses the Delhi to Agra style layout: photo hero, vehicle cards, map, sticky booking form. */
  layout?: "route"
  route?: { badge: string; cover: { src: string; alt: string; contain?: boolean; position?: string };
    /** Pairs of places for the priced rate list, and the labels shown on it. */
    rates?: { from: string; to: string; fromLabel: string; toLabel: string };
    /** Use the newer vehicle photos and add a Tempo Traveller card. */
    newFleet?: boolean; mapFrom?: string; mapTo?: string; mapTitle?: string; moreHref: string; moreLabel: string; ctaLabel: string }
  /** Optional wording overrides for pages whose name is not a city. */
  serviceName?: string
  crumb?: string
  faqTitle?: string
  vehiclesTitle?: string
  /** A block of links to related pages, shown before the FAQ. */
  hub?: { heading: string; intro: string; groups: { title: string; items: { label: string; href: string }[] }[] }
}

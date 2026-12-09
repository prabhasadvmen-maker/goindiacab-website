// Content model for the NCR city taxi pages (/taxi-service-in-<city>).
// Inline text supports **bold** and [label](/href) links, same as the Agra cluster.
import type { Section } from "@/src/data/agraCluster/types"

export type NcrTaxiPage = {
  slug: string // URL path without the leading slash
  city: string
  state: string
  stateCode: string // ISO 3166-2, for geo.region
  keyword: string
  label: string
  metaTitle: string
  metaDescription: string
  h1: string
  intro: string[]
  image: { src: string; alt: string }
  facts: [string, string][]
  sections: Section[]
  faqs: { question: string; answer: string }[]
  /** Localities named in TaxiService.areaServed. */
  areas: string[]
  /** Outstation pages to suggest in the sidebar. */
  trips: { label: string; href: string }[]
  conclusion: string
}

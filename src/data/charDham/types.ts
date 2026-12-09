// Content model for the Char Dham Yatra taxi cluster (one pillar page plus 24 cluster pages).
// Inline text supports **bold** and [label](/href) links (rendered by BlockView / inline).
import type { Block, Section } from "@/src/data/agraCluster/types"

export type { Block, Section }

export type CharDhamGroup = "pillar" | "route" | "dham" | "vehicle" | "info"

export type CharDhamPage = {
  /** URL path without the leading slash; every page lives at the site root. */
  slug: string
  group: CharDhamGroup
  /** Primary keyword; one per page so pages do not compete with each other. */
  keyword: string
  secondary: string[]
  /** Short label for breadcrumbs and link lists. */
  label: string
  metaTitle: string
  metaDescription: string
  h1: string
  intro: string[]
  image: { src: string; alt: string }
  facts: [string, string][]
  sections: Section[]
  faqs: { question: string; answer: string }[]
  /** Other Char Dham slugs shown in the sidebar (the pillar page is always linked). */
  related: string[]
  conclusion: string
  /** Default pickup city for the enquiry form. */
  pickup?: string
  /** Default trip for the enquiry form. */
  trip?: string
  /** Places in visiting order, for TouristTrip structured data. */
  itinerary?: string[]
}

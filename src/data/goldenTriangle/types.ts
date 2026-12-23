// Content model for the Golden Triangle taxi cluster (one pillar page plus the new cluster pages).
// Inline text supports **bold** and [label](/href) links (rendered by BlockView / inline).
import type { Block, Section } from "@/src/data/agraCluster/types"

export type { Block, Section }

export type GTGroup = "pillar" | "route" | "itinerary" | "airport" | "vehicle" | "international" | "extension"

export type GTPage = {
  /** URL path without the leading slash; every page lives at the site root. */
  slug: string
  group: GTGroup
  /** Primary keyword; one per page so pages do not compete with each other. */
  keyword: string
  secondary: string[]
  /** Short label for breadcrumbs and link lists. */
  label: string
  metaTitle: string
  metaDescription: string
  h1: string
  intro: string[]
  image: { src: string; alt: string; photo?: boolean; position?: string }
  /** Photos placed inside the section whose heading matches `section` */
  photos?: { section: string; src: string; alt: string; width: number; height: number; caption: string }[]
  facts: [string, string][]
  sections: Section[]
  faqs: { question: string; answer: string }[]
  /** Slugs shown in the sidebar: Golden Triangle pages or the existing pages in LINKS (the pillar is always linked). */
  related: string[]
  conclusion: string
  /** Defaults for the booking form. */
  form?: { trip?: string; pickup?: string; drop?: string; flight?: boolean }
  /** Places in visiting order, for TouristTrip structured data. */
  itinerary?: string[]
}

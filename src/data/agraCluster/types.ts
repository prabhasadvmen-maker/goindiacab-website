// Content model for the Delhi → Agra SEO cluster pages.
// Inline text supports **bold** and [label](/href) links.

import type { GuestPhoto } from "@/src/data/intlPhotos"

export type Block =
  | { t: "p"; text: string }
  | { t: "h3"; text: string }
  | { t: "ul"; items: string[] }
  | { t: "ol"; items: string[] }
  | { t: "table"; head: string[]; rows: string[][]; caption?: string }
  | { t: "note"; text: string }
  | { t: "map"; title: string; origin: string; destination: string; via?: string }
  | { t: "stops"; title: string; stops: { name: string; km: string; note: string }[] }

export type Section = { id?: string; h2: string; blocks: Block[]; photo?: GuestPhoto }

export type ClusterKind = "booking" | "vehicle" | "location" | "info"

export type ClusterPage = {
  slug: string
  kind: ClusterKind
  /** Primary keyword this page targets (one per page, no overlap). */
  keyword: string
  /** Short label for breadcrumbs and link lists. */
  label: string
  metaTitle: string
  metaDescription: string
  h1: string
  intro: string[]
  image: { src: string; alt: string; position?: string }
  facts: [string, string][]
  sections: Section[]
  faqs: { question: string; answer: string }[]
  /** Other cluster slugs to show in "Related" (the main page is always linked). */
  related: string[]
  conclusion: string
}

// Content model for the Delhi service and vehicle cluster pages (/delhi/<slug>).
// Inline text supports **bold** and [label](/href) links.
import type { Block, Section } from "@/src/data/agraCluster/types"

export type { Block, Section }

export type DelhiGroup = "tempo" | "car"

export type DelhiClusterPage = {
  slug: string
  /** Parent page in the breadcrumb; defaults to the group's main page. */
  main?: { label: string; href: string }
  group: DelhiGroup
  /** Primary keyword; one per page, no overlap between pages. */
  keyword: string
  secondary: string[]
  /** Short label for breadcrumbs and link lists. */
  label: string
  metaTitle: string
  metaDescription: string
  h1: string
  intro: string[]
  /** With width and height the hero shows the whole photo, uncropped. */
  image: { src: string; alt: string; width?: number; height?: number; caption?: string }
  facts: [string, string][]
  sections: Section[]
  faqs: { question: string; answer: string }[]
  /** Other cluster slugs to show as related pages. */
  related: string[]
  conclusion: string
}

import type { GuestPhoto } from "@/src/data/intlPhotos"

export type Block =
  | { t: "p"; text: string }
  | { t: "h3"; text: string }
  | { t: "ol"; items: string[] }
  | { t: "table"; head: string[]; rows: string[][]; caption?: string }

export type Section = { heading: string; blocks: Block[] }

export type ClusterPage = {
  slug: string
  /** Short label used in link lists. */
  navTitle: string
  /** One line that tells a reader what the guide covers. */
  navNote: string
  metaTitle: string
  metaDescription: string
  h1: string
  h1Tagline?: string
  primaryKeyword: string
  /** H2 of the closing booking block; unique per page. */
  ctaHeading: string
  intro: string
  quick: { q: string; a: string }
  photos: [GuestPhoto, GuestPhoto, GuestPhoto]
  /** Section index for photo 2 and photo 3 (the sections must not hold a table). */
  photoAt?: [number, number]
  sections: Section[]
  faqs: { question: string; answer: string }[]
  /** Slugs of the other guides to link at the end. */
  related: string[]
}

export const p = (text: string): Block => ({ t: "p", text })
export const h3 = (text: string): Block => ({ t: "h3", text })
export const ol = (...items: string[]): Block => ({ t: "ol", items })
export const table = (head: string[], rows: string[][], caption?: string): Block => ({ t: "table", head, rows, caption })

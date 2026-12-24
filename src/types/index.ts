export interface Service {
  id: string
  title: string
  slug: string
  description: string
  image: string
  icon?: string
  features?: string[]
}

export interface ContentSection {
  title: string
  content?: string
  subsections?: ContentSection[]
}

export interface Route {
  id: string
  slug: string
  from: string
  to: string
  distance: string
  duration: string
  fare: string
  image: string
  description: string
  h1?: string
  breadcrumb?: string
  metaTitle?: string
  metaDescription?: string
  contentSections?: ContentSection[]
  faqs?: FAQ[]
  /** Section content uses the RichText format (links, bullets, bold). */
  rich?: boolean
}

export interface Package {
  id: string
  slug: string
  title: string
  destination: string
  duration: string
  image: string
  description: string
  inclusions: string[]
  exclusions: string[]
  vehicles: string[]
  fare: string
  faqs?: FAQ[]
}

export interface LocalityFareRow {
  vehicle: string
  capacity: string
  pkg80km: string
  pkg100km: string
  extraKm: string
}

/** One locality's copy, generated from the location content Google Doc. */
export interface LocationDocContent {
  area: string
  h1: string
  intro: string
  /** level 2 = H2, level 3 = H3. Content: paragraphs split by blank lines,
   *  "• " bullets, and [text](/internal-path) links. */
  sections: { title: string; level: number; content: string }[]
  fareTable: LocalityFareRow[]
  faqs: FAQ[]
  closing: string
}

export interface Locality {
  slug: string
  area: string
  city: string
  title: string
  metaTitle: string
  metaDescription: string
  h1?: string
  description: string
  services: string[]
  nearbyAreas: string[]
  contentSections?: ContentSection[]
  fareTable?: LocalityFareRow[]
  faqs?: FAQ[]
}

export interface Vehicle {
  id: string
  name: string
  slug: string
  image: string
  capacity: number
  luggage: string
  ac: boolean
  pricePerKm: string
  features: string[]
  idealFor: string[]
}

export interface Blog {
  id: string
  slug: string
  title: string
  metaTitle?: string
  excerpt: string
  content: string
  image: string
  author: string
  date: string
  category: string
  tags: string[]
  faqs?: FAQ[]
}

export interface FAQ {
  question: string
  answer: string
}

export interface NavItem {
  label: string
  href: string
  children?: NavItem[]
}

export interface Review {
  id: string
  name: string
  rating: number
  comment: string
  date: string
  location?: string
}

export interface CityPage {
  slug: string
  city: string
  image: string
  imageAlt?: string
  imageWidth?: number
  imageHeight?: number
  keywords?: string[]
  metaTitle: string
  metaDescription: string
  h1: string
  description: string
  distance?: string
  duration?: string
  fare?: string
  contentSections?: ContentSection[]
  faqs?: FAQ[]
}

export interface RouteFareRow {
  carType: string
  capacity: string
  oneWay: string
  roundTrip: string
  extraKm: string
}

/** One "Delhi to <destination>" route from the route content doc. */
export interface RouteDocContent {
  destination: string
  state: string
  /** Region for the schema address when it differs from the hub state (e.g. Chandigarh, a Union Territory under the Punjab hub). */
  region?: string
  tagline: string
  metaTitle?: string
  metaDescription?: string
  /** Replaces the default keyword list. */
  metaKeywords?: string[]
  /** Date shown as "Last updated" when the page is newer than the shared one. */
  updated?: string
  /** Overrides the default "Delhi to X Cab Service" H1. */
  h1?: string
  /** Optional hero photo shown beside the headline. */
  heroImage?: { src: string; alt: string; position?: string }
  intro: string
  distance: string
  travelTime: string
  /** Road routes, e.g. "Delhi → Panipat → … → Dalhousie" */
  roads: string[]
  /** level 2 = H2, level 3 = H3. Content: paragraphs split by blank lines,
   *  "• " bullets, **bold** lead-ins and [text](/internal-path) links. */
  sections: { title: string; level: number; content: string; fareTable?: boolean; photo?: { src: string; alt: string; caption: string; portrait?: boolean } }[]
  fareTable: RouteFareRow[]
  faqs: FAQ[]
}

/** A "Cab Service in <City>" page outside Delhi, from the route content doc. */
export interface CityDocContent {
  city: string
  seoTitle?: string
  metaDescription?: string
  h1: string
  intro: string
  /** Same format as RouteDocContent sections; a "chips: A | B" line is a tag list. */
  sections: { title: string; level: number; content: string }[]
  faqs: FAQ[]
}

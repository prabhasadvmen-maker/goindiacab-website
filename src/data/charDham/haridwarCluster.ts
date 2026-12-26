// Shared helpers for the Haridwar → Char Dham cluster pages. Page text lives in each page's data.ts.
import type { LongPageConfig, Leg } from "@/src/components/charDham/CharDhamLongPage"
import { fleetFor } from "@/src/app/(site)/haridwar-to-char-dham-yatra-taxi/data"
import { RATE, fareRange } from "@/src/data/charDham/shared"
import { T } from "@/src/lib/fareZones"
import type { Block, Section } from "@/src/data/agraCluster/types"

export { fleetFor, RATE, T }

export const p = (text: string): Block => ({ t: "p", text })
export const h3 = (text: string): Block => ({ t: "h3", text })
export const ul = (...items: string[]): Block => ({ t: "ul", items })
export const table = (head: string[], rows: string[][], caption?: string): Block => ({ t: "table", head, rows, caption })
export const sec = (id: string, h2: string, ...blocks: Block[]): Section => ({ id, h2, blocks })
export const faq = (question: string, answer: string) => ({ question, answer })
export const leg = (day: string, from: string, to: string, km: string, time: string, night: string, text: string): Leg => ({ day, from, to, km, time, night, text })
/** Live km charge for a distance range at a normal per-km rate. */
export const est = (lo: number, hi: number, rate: number) => fareRange(lo, hi, rate)
export const perKm = (rate: number) => `₹${T.rate(rate)}/km`

const PAGES: [string, string, string][] = [
  ["/haridwar-to-kedarnath-taxi", "Haridwar to Kedarnath Taxi", "Sonprayag drop and trek plan"],
  ["/haridwar-to-badrinath-taxi", "Haridwar to Badrinath Taxi", "Road all the way to the temple town"],
  ["/haridwar-to-kedarnath-badrinath-taxi", "Haridwar to Kedarnath Badrinath Taxi", "Do Dham in one trip"],
  ["/haridwar-to-gangotri-taxi", "Haridwar to Gangotri Taxi", "Harsil valley and Gangajal"],
  ["/haridwar-to-yamunotri-taxi", "Haridwar to Yamunotri Taxi", "Janki Chatti and the hot springs"],
  ["/haridwar-to-yamunotri-gangotri-taxi", "Haridwar to Yamunotri Gangotri Taxi", "The western Do Dham"],
  ["/haridwar-to-char-dham-tempo-traveller", "Char Dham Tempo Traveller from Haridwar", "9 to 26 seats"],
  ["/haridwar-to-char-dham-innova-crysta-taxi", "Char Dham Innova Crysta from Haridwar", "Parents and families"],
  ["/haridwar-to-char-dham-sedan-taxi", "Char Dham Sedan Taxi from Haridwar", "Two or three travellers"],
  ["/haridwar-to-char-dham-ertiga-taxi", "Char Dham Ertiga Taxi from Haridwar", "Family of four or five"],
  ["/haridwar-to-char-dham-urbania", "Char Dham Urbania from Haridwar", "Premium group van"],
]

const HERO = "/char-dham/char-dham-yamunotri-gangotri-kedarnath-badrinath.webp"

/** Google Maps embed and directions links for a list of places. */
const maps = (stops: string[]) => {
  const e = (s: string) => encodeURIComponent(s).replace(/%20/g, "+")
  return {
    google: `https://maps.google.com/maps?saddr=${e(stops[0])}&daddr=${stops.slice(1).map(e).join("+to:")}&output=embed`,
    mapsLink: `https://www.google.com/maps/dir/?api=1&origin=${e(stops[0])}&destination=${e(stops[stops.length - 1])}&waypoints=${stops.slice(1, -1).map(e).join("|")}&travelmode=driving`,
  }
}

type Input = Omit<LongPageConfig, "google" | "mapsLink" | "hero" | "pickup" | "eyebrow" | "related" | "hideDhams"> & { stops: string[] }

export function clusterPage({ stops, ...c }: Input): LongPageConfig {
  return {
    ...c,
    ...maps(stops),
    answerText: [...(c.answerText ?? []), `For all four shrines in one trip, see our main [Haridwar to Char Dham taxi](/haridwar-to-char-dham-yatra-taxi) page.`],
    hero: HERO,
    pickup: "Haridwar",
    eyebrow: "From Haridwar",
    hideDhams: true,
    related: [
      ["/haridwar-to-char-dham-yatra-taxi", "Haridwar to Char Dham Taxi", "All four Dhams: main page"],
      ...PAGES.filter(([href]) => href !== c.path),
    ],
  }
}

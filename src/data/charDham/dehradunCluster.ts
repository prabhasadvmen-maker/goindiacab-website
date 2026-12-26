// Helpers for the Dehradun → Char Dham cluster pages. Page text lives in each page's data.ts as plain text:
// "## id | Heading" starts a section, "### Sub heading", "- bullet", "| a | b |" table row (first row = head),
// "@ Day | from | to | km | time | night | text" itinerary leg, "? question :: answer" FAQ, other lines are paragraphs.
import type { LongPageConfig, Leg, Vehicle } from "@/src/components/charDham/CharDhamLongPage"
import { fleetFor } from "@/src/app/(site)/haridwar-to-char-dham-yatra-taxi/data"
import { RATE, fareRange } from "@/src/data/charDham/shared"
import { T } from "@/src/lib/fareZones"
import type { Block, Section } from "@/src/data/agraCluster/types"

export { fleetFor, RATE }
export const est = (lo: number, hi: number, rate: number) => fareRange(lo, hi, rate)
export const perKm = (rate: number) => `₹${T.rate(rate)}/km`

function parse(text: string) {
  const LEGS: Leg[] = []
  const GUIDE: Section[] = []
  const FAQS: { question: string; answer: string }[] = []
  let blocks: Block[] = []
  const cells = (l: string) => l.split("|").map((c) => c.trim())
  for (const raw of text.split("\n")) {
    const l = raw.trim()
    if (!l) continue
    const last = blocks[blocks.length - 1]
    if (l.startsWith("### ")) blocks.push({ t: "h3", text: l.slice(4) })
    else if (l.startsWith("## ")) {
      const [id, h2] = cells(l.slice(3))
      blocks = []
      GUIDE.push({ id, h2, blocks })
    } else if (l.startsWith("@ ")) {
      const [day, from, to, km, time, night, note] = cells(l.slice(2))
      LEGS.push({ day, from, to, km, time, night, text: note })
    } else if (l.startsWith("? ")) {
      const [question, answer] = l.slice(2).split(" :: ")
      FAQS.push({ question, answer })
    } else if (l.startsWith("- ")) {
      if (last?.t === "ul") last.items.push(l.slice(2))
      else blocks.push({ t: "ul", items: [l.slice(2)] })
    } else if (l.startsWith("|")) {
      const row = cells(l.slice(1, -1))
      if (last?.t === "table") last.rows.push(row)
      else blocks.push({ t: "table", head: row, rows: [] })
    } else blocks.push({ t: "p", text: l })
  }
  return { LEGS, GUIDE, FAQS }
}

export const DEHRADUN_PAGES: [string, string, string][] = [
  ["/dehradun-airport-to-char-dham-taxi", "Dehradun Airport to Char Dham Taxi", "Jolly Grant pickup"],
  ["/dehradun-to-kedarnath-taxi", "Dehradun to Kedarnath Taxi", "Flight, cab and trek"],
  ["/dehradun-to-kedarnath-badrinath-taxi", "Dehradun to Kedarnath Badrinath Taxi", "Do Dham for flyers"],
  ["/dehradun-to-badrinath-taxi", "Dehradun to Badrinath Taxi", "No trek, road to the temple"],
  ["/dehradun-to-yamunotri-gangotri-taxi", "Dehradun to Yamunotri Gangotri Taxi", "Western Do Dham"],
  ["/dehradun-to-char-dham-helicopter-connection", "Char Dham Helicopter Connection from Dehradun", "Taxi to the helipad"],
  ["/dehradun-to-char-dham-innova-crysta-taxi", "Dehradun Char Dham Innova Crysta", "Parents and families"],
  ["/dehradun-to-char-dham-tempo-traveller", "Dehradun Char Dham Tempo Traveller", "Groups on different flights"],
  ["/dehradun-to-char-dham-sedan-taxi", "Dehradun Char Dham Sedan Taxi", "Two or three flyers"],
  ["/dehradun-to-char-dham-ertiga-taxi", "Dehradun Char Dham Ertiga Taxi", "Family with flight bags"],
  ["/dehradun-to-char-dham-urbania", "Dehradun Char Dham Urbania", "Premium group van"],
]

const HERO = "/char-dham/char-dham-yamunotri-gangotri-kedarnath-badrinath.webp"

const maps = (stops: string[]) => {
  const e = (s: string) => encodeURIComponent(s).replace(/%20/g, "+")
  return {
    google: `https://maps.google.com/maps?saddr=${e(stops[0])}&daddr=${stops.slice(1).map(e).join("+to:")}&output=embed`,
    mapsLink: `https://www.google.com/maps/dir/?api=1&origin=${e(stops[0])}&destination=${e(stops[stops.length - 1])}&waypoints=${stops.slice(1, -1).map(e).join("|")}&travelmode=driving`,
  }
}

type Input = {
  path: string; title: string; description: LongPageConfig["description"]; keywords: string[]; h1: string; crumb: string; intro: string
  tripName: string; stops: string[]; mapHeading: string; mapText: string; planHeading: string; planText: string
  answerHeading: string; answer: string[]; rateHeading: string; faqTitle: string; km: [number, number]; text: string
  /** Vehicle pages: rows of the rate table, and whether to hide the three car cards. */
  rates?: (fleet: Vehicle[]) => Vehicle[]; hideCards?: boolean
  /** Own hero picture; the four temple image is used otherwise. */
  hero?: string; heroAlt?: string
}

export function dehradunPage({ stops, km, text, answer, rates, ...c }: Input): LongPageConfig {
  const fleet = fleetFor(km[0], km[1])
  return {
    ...c,
    ...maps(stops),
    heroAlt: c.heroAlt ?? `Char Dham temples of Uttarakhand, for ${c.crumb}`,
    hero: c.hero ?? HERO,
    pickup: "Dehradun",
    eyebrow: "From Dehradun",
    hideDhams: true,
    answer: { days: "", km: "", extra: "" },
    answerText: [...answer, `To compare all four shrines in one plan, see our main [Dehradun to Char Dham taxi](/dehradun-to-char-dham-yatra-taxi) page.`],
    related: [
      ["/dehradun-to-char-dham-yatra-taxi", "Dehradun to Char Dham Taxi", "All four Dhams: main page"],
      ...DEHRADUN_PAGES.filter(([href]) => href !== c.path),
      ["/haridwar-to-char-dham-yatra-taxi", "Haridwar to Char Dham Taxi", "If you arrive by train"],
    ],
    data: { FLEET: fleet, RATES: rates?.(fleet), ...parse(text) },
  }
}

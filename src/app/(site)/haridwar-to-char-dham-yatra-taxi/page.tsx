import { CharDhamLongPage, longPageMetadata, type LongPageConfig } from "@/src/components/charDham/CharDhamLongPage"
import { FAQS, FLEET, GUIDE, LEGS } from "./data"
import Link from "next/link"

// Rates come from the admin fare zones; re-read at most once an hour.
export const revalidate = 3600

const config: LongPageConfig = {
  path: "/haridwar-to-char-dham-yatra-taxi",
  title: "Haridwar to Char Dham Taxi | Cab Fare, Route Map & Yatra",
  description: (sedan) => `Haridwar to Char Dham taxi and cab service: 8 to 10 day yatra, sedan from ${sedan}/km. Innova, Tempo Traveller, Urbania and 27 seater. Route map, day plan and rate list.`,
  keywords: ["haridwar to char dham taxi", "haridwar to char dham yatra taxi", "haridwar to char dham cab", "char dham taxi haridwar", "haridwar char dham package by taxi", "haridwar to char dham cab service", "haridwar to char dham taxi fare", "char dham yatra from haridwar", "char dham yatra by car from haridwar", "haridwar to char dham tempo traveller", "urbania for char dham yatra", "27 seater mini bus for char dham", "haridwar to kedarnath badrinath taxi", "do dham yatra from haridwar", "char dham yatra 2027", "char dham taxi service haridwar"],
  hero: "/char-dham/char-dham-yamunotri-gangotri-kedarnath-badrinath.webp",
  heroAlt: "Char Dham temples of Uttarakhand: Yamunotri, Gangotri, Kedarnath and Badrinath",
  crumb: "Haridwar to Char Dham Taxi",
  eyebrow: "Haridwar",
  h1: "Haridwar to Char Dham Yatra Taxi and Cab Service",
  intro: "Taxi, Innova Crysta, Tempo Traveller, Urbania and mini coach with driver for Yamunotri, Gangotri, Kedarnath and Badrinath, from Haridwar station or your hotel and back.",
  pickup: "Haridwar",
  google: "https://maps.google.com/maps?saddr=Haridwar&daddr=Barkot+to:Janki+Chatti+to:Uttarkashi+to:Gangotri+to:Guptkashi+to:Sonprayag+to:Badrinath+to:Rudraprayag+to:Haridwar&output=embed",
  mapsLink: "https://www.google.com/maps/dir/?api=1&origin=Haridwar&destination=Haridwar&waypoints=Barkot|Uttarkashi|Gangotri|Guptkashi|Badrinath&travelmode=driving",
  mapHeading: "Char Dham Route Map from Haridwar",
  mapText: "The driving route starts and ends at Haridwar and covers the four Dhams from west to east. Kedarnath itself is reached on foot or by helicopter.",
  planHeading: "Haridwar to Char Dham Yatra Itinerary: Day Wise Plan (10 Days / 9 Nights)",
  planText: "The route runs Haridwar, Barkot, Yamunotri, Uttarkashi, Gangotri, Guptkashi, Kedarnath, Badrinath, Rudraprayag and back to Haridwar. Distances and driving times are approximate and change with weather and traffic.",
  answerHeading: "Quick Answer: Char Dham Yatra from Haridwar by Car",
  answer: { days: "10 days", km: "1,350 to 1,600 km", extra: "This page covers everything for the Haridwar departure: the route map, the rate list for every vehicle, a day-by-day plan, facts on each Dham, registration, the best season and answers to common questions." },
  rateHeading: "Haridwar to Char Dham Cab Rate List",
  faqTitle: "Haridwar to Char Dham Cab: FAQs",
  related: [
                  ["/haridwar-to-kedarnath-taxi", "Haridwar to Kedarnath Taxi", "Sonprayag drop and trek"],
                  ["/haridwar-to-badrinath-taxi", "Haridwar to Badrinath Taxi", "Road to the temple town"],
                  ["/haridwar-to-kedarnath-badrinath-taxi", "Haridwar to Kedarnath Badrinath Taxi", "Do Dham in one trip"],
                  ["/haridwar-to-gangotri-taxi", "Haridwar to Gangotri Taxi", "Harsil valley route"],
                  ["/haridwar-to-yamunotri-taxi", "Haridwar to Yamunotri Taxi", "Janki Chatti and trek"],
                  ["/haridwar-to-yamunotri-gangotri-taxi", "Haridwar to Yamunotri Gangotri Taxi", "Western Do Dham"],
                  ["/haridwar-to-char-dham-tempo-traveller", "Char Dham Tempo Traveller from Haridwar", "9 to 26 seats"],
                  ["/haridwar-to-char-dham-innova-crysta-taxi", "Char Dham Innova Crysta from Haridwar", "For parents and elders"],
                  ["/haridwar-to-char-dham-sedan-taxi", "Char Dham Sedan Taxi from Haridwar", "Budget for 2–3"],
                  ["/haridwar-to-char-dham-ertiga-taxi", "Char Dham Ertiga Taxi from Haridwar", "Family of 4–5"],
                  ["/haridwar-to-char-dham-urbania", "Char Dham Urbania from Haridwar", "Premium group van"],
                  ["/char-dham-yatra-taxi-service", "Char Dham Yatra Taxi Service", "All departure cities"],
                  ["/char-dham-yatra-route-map", "Char Dham Route Map", "Road by road"],
                  ["/rishikesh-to-char-dham-yatra-taxi", "Rishikesh to Char Dham Taxi", "Start from Rishikesh"],
                  ["/dehradun-to-char-dham-yatra-taxi", "Dehradun to Char Dham Taxi", "Airport pickup"],
                  ["/char-dham-yatra-ertiga-taxi", "Char Dham Ertiga Taxi", "For a family of 4–5"],
                  ["/char-dham-yatra-tempo-traveller", "Char Dham Tempo Traveller", "For groups"],
                  ["/char-dham-yatra-taxi-fare", "Char Dham Taxi Fare", "How pricing works"],
                  ["/popular-routes/best-cab-service-in-haridwar", "Cab Service in Haridwar", "Local rides and station pickup"],
  ],
  data: { FLEET, LEGS, GUIDE, FAQS },
}

export function generateMetadata() {
  return longPageMetadata(config)
}

// Cluster pages of this main page: [href, anchor text, what the page covers]
const ROUTES = [
  ["/haridwar-to-kedarnath-taxi", "Haridwar to Kedarnath taxi", "Sonprayag drop, trek and helicopter options in 4 days."],
  ["/haridwar-to-badrinath-taxi", "Haridwar to Badrinath taxi", "Road journey to the temple town with Mana village."],
  ["/haridwar-to-kedarnath-badrinath-taxi", "Haridwar to Kedarnath Badrinath taxi", "Both eastern Dhams in 6 days."],
  ["/haridwar-to-gangotri-taxi", "Haridwar to Gangotri taxi", "Uttarkashi and the Harsil valley in 3 days."],
  ["/haridwar-to-yamunotri-taxi", "Haridwar to Yamunotri taxi", "Barkot, Janki Chatti and the temple walk."],
  ["/haridwar-to-yamunotri-gangotri-taxi", "Haridwar to Yamunotri Gangotri taxi", "The two western Dhams in 5 days."],
]
const VEHICLES = [
  ["/haridwar-to-char-dham-sedan-taxi", "Char Dham sedan taxi from Haridwar", "Budget choice for two or three pilgrims."],
  ["/haridwar-to-char-dham-ertiga-taxi", "Char Dham Ertiga taxi from Haridwar", "For a family of four or five."],
  ["/haridwar-to-char-dham-innova-crysta-taxi", "Char Dham Innova Crysta from Haridwar", "Comfort for parents and elders."],
  ["/haridwar-to-char-dham-tempo-traveller", "Char Dham Tempo Traveller from Haridwar", "9 to 26 seats for groups."],
  ["/haridwar-to-char-dham-urbania", "Char Dham Urbania from Haridwar", "Premium group van on quote."],
]

const Group = ({ title, links }: { title: string; links: string[][] }) => (
  <div>
    <h3 className="text-lg font-semibold text-dark mb-3">{title}</h3>
    <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
      {links.map(([href, label, note]) => (
        <li key={href} className="bg-gray-50 p-4 rounded-xl border border-border">
          <Link href={href} className="text-sm font-bold text-primary hover:underline">{label} →</Link>
          <p className="text-xs mt-1">{note}</p>
        </li>
      ))}
    </ul>
  </div>
)

export default function Page() {
  return (
    <CharDhamLongPage
      c={config}
      afterMap={
        <section id="choose-trip" className="scroll-mt-28">
          <h2 className="text-xl sm:text-2xl font-semibold text-dark mb-5">Choose Your Route or Vehicle from Haridwar</h2>
          <p className="mb-5">This page covers the full four Dham circuit. If you plan one or two Dhams, or want details on a particular vehicle, open the matching page below.</p>
          <div className="space-y-6">
            <Group title="Haridwar to Single Dham and Do Dham" links={ROUTES} />
            <Group title="Char Dham Yatra by Vehicle" links={VEHICLES} />
          </div>
        </section>
      }
    />
  )
}

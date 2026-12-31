import Link from "next/link"
import { CharDhamLongPage, longPageMetadata, type LongPageConfig } from "@/src/components/charDham/CharDhamLongPage"
import { FAQS, FLEET, GUIDE, LEGS } from "./data"

// Rates come from the admin fare zones; re-read at most once an hour.
export const revalidate = 3600

const ROUTES = [
  ["/dehradun-airport-to-char-dham-taxi","Dehradun airport to Char Dham taxi","Jolly Grant pickup timed to your flight."],
  ["/dehradun-to-kedarnath-taxi","Dehradun to Kedarnath taxi","Cab to Sonprayag with the 4 day trek plan."],
  ["/dehradun-to-badrinath-taxi","Dehradun to Badrinath taxi","Road all the way, no trek, gentle for elders."],
  ["/dehradun-to-kedarnath-badrinath-taxi","Dehradun to Kedarnath Badrinath taxi","Do Dham in 6 days for short leave."],
  ["/dehradun-to-yamunotri-gangotri-taxi","Dehradun to Yamunotri Gangotri taxi","The short Mussoorie road to the western Dhams."],
  ["/dehradun-to-char-dham-helicopter-connection","Char Dham helicopter connection from Dehradun","Taxi to and from the helipad."],
]

const VEHICLES = [
  ["/dehradun-to-char-dham-sedan-taxi","Char Dham sedan taxi from Dehradun","Two or three flyers with light bags."],
  ["/dehradun-to-char-dham-ertiga-taxi","Char Dham Ertiga taxi from Dehradun","A family of four or five with flight luggage."],
  ["/dehradun-to-char-dham-innova-crysta-taxi","Char Dham Innova Crysta from Dehradun","Space and comfort for parents."],
  ["/dehradun-to-char-dham-tempo-traveller","Char Dham Tempo Traveller from Dehradun","One pickup for a group on different flights."],
  ["/dehradun-to-char-dham-urbania","Char Dham Urbania from Dehradun","Premium van for guests flying in."],
]

function Group({ title, links }: { title: string; links: string[][] }) {
  return (
    <div>
      <h3 className="text-[17px] font-semibold text-dark mb-3">{title}</h3>
      <ul className="grid gap-3 sm:grid-cols-2">
        {links.map(([href, label, note]) => (
          <li key={href} className="rounded-xl border border-gray-200 p-4">
            <Link href={href} className="font-bold text-primary hover:underline">{label}</Link>
            <p className="mt-1 text-sm">{note}</p>
          </li>
        ))}
      </ul>
    </div>
  )
}

const config: LongPageConfig = {
  path: "/dehradun-to-char-dham-yatra-taxi",
  title: "Dehradun to Char Dham Taxi 2027 | Airport Pickup & Fare",
  description: (sedan) => `Dehradun to Char Dham Yatra 2027 taxi with Jolly Grant airport pickup: 10 days, sedan from ${sedan}/km. Innova, Tempo Traveller, Urbania, day wise itinerary, map and fare.`,
  keywords: ["dehradun to char dham taxi 2027", "char dham yatra 2027", "char dham yatra 2027 from dehradun", "dehradun to char dham taxi fare 2027", "char dham yatra 2027 opening date", "char dham yatra 2027 registration", "best time for char dham yatra 2027", "dehradun to char dham taxi", "dehradun to char dham taxi fare", "dehradun to char dham cab", "dehradun airport to char dham taxi", "jolly grant airport to char dham taxi", "char dham yatra from dehradun by car", "dehradun to char dham tempo traveller", "dehradun to yamunotri taxi", "dehradun to barkot taxi", "do dham yatra from dehradun", "char dham itinerary from dehradun"],
  hero: "/char-dham/char-dham-yamunotri-gangotri-kedarnath-badrinath.webp",
  heroAlt: "Char Dham temples of Uttarakhand: Yamunotri, Gangotri, Kedarnath and Badrinath",
  crumb: "Dehradun to Char Dham Taxi",
  eyebrow: "Dehradun",
  h1: "Dehradun to Char Dham Yatra 2027 Taxi and Cab Service",
  intro: "Pickup at Jolly Grant airport, Dehradun station or your hotel in a sedan, Innova Crysta, Tempo Traveller, Urbania or mini coach with driver, for all four Dhams.",
  pickup: "Dehradun",
  google: "https://maps.google.com/maps?saddr=Dehradun&daddr=Barkot+to:Janki+Chatti+to:Uttarkashi+to:Gangotri+to:Guptkashi+to:Sonprayag+to:Badrinath+to:Rudraprayag+to:Dehradun&output=embed",
  mapsLink: "https://www.google.com/maps/dir/?api=1&origin=Dehradun&destination=Dehradun&waypoints=Barkot|Uttarkashi|Gangotri|Guptkashi|Badrinath&travelmode=driving",
  mapHeading: "Dehradun to Char Dham Route Map",
  mapText: "The route leaves Dehradun through Mussoorie, covers Yamunotri, Gangotri, Kedarnath and Badrinath from west to east and returns by Rishikesh. Kedarnath is reached on foot or by helicopter.",
  planHeading: "Dehradun to Char Dham Yatra 2027 Itinerary: Day Wise Plan (10 Days / 9 Nights)",
  planText: "Dehradun, Barkot, Yamunotri, Uttarkashi, Gangotri, Guptkashi, Kedarnath, Badrinath, Rudraprayag and back. Distances and times are approximate and change with weather and traffic.",
  answerHeading: "Quick Answer 2027: Char Dham Yatra from Dehradun by Taxi",
  answer: { days: "10 days", km: "1,300 to 1,550 km", extra: "This page covers the trip from Dehradun: airport pickup, the day wise itinerary, route map, rate list for every vehicle, road or helicopter, registration, the best season and common questions." },
  rateHeading: "Dehradun to Char Dham Cab Rate List 2027",
  faqTitle: "Dehradun to Char Dham Taxi: FAQs",
  related: [
    ["/dehradun-airport-to-char-dham-taxi","Dehradun airport to Char Dham taxi","Jolly Grant pickup timed to your flight."],
    ["/dehradun-to-kedarnath-taxi","Dehradun to Kedarnath taxi","Cab to Sonprayag with the 4 day trek plan."],
    ["/dehradun-to-badrinath-taxi","Dehradun to Badrinath taxi","Road all the way, no trek, gentle for elders."],
    ["/dehradun-to-kedarnath-badrinath-taxi","Dehradun to Kedarnath Badrinath taxi","Do Dham in 6 days for short leave."],
    ["/dehradun-to-yamunotri-gangotri-taxi","Dehradun to Yamunotri Gangotri taxi","The short Mussoorie road to the western Dhams."],
    ["/dehradun-to-char-dham-helicopter-connection","Char Dham helicopter connection from Dehradun","Taxi to and from the helipad."],
    ["/dehradun-to-char-dham-sedan-taxi","Char Dham sedan taxi from Dehradun","Two or three flyers with light bags."],
    ["/dehradun-to-char-dham-ertiga-taxi","Char Dham Ertiga taxi from Dehradun","A family of four or five with flight luggage."],
    ["/dehradun-to-char-dham-innova-crysta-taxi","Char Dham Innova Crysta from Dehradun","Space and comfort for parents."],
    ["/dehradun-to-char-dham-tempo-traveller","Char Dham Tempo Traveller from Dehradun","One pickup for a group on different flights."],
    ["/dehradun-to-char-dham-urbania","Char Dham Urbania from Dehradun","Premium van for guests flying in."],
    ["/haridwar-to-char-dham-yatra-taxi", "Haridwar to Char Dham Taxi", "Start after a train journey"],
    ["/delhi-to-char-dham-yatra-taxi", "Delhi to Char Dham Taxi", "Home pickup in NCR"],
    ["/rishikesh-to-char-dham-yatra-taxi", "Rishikesh to Char Dham Taxi", "Start from Rishikesh"],
    ["/delhi-to-dehradun-cab-service", "Delhi to Dehradun Cab", "One way transfer"],
    ["/char-dham-yatra-route-map", "Char Dham Route Map", "Road by road"],
    ["/char-dham-yatra-ertiga-taxi", "Char Dham Ertiga Taxi", "For a family of 4–5"],
  ],
  data: { FLEET, LEGS, GUIDE, FAQS },
}

export function generateMetadata() {
  return longPageMetadata(config)
}

export default function Page() {
  return (
    <CharDhamLongPage
      c={config}
      afterMap={
        <section id="choose-trip" className="scroll-mt-28">
          <h2 className="text-xl sm:text-2xl font-semibold text-dark mb-5">Plan Your Yatra from Dehradun by Route or Vehicle</h2>
          <p className="mb-5">Visiting only one or two Dhams, landing with a particular group size or connecting to a helicopter? Open the page that matches your trip.</p>
          <div className="space-y-6">
            <Group title="Dehradun Routes: Airport, Single Dham, Do Dham and Helipad" links={ROUTES} />
            <Group title="Choose Your Vehicle from Dehradun" links={VEHICLES} />
          </div>
        </section>
      }
    />
  )
}

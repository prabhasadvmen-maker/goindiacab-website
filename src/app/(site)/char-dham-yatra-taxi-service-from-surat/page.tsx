import { CharDhamLongPage, longPageMetadata, type LongPageConfig } from "@/src/components/charDham/CharDhamLongPage"
import { FAQS, FLEET, GUIDE, LEGS } from "./data"

// Rates come from the admin fare zones; re-read at most once an hour.
export const revalidate = 3600

const config: LongPageConfig = {
  path: "/char-dham-yatra-taxi-service-from-surat",
  title: "Char Dham Yatra from Surat 2027 | Taxi, Train Plan & Cost",
  description: (sedan) => `Surat to Char Dham 2027: direct train to Haridwar or flight, then private car from ${sedan}/km. 13 day programme, route map, cost and vacation advice.`,
  keywords: ["char dham yatra from surat","char dham yatra from surat 2027","surat to char dham yatra","char dham yatra package from surat","surat to haridwar train","char dham yatra from surat by train","char dham yatra from surat by flight","char dham yatra cost from surat","char dham yatra taxi service from surat","char dham yatra from south gujarat","char dham yatra from navsari bharuch vapi","surat to kedarnath badrinath yatra","char dham yatra 2027 registration","char dham yatra 2027 opening date"],
  hero: "/char-dham/char-dham-yamunotri-gangotri-kedarnath-badrinath.webp",
  heroAlt: "Char Dham temples of Uttarakhand: Yamunotri, Gangotri, Kedarnath and Badrinath",
  crumb: "Char Dham Yatra from Surat",
  eyebrow: "Surat and South Gujarat",
  h1: "Char Dham Yatra Taxi Service from Surat 2027",
  intro: "Reach Haridwar by train or air and let your family travel to all four dhams in a car of its own, with one hill driver from the first day to the last.",
  pickup: "Haridwar",
  google: "https://maps.google.com/maps?saddr=Haridwar&daddr=Barkot+to:Uttarkashi+to:Gangotri+to:Guptkashi+to:Badrinath+to:Rudraprayag+to:Haridwar&output=embed",
  mapsLink: "https://www.google.com/maps/dir/?api=1&origin=Haridwar&destination=Haridwar&waypoints=Barkot|Gangotri|Guptkashi|Badrinath|Rudraprayag&travelmode=driving",
  mapHeading: "Surat Pilgrims Route Map",
  mapText: "After the journey from Surat, the road circuit starts at Haridwar and passes Barkot, Gangotri, Guptkashi for Kedarnath, Badrinath and Rudraprayag.",
  planHeading: "Surat to Char Dham Itinerary 2027: 13 Days",
  planText: "For families travelling by train; flyers can begin from the second day. Figures are estimates.",
  answerHeading: "The Short Version for Surat",
  answer: { days: "13 days", km: "1,350 to 1,600 km", extra: "Train travel is included in those days. Note that the Diwali vacation usually falls too late for the temples." },
  rateHeading: "Vehicle Rates for Surat Families, 2027",
  faqTitle: "Surat Yatra Questions and Answers",
  related: [
    ["/char-dham-yatra-taxi-service", "Char Dham Yatra Taxi Service", "Main guide"],
    ["/dehradun-to-char-dham-yatra-taxi", "Dehradun to Char Dham Taxi", "Airport pickup"],
    ["/char-dham-yatra-taxi-service-from-ahmedabad", "Char Dham Yatra from Ahmedabad", "If you travel via Ahmedabad"],
    ["/delhi-to-char-dham-yatra-taxi", "Delhi to Char Dham Taxi", "If you fly to Delhi"],
    ["/char-dham-yatra-taxi-fare", "Char Dham Taxi Fare", "How pricing works"],
  ],
  data: { FLEET, LEGS, GUIDE, FAQS },
}

export function generateMetadata() {
  return longPageMetadata(config)
}

export default function Page() {
  return <CharDhamLongPage c={config} />
}

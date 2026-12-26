import { CharDhamLongPage, longPageMetadata, type LongPageConfig } from "@/src/components/charDham/CharDhamLongPage"
import { FAQS, FLEET, GUIDE, LEGS } from "./data"

// Rates come from the admin fare zones; re-read at most once an hour.
export const revalidate = 3600

const config: LongPageConfig = {
  path: "/char-dham-yatra-taxi-service-from-agra",
  title: "Char Dham Yatra from Agra 2027 | Road Trip Taxi & Route",
  description: (sedan) => `Agra to Char Dham 2027 by road: taxi from ${sedan}/km, 12 day route via Harsil, Govindghat and Devprayag, Mathura pickup, map, fare and registration.`,
  keywords: ["char dham yatra from agra","char dham yatra from agra 2027","agra to char dham yatra","agra to char dham by road","char dham yatra package from agra","agra to haridwar taxi","char dham yatra from agra by train","char dham yatra cost from agra","char dham yatra taxi service from agra","char dham yatra from mathura","char dham yatra from vrindavan","do dham yatra from agra","char dham yatra 2027 registration","char dham yatra 2027 opening date"],
  hero: "/char-dham/char-dham-yamunotri-gangotri-kedarnath-badrinath.webp",
  heroAlt: "Char Dham temples of Uttarakhand: Yamunotri, Gangotri, Kedarnath and Badrinath",
  crumb: "Char Dham Yatra from Agra",
  eyebrow: "Agra and Braj Pilgrims",
  h1: "Char Dham Yatra Taxi Service from Agra 2027",
  intro: "Travel up the Yamuna from the Taj city to her source, then on to Gangotri, Kedarnath and Badrinath. A road yatra from Agra or Mathura with one driver from start to finish.",
  pickup: "Agra",
  google: "https://maps.google.com/maps?saddr=Agra&daddr=Haridwar+to:Barkot+to:Harsil+to:Gangotri+to:Guptkashi+to:Govindghat+to:Badrinath+to:Devprayag+to:Agra&output=embed",
  mapsLink: "https://www.google.com/maps/dir/?api=1&origin=Agra&destination=Agra&waypoints=Haridwar|Barkot|Gangotri|Guptkashi|Govindghat|Badrinath|Devprayag&travelmode=driving",
  mapHeading: "Agra to Char Dham Route Map",
  mapText: "From Agra the road goes to Haridwar, then climbs to Yamunotri by Barkot, Gangotri by Harsil, Kedarnath by Guptkashi and Badrinath by Govindghat, coming home past Devprayag.",
  planHeading: "Agra to Char Dham Road Itinerary, 12 Days (2027)",
  planText: "A drive from your door with quieter halts near the shrines. All distances are approximate.",
  answerHeading: "At a Glance: Agra to Char Dham",
  answer: { days: "12 days", km: "2,150 to 2,450 km", extra: "This counts the road from Agra and back. A train to Haridwar reduces the car distance; the two are compared further down." },
  rateHeading: "Cab Rates for Agra Departures, 2027",
  faqTitle: "Agra Pilgrim FAQs",
  related: [
    ["/char-dham-yatra-taxi-service", "Char Dham Yatra Taxi Service", "Main guide"],
    ["/dehradun-to-char-dham-yatra-taxi", "Dehradun to Char Dham Taxi", "Airport pickup"],
    ["/popular-routes/cab-service-in-agra", "Cab Service in Agra", "Local and outstation"],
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

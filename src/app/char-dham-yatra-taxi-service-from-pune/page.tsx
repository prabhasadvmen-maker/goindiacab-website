import { CharDhamLongPage, longPageMetadata, type LongPageConfig } from "@/src/components/charDham/CharDhamLongPage"
import { FAQS, FLEET, GUIDE, LEGS } from "./data"

// Rates come from the admin fare zones; re-read at most once an hour.
export const revalidate = 3600

const config: LongPageConfig = {
  path: "/char-dham-yatra-taxi-service-from-pune",
  title: "Char Dham Yatra from Pune 2027 | Cab, Itinerary & Fare",
  description: (sedan) => `Char Dham Yatra from Pune 2027: flight or train, then private cab from ${sedan}/km. 12 day itinerary, route map, cost, registration and tips for Punekars.`,
  keywords: ["char dham yatra from pune","char dham yatra from pune 2027","pune to char dham yatra","char dham yatra package from pune","char dham yatra from pune by flight","char dham yatra from pune by train","char dham yatra cost from pune","char dham yatra taxi service from pune","pune to kedarnath badrinath yatra","pune to dehradun flight char dham","do dham yatra from pune","char dham yatra from maharashtra","char dham yatra 2027 registration","char dham yatra 2027 opening date"],
  hero: "/char-dham/char-dham-yamunotri-gangotri-kedarnath-badrinath.webp",
  heroAlt: "Char Dham temples of Uttarakhand: Yamunotri, Gangotri, Kedarnath and Badrinath",
  crumb: "Char Dham Yatra from Pune",
  eyebrow: "Pune Pilgrims",
  h1: "Char Dham Yatra Taxi Service from Pune 2027",
  intro: "Reach Dehradun by flight or Haridwar by train and let a private cab with driver take you from there to Yamunotri, Gangotri, Kedarnath and Badrinath. Sedan, Innova Crysta, Tempo Traveller, Urbania and mini coach.",
  pickup: "Dehradun",
  google: "https://maps.google.com/maps?saddr=Dehradun+Airport&daddr=Rishikesh+to:Barkot+to:Gangotri+to:Guptkashi+to:Badrinath+to:Haridwar+to:Dehradun+Airport&output=embed",
  mapsLink: "https://www.google.com/maps/dir/?api=1&origin=Dehradun+Airport&destination=Dehradun+Airport&waypoints=Rishikesh|Barkot|Gangotri|Guptkashi|Badrinath|Haridwar&travelmode=driving",
  mapHeading: "Pune to Char Dham Route Map",
  mapText: "Your flight from Pune lands at Dehradun. The cab goes by Rishikesh to Yamunotri, Gangotri, Kedarnath and Badrinath and returns through Haridwar. The map shows the road circuit.",
  planHeading: "Char Dham Yatra from Pune 2027 Itinerary (12 Days / 11 Nights)",
  planText: "A day wise plan for pilgrims flying from Pune, with a rest night in Rishikesh and the last night in Haridwar. Distances and times are approximate.",
  answerHeading: "Quick Answer: Char Dham Yatra from Pune 2027",
  answer: { days: "12 days", km: "1,300 to 1,550 km", extra: "Add your flight or train from Pune to this. The guide below covers travel options, day wise itinerary, route map, cost, each Dham, registration, packing and FAQs." },
  rateHeading: "Char Dham Cab Rate List 2027 for Pune Pilgrims",
  faqTitle: "Char Dham Yatra from Pune: FAQs",
  related: [
    ["/char-dham-yatra-taxi-service", "Char Dham Yatra Taxi Service", "Main guide"],
    ["/dehradun-to-char-dham-yatra-taxi", "Dehradun to Char Dham Taxi", "Airport pickup"],
    ["/char-dham-yatra-taxi-service-from-mumbai", "Char Dham Yatra from Mumbai", "For Mumbai pilgrims"],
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

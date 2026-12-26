import { CharDhamLongPage, longPageMetadata, type LongPageConfig } from "@/src/components/charDham/CharDhamLongPage"
import { FAQS, FLEET, GUIDE, LEGS } from "./data"

// Rates come from the admin fare zones; re-read at most once an hour.
export const revalidate = 3600

const config: LongPageConfig = {
  path: "/char-dham-yatra-taxi-service-from-bangalore",
  title: "Char Dham Yatra from Bangalore 2027 | Cab, Itinerary & Fare",
  description: (sedan) => `Char Dham Yatra from Bangalore 2027: fly to Dehradun, then private cab from ${sedan}/km. 12 day itinerary, route map, cost, registration and tips.`,
  keywords: ["char dham yatra from bangalore","char dham yatra from bangalore 2027","char dham yatra from bengaluru","bangalore to char dham yatra","char dham yatra package from bangalore","char dham yatra from bangalore by flight","char dham yatra from bangalore by train","char dham yatra cost from bangalore","char dham yatra taxi service from bangalore","bangalore to kedarnath badrinath yatra","do dham yatra from bangalore","char dham yatra from karnataka","char dham yatra 2027 registration","char dham yatra 2027 opening date"],
  hero: "/char-dham/char-dham-yamunotri-gangotri-kedarnath-badrinath.webp",
  heroAlt: "Char Dham temples of Uttarakhand: Yamunotri, Gangotri, Kedarnath and Badrinath",
  crumb: "Char Dham Yatra from Bangalore",
  eyebrow: "Bengaluru Pilgrims",
  h1: "Char Dham Yatra Taxi Service from Bangalore 2027",
  intro: "Fly from Bengaluru to Dehradun and let a private cab with driver take your family to Yamunotri, Gangotri, Kedarnath and Badrinath. Sedan, Innova Crysta, Tempo Traveller, Urbania and mini coach.",
  pickup: "Dehradun",
  google: "https://maps.google.com/maps?saddr=Dehradun+Airport&daddr=Barkot+to:Uttarkashi+to:Gangotri+to:Guptkashi+to:Badrinath+to:Rishikesh+to:Dehradun+Airport&output=embed",
  mapsLink: "https://www.google.com/maps/dir/?api=1&origin=Dehradun+Airport&destination=Dehradun+Airport&waypoints=Barkot|Gangotri|Guptkashi|Badrinath|Rishikesh&travelmode=driving",
  mapHeading: "Bangalore to Char Dham Route Map",
  mapText: "Your flight from Bengaluru lands at Dehradun. The cab then covers Yamunotri, Gangotri, Kedarnath and Badrinath and brings you back to the airport. The map shows this road circuit.",
  planHeading: "Char Dham Yatra from Bangalore 2027 Itinerary (12 Days / 11 Nights)",
  planText: "A relaxed day wise plan with a rest night on arrival and a buffer before the flight home. Distances and times are approximate.",
  answerHeading: "Quick Answer: Char Dham Yatra from Bangalore 2027",
  answer: { days: "12 days", km: "1,300 to 1,550 km", extra: "Add your Bengaluru flight or train to this. Below you will find travel options, a day wise itinerary, route map, cost table, South Indian travel tips, registration and FAQs." },
  rateHeading: "Char Dham Cab Rate List 2027 for Bangalore Pilgrims",
  faqTitle: "Char Dham Yatra from Bangalore: FAQs",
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

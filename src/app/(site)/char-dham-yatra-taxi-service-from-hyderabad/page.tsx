import { CharDhamLongPage, longPageMetadata, type LongPageConfig } from "@/src/components/charDham/CharDhamLongPage"
import { FAQS, FLEET, GUIDE, LEGS } from "./data"

// Rates come from the admin fare zones; re-read at most once an hour.
export const revalidate = 3600

const config: LongPageConfig = {
  path: "/char-dham-yatra-taxi-service-from-hyderabad",
  title: "Char Dham Yatra from Hyderabad 2027 | Cab, Itinerary & Fare",
  description: (sedan) => `Char Dham Yatra from Hyderabad 2027: fly to Dehradun, then private cab from ${sedan}/km. 12 day itinerary, route map, cost and tips for Telugu pilgrims.`,
  keywords: ["char dham yatra from hyderabad","char dham yatra from hyderabad 2027","hyderabad to char dham yatra","char dham yatra package from hyderabad","char dham yatra from hyderabad by flight","char dham yatra from hyderabad by train","char dham yatra cost from hyderabad","char dham yatra taxi service from hyderabad","hyderabad to kedarnath badrinath yatra","do dham yatra from hyderabad","char dham yatra from secunderabad","char dham yatra from telangana","char dham yatra 2027 registration","char dham yatra 2027 opening date"],
  hero: "/char-dham/char-dham-yamunotri-gangotri-kedarnath-badrinath.webp",
  heroAlt: "Char Dham temples of Uttarakhand: Yamunotri, Gangotri, Kedarnath and Badrinath",
  crumb: "Char Dham Yatra from Hyderabad",
  eyebrow: "Hyderabad Pilgrims",
  h1: "Char Dham Yatra Taxi Service from Hyderabad 2027",
  intro: "Fly from Hyderabad to Dehradun and travel to Yamunotri, Gangotri, Kedarnath and Badrinath by private cab with driver. Sedan, Innova Crysta, Tempo Traveller, Urbania and mini coach.",
  pickup: "Dehradun",
  google: "https://maps.google.com/maps?saddr=Dehradun+Airport&daddr=Haridwar+to:Barkot+to:Gangotri+to:Guptkashi+to:Badrinath+to:Rishikesh+to:Dehradun+Airport&output=embed",
  mapsLink: "https://www.google.com/maps/dir/?api=1&origin=Dehradun+Airport&destination=Dehradun+Airport&waypoints=Haridwar|Barkot|Gangotri|Guptkashi|Badrinath|Rishikesh&travelmode=driving",
  mapHeading: "Hyderabad to Char Dham Route Map",
  mapText: "Your flight from Hyderabad lands at Dehradun. From there the cab goes by Haridwar to Yamunotri, Gangotri, Kedarnath and Badrinath and returns to the airport. The map shows the road circuit.",
  planHeading: "Char Dham Yatra from Hyderabad 2027 Itinerary (12 Days / 11 Nights)",
  planText: "A day wise plan starting with a restful night in Haridwar. Distances and times are approximate.",
  answerHeading: "Quick Answer: Char Dham Yatra from Hyderabad 2027",
  answer: { days: "12 days", km: "1,300 to 1,550 km", extra: "Add your Hyderabad flight or train to this. The guide below covers travel options, day wise itinerary, route map, cost, Telugu pilgrim tips, registration and FAQs." },
  rateHeading: "Char Dham Cab Rate List 2027 for Hyderabad Pilgrims",
  faqTitle: "Char Dham Yatra from Hyderabad: FAQs",
  related: [
    ["/char-dham-yatra-taxi-service", "Char Dham Yatra Taxi Service", "Main guide"],
    ["/dehradun-to-char-dham-yatra-taxi", "Dehradun to Char Dham Taxi", "Airport pickup"],
    ["/char-dham-yatra-taxi-service-from-bangalore", "Char Dham Yatra from Bangalore", "For Bengaluru pilgrims"],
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

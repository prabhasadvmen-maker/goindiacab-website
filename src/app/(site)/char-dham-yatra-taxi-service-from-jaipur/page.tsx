import { CharDhamLongPage, longPageMetadata, type LongPageConfig } from "@/src/components/charDham/CharDhamLongPage"
import { FAQS, FLEET, GUIDE, LEGS } from "./data"

// Rates come from the admin fare zones; re-read at most once an hour.
export const revalidate = 3600

const config: LongPageConfig = {
  path: "/char-dham-yatra-taxi-service-from-jaipur",
  title: "Char Dham Yatra from Jaipur 2027 | Road Trip Cab & Fare",
  description: (sedan) => `Jaipur to Char Dham 2027: drive from home or join at Haridwar. Cab from ${sedan}/km, 13 day route via Syana Chatti and Chopta, map, fare and panjikaran.`,
  keywords: ["char dham yatra from jaipur","char dham yatra from jaipur 2027","jaipur to char dham yatra","jaipur to char dham by road","char dham yatra package from jaipur","jaipur to haridwar cab","char dham yatra from jaipur by train","char dham yatra from jaipur by car","char dham yatra cost from jaipur","char dham yatra taxi service from jaipur","char dham yatra from rajasthan","jaipur to kedarnath badrinath","char dham yatra 2027 registration","char dham kapat opening 2027"],
  hero: "/char-dham/char-dham-yamunotri-gangotri-kedarnath-badrinath.webp",
  heroAlt: "Char Dham temples of Uttarakhand: Yamunotri, Gangotri, Kedarnath and Badrinath",
  crumb: "Char Dham Yatra from Jaipur",
  eyebrow: "Rajasthan Yatris",
  h1: "Char Dham Yatra Taxi Service from Jaipur 2027",
  intro: "Haridwar is about a day's drive from the Pink City. Start from home or join by train, then reach Yamunotri, Gangotri, Kedarnath and Badrinath with a driver who stays with you.",
  pickup: "Jaipur",
  google: "https://maps.google.com/maps?saddr=Jaipur&daddr=Haridwar+to:Barkot+to:Gangotri+to:Sonprayag+to:Chopta+Uttarakhand+to:Badrinath+to:Rishikesh+to:Jaipur&output=embed",
  mapsLink: "https://www.google.com/maps/dir/?api=1&origin=Jaipur&destination=Jaipur&waypoints=Haridwar|Barkot|Gangotri|Sonprayag|Chopta|Badrinath|Rishikesh&travelmode=driving",
  mapHeading: "Jaipur to Char Dham Road Map",
  mapText: "The highway runs from Jaipur to Haridwar. The hill loop then takes in Barkot, Gangotri, Sonprayag for Kedarnath, Chopta and Badrinath, returning by Rishikesh.",
  planHeading: "13 Day Road Itinerary from Jaipur, 2027",
  planText: "A drive from home with halts close to each shrine. Distances and hours are estimates.",
  answerHeading: "Quick Facts for Jaipur Yatris",
  answer: { days: "13 days", km: "2,350 to 2,650 km", extra: "That is the round trip from Jaipur by road. Joining at Haridwar by train or flight shortens the distance. Both options are compared below." },
  rateHeading: "Vehicle Rates for Jaipur Departures, 2027",
  faqTitle: "Jaipur Yatri Questions Answered",
  related: [
    ["/char-dham-yatra-taxi-service", "Char Dham Yatra Taxi Service", "Main guide"],
    ["/dehradun-to-char-dham-yatra-taxi", "Dehradun to Char Dham Taxi", "Airport pickup"],
    ["/popular-routes/cab-service-in-jaipur", "Cab Service in Jaipur", "Local and outstation"],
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

import { CharDhamLongPage, longPageMetadata, type LongPageConfig } from "@/src/components/charDham/CharDhamLongPage"
import { FAQS, FLEET, GUIDE, LEGS } from "./data"

// Rates come from the admin fare zones; re-read at most once an hour.
export const revalidate = 3600

const config: LongPageConfig = {
  path: "/delhi-to-char-dham-yatra-taxi",
  title: "Delhi to Char Dham Taxi 2027 | Fare & Day Wise Itinerary",
  description: (sedan) => `Delhi to Char Dham Yatra 2027 taxi with home pickup in NCR: 10 to 12 days, sedan from ${sedan}/km. Innova, Tempo Traveller, Urbania, day wise plan, route map and fare.`,
  keywords: ["delhi to char dham taxi 2027", "char dham yatra 2027", "char dham yatra 2027 from delhi", "delhi to char dham taxi fare 2027", "char dham yatra 2027 opening date", "char dham yatra 2027 registration", "best time for char dham yatra 2027", "delhi to char dham taxi", "delhi to char dham taxi fare", "delhi to char dham cab", "delhi to char dham yatra taxi", "char dham yatra from delhi by car", "char dham taxi booking from delhi", "char dham package from delhi by taxi", "delhi to char dham tempo traveller", "char dham yatra by innova from delhi", "urbania for char dham from delhi", "27 seater mini bus for char dham", "do dham yatra from delhi", "delhi to kedarnath badrinath taxi", "delhi to char dham itinerary"],
  hero: "/char-dham/char-dham-yamunotri-gangotri-kedarnath-badrinath.webp",
  heroAlt: "Char Dham temples of Uttarakhand: Yamunotri, Gangotri, Kedarnath and Badrinath",
  crumb: "Delhi to Char Dham Taxi",
  eyebrow: "Delhi NCR",
  h1: "Delhi to Char Dham Yatra 2027 Taxi and Cab Service",
  intro: "Home pickup anywhere in Delhi NCR in a sedan, Innova Crysta, Tempo Traveller, Urbania or mini coach with driver, for Yamunotri, Gangotri, Kedarnath and Badrinath and back to your door.",
  pickup: "Delhi",
  google: "https://maps.google.com/maps?saddr=Delhi&daddr=Haridwar+to:Barkot+to:Uttarkashi+to:Gangotri+to:Guptkashi+to:Badrinath+to:Rudraprayag+to:Delhi&output=embed",
  mapsLink: "https://www.google.com/maps/dir/?api=1&origin=Delhi&destination=Delhi&waypoints=Haridwar|Barkot|Uttarkashi|Gangotri|Guptkashi|Badrinath&travelmode=driving",
  mapHeading: "Delhi to Char Dham Route Map",
  mapText: "The route goes from Delhi to Haridwar, then covers Yamunotri, Gangotri, Kedarnath and Badrinath from west to east before returning to Delhi. Kedarnath is reached on foot or by helicopter.",
  planHeading: "Delhi to Char Dham Yatra 2027 Itinerary: Day Wise Plan (12 Days / 11 Nights)",
  planText: "Delhi, Haridwar, Barkot, Yamunotri, Uttarkashi, Gangotri, Guptkashi, Kedarnath, Badrinath, Rudraprayag and back. Distances and times are approximate and change with weather and traffic.",
  answerHeading: "Quick Answer 2027: Delhi to Char Dham Yatra by Taxi",
  answer: { days: "10 to 12 days", km: "1,800 to 2,100 km", extra: "This page covers the whole trip from Delhi: the day wise itinerary, route map, rate list for every vehicle, pickup areas, fare rules, registration, the best season and common questions." },
  rateHeading: "Delhi to Char Dham Cab Rate List 2027",
  faqTitle: "Delhi to Char Dham Taxi: FAQs",
  related: [
    ["/haridwar-to-char-dham-yatra-taxi", "Haridwar to Char Dham Taxi", "Start after a train journey"],
    ["/dehradun-to-char-dham-yatra-taxi", "Dehradun to Char Dham Taxi", "Airport pickup"],
    ["/char-dham-yatra-taxi-service", "Char Dham Yatra Taxi Service", "All departure cities"],
    ["/char-dham-yatra-itinerary-10-days", "10 Day Itinerary", "A shorter plan"],
    ["/char-dham-yatra-taxi-fare", "Char Dham Taxi Fare", "How pricing works"],
    ["/char-dham-yatra-innova-crysta-taxi", "Char Dham Innova Crysta", "Comfort for elders"],
  ],
  data: { FLEET, LEGS, GUIDE, FAQS },
}

export function generateMetadata() {
  return longPageMetadata(config)
}

export default function Page() {
  return <CharDhamLongPage c={config} />
}

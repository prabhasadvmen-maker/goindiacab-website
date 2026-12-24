import { CharDhamLongPage, longPageMetadata, type LongPageConfig } from "@/src/components/charDham/CharDhamLongPage"
import { FAQS, FLEET, GUIDE, LEGS } from "./data"

// Rates come from the admin fare zones; re-read at most once an hour.
export const revalidate = 3600

const config: LongPageConfig = {
  path: "/rishikesh-to-char-dham-yatra-taxi",
  title: "Rishikesh to Char Dham Taxi 2027 | Tapovan Pickup & Fare",
  description: (sedan) => `Rishikesh to Char Dham Yatra 2027 taxi with pickup in Tapovan, the station or airport: 10 days, sedan from ${sedan}/km. Day wise itinerary, route map and fare.`,
  keywords: ["rishikesh to char dham taxi 2027", "char dham yatra 2027", "char dham yatra 2027 from rishikesh", "rishikesh to char dham taxi fare 2027", "char dham yatra 2027 opening date", "char dham yatra 2027 registration", "best time for char dham yatra 2027", "rishikesh to char dham taxi", "rishikesh to char dham cab", "char dham yatra from rishikesh by taxi", "char dham taxi rishikesh", "rishikesh char dham car rental", "tapovan to char dham taxi", "rishikesh to char dham tempo traveller", "do dham yatra from rishikesh"],
  hero: "/char-dham/char-dham-yamunotri-gangotri-kedarnath-badrinath.webp",
  heroAlt: "Char Dham temples of Uttarakhand: Yamunotri, Gangotri, Kedarnath and Badrinath",
  crumb: "Rishikesh to Char Dham Taxi",
  eyebrow: "Rishikesh",
  h1: "Rishikesh to Char Dham Yatra 2027 Taxi and Cab Service",
  intro: "Pickup from Tapovan, your ashram, Rishikesh station or Jolly Grant airport in a sedan, Innova Crysta, Tempo Traveller, Urbania or mini coach with driver, for all four Dhams.",
  pickup: "Rishikesh",
  google: "https://maps.google.com/maps?saddr=Rishikesh&daddr=Barkot+to:Janki+Chatti+to:Uttarkashi+to:Gangotri+to:Guptkashi+to:Sonprayag+to:Badrinath+to:Rudraprayag+to:Rishikesh&output=embed",
  mapsLink: "https://www.google.com/maps/dir/?api=1&origin=Rishikesh&destination=Rishikesh&waypoints=Barkot|Uttarkashi|Gangotri|Guptkashi|Badrinath&travelmode=driving",
  mapHeading: "Rishikesh to Char Dham Route Map",
  mapText: "The route leaves Rishikesh by Chamba, covers Yamunotri, Gangotri, Kedarnath and Badrinath from west to east and returns through Devprayag. Kedarnath is reached on foot or by helicopter.",
  planHeading: "Rishikesh to Char Dham Yatra 2027 Itinerary: Day Wise Plan (10 Days / 9 Nights)",
  planText: "Rishikesh, Barkot, Yamunotri, Uttarkashi, Gangotri, Guptkashi, Kedarnath, Badrinath, Rudraprayag and back. Distances and times are approximate and change with weather and traffic.",
  answerHeading: "Quick Answer 2027: Char Dham Yatra from Rishikesh by Taxi",
  answer: { days: "10 days", km: "1,300 to 1,550 km", extra: "This page covers the trip from Rishikesh: pickup points, the day wise itinerary, route map, rate list for every vehicle, short trips, registration, the 2027 season and common questions." },
  rateHeading: "Rishikesh to Char Dham Cab Rate List 2027",
  faqTitle: "Rishikesh to Char Dham Taxi: FAQs",
  related: [
    ["/haridwar-to-char-dham-yatra-taxi", "Haridwar to Char Dham Taxi", "Start after a train journey"],
    ["/dehradun-to-char-dham-yatra-taxi", "Dehradun to Char Dham Taxi", "Airport pickup"],
    ["/delhi-to-char-dham-yatra-taxi", "Delhi to Char Dham Taxi", "Home pickup in NCR"],
    ["/delhi-to-rishikesh-cab", "Delhi to Rishikesh Cab", "One way transfer"],
    ["/char-dham-yatra-itinerary-12-days", "12 Day Itinerary", "With spare days"],
    ["/char-dham-yatra-sedan-taxi", "Char Dham Sedan Taxi", "For 2–3 pilgrims"],
  ],
  data: { FLEET, LEGS, GUIDE, FAQS },
}

export function generateMetadata() {
  return longPageMetadata(config)
}

export default function Page() {
  return <CharDhamLongPage c={config} />
}

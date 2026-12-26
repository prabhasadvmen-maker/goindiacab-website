import { CharDhamLongPage, longPageMetadata, type LongPageConfig } from "@/src/components/charDham/CharDhamLongPage"
import { FAQS, FLEET, GUIDE, LEGS } from "./data"

// Rates come from the admin fare zones; re-read at most once an hour.
export const revalidate = 3600

const config: LongPageConfig = {
  path: "/char-dham-yatra-taxi-service-from-mumbai",
  title: "Char Dham Yatra from Mumbai 2027 | Cab, Itinerary & Fare",
  description: (sedan) => `Char Dham Yatra from Mumbai 2027: fly to Dehradun or train to Haridwar, then private cab from ${sedan}/km. 11 day itinerary, route map, fare and registration.`,
  keywords: ["char dham yatra from mumbai", "char dham yatra from mumbai 2027", "mumbai to char dham yatra", "char dham yatra taxi service from mumbai", "char dham yatra package from mumbai", "char dham yatra from mumbai by flight", "char dham yatra from mumbai by train", "mumbai to char dham itinerary", "char dham yatra cost from mumbai", "mumbai to kedarnath badrinath yatra", "do dham yatra from mumbai", "dehradun airport to char dham taxi", "char dham yatra 2027 registration", "char dham yatra 2027 opening date"],
  hero: "/char-dham/char-dham-yamunotri-gangotri-kedarnath-badrinath.webp",
  heroAlt: "Char Dham temples of Uttarakhand: Yamunotri, Gangotri, Kedarnath and Badrinath",
  crumb: "Char Dham Yatra from Mumbai",
  eyebrow: "Mumbai Pilgrims",
  h1: "Char Dham Yatra Taxi Service from Mumbai 2027",
  intro: "Fly to Dehradun or take a train to Haridwar, and let a private cab with driver take you to Yamunotri, Gangotri, Kedarnath and Badrinath. Sedan to Tempo Traveller, Urbania and mini coach.",
  pickup: "Haridwar",
  google: "https://maps.google.com/maps?saddr=Dehradun+Airport&daddr=Haridwar+to:Barkot+to:Uttarkashi+to:Gangotri+to:Guptkashi+to:Badrinath+to:Dehradun+Airport&output=embed",
  mapsLink: "https://www.google.com/maps/dir/?api=1&origin=Dehradun+Airport&destination=Dehradun+Airport&waypoints=Haridwar|Barkot|Gangotri|Guptkashi|Badrinath&travelmode=driving",
  mapHeading: "Mumbai to Char Dham Route Map",
  mapText: "You reach Dehradun by air from Mumbai, or Haridwar by train. From there the cab circuit covers Yamunotri, Gangotri, Kedarnath and Badrinath from west to east. The map shows the road part.",
  planHeading: "Char Dham Yatra from Mumbai 2027 Itinerary (11 Days / 10 Nights)",
  planText: "A day wise plan for pilgrims who fly from Mumbai. Train travellers join at Haridwar. Distances and times are approximate.",
  answerHeading: "Quick Answer: Char Dham Yatra from Mumbai 2027",
  answer: { days: "11 days", km: "1,350 to 1,600 km", extra: "Add your flight or train from Mumbai to this. The page covers flight and train options, the day wise itinerary, route map, rate list, packing, registration and common questions." },
  rateHeading: "Char Dham Cab Rate List 2027 for Mumbai Pilgrims",
  faqTitle: "Char Dham Yatra from Mumbai: FAQs",
  related: [
    ["/char-dham-yatra-taxi-service", "Char Dham Yatra Taxi Service", "Main guide"],
    ["/dehradun-to-char-dham-yatra-taxi", "Dehradun to Char Dham Taxi", "Airport pickup"],
    ["/haridwar-to-char-dham-yatra-taxi", "Haridwar to Char Dham Taxi", "Train arrivals"],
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

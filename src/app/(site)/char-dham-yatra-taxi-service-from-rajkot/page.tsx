import { CharDhamLongPage, longPageMetadata, type LongPageConfig } from "@/src/components/charDham/CharDhamLongPage"
import { FAQS, FLEET, GUIDE, LEGS } from "./data"

// Rates come from the admin fare zones; re-read at most once an hour.
export const revalidate = 3600

const config: LongPageConfig = {
  path: "/char-dham-yatra-taxi-service-from-rajkot",
  title: "Char Dham Yatra from Rajkot 2027 | Train, Cab & Itinerary",
  description: (sedan) => `Rajkot to Char Dham 2027: Uttaranchal Express to Haridwar, then your own car from ${sedan}/km. 14 day Saurashtra yatri plan, route map, dates and tips.`,
  keywords: ["char dham yatra from rajkot","char dham yatra from rajkot 2027","rajkot to char dham yatra","char dham yatra package from rajkot","rajkot to haridwar train","uttaranchal express char dham","char dham yatra from rajkot by flight","char dham yatra cost from rajkot","char dham yatra from saurashtra","char dham yatra from jamnagar","char dham yatra from junagadh morbi","rajkot to kedarnath badrinath yatra","char dham yatra 2027 registration","char dham yatra 2027 opening date"],
  hero: "/char-dham/char-dham-yamunotri-gangotri-kedarnath-badrinath.webp",
  heroAlt: "Char Dham temples of Uttarakhand: Yamunotri, Gangotri, Kedarnath and Badrinath",
  crumb: "Char Dham Yatra from Rajkot",
  eyebrow: "Saurashtra Yatris",
  h1: "Char Dham Yatra Taxi Service from Rajkot 2027",
  intro: "Ride the Uttaranchal Express from Kathiawad to Haridwar and continue to Yamunotri, Gangotri, Kedarnath and Badrinath in a car reserved for your family.",
  pickup: "Haridwar",
  google: "https://maps.google.com/maps?saddr=Haridwar+Junction&daddr=Naugaon+Uttarkashi+to:Janki+Chatti+to:Gangotri+to:Agastyamuni+to:Ukhimath+to:Badrinath+to:Nandprayag+to:Haridwar+Junction&output=embed",
  mapsLink: "https://www.google.com/maps/dir/?api=1&origin=Haridwar+Junction&destination=Haridwar+Junction&waypoints=Barkot|Gangotri|Agastyamuni|Ukhimath|Badrinath|Nandprayag&travelmode=driving",
  mapHeading: "Rajkot Yatris Route Map: Haridwar to the Four Dhams",
  mapText: "The train from Rajkot ends your plains journey at Haridwar. By road you then pass Naugaon, Janki Chatti, Gangotri, Agastyamuni, Ukhimath, Badrinath and Nandprayag.",
  planHeading: "Rajkot to Char Dham 2027: Fourteen Day Programme",
  planText: "Planned around a train that does not run daily, with short final days. Figures are approximate.",
  answerHeading: "Summary for Rajkot Yatris",
  answer: { days: "14 days", km: "1,350 to 1,600 km", extra: "Rail travel from Rajkot is inside those days. The train is not daily, so read the travel section before choosing a date." },
  rateHeading: "2027 Vehicle Rates for Saurashtra Yatris",
  faqTitle: "Rajkot Yatri Questions",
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

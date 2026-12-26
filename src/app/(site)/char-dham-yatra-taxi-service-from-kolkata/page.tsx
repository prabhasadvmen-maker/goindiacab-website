import { CharDhamLongPage, longPageMetadata, type LongPageConfig } from "@/src/components/charDham/CharDhamLongPage"
import { FAQS, FLEET, GUIDE, LEGS } from "./data"

// Rates come from the admin fare zones; re-read at most once an hour.
export const revalidate = 3600

const config: LongPageConfig = {
  path: "/char-dham-yatra-taxi-service-from-kolkata",
  title: "Char Dham Yatra from Kolkata 2027 | Howrah Train & Cab Plan",
  description: (sedan) => `Kolkata to Char Dham 2027: Howrah train to Haridwar, then your own car from ${sedan}/km. 14 day plan via Phata and Pipalkoti, Puja season tips and map.`,
  keywords: ["char dham yatra from kolkata","char dham yatra from kolkata 2027","kolkata to char dham yatra","char dham yatra package from kolkata","char dham yatra from kolkata by train","howrah to haridwar char dham","char dham yatra from kolkata by flight","char dham yatra cost from kolkata","char dham yatra taxi service from kolkata","char dham yatra from west bengal","char dham yatra during durga puja","kedarnath badrinath yatra from kolkata","char dham yatra 2027 registration","char dham yatra 2027 opening date"],
  hero: "/char-dham/char-dham-yamunotri-gangotri-kedarnath-badrinath.webp",
  heroAlt: "Char Dham temples of Uttarakhand: Yamunotri, Gangotri, Kedarnath and Badrinath",
  crumb: "Char Dham Yatra from Kolkata",
  eyebrow: "Kolkata Pilgrims",
  h1: "Char Dham Yatra Taxi Service from Kolkata 2027",
  intro: "Come by train from Howrah or by air, and find your car waiting at Haridwar. One driver stays with your family through Yamunotri, Gangotri, Kedarnath and Badrinath.",
  pickup: "Haridwar",
  google: "https://maps.google.com/maps?saddr=Haridwar+Junction&daddr=Barkot+to:Gangotri+to:Phata+to:Pipalkoti+to:Badrinath+to:Haridwar+Junction&output=embed",
  mapsLink: "https://www.google.com/maps/dir/?api=1&origin=Haridwar+Junction&destination=Haridwar+Junction&waypoints=Barkot|Gangotri|Phata|Pipalkoti|Badrinath&travelmode=driving",
  mapHeading: "Kolkata Pilgrim Route Map: Haridwar Circuit",
  mapText: "Your rail journey from Howrah ends at Haridwar. The road loop then runs through Barkot, Gangotri, Phata, Pipalkoti and Badrinath back to the station.",
  planHeading: "14 Day Kolkata to Char Dham Itinerary for 2027",
  planText: "Built around the train from Howrah, with extra halts so elders are not rushed. Road figures are approximate.",
  answerHeading: "In Brief: Kolkata to Char Dham in 2027",
  answer: { days: "14 days", km: "1,350 to 1,600 km", extra: "Rail travel between Howrah and Haridwar is counted in the days. Read on for trains, night halts, Puja season advice and costs." },
  rateHeading: "Per Km Rates for Kolkata Pilgrims, 2027",
  faqTitle: "Questions Kolkata Families Ask",
  related: [
    ["/char-dham-yatra-taxi-service", "Char Dham Yatra Taxi Service", "Main guide"],
    ["/dehradun-to-char-dham-yatra-taxi", "Dehradun to Char Dham Taxi", "Airport pickup"],
    ["/char-dham-yatra-taxi-service-from-hyderabad", "Char Dham Yatra from Hyderabad", "For Hyderabad pilgrims"],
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

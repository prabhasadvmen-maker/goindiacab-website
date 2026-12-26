import { CharDhamLongPage, longPageMetadata, type LongPageConfig } from "@/src/components/charDham/CharDhamLongPage"
import { FAQS, FLEET, GUIDE, LEGS } from "./data"

// Rates come from the admin fare zones; re-read at most once an hour.
export const revalidate = 3600

const config: LongPageConfig = {
  path: "/char-dham-yatra-taxi-service-from-ahmedabad",
  title: "Char Dham Yatra from Ahmedabad 2027 | Yoga Express & Cab",
  description: (sedan) => `Ahmedabad to Char Dham 2027: Yoga Express to Haridwar, then a private car from ${sedan}/km. 14 day plan, Sitapur and Joshimath halts, map and Gujarati tips.`,
  keywords: ["char dham yatra from ahmedabad","char dham yatra from ahmedabad 2027","ahmedabad to char dham yatra","char dham yatra package from ahmedabad","ahmedabad to haridwar train char dham","yoga express char dham","char dham yatra from ahmedabad by flight","char dham yatra cost from ahmedabad","char dham yatra from gujarat","char dham yatra from surat vadodara rajkot","chota char dham yatra from gujarat","ahmedabad to kedarnath badrinath yatra","char dham yatra 2027 registration","char dham yatra 2027 opening date"],
  hero: "/char-dham/char-dham-yamunotri-gangotri-kedarnath-badrinath.webp",
  heroAlt: "Char Dham temples of Uttarakhand: Yamunotri, Gangotri, Kedarnath and Badrinath",
  crumb: "Char Dham Yatra from Ahmedabad",
  eyebrow: "Gujarat Yatris",
  h1: "Char Dham Yatra Taxi Service from Ahmedabad 2027",
  intro: "Board the Yoga Express or take a flight, and begin the mountain circuit in a car kept only for your family. Yamunotri, Gangotri, Kedarnath and Badrinath with one driver throughout.",
  pickup: "Haridwar",
  google: "https://maps.google.com/maps?saddr=Haridwar+Junction&daddr=Barkot+to:Gangotri+to:Sitapur+Rudraprayag+Uttarakhand+to:Joshimath+to:Badrinath+to:Haridwar+Junction&output=embed",
  mapsLink: "https://www.google.com/maps/dir/?api=1&origin=Haridwar+Junction&destination=Haridwar+Junction&waypoints=Barkot|Gangotri|Sonprayag|Joshimath|Badrinath&travelmode=driving",
  mapHeading: "Ahmedabad Yatris Route Map from Haridwar",
  mapText: "Rail from Ahmedabad brings you to Haridwar. The road then links Barkot, Gangotri, the Sitapur base for Kedarnath, Joshimath and Badrinath before returning.",
  planHeading: "Ahmedabad to Char Dham: 14 Day Plan for 2027",
  planText: "Timed around the daily train, with two nights at Sitapur and one at Joshimath. Road distances are estimates.",
  answerHeading: "Short Answer for Ahmedabad Yatris",
  answer: { days: "14 days", km: "1,350 to 1,600 km", extra: "Both train journeys sit inside those days. Below: Yoga Express notes, flights, halts, budget, Gujarati food, dates and registration." },
  rateHeading: "2027 Car Rates for Yatris from Gujarat",
  faqTitle: "What Ahmedabad Families Want to Know",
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

import Link from "next/link"
import { CharDhamLongPage, longPageMetadata, type LongPageConfig } from "@/src/components/charDham/CharDhamLongPage"
import { CHAR_DHAM, CHAR_DHAM_GROUPS, charDhamHref } from "@/src/data/charDham"
import { FAQS, FLEET, GUIDE, LEGS } from "./data"

// Rates come from the admin fare zones; re-read at most once an hour.
export const revalidate = 3600

const config: LongPageConfig = {
  path: "/char-dham-yatra-taxi-service",
  title: "Char Dham Yatra 2027 Taxi Service | Cab Booking & Route Map",
  description: (sedan) => `Char Dham Yatra 2027 taxi service from Delhi, Haridwar, Rishikesh and Dehradun. Cab booking from ${sedan}/km, 4 Dham route maps, day wise itinerary and registration.`,
  keywords: ["char dham yatra 2027", "char dham yatra taxi service", "char dham yatra by car", "char dham taxi package", "char dham cab booking", "char dham yatra car rental", "char dham tour taxi", "char dham private taxi service", "char dham yatra from delhi", "char dham yatra from haridwar", "char dham route map", "char dham yatra 2027 registration", "char dham yatra 2027 opening date", "char dham yatra itinerary", "char dham taxi fare", "yamunotri gangotri kedarnath badrinath yatra", "do dham yatra", "char dham tempo traveller"],
  hero: "/char-dham/char-dham-yamunotri-gangotri-kedarnath-badrinath.webp",
  heroAlt: "Char Dham temples of Uttarakhand: Yamunotri, Gangotri, Kedarnath and Badrinath",
  crumb: "Char Dham Yatra Taxi Service",
  eyebrow: "Char Dham Yatra 2027",
  h1: "Char Dham Yatra 2027 Taxi Service",
  intro: "Private taxi with driver for Yamunotri, Gangotri, Kedarnath and Badrinath, with pickup from Delhi NCR, Haridwar, Rishikesh or Dehradun. Sedan, Innova Crysta, Tempo Traveller, Urbania and mini coach.",
  pickup: "Delhi",
  google: "https://maps.google.com/maps?saddr=Haridwar&daddr=Barkot+to:Janki+Chatti+to:Uttarkashi+to:Gangotri+to:Guptkashi+to:Sonprayag+to:Badrinath+to:Haridwar&output=embed",
  mapsLink: "https://www.google.com/maps/dir/?api=1&origin=Haridwar&destination=Haridwar&waypoints=Barkot|Uttarkashi|Gangotri|Guptkashi|Badrinath&travelmode=driving",
  mapHeading: "Char Dham Route Map: All Four Dhams",
  mapText: "The full driving circuit in the traditional order: Yamunotri, Gangotri, Kedarnath and Badrinath. It is drawn from Haridwar, where the hill route begins. A separate map for each Dham follows below.",
  planHeading: "Char Dham Yatra 2027 Itinerary: Day Wise Plan (12 Days / 11 Nights)",
  planText: "A full plan from Delhi through all four Dhams. Starting from Haridwar, Rishikesh or Dehradun, skip the highway days. Distances and times are approximate.",
  answerHeading: "Quick Answer: Char Dham Yatra 2027 by Taxi",
  answer: { days: "10 to 12 days", km: "1,800 to 2,100 km", extra: "This is our main Char Dham guide: route maps for all four Dhams, the day wise itinerary, rate list, departure cities, packages, 2027 dates, registration and common questions." },
  rateHeading: "Char Dham Taxi Rate List 2027 (from Delhi)",
  faqTitle: "Char Dham Yatra 2027 Taxi Service: FAQs",
  related: [
    ["/char-dham-yatra-taxi-service-from-surat", "Char Dham Yatra from Surat", "Train or flight, then cab"],
    ["/char-dham-yatra-taxi-service-from-rajkot", "Char Dham Yatra from Rajkot", "Train, then cab"],
    ["/char-dham-yatra-taxi-service-from-agra", "Char Dham Yatra from Agra", "Road trip or join at Haridwar"],
    ["/char-dham-yatra-taxi-service-from-jaipur", "Char Dham Yatra from Jaipur", "Road trip or join at Haridwar"],
    ["/char-dham-yatra-taxi-service-from-ahmedabad", "Char Dham Yatra from Ahmedabad", "Yoga Express, then cab"],
    ["/char-dham-yatra-taxi-service-from-kolkata", "Char Dham Yatra from Kolkata", "Howrah train, then cab"],
    ["/char-dham-yatra-taxi-service-from-pune", "Char Dham Yatra from Pune", "Flight or train, then cab"],
    ["/char-dham-yatra-taxi-service-from-hyderabad", "Char Dham Yatra from Hyderabad", "Fly to Dehradun, then cab"],
    ["/char-dham-yatra-taxi-service-from-bangalore", "Char Dham Yatra from Bangalore", "Fly to Dehradun, then cab"],
    ["/char-dham-yatra-taxi-service-from-mumbai", "Char Dham Yatra from Mumbai", "Flight or train, then cab"],
    ["/delhi-to-char-dham-yatra-taxi", "Delhi to Char Dham Taxi", "Home pickup in NCR"],
    ["/haridwar-to-char-dham-yatra-taxi", "Haridwar to Char Dham Taxi", "Station pickup"],
    ["/rishikesh-to-char-dham-yatra-taxi", "Rishikesh to Char Dham Taxi", "Ashram pickup"],
    ["/dehradun-to-char-dham-yatra-taxi", "Dehradun to Char Dham Taxi", "Airport pickup"],
  ],
  data: { FLEET, LEGS, GUIDE, FAQS },
}

const DHAM_MAPS = [
  { name: "Yamunotri", from: "Barkot", to: "Janki Chatti", note: "Drive to Janki Chatti, then about 6 km on foot.", href: "/yamunotri-yatra-taxi-service" },
  { name: "Gangotri", from: "Uttarkashi", to: "Gangotri Temple", note: "About 100 km by road, almost to the temple.", href: "/gangotri-yatra-taxi-service" },
  { name: "Kedarnath", from: "Guptkashi", to: "Sonprayag", note: "Cab to Sonprayag, shuttle to Gaurikund, about 16 km trek.", href: "/kedarnath-yatra-taxi-service" },
  { name: "Badrinath", from: "Joshimath", to: "Badrinath Temple", note: "Motorable road along the Alaknanda into the town.", href: "/badrinath-yatra-taxi-service" },
]

function DhamMaps() {
  return (
    <section id="dham-maps" className="scroll-mt-28">
      <h2 className="text-xl sm:text-2xl font-semibold text-dark mb-5">4 Dham Maps: Yamunotri, Gangotri, Kedarnath and Badrinath</h2>
      <p className="mb-5">Each map shows where the temple is. Open the road route to see the last drive from the night halt.</p>
      <div className="grid gap-5 sm:grid-cols-2">
        {DHAM_MAPS.map((d, i) => (
          <div key={d.name} className="rounded-2xl border border-border overflow-hidden bg-gray-50">
            <iframe title={`${d.name} Dham location map`} src={`https://maps.google.com/maps?q=${d.name}+Temple&z=11&output=embed`} className="w-full h-60" loading="lazy" referrerPolicy="no-referrer-when-downgrade" />
            <div className="p-4">
              <h3 className="font-semibold text-dark">{i + 1}. {d.name} Dham Map</h3>
              <p className="text-xs font-bold text-primary mt-1">{d.from} to {d.to}</p>
              <p className="text-sm mt-2">{d.note}</p>
              <div className="flex flex-wrap gap-x-4 gap-y-1 mt-2 text-sm font-bold text-primary">
                <a href={`https://www.google.com/maps/dir/?api=1&origin=${encodeURIComponent(d.from)}&destination=${encodeURIComponent(d.to)}&travelmode=driving`} target="_blank" rel="noopener noreferrer" className="hover:underline">Road route →</a>
                <Link href={d.href} className="hover:underline">{d.name} taxi details →</Link>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}

const CITIES = [
  ["/delhi-to-char-dham-yatra-taxi","Delhi","Home or airport pickup in NCR and a road trip all the way."],
  ["/haridwar-to-char-dham-yatra-taxi","Haridwar","Station pickup where the hill route begins."],
  ["/dehradun-to-char-dham-yatra-taxi","Dehradun","For pilgrims landing at Jolly Grant airport."],
  ["/rishikesh-to-char-dham-yatra-taxi","Rishikesh","Pickup from your ashram or hotel."],
  ["/char-dham-yatra-taxi-service-from-mumbai","Mumbai","Flight or train north, then cab."],
  ["/char-dham-yatra-taxi-service-from-pune","Pune","Flight or train from Pune, then cab."],
  ["/char-dham-yatra-taxi-service-from-bangalore","Bangalore","Fly to Dehradun and continue by road."],
  ["/char-dham-yatra-taxi-service-from-hyderabad","Hyderabad","Flight connection plus private cab."],
  ["/char-dham-yatra-taxi-service-from-kolkata","Kolkata","Howrah train to Haridwar, then cab."],
  ["/char-dham-yatra-taxi-service-from-ahmedabad","Ahmedabad","Direct train to Haridwar, then cab."],
  ["/char-dham-yatra-taxi-service-from-surat","Surat","Train or flight from South Gujarat."],
  ["/char-dham-yatra-taxi-service-from-rajkot","Rajkot","Saurashtra pilgrims: train, then cab."],
  ["/char-dham-yatra-taxi-service-from-jaipur","Jaipur","Road trip or join at Haridwar."],
  ["/char-dham-yatra-taxi-service-from-agra","Agra","Road trip or join at Haridwar."],
]

function CityPages() {
  return (
    <section id="from-your-city" className="scroll-mt-28">
      <h2 className="text-xl sm:text-2xl font-semibold text-dark mb-5">Char Dham Yatra Taxi from Your City</h2>
      <p className="mb-5">The hill route is the same for everyone, but the way you reach it is not. Open your departure city for travel options, a day wise plan, fare estimate and answers for pilgrims starting there.</p>
      <ul className="grid gap-3 sm:grid-cols-2">
        {CITIES.map(([href, city, note]) => (
          <li key={href} className="bg-gray-50 p-4 rounded-xl border border-border">
            <Link href={href} className="text-sm font-bold text-primary hover:underline">Char Dham Yatra from {city} →</Link>
            <p className="text-xs mt-1">{note}</p>
          </li>
        ))}
      </ul>
    </section>
  )
}

/** Every Char Dham page on the site, grouped: the main page links to the whole cluster. */
function Directory() {
  return (
    <section id="all-pages" className="scroll-mt-28">
      <h2 className="text-xl sm:text-2xl font-semibold text-dark mb-5">Plan Your Yatra: Routes, Dhams, Vehicles and Guides</h2>
      <div className="grid gap-5 sm:grid-cols-2">
        {CHAR_DHAM_GROUPS.map((g) => (
          <div key={g.group} className="bg-gray-50 p-5 rounded-xl border border-border">
            <h3 className="font-semibold text-dark mb-3">{g.title}</h3>
            <ul className="space-y-1.5 text-sm">
              {g.slugs.map((slug) => (
                <li key={slug}><Link href={charDhamHref(slug)} className="text-primary font-semibold hover:underline">{CHAR_DHAM[slug].label}</Link></li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  )
}

export function generateMetadata() {
  return longPageMetadata(config)
}

export default function Page() {
  return (
    <CharDhamLongPage c={config} afterMap={<><DhamMaps /><CityPages /></>}>
      <Directory />
    </CharDhamLongPage>
  )
}

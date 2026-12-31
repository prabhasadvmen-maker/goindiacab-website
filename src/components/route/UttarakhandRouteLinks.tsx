import Link from "next/link"

const ROUTES: { href: string; label: string; note: string }[] = [
  { href: "/delhi-to-dehradun-cab-service", label: "Delhi to Dehradun cab", note: "the state capital and gateway to Mussoorie" },
  { href: "/delhi-to-mussoorie-cab-service", label: "Delhi to Mussoorie cab", note: "the Queen of the Hills, about 290 km from Delhi" },
  { href: "/delhi-to-haridwar-cab-service", label: "Delhi to Haridwar cab", note: "Har Ki Pauri, the Ganga aarti and the road to Rishikesh" },
  { href: "/delhi-to-rishikesh-cab", label: "Delhi to Rishikesh cab", note: "yoga, rafting and the Laxman Jhula area" },
  { href: "/delhi-to-jim-corbett-cab-service", label: "Delhi to Jim Corbett cab", note: "the national park, on the way to Nainital via Ramnagar" },
  { href: "/delhi-to-lansdowne-cab-service", label: "Delhi to Lansdowne cab", note: "a quiet Garhwal hill town" },
  { href: "/delhi-to-ranikhet-cab-service", label: "Delhi to Ranikhet cab", note: "pine forests, about 60 km beyond Nainital" },
  { href: "/delhi-to-kausani-cab-service", label: "Delhi to Kausani cab", note: "Himalayan views in Kumaon" },
  { href: "/delhi-to-auli-cab-service", label: "Delhi to Auli cab", note: "the ski resort in Chamoli" },
  { href: "/delhi-to-kedarnath-cab-service", label: "Delhi to Kedarnath cab", note: "Char Dham drop to Sonprayag" },
  { href: "/delhi-to-badrinath-cab-service", label: "Delhi to Badrinath cab", note: "Char Dham pilgrimage by road" },
  { href: "/delhi-to-nainital-cab-service", label: "Delhi to Nainital cab", note: "the Kumaon lake town, with a route map and a live rate list" },
  { href: "/popular-routes/best-cab-service-in-haridwar", label: "Best cab service in Haridwar", note: "station pickups, the Ganga aarti and Char Dham taxis" },
  { href: "/taxi/uttarakhand-taxi-service-from-delhi", label: "Uttarakhand taxi service from Delhi", note: "every Uttarakhand destination in one place" },
  { href: "/popular-routes/cab-service-in-dehradun", label: "Cab service in Dehradun", note: "local taxis, airport transfers and Mussoorie trips" },
]

/** Other Uttarakhand cab routes from Delhi, linked from every Uttarakhand route page. `self` hides the current page. */
export function UttarakhandRouteLinks({ self }: { self?: string }) {
  const items = ROUTES.filter((r) => !self || !r.label.toLowerCase().includes(`delhi to ${self.toLowerCase()}`))
  return (
    <section>
      <h2 className="text-xl md:text-2xl font-semibold text-gray-900 mb-4">Other Uttarakhand Cab Routes from Delhi</h2>
      <p className="text-gray-600 mb-4">Planning more than one stop? Combine the hills, the ghats and the parks of Uttarakhand using the same car and driver.</p>
      <ol className="space-y-3">
        {items.map((r, i) => (
          <li key={r.href} className="flex gap-3 items-start">
            <span className="w-7 h-7 rounded-full bg-primary text-white text-xs font-bold flex items-center justify-center shrink-0">{i + 1}</span>
            <span><Link href={r.href} className="text-primary font-semibold hover:underline">{r.label}</Link>: {r.note}</span>
          </li>
        ))}
      </ol>
    </section>
  )
}

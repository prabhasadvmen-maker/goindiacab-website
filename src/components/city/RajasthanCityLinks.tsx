import Link from "next/link"
import { MapPin } from "lucide-react"

/** Rajasthan city pages, interlinked from the Delhi–Rajasthan hub and the Jaipur page. */
const CITIES: { href: string; label: string; note: string }[] = [
  { href: "/popular-routes/cab-service-in-jaipur", label: "Cab service in Jaipur", note: "Airport transfers, Amber Fort and Pink City sightseeing" },
  { href: "/cab-service-in-udaipur", label: "Cab service in Udaipur", note: "Lake Pichola, City Palace and airport pickups" },
  { href: "/cab-service-in-jodhpur", label: "Cab service in Jodhpur", note: "Mehrangarh Fort and Blue City trips" },
  { href: "/cab-service-in-jaisalmer", label: "Cab service in Jaisalmer", note: "Golden Fort and Sam sand dunes" },
  { href: "/cab-service-in-ajmer", label: "Cab service in Ajmer", note: "Dargah Sharif visits and station transfers" },
  { href: "/cab-service-in-pushkar", label: "Cab service in Pushkar", note: "Brahma temple and the holy lake" },
  { href: "/cab-service-in-bikaner", label: "Cab service in Bikaner", note: "Junagarh Fort and Deshnok temple" },
  { href: "/cab-service-in-kota", label: "Cab service in Kota", note: "Chambal views and student family visits" },
  { href: "/cab-service-in-mount-abu", label: "Cab service in Mount Abu", note: "Abu Road transfer and hill sightseeing" },
  { href: "/cab-service-in-alwar", label: "Cab service in Alwar", note: "Sariska, Bhangarh and Delhi airport drops" },
  { href: "/cab-service-in-bharatpur", label: "Cab service in Bharatpur", note: "Keoladeo bird park and Deeg" },
  { href: "/cab-service-in-ranthambore", label: "Cab service in Ranthambore", note: "Jaipur to Ranthambore cab and safari transfers" },
  { href: "/cab-service-in-chittorgarh", label: "Cab service in Chittorgarh", note: "Fort sightseeing and Sanwariya Seth" },
]

export function RajasthanCityLinks({ current }: { current?: string }) {
  return (
    <section aria-labelledby="rajasthan-city-cabs">
      <h2 id="rajasthan-city-cabs" className="text-2xl font-semibold text-dark mb-3">Rajasthan City Cab Services</h2>
      <p className="text-gray-text mb-6">
        Already planning your days inside Rajasthan? Each city page below has local sightseeing, a rate list, vehicle options and answers to common questions.
      </p>
      <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        {CITIES.filter((c) => c.href !== current).map((c) => (
          <li key={c.href}>
            <Link href={c.href} className="flex items-start gap-3 p-4 rounded-xl border border-border bg-white hover:border-primary transition-colors group h-full">
              <MapPin className="w-5 h-5 text-primary shrink-0 mt-0.5" aria-hidden />
              <span>
                <span className="block font-bold text-dark group-hover:text-primary">{c.label}</span>
                <span className="block text-xs text-gray-text mt-1">{c.note}</span>
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  )
}

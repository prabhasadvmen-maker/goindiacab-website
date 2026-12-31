import Link from "next/link"
import { UP_CITY_PAGES } from "@/src/lib/routePages"

/** Links to the local cab-service pages inside Uttar Pradesh, shown on every Uttar Pradesh route page. */
export function UpCityLinks({ self }: { self?: string }) {
  const items = UP_CITY_PAGES.filter((u) => u.href !== self)
  return (
    <section>
      <h2 className="text-xl md:text-2xl font-semibold text-dark mb-4">Cab Services Inside Uttar Pradesh</h2>
      <p className="text-gray-text mb-4">Already in the state, or planning to move between cities once you arrive? These local cab pages cover airport and station transfers, sightseeing and outstation trips.</p>
      <ol className="space-y-3">
        {items.map((u, i) => (
          <li key={u.href} className="flex gap-3 items-center">
            <span className="w-7 h-7 rounded-full bg-primary text-white text-xs font-bold flex items-center justify-center shrink-0">{i + 1}</span>
            <Link href={u.href} className="text-primary font-semibold hover:underline">{u.label}</Link>
          </li>
        ))}
      </ol>
    </section>
  )
}

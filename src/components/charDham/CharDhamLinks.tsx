import Link from "next/link"
import { CHAR_DHAM, charDhamHref } from "@/src/data/charDham"
import { PILLAR } from "@/src/data/charDham/shared"

/** Older Delhi-to route pages (by canonical route slug) and the Char Dham pages they should point to. */
const FOR_ROUTE: Record<string, string[]> = {
  "kedarnath-cab-service": ["delhi-to-kedarnath-taxi", "kedarnath-yatra-taxi-service"],
  "badrinath-cab-service": ["delhi-to-badrinath-taxi", "badrinath-yatra-taxi-service"],
  "gangotri-cab-service": ["delhi-to-gangotri-taxi", "gangotri-yatra-taxi-service"],
  "yamunotri-cab-service": ["delhi-to-yamunotri-taxi", "yamunotri-yatra-taxi-service"],
  "haridwar-cab-service": ["haridwar-to-char-dham-yatra-taxi", "char-dham-yatra-itinerary-12-days"],
  "rishikesh-cab": ["rishikesh-to-char-dham-yatra-taxi", "char-dham-yatra-route-map"],
  "dehradun-cab-service": ["dehradun-to-char-dham-yatra-taxi", "delhi-to-yamunotri-taxi"],
}

/** "Planning the Char Dham Yatra?" link box for related route pages; renders nothing elsewhere. */
export function CharDhamRouteLinks({ routeSlug }: { routeSlug: string }) {
  const slugs = FOR_ROUTE[routeSlug]
  if (!slugs) return null
  const pages = slugs.map((s) => CHAR_DHAM[s]).filter(Boolean)
  return (
    <section className="rounded-2xl border border-primary-100 bg-primary-50 p-6">
      <h2 className="text-xl font-semibold text-gray-900 mb-2">Planning the Char Dham Yatra?</h2>
      <p className="text-gray-600 mb-4">
        For a multi-day yatra with the car waiting during darshan and treks, see our{" "}
        <Link href={PILLAR.href} className="text-primary font-semibold underline underline-offset-2">{PILLAR.label}</Link>.
      </p>
      <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        {pages.map((p) => (
          <li key={p.slug}>
            <Link href={charDhamHref(p.slug)} className="block p-4 rounded-xl border border-gray-200 bg-white hover:border-primary transition-colors text-sm font-bold text-gray-900 hover:text-primary">
              {p.label}
            </Link>
          </li>
        ))}
      </ul>
    </section>
  )
}

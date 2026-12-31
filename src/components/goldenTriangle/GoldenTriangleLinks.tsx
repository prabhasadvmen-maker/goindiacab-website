import Link from "next/link"
import { GT_LINKS } from "@/src/data/goldenTriangle"
import { PILLAR } from "@/src/data/goldenTriangle/shared"

/** Existing Delhi-to route pages (by canonical route slug) and the Golden Triangle pages they point to. */
const FOR_ROUTE: Record<string, { intro: string; slugs: string[] }> = {
  "agra-cab-service": {
    intro: "Going on from Agra to Jaipur, or doing the full Delhi – Agra – Jaipur circuit?",
    slugs: ["agra-to-jaipur-taxi", "agra-to-delhi-taxi", "golden-triangle-3-days", "golden-triangle-4-days"],
  },
  "jaipur-cab": {
    intro: "Need the drive back, or want to add Agra and the Taj Mahal to your Jaipur trip?",
    slugs: ["jaipur-to-delhi-taxi", "agra-to-jaipur-taxi", "delhi-airport-to-jaipur-taxi", "golden-triangle-5-days"],
  },
}

/** "Doing the Golden Triangle?" link box for the Delhi–Agra and Delhi–Jaipur pages; renders nothing elsewhere. */
export function GoldenTriangleRouteLinks({ routeSlug }: { routeSlug: string }) {
  const cfg = FOR_ROUTE[routeSlug]
  if (!cfg) return null
  const pages = cfg.slugs.map((s) => GT_LINKS[s]).filter(Boolean)
  return (
    <section className="rounded-2xl border border-primary-100 bg-primary-50 p-6">
      <h2 className="text-xl font-semibold text-gray-900 mb-2">Doing the Golden Triangle?</h2>
      <p className="text-gray-600 mb-4">
        {cfg.intro} One car and driver can cover Delhi, Agra and Jaipur in a single booking: see our{" "}
        <Link href={PILLAR.href} className="text-primary font-semibold underline underline-offset-2">Golden Triangle taxi service</Link>.
      </p>
      <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        {pages.map((p) => (
          <li key={p.slug}>
            <Link href={p.href} className="block p-4 rounded-xl border border-gray-200 bg-white hover:border-primary transition-colors text-sm font-bold text-gray-900 hover:text-primary">
              {p.label}
            </Link>
          </li>
        ))}
      </ul>
    </section>
  )
}

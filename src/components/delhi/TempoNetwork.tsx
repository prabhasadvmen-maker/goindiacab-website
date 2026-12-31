import Link from "next/link"
import { ArrowRight } from "lucide-react"
import { Container } from "@/src/components/common/Container"
import { TEMPO, TEMPO_MAIN } from "@/src/data/delhiCluster/rates"

const GUIDE = "/blog/tempo-traveller-seating-capacity"

const GROUPS = [
  {
    title: "By comfort and purpose",
    links: [
      ["Luxury Tempo Traveller on rent", "/delhi/luxury-tempo-traveller-on-rent"],
      ["Maharaja Tempo Traveller on rent", "/delhi/maharaja-tempo-traveller-on-rent"],
      ["AC Tempo Traveller on rent", "/delhi/ac-tempo-traveller-on-rent"],
      ["Tempo Traveller for outstation trips", "/delhi/tempo-traveller-for-outstation"],
      ["Tempo Traveller for corporate trips", "/delhi/tempo-traveller-for-corporate-trips"],
      ["Tempo Traveller for family trips", "/delhi/tempo-traveller-for-family-trips"],
    ],
  },
  {
    title: "By route and city",
    links: [
      ["Delhi to Agra Tempo Traveller", "/delhi-to-agra-tempo-traveller"],
      ["Char Dham Yatra Tempo Traveller", "/char-dham-yatra-tempo-traveller"],
      ["Haridwar to Char Dham Tempo Traveller", "/haridwar-to-char-dham-tempo-traveller"],
      ["Dehradun to Char Dham Tempo Traveller", "/dehradun-to-char-dham-tempo-traveller"],
      ["Haridwar to Char Dham by Urbania", "/haridwar-to-char-dham-urbania"],
      ["Dehradun to Char Dham by Urbania", "/dehradun-to-char-dham-urbania"],
      ["Tempo Traveller on rent in Chandigarh", "/tempo-traveller-on-rent-in-chandigarh"],
      ["Bus rental in Delhi for 27 or more people", "/bus-rental-in-delhi"],
    ],
  },
]

/**
 * Links every Tempo Traveller page to all the others. `current` is the page's own path and is left out.
 * `wide` adds the page container, for use outside a content column.
 */
export function TempoNetwork({ current, wide = false }: { current?: string; wide?: boolean }) {
  const body = (
    <section aria-label="All Tempo Traveller pages">
      <h2 className="text-xl md:text-2xl font-semibold text-dark">Compare all Tempo Travellers</h2>
      {current !== TEMPO_MAIN.href && (
        <p className="mt-3">
          Start with the overview: <Link href={TEMPO_MAIN.href} className="font-bold text-primary hover:underline">Tempo Traveller on rent in Delhi</Link>, with all sizes and rates on one page.
        </p>
      )}
      <ul className="grid grid-cols-2 md:grid-cols-3 gap-3 mt-5">
        {TEMPO.filter((t) => t.href !== current).map((t) => (
          <li key={t.href}>
            <Link href={t.href} className="block h-full p-4 rounded-xl border border-border bg-white hover:border-primary transition-colors">
              <span className="block font-bold text-dark">{t.seats} Seater Tempo Traveller in Delhi</span>
              <span className="block text-sm font-semibold text-primary mt-1">₹{t.perKm} per km</span>
            </Link>
          </li>
        ))}
      </ul>
      <div className="grid sm:grid-cols-2 gap-8 mt-8">
        {GROUPS.map((g) => (
          <div key={g.title}>
            <h3 className="text-[17px] font-semibold text-dark">{g.title}</h3>
            <ul className="mt-3 space-y-2.5 text-sm">
              {g.links.filter(([, href]) => href !== current).map(([label, href]) => (
                <li key={href}>
                  <Link href={href} className="inline-flex items-start gap-2 text-dark hover:text-primary">
                    <ArrowRight className="w-4 h-4 mt-0.5 shrink-0 text-primary" aria-hidden="true" />{label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      {current !== GUIDE && (
        <p className="mt-6 rounded-xl bg-primary-50 border border-primary-100 p-4">
          Not sure about the size? Read our guide to <Link href={GUIDE} className="font-bold text-primary hover:underline">Tempo Traveller seating capacity</Link>: seats, luggage and cost per person from 9 to 26 seats.
        </p>
      )}
      <p className="mt-6 text-sm text-gray-text">
        Fewer than nine people? See our <Link href="/cab-service-in-delhi" className="font-bold text-primary hover:underline">cab service in Delhi</Link>.
      </p>
    </section>
  )
  return wide ? <div className="bg-gray-light border-t border-border py-12 md:py-16"><Container>{body}</Container></div> : body
}

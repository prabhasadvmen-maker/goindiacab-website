import Link from "next/link"
import type { ReactNode } from "react"
import { Check, Clock, IndianRupee, MapPin, Phone, ShieldCheck, Train } from "lucide-react"
import { siteConfig } from "@/src/config/site"
import { Container } from "@/src/components/common/Container"
import { Breadcrumb } from "@/src/components/common/Breadcrumb"
import { BookingForm } from "@/src/components/booking/BookingForm"
import { Button } from "@/src/components/common/Button"
import { FAQSection } from "@/src/components/faq/FAQSection"
import { CabSearchWidget } from "@/src/components/home/CabSearchWidget"
import { locationDocContent } from "@/src/data/locationDocContent"
import { localityGeo } from "@/src/data/localityGeo"
import {
  canonicalPath,
  localityFaqs,
  localityHref,
  localityName,
  serviceLabel,
  startingFare,
  type LocalityKind,
} from "@/src/lib/localityPages"

// Pages updated from the location content doc on this date.
const LAST_UPDATED = "2026-12-08"

const OUTSTATION_LINKS = [
  { label: "Delhi to Agra Cab", href: "/delhi-to-agra-cab-service" },
  { label: "Delhi to Jaipur Cab", href: "/delhi-to-jaipur-cab" },
  { label: "Delhi to Haridwar Cab", href: "/delhi-to-haridwar-cab-service" },
  { label: "Delhi to Rishikesh Cab", href: "/delhi-to-rishikesh-cab" },
  { label: "Delhi to Shimla Cab", href: "/delhi-to-shimla-cab" },
  { label: "Delhi to Manali Cab", href: "/delhi-to-manali-cab" },
  { label: "Delhi to Chandigarh Cab", href: "/delhi-to-chandigarh-cab" },
  { label: "Delhi to Mathura Cab", href: "/delhi-to-mathura-cab-service" },
]

const SERVICE_LINKS = [
  { label: "Cab Service in Delhi", href: "/cab-service-in-delhi" },
  { label: "Tempo Traveller on Rent in Delhi", href: "/tempo-traveller-on-rent-in-delhi" },
  { label: "12 Seater Tempo Traveller", href: "/12-seater-tempo-traveller-in-delhi" },
  { label: "Bus Rental in Delhi", href: "/bus-rental-in-delhi" },
  { label: "Delhi–Jaipur Same Day Tour", href: "/delhi-jaipur-same-day-tour" },
  { label: "All Popular Routes", href: "/popular-routes" },
]

// Plain-text phrases that get one contextual link per page (first mention only).
const PHRASE_LINKS: { re: RegExp; href: string }[] = [
  { re: /\btempo travell?ers?\b/i, href: "/tempo-traveller-on-rent-in-delhi" },
  { re: /\bAgra\b/, href: "/delhi-to-agra-cab-service" },
  { re: /\bJaipur\b/, href: "/delhi-to-jaipur-cab" },
  { re: /\bHaridwar\b/, href: "/delhi-to-haridwar-cab-service" },
  { re: /\bRishikesh\b/, href: "/delhi-to-rishikesh-cab" },
  { re: /\bShimla\b/, href: "/delhi-to-shimla-cab" },
  { re: /\bManali\b/, href: "/delhi-to-manali-cab" },
]

type Linker = { used: Set<string>; self: string; phrases: { re: RegExp; href: string }[] }

const linkClass = "text-primary font-medium underline underline-offset-2 hover:text-primary-dark"

/** Adds a link to the first unlinked mention of each target in a text run. */
function autoLink(text: string, linker: Linker, keyBase: string): ReactNode[] {
  let best: { index: number; length: number; href: string } | null = null
  for (const p of linker.phrases) {
    if (linker.used.has(p.href) || p.href === linker.self) continue
    const m = p.re.exec(text)
    if (m && (!best || m.index < best.index)) best = { index: m.index, length: m[0].length, href: p.href }
  }
  if (!best) return [text]
  linker.used.add(best.href)
  const before = text.slice(0, best.index)
  const match = text.slice(best.index, best.index + best.length)
  const after = text.slice(best.index + best.length)
  return [
    before,
    <Link key={`${keyBase}-a`} href={best.href} className={linkClass}>{match}</Link>,
    ...autoLink(after, linker, `${keyBase}-n`),
  ]
}

/** Renders [text](href) links from the doc and auto-links the rest. */
function renderInline(text: string, linker: Linker, keyBase: string): ReactNode[] {
  const out: ReactNode[] = []
  const re = /\[([^\]]+)\]\(([^)]+)\)/g
  let last = 0
  let m: RegExpExecArray | null
  let i = 0
  while ((m = re.exec(text))) {
    out.push(...autoLink(text.slice(last, m.index), linker, `${keyBase}-${i}`))
    const [, label, href] = m
    if (href.startsWith("tel:")) {
      out.push(<a key={`${keyBase}-l${i}`} href={href} className={linkClass}>{label}</a>)
    } else {
      linker.used.add(href)
      out.push(<Link key={`${keyBase}-l${i}`} href={href} className={linkClass}>{label}</Link>)
    }
    last = m.index + m[0].length
    i++
  }
  out.push(...autoLink(text.slice(last), linker, `${keyBase}-end`))
  return out
}

function RichText({ content, linker, keyBase }: { content: string; linker: Linker; keyBase: string }) {
  const blocks = content.split(/\n{2,}/)
  return (
    <>
      {blocks.map((block, bi) => {
        const lines = block.split("\n").filter((l) => l.trim())
        const bullets = lines.filter((l) => l.startsWith("• "))
        if (bullets.length && bullets.length === lines.length) {
          return (
            <ul key={bi} className="space-y-2 my-4">
              {bullets.map((l, li) => (
                <li key={li} className="flex items-start gap-2 text-gray-600">
                  <Check className="w-5 h-5 text-green-500 shrink-0 mt-0.5" />
                  <span>{renderInline(l.slice(2), linker, `${keyBase}-${bi}-${li}`)}</span>
                </li>
              ))}
            </ul>
          )
        }
        return lines.map((l, li) => (
          <p key={`${bi}-${li}`} className="text-gray-600 leading-relaxed mb-4">
            {renderInline(l, linker, `${keyBase}-${bi}-${li}`)}
          </p>
        ))
      })}
    </>
  )
}

export function LocalityRichPage({ slug, kind }: { slug: string; kind: LocalityKind }) {
  const doc = locationDocContent[slug]
  const geo = localityGeo[slug]
  const area = doc.area
  const label = serviceLabel(kind)
  const path = canonicalPath(slug, kind)
  const pageUrl = `${siteConfig.url}${path}`
  const fare = startingFare(doc)
  const faqs = localityFaqs(slug, kind)

  const nearby = (geo?.nearby ?? [])
    .map((s) => ({ slug: s, href: localityHref(s), name: localityName(s) }))
    .filter((n): n is { slug: string; href: string; name: string } => Boolean(n.href))

  // Same-zone pages that are not already in the nearby list: a cluster of related pages.
  const sameZone = Object.keys(locationDocContent)
    .filter((s) => s !== slug && localityGeo[s]?.zone === geo?.zone && !geo?.nearby.includes(s))
    .map((s) => ({ href: localityHref(s), name: localityName(s) }))
    .filter((n): n is { href: string; name: string } => Boolean(n.href))

  const linker: Linker = {
    used: new Set(),
    self: path,
    phrases: [
      ...nearby.map((n) => ({ re: new RegExp(`\\b${n.name.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}\\b`), href: n.href })),
      ...PHRASE_LINKS,
    ],
  }

  // H1 follows the URL keyword; the doc's second half becomes the subtitle.
  const [, docSubtitle] = doc.h1.split(" | ")
  const h1 = `${label} in ${area}, Delhi`

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": `${siteConfig.url}/#organization`,
        name: siteConfig.fullName,
        url: siteConfig.url,
        logo: `${siteConfig.url}${siteConfig.logo}`,
        telephone: siteConfig.phone.booking1,
        email: siteConfig.email,
        sameAs: Object.values(siteConfig.social),
      },
      {
        "@type": "TaxiService",
        "@id": `${pageUrl}#service`,
        name: `${siteConfig.fullName} – ${label} in ${area}`,
        serviceType: "Taxi service",
        url: pageUrl,
        provider: { "@id": `${siteConfig.url}/#organization` },
        telephone: siteConfig.phone.booking1,
        hoursAvailable: {
          "@type": "OpeningHoursSpecification",
          dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
          opens: "00:00",
          closes: "23:59",
        },
        areaServed: {
          "@type": "Place",
          name: `${area}, Delhi`,
          address: {
            "@type": "PostalAddress",
            addressLocality: area,
            addressRegion: "Delhi",
            postalCode: geo?.pincode,
            addressCountry: "IN",
          },
          containedInPlace: { "@type": "City", name: "New Delhi" },
        },
        hasOfferCatalog: {
          "@type": "OfferCatalog",
          name: `Local taxi packages in ${area}`,
          itemListElement: doc.fareTable.flatMap((row) =>
            [
              ["80 km / 8 hours", row.pkg80km],
              ["100 km / 10 hours", row.pkg100km],
            ].map(([pkg, price]) => ({
              "@type": "Offer",
              name: `${row.vehicle} (${row.capacity}) – ${pkg}`,
              price: price.replace(/[^\d]/g, ""),
              priceCurrency: "INR",
            })),
          ),
        },
      },
      {
        "@type": "WebPage",
        "@id": `${pageUrl}#webpage`,
        url: pageUrl,
        name: h1,
        dateModified: LAST_UPDATED,
        inLanguage: "en-IN",
        about: { "@id": `${pageUrl}#service` },
        speakable: { "@type": "SpeakableSpecification", cssSelector: ["h1", ".quick-answer"] },
      },
    ],
  }

  return (
    <div className="bg-white min-h-screen">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <CabSearchWidget />

      {/* Hero */}
      <div className="bg-gray-50 py-12 md:py-16 border-b border-gray-200">
        <Container>
          <Breadcrumb items={[{ label: "Cab Service in Delhi", href: "/cab-service-in-delhi" }, { label: `${label} in ${area}` }]} />
          <h1 className="text-2xl md:text-3xl lg:text-4xl font-semibold text-gray-900 mt-4 leading-tight">{h1}</h1>
          {docSubtitle && <p className="text-lg font-semibold text-primary mt-2">{docSubtitle} – 24×7, from {fare}</p>}
          <div className="text-gray-600 mt-4 max-w-3xl text-lg leading-relaxed">
            <RichText content={doc.intro} linker={linker} keyBase="intro" />
          </div>
          <div className="flex flex-wrap gap-3 mt-2">
            <a href={`tel:${siteConfig.phone.booking1}`} className="inline-flex items-center gap-2 bg-primary hover:bg-primary-dark text-white font-bold px-6 py-3 rounded-xl transition-all">
              <Phone className="w-4 h-4" /> Call {siteConfig.phone.booking1}
            </a>
            <a href={`tel:${siteConfig.phone.booking2}`} className="inline-flex items-center gap-2 border border-gray-300 text-gray-700 font-bold px-6 py-3 rounded-xl hover:border-primary hover:text-primary transition-all">
              {siteConfig.phone.booking2}
            </a>
          </div>
        </Container>
      </div>

      <Container className="py-16">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          <div className="lg:col-span-2 space-y-12">

            {/* Quick answer (AEO): a direct, quotable summary */}
            <section className="quick-answer p-6 rounded-2xl border border-primary-100 bg-primary-50">
              <h2 className="text-lg font-semibold text-gray-900 mb-3">{label} in {area} at a glance</h2>
              <p className="text-gray-700 leading-relaxed">
                Go India Cab runs a 24×7 {label.toLowerCase()} in {area}, Delhi{geo ? ` (PIN ${geo.pincode})` : ""}. Local taxi
                packages start at {fare} for 80 km / 8 hours in a Wagon-R or Santro, and {doc.fareTable[1]?.pkg80km ?? "₹2,000"} in a
                Dzire or Etios sedan. You can also book airport transfers, railway station pickups and one-way or round-trip
                outstation cabs. To book, call {siteConfig.phone.booking1} or use the booking form on this page.
              </p>
            </section>

            {/* Key facts (GEO) */}
            {geo && (
              <section>
                <h2 className="text-xl md:text-2xl font-semibold text-gray-900 mb-4">About {area} and Pickup Points</h2>
                <p className="text-gray-600 leading-relaxed mb-5">{geo.about}</p>
                <dl className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {[
                    { icon: MapPin, k: "Area", v: `${area}, ${geo.zone} – ${geo.pincode}` },
                    { icon: Train, k: "Nearest metro", v: geo.metro.join(", ") },
                    { icon: ShieldCheck, k: "Popular pickup points", v: geo.landmarks.join(", ") },
                    { icon: IndianRupee, k: "Local taxi fare", v: `From ${fare} (80 km / 8 hrs)` },
                    { icon: Clock, k: "Availability", v: "24 hours, 7 days a week" },
                    { icon: Phone, k: "Booking", v: `${siteConfig.phone.booking1}, ${siteConfig.phone.booking2}` },
                  ].map(({ icon: Icon, k, v }) => (
                    <div key={k} className="flex gap-3 p-4 rounded-xl border border-gray-200 bg-gray-50">
                      <Icon className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                      <div>
                        <dt className="text-xs font-semibold uppercase tracking-wide text-gray-500">{k}</dt>
                        <dd className="text-sm text-gray-800 mt-0.5">{v}</dd>
                      </div>
                    </div>
                  ))}
                </dl>
              </section>
            )}

            {/* Doc sections, with the fare table placed under the rates heading */}
            {doc.sections.map((section, si) => {
              const Heading = section.level === 2 ? "h2" : "h3"
              const isRates = /rate/i.test(section.title) && doc.fareTable.length > 0
              return (
                <section key={si}>
                  <Heading className={section.level === 2 ? "text-xl md:text-2xl font-semibold text-gray-900 mb-4" : "text-lg md:text-xl font-semibold text-gray-900 mb-3"}>
                    {section.title}
                  </Heading>
                  <RichText content={section.content} linker={linker} keyBase={`s${si}`} />
                  {isRates && (
                    <div className="overflow-x-auto rounded-xl border border-gray-200 mt-2">
                      <table className="w-full text-sm">
                        <caption className="sr-only">Local taxi fare in {area} by vehicle</caption>
                        <thead className="bg-primary text-white">
                          <tr>
                            <th scope="col" className="px-4 py-3 text-left font-semibold">Vehicle</th>
                            <th scope="col" className="px-4 py-3 text-left font-semibold">Capacity</th>
                            <th scope="col" className="px-4 py-3 text-left font-semibold">80 KM / 8 Hrs</th>
                            <th scope="col" className="px-4 py-3 text-left font-semibold">100 KM / 10 Hrs</th>
                            <th scope="col" className="px-4 py-3 text-left font-semibold">Extra KM</th>
                          </tr>
                        </thead>
                        <tbody>
                          {doc.fareTable.map((row, i) => (
                            <tr key={i} className={i % 2 === 0 ? "bg-white" : "bg-gray-50"}>
                              <td className="px-4 py-3 font-medium text-gray-900">{row.vehicle}</td>
                              <td className="px-4 py-3 text-gray-600">{row.capacity}</td>
                              <td className="px-4 py-3 font-semibold text-primary">{row.pkg80km}</td>
                              <td className="px-4 py-3 font-semibold text-primary">{row.pkg100km}</td>
                              <td className="px-4 py-3 text-gray-600">{row.extraKm}</td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                      <p className="text-xs text-gray-500 px-4 py-3 bg-gray-50 border-t border-gray-200">
                        Fares last updated {LAST_UPDATED}. Confirm tolls, parking, state taxes and night charges at the time of booking.
                      </p>
                    </div>
                  )}
                </section>
              )
            })}

            {/* Internal links: neighbouring areas */}
            {nearby.length > 0 && (
              <section>
                <h2 className="text-xl md:text-2xl font-semibold text-gray-900 mb-4">Cab Service Near {area}</h2>
                <p className="text-gray-600 leading-relaxed mb-4">
                  Travelling from a neighbouring area? The same fares and 24×7 booking apply in these localities near {area}:
                </p>
                <div className="flex flex-wrap gap-2">
                  {nearby.map((n) => (
                    <Link key={n.href} href={n.href} className="px-4 py-2 bg-gray-100 rounded-full text-sm font-medium text-gray-700 border border-gray-200 hover:border-primary hover:text-primary transition-all">
                      {n.href.startsWith("/taxi") ? "Taxi" : "Cab"} service in {n.name}
                    </Link>
                  ))}
                </div>
              </section>
            )}

            {/* Internal links: outstation routes */}
            <section>
              <h2 className="text-xl md:text-2xl font-semibold text-gray-900 mb-4">Popular Outstation Cabs from {area}</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {OUTSTATION_LINKS.map((r) => (
                  <Link key={r.href} href={r.href} className="p-4 rounded-xl border border-gray-200 bg-white hover:border-primary hover:shadow-sm transition-all text-sm font-bold text-gray-800 hover:text-primary">
                    {r.label} from {area}
                  </Link>
                ))}
              </div>
            </section>

            {/* FAQs: FAQSection emits the FAQPage schema */}
            {faqs.length > 0 && (
              <div className="pt-4 border-t border-gray-200">
                <FAQSection faqs={faqs} title={`Frequently Asked Questions – ${label} in ${area}`} />
              </div>
            )}

            {doc.closing && (
              <section>
                <RichText content={doc.closing} linker={linker} keyBase="closing" />
              </section>
            )}

            {/* Final CTA */}
            <section className="p-6 md:p-8 rounded-2xl bg-primary text-white text-center">
              <h2 className="text-lg md:text-xl font-semibold mb-3">Book a {label} in {area}</h2>
              <p className="text-primary-100 mb-6 leading-relaxed">
                Local taxi from {fare}, airport transfers and outstation cabs – available 24×7.
              </p>
              <div className="flex flex-wrap gap-3 justify-center">
                <a href={`tel:${siteConfig.phone.booking1}`} className="inline-flex items-center gap-2 bg-white text-primary font-bold px-6 py-3 rounded-xl hover:bg-primary-50 transition-all">
                  Call {siteConfig.phone.booking1}
                </a>
                <Link href="/contact-us" className="inline-flex items-center gap-2 border border-white/40 text-white font-bold px-6 py-3 rounded-xl hover:bg-white/10 transition-all">
                  Contact Us
                </Link>
              </div>
            </section>

            <p className="text-xs text-gray-400">Last updated: {LAST_UPDATED}</p>
          </div>

          {/* Sidebar */}
          <div className="lg:col-span-1">
            <div className="sticky top-28 space-y-6">
              <BookingForm variant="sidebar" />
              <div className="bg-gray-50 p-6 rounded-2xl border border-gray-200 text-center">
                <p className="text-sm text-gray-500 mb-2">Need a cab right now?</p>
                <p className="text-gray-900 font-bold text-xl mb-4">Call our team</p>
                <a href={`tel:${siteConfig.phone.booking1}`}>
                  <Button className="w-full text-lg mb-3">{siteConfig.phone.booking1}</Button>
                </a>
              </div>
              <nav aria-label="Related services" className="bg-primary-50 p-5 rounded-2xl border border-primary-100">
                <p className="text-sm font-bold text-primary mb-3">Related Services</p>
                <ul className="space-y-2">
                  {SERVICE_LINKS.map((s) => (
                    <li key={s.href}>
                      <Link href={s.href} className="text-sm text-gray-700 hover:text-primary underline-offset-2 hover:underline">{s.label}</Link>
                    </li>
                  ))}
                </ul>
              </nav>
              {sameZone.length > 0 && (
                <nav aria-label={`More areas in ${geo?.zone}`} className="bg-gray-50 p-5 rounded-2xl border border-gray-200">
                  <p className="text-sm font-bold text-gray-900 mb-3">More Areas in {geo?.zone}</p>
                  <ul className="space-y-2">
                    {sameZone.map((s) => (
                      <li key={s.href}>
                        <Link href={s.href} className="text-sm text-gray-700 hover:text-primary underline-offset-2 hover:underline">{s.name}</Link>
                      </li>
                    ))}
                  </ul>
                </nav>
              )}
            </div>
          </div>
        </div>
      </Container>
    </div>
  )
}

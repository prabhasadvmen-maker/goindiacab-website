import Link from "next/link"
import type { Metadata } from "next"
import { Car, Clock, MapPin, Phone, Plane, TrainFront } from "lucide-react"
import { siteConfig } from "@/src/config/site"
import { Container } from "@/src/components/common/Container"
import { Breadcrumb } from "@/src/components/common/Breadcrumb"
import { BookingForm } from "@/src/components/booking/BookingForm"
import { Button } from "@/src/components/common/Button"
import { UpCityLinks } from "@/src/components/route/UpCityLinks"
import { FAQSection } from "@/src/components/faq/FAQSection"
import { CabSearchWidget } from "@/src/components/home/CabSearchWidget"
import { RichText, type Linker } from "@/src/components/content/RichText"
import { cityDocContent } from "@/src/data/cityDocContent"
import type { CityDocContent } from "@/src/types"

// Page copy updated from the route content doc on this date.
const LAST_UPDATED = "2026-12-08"

/** Verified local facts per city (GEO). Only add what is true for the business. */
const CITY_FACTS: Record<string, { state: string; airport: string; airportCode: string; station: string; areas: string[] }> = {
  ahmedabad: {
    state: "Gujarat",
    airport: "Sardar Vallabhbhai Patel International Airport",
    airportCode: "AMD",
    station: "Ahmedabad Junction (ADI)",
    areas: ["SG Highway", "Satellite", "Bodakdev", "Thaltej", "Vastrapur", "Bopal", "Prahlad Nagar", "Navrangpura", "Maninagar", "Chandkheda", "Gota", "Sabarmati"],
  },
}

const OTHER_CITY_LINKS = [
  { label: "Cab Service in Delhi", href: "/cab-service-in-delhi" },
  { label: "Cab Service in Jaipur", href: "/popular-routes/cab-service-in-jaipur" },
  { label: "Cab Service in Agra", href: "/popular-routes/cab-service-in-agra" },
  { label: "Cab Service in Varanasi", href: "/cab-service-in-varanasi" },
  { label: "Rajasthan Taxi Service from Delhi", href: "/taxi/rajasthan-taxi-service-from-delhi" },
  { label: "All Popular Routes", href: "/popular-routes" },
]

export const hasCityDoc = (slug: string) => slug in cityDocContent

export function cityMetadata(slug: string): Metadata | null {
  const doc = cityDocContent[slug]
  if (!doc) return null
  const url = `${siteConfig.url}/cab-service-in-${slug}`
  const title = doc.seoTitle ?? `Cab Service in ${doc.city}`
  const description = doc.metaDescription ?? `Book cab service in ${doc.city} with Go India Cab.`
  const city = doc.city.toLowerCase()
  return {
    title,
    description,
    keywords: [
      `cab service in ${city}`,
      `taxi service in ${city}`,
      `${city} airport taxi`,
      `outstation cab from ${city}`,
      `one way cab from ${city}`,
      `${city} sightseeing cab`,
    ],
    alternates: { canonical: url },
    openGraph: { images: [{ url: "/goindiacab-logo-wide.png" }], title, description, url, type: "website", siteName: siteConfig.fullName, locale: "en_IN" },
    twitter: { card: "summary_large_image", title, description },
    other: {
      "geo.region": CITY_FACTS[slug]?.state === "Gujarat" ? "IN-GJ" : "IN",
      "geo.placename": `${doc.city}, ${CITY_FACTS[slug]?.state ?? "India"}`,
    },
  }
}

type Group = { head: CityDocContent["sections"][number]; children: CityDocContent["sections"] }

/** H2 sections with their H3 children, so short H3 lists can render as cards. */
function groupSections(sections: CityDocContent["sections"]): Group[] {
  const groups: Group[] = []
  for (const s of sections) {
    if (s.level === 2 || !groups.length) groups.push({ head: s, children: [] })
    else groups[groups.length - 1].children.push(s)
  }
  return groups
}

const isCardList = (children: Group["children"]) =>
  children.length >= 3 && children.every((c) => c.content.length < 260 && !c.content.includes("• "))

export function CityRichPage({ slug }: { slug: string }) {
  const doc = cityDocContent[slug]
  const facts = CITY_FACTS[slug]
  const city = doc.city
  const pageUrl = `${siteConfig.url}/cab-service-in-${slug}`
  const [h1Main, h1Sub] = doc.h1.split(/\s+[–-]\s+/)

  const linker: Linker = {
    used: new Set(),
    self: `/cab-service-in-${slug}`,
    phrases: [{ re: /\bRajasthan\b/, href: "/taxi/rajasthan-taxi-service-from-delhi" }],
  }

  // Per the doc's schema note: no ratings, review counts, office address or prices.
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
        name: `${siteConfig.fullName} – Cab Service in ${city}`,
        serviceType: "Taxi service",
        url: pageUrl,
        provider: { "@id": `${siteConfig.url}/#organization` },
        telephone: siteConfig.phone.booking1,
        areaServed: [
          { "@type": "City", name: city, containedInPlace: { "@type": "State", name: facts?.state } },
          ...(facts?.areas ?? []).map((a) => ({ "@type": "Place", name: `${a}, ${city}` })),
          ...(facts ? [{ "@type": "Airport", name: facts.airport, iataCode: facts.airportCode }] : []),
        ],
        hasOfferCatalog: {
          "@type": "OfferCatalog",
          name: `Cab services in ${city}`,
          itemListElement: ["Local cab", "Airport taxi", "Railway station cab", "One-way outstation cab", "Round-trip cab", "Sightseeing cab", "Corporate cab"].map(
            (name) => ({ "@type": "Offer", itemOffered: { "@type": "Service", name: `${name} in ${city}` } }),
          ),
        },
      },
      {
        "@type": "WebPage",
        "@id": `${pageUrl}#webpage`,
        url: pageUrl,
        name: doc.h1,
        dateModified: LAST_UPDATED,
        inLanguage: "en-IN",
        about: { "@id": `${pageUrl}#service` },
        speakable: { "@type": "SpeakableSpecification", cssSelector: ["h1", ".quick-answer"] },
      },
    ],
  }

  const keyFacts = facts
    ? [
        { icon: Plane, k: "Airport", v: `${facts.airport} (${facts.airportCode})` },
        { icon: TrainFront, k: "Railway station", v: facts.station },
        { icon: Car, k: "Vehicles", v: "Sedan, SUV, Innova / MPV, Tempo Traveller" },
        { icon: Clock, k: "Trip types", v: "Local, airport, one way, round trip" },
      ]
    : []

  return (
    <div className="bg-white min-h-screen">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <CabSearchWidget />

      {/* Hero */}
      <div className="bg-gray-50 py-12 md:py-16 border-b border-gray-200">
        <Container>
          <Breadcrumb items={[{ label: `Cab Service in ${city}` }]} />
          <h1 className="text-2xl md:text-3xl lg:text-4xl font-semibold text-gray-900 mt-4 leading-tight">{h1Main}</h1>
          {h1Sub && <p className="text-lg font-semibold text-primary mt-2">{h1Sub}</p>}
          {keyFacts.length > 0 && (
            <dl className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 mt-6 max-w-5xl">
              {keyFacts.map(({ icon: Icon, k, v }) => (
                <div key={k} className="flex gap-3 p-4 rounded-xl border border-gray-200 bg-white">
                  <Icon className="w-5 h-5 text-primary shrink-0 mt-0.5" aria-hidden />
                  <div>
                    <dt className="text-xs font-semibold uppercase tracking-wide text-gray-500">{k}</dt>
                    <dd className="text-sm font-semibold text-gray-900 mt-0.5">{v}</dd>
                  </div>
                </div>
              ))}
            </dl>
          )}
          <div className="flex flex-wrap gap-3 mt-6">
            <a href={`tel:${siteConfig.phone.booking1}`} className="inline-flex items-center gap-2 bg-primary hover:bg-primary-dark text-white font-bold px-6 py-3 rounded-xl transition-all">
              <Phone className="w-4 h-4" aria-hidden /> Call {siteConfig.phone.booking1}
            </a>
            <a href={`tel:${siteConfig.phone.booking2}`} className="inline-flex items-center gap-2 border border-gray-300 text-gray-700 font-bold px-6 py-3 rounded-xl hover:border-primary hover:text-primary transition-all">
              {siteConfig.phone.booking2}
            </a>
          </div>
        </Container>
      </div>

      <Container className="py-16">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          <div className="lg:col-span-2 space-y-10 min-w-0">

            {/* Quick answer (AEO) */}
            <section className="quick-answer p-6 rounded-2xl border border-primary-100 bg-primary-50">
              <h2 className="text-lg font-semibold text-gray-900 mb-3">Cab service in {city} at a glance</h2>
              <p className="text-gray-700 leading-relaxed">
                Go India Cab offers cab service in {city}{facts ? `, ${facts.state}` : ""} for local city rides,
                {facts ? ` ${facts.airport} (${facts.airportCode}) pickup and drop, ${facts.station} transfers,` : " airport transfers,"} sightseeing,
                corporate travel and one-way or round-trip outstation taxis to Gandhinagar, Vadodara, Statue of Unity, Surat, Rajkot, Udaipur,
                Mount Abu, Dwarka and Somnath. Choose a sedan, SUV, Innova or Tempo Traveller. To book, call {siteConfig.phone.booking1} with
                your pickup point, destination and travel date.
              </p>
            </section>

            <section>
              <RichText content={doc.intro} linker={linker} keyBase="intro" />
            </section>

            {groupSections(doc.sections).map((g, gi) => (
              <section key={gi}>
                <h2 className="text-xl md:text-2xl font-semibold text-gray-900 mb-4">{g.head.title}</h2>
                {g.head.content && <RichText content={g.head.content} linker={linker} keyBase={`g${gi}`} />}
                {isCardList(g.children) ? (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-4">
                    {g.children.map((c, ci) => (
                      <div key={ci} className="p-5 rounded-xl border border-gray-200 bg-white">
                        <h3 className="font-semibold text-gray-900 mb-2 flex items-start gap-2">
                          <MapPin className="w-4 h-4 text-primary shrink-0 mt-1" aria-hidden /> {c.title}
                        </h3>
                        <div className="text-sm [&_p]:mb-2 [&_p:last-child]:mb-0">
                          <RichText content={c.content} linker={linker} keyBase={`g${gi}c${ci}`} />
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  g.children.map((c, ci) => (
                    <div key={ci} className="mt-6">
                      <h3 className="text-lg font-semibold text-gray-900 mb-3">{c.title}</h3>
                      <RichText content={c.content} linker={linker} keyBase={`g${gi}c${ci}`} />
                    </div>
                  ))
                )}
              </section>
            ))}

            {facts?.state === "Uttar Pradesh" && <UpCityLinks />}

            {/* FAQs: FAQSection emits the FAQPage schema */}
            {doc.faqs.length > 0 && (
              <div className="pt-4 border-t border-gray-200">
                <FAQSection faqs={doc.faqs} title={`Frequently Asked Questions About Cab Service in ${city}`} />
              </div>
            )}

            {/* Final CTA */}
            <section className="p-6 md:p-8 rounded-2xl bg-primary text-white text-center">
              <h2 className="text-lg md:text-xl font-semibold mb-3">Book a Cab in {city}</h2>
              <p className="text-primary-100 mb-6 leading-relaxed">
                Local taxi, airport cab, outstation, one-way and round-trip travel. Share your pickup, destination and date.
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
                <p className="text-sm text-gray-500 mb-2">Prefer to book on a call?</p>
                <p className="text-gray-900 font-bold text-xl mb-4">Talk to our team</p>
                <a href={`tel:${siteConfig.phone.booking1}`}>
                  <Button className="w-full text-lg">{siteConfig.phone.booking1}</Button>
                </a>
              </div>
              {facts && (
                <div className="bg-primary-50 p-5 rounded-2xl border border-primary-100">
                  <p className="text-sm font-bold text-primary mb-3">Pickup Areas in {city}</p>
                  <ul className="flex flex-wrap gap-2">
                    {facts.areas.map((a) => (
                      <li key={a} className="px-2.5 py-1 rounded-full text-xs font-medium bg-white text-gray-700 border border-primary-100">{a}</li>
                    ))}
                  </ul>
                </div>
              )}
              <nav aria-label="Other cities" className="bg-gray-50 p-5 rounded-2xl border border-gray-200">
                <p className="text-sm font-bold text-gray-900 mb-3">Cab Service in Other Cities</p>
                <ul className="space-y-2">
                  {OTHER_CITY_LINKS.map((s) => (
                    <li key={s.href}><Link href={s.href} className="text-sm text-gray-700 hover:text-primary hover:underline underline-offset-2">{s.label}</Link></li>
                  ))}
                </ul>
              </nav>
            </div>
          </div>
        </div>
      </Container>
    </div>
  )
}

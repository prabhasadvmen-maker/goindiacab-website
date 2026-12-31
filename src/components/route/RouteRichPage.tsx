import { Fragment } from "react"
import Image from "next/image"
import Link from "next/link"
import { RouteVehicleCards } from "@/src/components/route/RouteVehicleCards"
import { CityFares, NAINITAL_DESTS } from "@/src/components/route/CityFares"
import { Clock, IndianRupee, MapPin, Navigation, Phone, Route as RouteIcon } from "lucide-react"
import { siteConfig } from "@/src/config/site"
import { Container } from "@/src/components/common/Container"
import { Breadcrumb } from "@/src/components/common/Breadcrumb"
import { BookingForm } from "@/src/components/booking/BookingForm"
import { Button } from "@/src/components/common/Button"
import { FAQSection } from "@/src/components/faq/FAQSection"
import { CharDhamRouteLinks } from "@/src/components/charDham/CharDhamLinks"
import { UttarakhandRouteLinks } from "@/src/components/route/UttarakhandRouteLinks"
import { UpCityLinks } from "@/src/components/route/UpCityLinks"
import { GoldenTriangleRouteLinks } from "@/src/components/goldenTriangle/GoldenTriangleLinks"
import { CabSearchWidget } from "@/src/components/home/CabSearchWidget"
import {
  DESTINATION_CITY_PAGES,
  UP_CITY_PAGES,
  STATE_HUBS,
  lowFare,
  canonicalRouteSlug,
  hubDestinations,
  hubForRoute,
  routeDoc,
  routeFaqs,
  routeHref,
  startingFare,
  routeDocContent,
} from "@/src/lib/routePages"
import { RichText, escapeRe, linkClass, type Linker } from "@/src/components/content/RichText"
import { getFareZones, zonedFareText } from "@/src/lib/fareZones"

// Pages updated from the route content doc on this date.
const LAST_UPDATED = "2026-12-08"

const SERVICE_LINKS = [
  { label: "Cab Service in Delhi", href: "/cab-service-in-delhi" },
  { label: "Tempo Traveller on Rent in Delhi", href: "/tempo-traveller-on-rent-in-delhi" },
  { label: "12 Seater Tempo Traveller", href: "/12-seater-tempo-traveller-in-delhi" },
  { label: "Delhi to Agra Cab", href: "/delhi-to-agra-cab-service" },
  { label: "Delhi to Shimla Cab", href: "/delhi-to-shimla-cab" },
  { label: "Delhi to Manali Cab", href: "/delhi-to-manali-cab" },
  { label: "All Popular Routes", href: "/popular-routes" },
]

function FareTable({ slug }: { slug: string }) {
  const doc = routeDoc(slug)!
  return (
    <div className="overflow-x-auto rounded-xl border border-gray-200 my-4">
      {/* Phones: one card per car, so no column is cut off. */}
      <ul className="sm:hidden divide-y divide-gray-200">
        {doc.fareTable.map((row) => (
          <li key={row.carType} className="p-4">
            <p className="font-bold text-gray-900">{row.carType} <span className="font-normal text-gray-500">· {row.capacity} seats</span></p>
            <dl className="mt-2 grid grid-cols-2 gap-x-3 gap-y-2 text-sm">
              <div><dt className="text-xs text-gray-500">One way</dt><dd className="font-semibold text-primary">{row.oneWay}</dd></div>
              <div><dt className="text-xs text-gray-500">Round trip</dt><dd className="font-semibold text-primary">{row.roundTrip}</dd></div>
              <div className="col-span-2"><dt className="text-xs text-gray-500">Extra KM</dt><dd className="text-gray-600">{row.extraKm}</dd></div>
            </dl>
          </li>
        ))}
      </ul>
      <table className="hidden sm:table w-full text-sm">
        <caption className="sr-only">Delhi to {doc.destination} cab fare by car type</caption>
        <thead className="bg-primary text-white">
          <tr>
            {["Car Type", "Seats", "One Way Fare", "Round Trip Fare", "Extra KM"].map((h) => (
              <th key={h} scope="col" className="px-4 py-3 text-left font-semibold whitespace-nowrap">{h}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {doc.fareTable.map((row, i) => (
            <tr key={i} className={i % 2 === 0 ? "bg-white" : "bg-gray-50"}>
              <th scope="row" className="px-4 py-3 text-left font-medium text-gray-900">{row.carType}</th>
              <td className="px-4 py-3 text-gray-600 whitespace-nowrap">{row.capacity}</td>
              <td className="px-4 py-3 font-semibold text-primary whitespace-nowrap">{row.oneWay}</td>
              <td className="px-4 py-3 font-semibold text-primary whitespace-nowrap">{row.roundTrip}</td>
              <td className="px-4 py-3 text-gray-600 whitespace-nowrap">{row.extraKm}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <p className="text-xs text-gray-500 px-4 py-3 bg-gray-50 border-t border-gray-200">
        Indicative fares, last updated {doc.updated ?? LAST_UPDATED}. Tolls, state entry tax, parking and night charges are extra; the exact fare is confirmed at booking.
      </p>
    </div>
  )
}

const hasPrice = (v: string) => /\d/.test(v)

const MAP_DEST: Record<string, string> = { Chandigarh: "Chandigarh", Nainital: "Nainital,+Uttarakhand", Dehradun: "Dehradun,+Uttarakhand", Shimla: "Shimla,+Himachal+Pradesh", Manali: "Manali,+Himachal+Pradesh", Kasol: "Kasol,+Himachal+Pradesh", Haridwar: "Haridwar,+Uttarakhand", Rishikesh: "Rishikesh,+Uttarakhand", Mussoorie: "Mussoorie,+Uttarakhand", "Jim Corbett": "Ramnagar,+Uttarakhand", Auli: "Auli,+Uttarakhand", Kausani: "Kausani,+Uttarakhand", Ranikhet: "Ranikhet,+Uttarakhand", Lansdowne: "Lansdowne,+Uttarakhand", Kullu: "Kullu,+Himachal+Pradesh", Dharamshala: "Dharamshala,+Himachal+Pradesh", McLeodganj: "McLeod+Ganj,+Himachal+Pradesh", Dalhousie: "Dalhousie,+Himachal+Pradesh", Palampur: "Palampur,+Himachal+Pradesh", Chamba: "Chamba,+Himachal+Pradesh", Jammu: "Jammu,+Jammu+and+Kashmir", Katra: "Katra,+Jammu+and+Kashmir", Mathura: "Mathura,+Uttar+Pradesh", Vrindavan: "Vrindavan,+Uttar+Pradesh", Ayodhya: "Ayodhya,+Uttar+Pradesh", Varanasi: "Varanasi,+Uttar+Pradesh", Prayagraj: "Prayagraj,+Uttar+Pradesh", Lucknow: "Lucknow,+Uttar+Pradesh", Ajmer: "Ajmer,+Rajasthan", Pushkar: "Pushkar,+Rajasthan", Udaipur: "Udaipur,+Rajasthan", Jodhpur: "Jodhpur,+Rajasthan", Jaisalmer: "Jaisalmer,+Rajasthan", Amritsar: "Amritsar,+Punjab", Jalandhar: "Jalandhar,+Punjab", Ludhiana: "Ludhiana,+Punjab", Srinagar: "Srinagar,+Jammu+and+Kashmir" }

export async function RouteRichPage({ slug }: { slug: string }) {
  const zones = await getFareZones()
  const doc = routeDoc(slug)!
  const dest = doc.destination
  const path = routeHref(slug)
  const pageUrl = `${siteConfig.url}${path}`
  const fare = startingFare(doc)
  const faqs = routeFaqs(doc)
  // every other destination under the same state hub (doc pages and older route pages)
  const hubInfo = hubForRoute(slug)
  const related = hubInfo ? hubDestinations(hubInfo.hubSlug).filter((d) => d.slug !== canonicalRouteSlug(slug)) : []
  const hub = STATE_HUBS[doc.state]
  const cityPage = DESTINATION_CITY_PAGES[dest]
  const sedan = doc.fareTable.find((r) => /sedan/i.test(r.carType))
  const suv = doc.fareTable.find((r) => /innova/i.test(r.carType)) ?? doc.fareTable.find((r) => /suv/i.test(r.carType))
  const stops = doc.roads[0]?.split(/\s*→\s*/) ?? ["Delhi", dest]

  // Contextual links: other doc destinations (any state), the state hub, group travel.
  const linker: Linker = {
    used: new Set(),
    self: path,
    phrases: [
      ...Object.entries(routeDocContent)
        .filter(([, d]) => d.destination !== dest)
        .map(([s, d]) => ({ re: new RegExp(`\\b${escapeRe(d.destination)}\\b`), href: routeHref(s) })),
      ...(hub ? [{ re: new RegExp(`\\b${escapeRe(doc.state)}\\b`), href: hub.href }] : []),
      { re: /\btempo travell?ers?\b/i, href: "/tempo-traveller-on-rent-in-delhi" },
      ...(cityPage ? [{ re: new RegExp(`\\blocal (sightseeing|travel|cab)\\b`, "i"), href: cityPage.href }] : []),
    ],
  }

  const h1 = doc.h1 ?? `Delhi to ${dest} Cab Service`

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
        name: `${siteConfig.fullName} – Delhi to ${dest} Cab`,
        serviceType: "Outstation taxi service",
        url: pageUrl,
        provider: { "@id": `${siteConfig.url}/#organization` },
        telephone: siteConfig.phone.booking1,
        areaServed: [
          { "@type": "City", name: "Delhi" },
          { "@type": "Place", name: doc.region === dest ? dest : `${dest}, ${doc.region ?? doc.state}`, address: { "@type": "PostalAddress", addressLocality: dest, addressRegion: doc.region ?? doc.state, addressCountry: "IN" } },
        ],
        hoursAvailable: {
          "@type": "OpeningHoursSpecification",
          dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
          opens: "00:00",
          closes: "23:59",
        },
        hasOfferCatalog: {
          "@type": "OfferCatalog",
          name: `Delhi to ${dest} taxi fares`,
          itemListElement: doc.fareTable.flatMap((row) =>
            [
              ["One way", row.oneWay],
              ["Round trip", row.roundTrip],
            ].filter(([, range]) => /\d/.test(range)).map(([trip, range]) => {
              const [min, max] = range.split(/\s*[–-]\s*/).map((p) => p.replace(/[^\d]/g, ""))
              return {
                "@type": "Offer",
                name: `${row.carType} – ${trip} Delhi to ${dest}`,
                priceCurrency: "INR",
                priceSpecification: { "@type": "PriceSpecification", priceCurrency: "INR", minPrice: min, ...(max ? { maxPrice: max } : {}) },
              }
            }),
          ),
        },
      },
      {
        "@type": "TouristTrip",
        "@id": `${pageUrl}#trip`,
        name: `Delhi to ${dest} by road`,
        description: `${doc.distance} road trip from Delhi to ${dest}, about ${doc.travelTime}.`,
        provider: { "@id": `${siteConfig.url}/#organization` },
        itinerary: {
          "@type": "ItemList",
          itemListElement: stops.map((name, i) => ({ "@type": "ListItem", position: i + 1, item: { "@type": "Place", name } })),
        },
      },
      {
        "@type": "WebPage",
        "@id": `${pageUrl}#webpage`,
        url: pageUrl,
        name: h1,
        dateModified: doc.updated ?? LAST_UPDATED,
        inLanguage: "en-IN",
        about: { "@id": `${pageUrl}#service` },
        speakable: { "@type": "SpeakableSpecification", cssSelector: ["h1", ".quick-answer"] },
      },
    ],
  }

  const facts = [
    { icon: MapPin, k: "Distance", v: doc.distance },
    { icon: Clock, k: "Travel time", v: doc.travelTime },
    { icon: IndianRupee, k: "One-way fare", v: fare ? `From ${fare}` : "On request" },
    { icon: Navigation, k: "Destination", v: doc.region === dest ? `${dest} (Union Territory)` : `${dest}, ${doc.region ?? doc.state}` },
  ]

  return (
    <div className="bg-white min-h-screen">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <CabSearchWidget />

      {/* Hero */}
      <div className="bg-gray-50 py-12 md:py-16 border-b border-gray-200">
        <Container>
          <Breadcrumb
            items={[
              { label: "Popular Routes", href: "/popular-routes" },
              ...(hub ? [{ label: hub.label, href: hub.href }] : []),
              { label: `Delhi to ${dest} Cab` },
            ]}
          />
          <div className={doc.heroImage ? "grid grid-cols-1 lg:grid-cols-5 gap-8 items-center" : undefined}>
          <div className={doc.heroImage ? "lg:col-span-3 min-w-0" : undefined}>
          <h1 className={`${doc.heroImage ? "text-2xl md:text-3xl" : "text-2xl md:text-3xl lg:text-4xl"} font-semibold text-gray-900 mt-4 leading-tight text-balance`}>{h1}</h1>
          <p className="text-lg font-semibold text-primary mt-2">
            {doc.tagline}{fare ? ` – from ${fare}` : ""}
          </p>
          <dl className="grid grid-cols-2 md:grid-cols-4 gap-3 mt-6 max-w-4xl">
            {facts.map(({ icon: Icon, k, v }) => (
              <div key={k} className="flex gap-3 p-4 rounded-xl border border-gray-200 bg-white">
                <Icon className="w-5 h-5 text-primary shrink-0 mt-0.5" aria-hidden />
                <div>
                  <dt className="text-xs font-semibold uppercase tracking-wide text-gray-500">{k}</dt>
                  <dd className="text-sm font-semibold text-gray-900 mt-0.5">{v}</dd>
                </div>
              </div>
            ))}
          </dl>
          <div className="flex flex-wrap gap-3 mt-6">
            <a href={`tel:${siteConfig.phone.booking1}`} className="inline-flex items-center gap-2 bg-primary hover:bg-primary-dark text-white font-bold px-6 py-3 rounded-xl transition-all">
              <Phone className="w-4 h-4" aria-hidden /> Call {siteConfig.phone.booking1}
            </a>
            <a href={`tel:${siteConfig.phone.booking2}`} className="inline-flex items-center gap-2 border border-gray-300 text-gray-700 font-bold px-6 py-3 rounded-xl hover:border-primary hover:text-primary transition-all">
              {siteConfig.phone.booking2}
            </a>
          </div>
          </div>
          {doc.heroImage && (
            <div className="lg:col-span-2 relative h-[260px] md:h-[340px] rounded-2xl overflow-hidden shadow-lg border border-white/20">
              <Image src={doc.heroImage.src} alt={doc.heroImage.alt} fill unoptimized priority sizes="(max-width: 1024px) 100vw, 40vw" className="object-cover" style={{ objectPosition: doc.heroImage.position ?? "center" }} />
            </div>
          )}
          </div>
        </Container>
      </div>

      {(dest === "Shimla" || dest === "Manali" || dest === "Kasol" || dest === "Haridwar" || dest === "Rishikesh" || dest === "Mussoorie" || dest === "Jim Corbett" || dest === "Auli" || dest === "Kausani" || dest === "Ranikhet" || dest === "Lansdowne" || dest === "Kullu" || dest === "Dharamshala" || dest === "McLeodganj" || dest === "Dalhousie" || dest === "Palampur" || dest === "Chamba" || dest === "Jammu" || dest === "Katra" || dest === "Srinagar" || dest === "Mathura" || dest === "Vrindavan" || dest === "Ayodhya" || dest === "Varanasi" || dest === "Prayagraj" || dest === "Lucknow" || dest === "Ajmer" || dest === "Pushkar" || dest === "Udaipur" || dest === "Jodhpur" || dest === "Jaisalmer" || dest === "Amritsar" || dest === "Jalandhar" || dest === "Ludhiana") && <RouteVehicleCards doc={doc} />}

      <Container className="py-16">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          <div className="lg:col-span-2 space-y-10 min-w-0">

            {/* Quick answer (AEO): a direct, quotable summary */}
            <section className="quick-answer p-6 rounded-2xl border border-primary-100 bg-primary-50">
              <h2 className="text-lg font-semibold text-gray-900 mb-3">Delhi to {dest} cab at a glance</h2>
              <p className="text-gray-700 leading-relaxed">
                Delhi to {dest} is about {doc.distance} by road and takes around {doc.travelTime} by cab
                {doc.roads[0] ? `, usually via ${stops.slice(1, -1).join(", ")}` : ""}. A one-way Go India Cab taxi starts at {fare}
                {sedan && hasPrice(sedan.oneWay) ? `; a ${sedan.carType} costs ${sedan.oneWay}` : ""}{suv && hasPrice(suv.oneWay) ? ` and an ${suv.carType} ${suv.oneWay}` : ""}.
                {hasPrice(doc.fareTable[0]?.roundTrip ?? "") ? `Round trips start at ${lowFare(doc.fareTable[0].roundTrip)}.` : "Round trip fares are quoted on request."} Tolls, state entry tax and parking are charged extra.
                Book 24×7 on {siteConfig.phone.booking1}.
              </p>
            </section>

            {MAP_DEST[dest] && (
              <section className="scroll-mt-20">
                <h2 className="text-xl sm:text-2xl font-semibold text-dark mb-5">Delhi to {dest} Route Map</h2>
                <div className="h-[320px] sm:h-[420px] rounded-2xl overflow-hidden border border-border">
                  <iframe
                    title={`Driving route from Delhi to ${dest} on Google Maps`}
                    src={`https://maps.google.com/maps?saddr=New+Delhi,+Delhi&daddr=${MAP_DEST[dest]}&dirflg=d&output=embed`}
                    className="w-full h-full"
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                  />
                </div>
                <a
                  href={`https://www.google.com/maps/dir/?api=1&origin=New+Delhi,+Delhi&destination=${MAP_DEST[dest]}&travelmode=driving`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 mt-3 text-sm font-bold text-primary hover:underline"
                >
                  <MapPin className="w-4 h-4" aria-hidden /> Open route in Google Maps
                </a>
              </section>
            )}

            <section>
              <RichText content={doc.intro} linker={linker} keyBase="intro" numbered={dest === "Chandigarh" || dest === "Nainital" || dest === "Dehradun" || dest === "Shimla" || dest === "Manali" || dest === "Kasol" || dest === "Haridwar" || dest === "Rishikesh" || dest === "Mussoorie" || dest === "Jim Corbett" || dest === "Auli" || dest === "Kausani" || dest === "Ranikhet" || dest === "Lansdowne" || dest === "Kullu" || dest === "Dharamshala" || dest === "McLeodganj" || dest === "Dalhousie" || dest === "Palampur" || dest === "Chamba" || dest === "Jammu" || dest === "Katra" || dest === "Srinagar" || dest === "Mathura" || dest === "Vrindavan" || dest === "Ayodhya" || dest === "Varanasi" || dest === "Prayagraj" || dest === "Lucknow" || dest === "Ajmer" || dest === "Pushkar" || dest === "Udaipur" || dest === "Jodhpur" || dest === "Jaisalmer" || dest === "Amritsar" || dest === "Jalandhar" || dest === "Ludhiana"} />
            </section>

            {/* Doc sections, with the fare table under its heading */}
            {doc.sections.map((section, si) => {
              const Heading = section.level === 2 ? "h2" : "h3"
              return (
                <Fragment key={si}>
                <section className={section.level === 3 ? "-mt-4" : undefined}>
                  <Heading className={section.level === 2 ? "text-xl md:text-2xl font-semibold text-gray-900 mb-4" : "text-lg font-semibold text-gray-900 mb-3"}>
                    {section.title}
                  </Heading>
                  <div className="flow-root">
                    {section.photo && (
                      <figure className="mb-4 sm:float-right sm:ml-6 sm:mb-2 sm:w-60">
                        <div className={`relative overflow-hidden rounded-2xl ${section.photo.portrait ? "aspect-[4/5]" : "aspect-[4/3]"}`}>
                          <Image src={section.photo.src} alt={section.photo.alt} title={section.photo.caption} fill unoptimized sizes="(max-width: 640px) 100vw, 240px" className="object-cover" style={{ objectPosition: section.photo.portrait ? "50% 40%" : "50% 50%" }} />
                        </div>
                        <figcaption className="mt-2 text-xs text-gray-500">{section.photo.caption}</figcaption>
                      </figure>
                    )}
                    {section.content && <RichText content={section.content} linker={linker} keyBase={`s${si}`} numbered={dest === "Chandigarh" || dest === "Nainital" || dest === "Dehradun" || dest === "Shimla" || dest === "Manali" || dest === "Kasol" || dest === "Haridwar" || dest === "Rishikesh" || dest === "Mussoorie" || dest === "Jim Corbett" || dest === "Auli" || dest === "Kausani" || dest === "Ranikhet" || dest === "Lansdowne" || dest === "Kullu" || dest === "Dharamshala" || dest === "McLeodganj" || dest === "Dalhousie" || dest === "Palampur" || dest === "Chamba" || dest === "Jammu" || dest === "Katra" || dest === "Srinagar" || dest === "Mathura" || dest === "Vrindavan" || dest === "Ayodhya" || dest === "Varanasi" || dest === "Prayagraj" || dest === "Lucknow" || dest === "Ajmer" || dest === "Pushkar" || dest === "Udaipur" || dest === "Jodhpur" || dest === "Jaisalmer" || dest === "Amritsar" || dest === "Jalandhar" || dest === "Ludhiana"} />}
                  </div>
                  {section.fareTable && <FareTable slug={slug} />}
                </section>
                {dest === "Nainital" && section.fareTable && <CityFares city="Delhi" from="New Delhi, Delhi" dests={NAINITAL_DESTS} heading="Delhi to Nainital and Kumaon Cab Rate List" vehicleHeading="Cabs Available for Delhi to Nainital Trips" />}
                </Fragment>
              )
            })}

            {/* Internal links: same-state routes */}
            {related.length > 0 && (
              <section>
                <h2 className="text-xl md:text-2xl font-semibold text-gray-900 mb-4">More Cabs from Delhi to {doc.state}</h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {related.map((r) => (
                    <Link key={r.href} href={r.href} className="p-4 rounded-xl border border-gray-200 bg-white hover:border-primary transition-all group">
                      <span className="block text-sm font-bold text-gray-900 group-hover:text-primary">Delhi to {r.name} Cab</span>
                      <span className="block text-xs text-gray-500 mt-1">{[r.distance, r.duration, r.fare && `from ${zonedFareText(r.fare, r.name, zones)}`].filter(Boolean).join(" · ")}</span>
                    </Link>
                  ))}
                </div>
                {hub && (
                  <p className="text-gray-600 mt-4">
                    Planning a longer trip? See all destinations on our <Link href={hub.href} className={linkClass}>{hub.label}</Link> page.
                  </p>
                )}
              </section>
            )}

            {doc.state === "Uttar Pradesh" && <UpCityLinks self={cityPage?.href} />}

            {doc.state === "Uttarakhand" && <UttarakhandRouteLinks self={dest} />}

            <CharDhamRouteLinks routeSlug={canonicalRouteSlug(slug)} />
            <GoldenTriangleRouteLinks routeSlug={canonicalRouteSlug(slug)} />

            {/* FAQs: FAQSection emits the FAQPage schema */}
            {faqs.length > 0 && (
              <div className="pt-4 border-t border-gray-200">
                <FAQSection faqs={faqs} title={`FAQs – Delhi to ${dest} Cab Service`} />
              </div>
            )}

            {/* Final CTA */}
            <section className="p-6 md:p-8 rounded-2xl bg-primary text-white text-center">
              <h2 className="text-lg md:text-xl font-semibold mb-3">Book Your Delhi to {dest} Cab</h2>
              <p className="text-primary-100 mb-6 leading-relaxed">
                One-way and round-trip taxis{fare ? ` from ${fare}` : ""}, doorstep pickup anywhere in Delhi NCR, available 24×7.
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

            <p className="text-xs text-gray-400">Last updated: {doc.updated ?? LAST_UPDATED}</p>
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
              <nav aria-label={`${doc.state} routes`} className="bg-primary-50 p-5 rounded-2xl border border-primary-100">
                <p className="text-sm font-bold text-primary mb-3 flex items-center gap-2"><RouteIcon className="w-4 h-4" aria-hidden /> {doc.state} from Delhi</p>
                <ul className="space-y-2">
                  {hub && (
                    <li><Link href={hub.href} className="text-sm font-semibold text-gray-800 hover:text-primary hover:underline underline-offset-2">{hub.label}</Link></li>
                  )}
                  {cityPage && (
                    <li><Link href={cityPage.href} className="text-sm text-gray-700 hover:text-primary hover:underline underline-offset-2">{cityPage.label}</Link></li>
                  )}
                  {related.slice(0, 6).map((r) => (
                    <li key={r.href}><Link href={r.href} className="text-sm text-gray-700 hover:text-primary hover:underline underline-offset-2">Delhi to {r.name} Cab</Link></li>
                  ))}
                  {doc.state === "Uttar Pradesh" && UP_CITY_PAGES.filter((u) => u.href !== cityPage?.href).map((u) => (
                    <li key={u.href}><Link href={u.href} className="text-sm text-gray-700 hover:text-primary hover:underline underline-offset-2">{u.label}</Link></li>
                  ))}
                </ul>
              </nav>
              <nav aria-label="Related services" className="bg-gray-50 p-5 rounded-2xl border border-gray-200">
                <p className="text-sm font-bold text-gray-900 mb-3">Related Services</p>
                <ul className="space-y-2">
                  {SERVICE_LINKS.map((s) => (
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

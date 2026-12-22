import type { Metadata } from "next"
import Image from "next/image"
import Link from "next/link"
import { notFound } from "next/navigation"
import { Phone, MessageCircle, ArrowRight, CalendarCheck, Map, Car, Plane, Route, Globe2, Landmark, Calculator } from "lucide-react"
import { siteConfig } from "@/src/config/site"
import { Container } from "@/src/components/common/Container"
import { Breadcrumb } from "@/src/components/common/Breadcrumb"
import { FAQSection } from "@/src/components/faq/FAQSection"
import { CabSearchWidget } from "@/src/components/home/CabSearchWidget"
import { BlockView, inline } from "@/src/components/agra/AgraClusterPage"
import { GoldenTriangleEnquiry } from "@/src/components/goldenTriangle/GoldenTriangleEnquiry"
import { GOLDEN_TRIANGLE, GOLDEN_TRIANGLE_SLUGS, GT_GROUPS, GT_LINKS, gtHref } from "@/src/data/goldenTriangle"
import { PILLAR, RATE, WA } from "@/src/data/goldenTriangle/shared"
import type { GTGroup, GTPage as Page } from "@/src/data/goldenTriangle/types"

const GROUP_ICON: Record<GTGroup, typeof Map> = { pillar: Landmark, route: Route, itinerary: Map, airport: Plane, vehicle: Car, international: Globe2 }

const BOOK_NOTE: ((label: string) => string)[] = [
  (l) => `To book the ${l}, tell us where you start and finish, your dates, how many people travel and the car you like. Our quote then splits the price into distance fare, driver allowance, tolls, parking and taxes, so every line is visible before you agree. Our cancellation rules are in the`,
  (l) => `Planning ${l}? Share your route, travel dates, group size and preferred car. Before you confirm anything, you get a quote showing the km rate, the likely distance and each extra charge on its own line. You can read the cancellation policy in our`,
  (l) => `For ${l} bookings, send the pickup point, the drop, the dates, the number of travellers and the car you want. We reply with a written fare split into the per-km charge, estimated distance, driver allowance, tolls and parking, and you decide after reading it. For refunds and changes, see the`,
  (l) => `Ready to arrange ${l}? Give us your pickup and drop, the days you travel, how many of you there are and your choice of car. The quote we send names every charge separately, from the per-km fare to tolls, parking and tax. The cancellation terms sit in our`,
  (l) => `Want a price for ${l}? Message us the start and end points, your travel days, the party size and the vehicle you prefer, and an itemised quote comes back before any payment is asked for. Details on changes and cancellations are in the`,
]

export function goldenTriangleMetadata(slug: string): Metadata {
  const p = GOLDEN_TRIANGLE[slug]
  if (!p) return {}
  const url = `${siteConfig.url}${gtHref(slug)}`
  return {
    title: p.metaTitle,
    description: p.metaDescription,
    keywords: [p.keyword, ...p.secondary],
    alternates: { canonical: url },
    robots: { index: true, follow: true },
    openGraph: {
      title: p.metaTitle,
      description: p.metaDescription,
      url,
      siteName: siteConfig.fullName,
      type: "website",
      locale: "en_IN",
      images: [p.image, ...(p.photos ?? [])].map((i) => ({ url: `${siteConfig.url}${i.src}`, alt: i.alt })),
    },
    twitter: { card: "summary_large_image", title: p.metaTitle, description: p.metaDescription },
  }
}

const perKm = (name: string, price: number) => ({
  "@type": "Offer",
  name,
  priceCurrency: "INR",
  priceSpecification: { "@type": "UnitPriceSpecification", price, priceCurrency: "INR", unitText: "km" },
})

function jsonLd(p: Page) {
  const site = siteConfig.url
  const url = `${site}${gtHref(p.slug)}`
  const org = {
    "@type": "Organization",
    "@id": `${site}#organization`,
    name: siteConfig.fullName,
    url: site,
    logo: `${site}${siteConfig.logo}`,
    telephone: siteConfig.phone.booking1,
    email: siteConfig.email,
    address: {
      "@type": "PostalAddress",
      streetAddress: "WZ-69, First Floor, Todapur Periphery Rd, Todapur",
      addressLocality: "New Delhi",
      postalCode: "110012",
      addressCountry: "IN",
    },
    contactPoint: [
      { "@type": "ContactPoint", telephone: siteConfig.phone.booking1, contactType: "reservations", areaServed: "IN", availableLanguage: ["en", "hi"] },
      { "@type": "ContactPoint", telephone: siteConfig.phone.booking2, contactType: "reservations", areaServed: "IN", availableLanguage: ["en", "hi"] },
    ],
    sameAs: Object.values(siteConfig.social),
  }
  const website = { "@type": "WebSite", "@id": `${site}#website`, url: site, name: siteConfig.fullName, publisher: { "@id": `${site}#organization` } }
  const webpage = {
    "@type": "WebPage",
    "@id": `${url}#webpage`,
    url,
    name: p.metaTitle,
    description: p.metaDescription,
    inLanguage: "en-IN",
    isPartOf: { "@id": `${site}#website` },
    primaryImageOfPage: `${site}${p.image.src}`,
    about: { "@id": `${url}#service` },
  }
  const graph: object[] = [
    org,
    website,
    webpage,
    {
      "@type": "Service",
      "@id": `${url}#service`,
      name: p.h1,
      serviceType: p.keyword,
      description: p.metaDescription,
      url,
      image: `${site}${p.image.src}`,
      provider: { "@id": `${site}#organization` },
      areaServed: [
        { "@type": "City", name: "Delhi" },
        { "@type": "City", name: "Agra" },
        { "@type": "City", name: "Jaipur" },
      ],
      offers: [perKm("Sedan (Dzire / Etios)", RATE.sedan), perKm("Ertiga / Carens", RATE.ertiga), perKm("Innova Crysta", RATE.crysta)],
    },
  ]
  if (p.itinerary?.length) {
    graph.push({
      "@type": "TouristTrip",
      "@id": `${url}#trip`,
      name: p.h1,
      touristType: "Sightseeing",
      provider: { "@id": `${site}#organization` },
      itinerary: {
        "@type": "ItemList",
        itemListElement: p.itinerary.map((name, i) => ({ "@type": "ListItem", position: i + 1, item: { "@type": "Place", name } })),
      },
    })
  }
  return { "@context": "https://schema.org", "@graph": graph }
}

/** Link hub on the pillar page: every cluster page plus the existing route pages, grouped. */
function ClusterHub() {
  return (
    <section id="golden-triangle-pages" className="mb-12 scroll-mt-24">
      <h2 className="text-2xl font-extrabold text-gray-900 mb-4">Golden Triangle Pages: Routes, Itineraries, Airports and Cars</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
        {GT_GROUPS.map((g) => {
          const Icon = GROUP_ICON[g.group]
          return (
            <div key={g.group} className="rounded-2xl border border-gray-200 p-5">
              <h3 className="flex items-center gap-2 text-lg font-bold text-gray-900 mb-3">
                <Icon className="w-5 h-5 text-primary" aria-hidden="true" /> {g.title}
              </h3>
              <ul className="space-y-2 text-sm">
                {g.slugs.map((s) => (
                  <li key={s}>
                    <Link href={GT_LINKS[s].href} className="flex items-start gap-2 text-gray-700 hover:text-primary">
                      <ArrowRight className="w-4 h-4 text-primary mt-0.5 shrink-0" aria-hidden="true" /> {GT_LINKS[s].label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          )
        })}
      </div>
    </section>
  )
}

export function GoldenTrianglePage({ slug }: { slug: string }) {
  const p = GOLDEN_TRIANGLE[slug]
  if (!p) notFound()
  const isPillar = p.group === "pillar"
  const related = p.related.map((s) => GT_LINKS[s]).filter(Boolean)
  const crumbs = isPillar
    ? [{ label: "Home", href: "/" }, { label: p.label }]
    : [{ label: "Home", href: "/" }, { label: PILLAR.label, href: PILLAR.href }, { label: p.label }]
  const quoteHref = `${WA}?text=${encodeURIComponent(`Hi, please send a fare quote for: ${p.label}`)}`

  return (
    <div className="bg-white min-h-screen">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd(p)) }} />

      {/* Search box first, same as the other service pages */}
      <CabSearchWidget />

      <section className="bg-white border-b border-gray-200 py-10 md:py-14">
        <Container>
          <Breadcrumb items={crumbs} />
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center mt-6">
            <div className="lg:col-span-7 space-y-4">
              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-gray-900 leading-tight">{p.h1}</h1>
              {p.intro.map((t, i) => <p key={i} className="text-gray-600 text-base sm:text-lg leading-relaxed">{inline(t, `intro${i}`)}</p>)}
              <div className="flex flex-wrap gap-3 pt-1">
                <a href="#book" className="inline-flex items-center gap-2 bg-primary hover:bg-primary-dark text-white font-bold px-5 py-3 rounded-xl transition">
                  <CalendarCheck className="w-4 h-4" aria-hidden="true" /> Book Your Taxi
                </a>
                <a href={quoteHref} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 bg-white border border-primary text-primary hover:bg-primary hover:text-white font-bold px-5 py-3 rounded-xl transition">
                  <Calculator className="w-4 h-4" aria-hidden="true" /> Get a Fare Quote
                </a>
                <a href={WA} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 bg-whatsapp hover:opacity-90 text-white font-bold px-5 py-3 rounded-xl transition">
                  <MessageCircle className="w-4 h-4" aria-hidden="true" /> WhatsApp Booking
                </a>
                <a href={`tel:${siteConfig.phone.booking1}`} className="inline-flex items-center gap-2 bg-white border border-primary text-primary hover:bg-primary hover:text-white font-bold px-5 py-3 rounded-xl transition">
                  <Phone className="w-4 h-4" aria-hidden="true" /> Call Now
                </a>
              </div>
            </div>
            {/* Banner images are 3:2 with text in them: show the whole image, never crop */}
            <div className="lg:col-span-5 relative w-full aspect-[3/2] rounded-2xl overflow-hidden border border-gray-200 bg-white">
              <Image src={p.image.src} alt={p.image.alt} fill sizes="(max-width: 1024px) 100vw, 40vw" className={p.image.photo ? "object-cover" : "object-contain"} style={p.image.position ? { objectPosition: p.image.position } : undefined} priority />
            </div>
          </div>
          <dl className="grid grid-cols-2 md:grid-cols-4 gap-3 mt-8">
            {p.facts.map(([k, v]) => (
              <div key={k} className="rounded-xl border border-primary-100 bg-primary-50 px-4 py-3">
                <dt className="text-xs font-semibold text-gray-500 uppercase tracking-wide">{k}</dt>
                <dd className="text-sm sm:text-base font-bold text-gray-900 mt-0.5">{v}</dd>
              </div>
            ))}
          </dl>
        </Container>
      </section>

      <Container className="py-12 md:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10 lg:gap-12">
          <article className="lg:col-span-2 text-gray-700 leading-relaxed">
            {p.sections.map((s, si) => (
              <section key={s.h2} id={s.id} className={`mb-12 flow-root scroll-mt-24${si === 0 ? " quick-answer" : ""}`}>
                <h2 className="text-2xl font-extrabold text-gray-900 mb-4">{s.h2}</h2>
                {(() => {
                  const ph = p.photos?.filter((f) => f.section === s.h2) ?? []
                  if (ph.length > 1) {
                    return (
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
                        {ph.map((f) => (
                          <figure key={f.src}>
                            <div className="relative aspect-[4/3] overflow-hidden rounded-2xl border border-gray-200">
                              <Image src={f.src} alt={f.alt} title={f.caption} fill sizes="(max-width: 640px) 100vw, 320px" className="object-cover" style={{ objectPosition: f.height > f.width ? "50% 55%" : "50% 50%" }} />
                            </div>
                            <figcaption className="text-xs font-semibold text-gray-500 text-center mt-2">{f.caption}</figcaption>
                          </figure>
                        ))}
                      </div>
                    )
                  }
                  return ph.map((f) => (
                    <figure key={f.src} className="mb-4 sm:float-right sm:ml-6 sm:w-64">
                      {f.height > f.width * 1.3 ? (
                        <div className="relative aspect-[4/5] overflow-hidden rounded-2xl border border-gray-200">
                          <Image src={f.src} alt={f.alt} title={f.caption} fill sizes="(max-width: 640px) 100vw, 256px" className="object-cover" style={{ objectPosition: "50% 55%" }} />
                        </div>
                      ) : (
                        <Image src={f.src} alt={f.alt} title={f.caption} width={f.width} height={f.height} sizes="(max-width: 640px) 100vw, 256px" className="w-full h-auto rounded-2xl border border-gray-200" />
                      )}
                      <figcaption className="text-xs font-semibold text-gray-500 text-center mt-2">{f.caption}</figcaption>
                    </figure>
                  ))
                })()}
                {s.blocks.map((b, bi) => <BlockView key={bi} b={b.t === "ul" ? { ...b, t: "ol" } : b} k={`s${si}b${bi}`} />)}
              </section>
            ))}

            {isPillar && <ClusterHub />}

            <section className="mb-12">
              <h2 className="text-2xl font-extrabold text-gray-900 mb-4">Summary</h2>
              <p>{inline(p.conclusion, "concl")}</p>
              <p className="mt-3">{inline("For local rides, airport transfers and other trips from the capital, see our [cab service in Delhi](/cab-service-in-delhi).", "delhi-hub")}</p>
            </section>

            <section className="rounded-2xl border border-primary-100 bg-primary-50 p-6 sm:p-8">
              <h2 className="text-2xl font-extrabold text-gray-900 text-center">Book Your Golden Triangle Taxi</h2>
              <p className="text-gray-600 mt-2 max-w-xl mx-auto text-center">
                {BOOK_NOTE[Math.max(0, GOLDEN_TRIANGLE_SLUGS.indexOf(slug)) % BOOK_NOTE.length](p.label)}{" "}
                <Link href="/terms-conditions" className="text-primary font-semibold hover:underline">Terms &amp; Conditions</Link>.
              </p>
              <div className="flex flex-col sm:flex-row gap-3 justify-center mt-5">
                <a href={`tel:${siteConfig.phone.booking1}`} className="inline-flex items-center justify-center gap-2 bg-primary hover:bg-primary-dark text-white font-bold px-6 py-3 rounded-xl transition">
                  <Phone className="w-4 h-4" aria-hidden="true" /> {siteConfig.phone.booking1}
                </a>
                <a href={quoteHref} target="_blank" rel="noopener noreferrer" className="inline-flex items-center justify-center gap-2 bg-white border border-primary text-primary hover:bg-primary hover:text-white font-bold px-6 py-3 rounded-xl transition">
                  <MessageCircle className="w-4 h-4" aria-hidden="true" /> Get a Fare Quote
                </a>
              </div>
              <p className="text-xs text-gray-500 text-center mt-4">
                {siteConfig.fullName} · {siteConfig.url.replace(/^https?:\/\//, "")} · {siteConfig.email} · WZ-69, First Floor, Todapur Periphery Rd, Todapur, New Delhi 110012
              </p>
            </section>
          </article>

          <aside className="space-y-6 lg:sticky lg:top-24 self-start">
            <div id="book" className="rounded-2xl border border-primary-100 bg-primary-50 p-6 scroll-mt-24">
              <p className="text-lg font-bold text-gray-900">Book your Golden Triangle taxi</p>
              <p className="text-sm text-gray-600 mt-1 mb-4">Tell us the trip; we reply with a written quote.</p>
              <GoldenTriangleEnquiry {...p.form} />
            </div>

            <nav aria-label="Related Golden Triangle pages" className="rounded-2xl border border-gray-200 p-6">
              <p className="text-lg font-bold text-gray-900 mb-3">{isPillar ? "Start with a route" : "More for your trip"}</p>
              <ul className="space-y-2 text-sm">
                {!isPillar && (
                  <li>
                    <Link href={PILLAR.href} className="flex items-start gap-2 font-semibold text-primary hover:underline">
                      <Landmark className="w-4 h-4 mt-0.5 shrink-0" aria-hidden="true" /> Golden Triangle Taxi Service
                    </Link>
                  </li>
                )}
                {related.map((r) => {
                  const Icon = GROUP_ICON[r.group]
                  return (
                    <li key={r.slug}>
                      <Link href={r.href} className="flex items-start gap-2 text-gray-700 hover:text-primary">
                        <Icon className="w-4 h-4 text-primary mt-0.5 shrink-0" aria-hidden="true" /> {r.label}
                      </Link>
                    </li>
                  )
                })}
              </ul>
            </nav>
          </aside>
        </div>
      </Container>

      <FAQSection faqs={p.faqs} title={`${p.label}: FAQs`} />
    </div>
  )
}

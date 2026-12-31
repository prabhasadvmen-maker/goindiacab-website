import type { Metadata } from "next"
import Image from "next/image"
import Link from "next/link"
import { notFound } from "next/navigation"
import { Phone, MessageCircle, ArrowRight, CalendarCheck, Map, Car, MountainSnow, BookOpen } from "lucide-react"
import { siteConfig } from "@/src/config/site"
import { Container } from "@/src/components/common/Container"
import { Breadcrumb } from "@/src/components/common/Breadcrumb"
import { FAQSection } from "@/src/components/faq/FAQSection"
import { CabSearchWidget } from "@/src/components/home/CabSearchWidget"
import { BlockView, inline } from "@/src/components/agra/AgraClusterPage"
import { CharDhamEnquiry } from "@/src/components/charDham/CharDhamEnquiry"
import { CHAR_DHAM, CHAR_DHAM_GROUPS, charDhamHref } from "@/src/data/charDham"
import { PILLAR, RATE, WA } from "@/src/data/charDham/shared"
import type { CharDhamGroup, CharDhamPage as Page } from "@/src/data/charDham/types"
import { charDhamPageCodes, fillPricesDeep, getFareZones, zonePercent, zonedRate } from "@/src/lib/fareZones"

/** One hero photo of the four temples for every Char Dham page. */
const HERO = { src: "/char-dham/char-dham-yamunotri-gangotri-kedarnath-badrinath.webp", alt: "Char Dham temples of Uttarakhand: Yamunotri, Gangotri, Kedarnath and Badrinath" }

const GROUP_ICON: Record<CharDhamGroup, typeof Map> = { pillar: MountainSnow, route: Map, dham: MountainSnow, vehicle: Car, info: BookOpen }

/**
 * A Char Dham page with its prices filled in. The four Dhams are fare zones (default +70% on the per-km
 * rate, set by the SuperAdmin), so every rate and estimate on these pages is read live from the zones.
 */
async function pricedPage(slug: string): Promise<{ page: Page; pct: number } | null> {
  const raw = CHAR_DHAM[slug]
  if (!raw) return null
  const zones = await getFareZones()
  const codes = charDhamPageCodes(slug)
  return { page: { ...fillPricesDeep(raw, { zones, codes }), image: HERO }, pct: zonePercent(zones, codes) }
}

export async function charDhamMetadata(slug: string): Promise<Metadata> {
  const priced = await pricedPage(slug)
  if (!priced) return {}
  const p = priced.page
  const url = `${siteConfig.url}${charDhamHref(slug)}`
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
      images: [{ url: `${siteConfig.url}${p.image.src}`, alt: p.image.alt }],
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

function jsonLd(p: Page, pct: number) {
  const site = siteConfig.url
  const url = `${site}${charDhamHref(p.slug)}`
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
  const pillarService = `${site}${PILLAR.href}#service`
  const webpage = {
    "@type": "WebPage",
    "@id": `${url}#webpage`,
    url,
    name: p.metaTitle,
    description: p.metaDescription,
    inLanguage: "en-IN",
    isPartOf: { "@id": `${site}#website` },
    primaryImageOfPage: `${site}${p.image.src}`,
    about: { "@id": p.group === "info" ? pillarService : `${url}#service` },
  }
  const graph: object[] = [org, website, webpage]
  if (p.group !== "info") {
    graph.push({
      "@type": "Service",
      "@id": `${url}#service`,
      name: p.h1,
      serviceType: p.keyword,
      description: p.metaDescription,
      url,
      image: `${site}${p.image.src}`,
      provider: { "@id": `${site}#organization` },
      areaServed: [{ "@type": "State", name: "Uttarakhand" }, { "@type": "City", name: "Delhi" }],
      offers: [
        perKm("Sedan (Dzire / Etios)", zonedRate(RATE.sedan, pct)),
        perKm("Ertiga / Carens", zonedRate(RATE.ertiga, pct)),
        perKm("Innova Crysta", zonedRate(RATE.crysta, pct)),
        perKm("Tempo Traveller 12 seater", zonedRate(RATE.tempo12, pct)),
      ],
    })
  }
  if (p.itinerary?.length) {
    graph.push({
      "@type": "TouristTrip",
      "@id": `${url}#trip`,
      name: p.h1,
      touristType: "Pilgrims",
      provider: { "@id": `${site}#organization` },
      itinerary: {
        "@type": "ItemList",
        itemListElement: p.itinerary.map((name, i) => ({ "@type": "ListItem", position: i + 1, item: { "@type": "Place", name } })),
      },
    })
  }
  return { "@context": "https://schema.org", "@graph": graph }
}

/** Link hub on the pillar page: every cluster page, grouped. */
function ClusterHub() {
  return (
    <section id="char-dham-pages" className="mb-12 scroll-mt-24">
      <h2 className="text-xl font-semibold text-gray-900 mb-4">Plan Your Yatra: Routes, Dhams, Vehicles and Guides</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
        {CHAR_DHAM_GROUPS.map((g) => {
          const Icon = GROUP_ICON[g.group]
          return (
            <div key={g.group} className="rounded-2xl border border-gray-200 p-5">
              <h3 className="flex items-center gap-2 text-[17px] font-semibold text-gray-900 mb-3">
                <Icon className="w-5 h-5 text-primary" aria-hidden="true" /> {g.title}
              </h3>
              <ul className="space-y-2 text-sm">
                {g.slugs.map((s) => (
                  <li key={s}>
                    <Link href={charDhamHref(s)} className="flex items-start gap-2 text-gray-700 hover:text-primary">
                      <ArrowRight className="w-4 h-4 text-primary mt-0.5 shrink-0" aria-hidden="true" /> {CHAR_DHAM[s].label}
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

export async function CharDhamPage({ slug }: { slug: string }) {
  const priced = await pricedPage(slug)
  if (!priced) notFound()
  const { page: p, pct } = priced
  const isPillar = p.group === "pillar"
  const related = p.related.map((s) => CHAR_DHAM[s]).filter(Boolean)
  const crumbs = isPillar
    ? [{ label: "Home", href: "/" }, { label: p.label }]
    : [{ label: "Home", href: "/" }, { label: PILLAR.label, href: PILLAR.href }, { label: p.label }]

  return (
    <div className="bg-white min-h-screen">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd(p, pct)) }} />

      {/* Search box first, same as the other service pages */}
      <CabSearchWidget />

      <section className="bg-white border-b border-gray-200 py-10 md:py-14">
        <Container>
          <Breadcrumb items={crumbs} />
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center mt-6">
            <div className="lg:col-span-7 space-y-4">
              <h1 className="text-2xl sm:text-3xl lg:text-4xl font-semibold text-gray-900 leading-tight">{p.h1}</h1>
              {p.intro.map((t, i) => <p key={i} className="text-gray-600 text-base sm:text-base leading-relaxed">{inline(t, `intro${i}`)}</p>)}
              <div className="flex flex-wrap gap-3 pt-1">
                <a href="#book" className="inline-flex items-center gap-2 bg-primary hover:bg-primary-dark text-white font-bold px-5 py-3 rounded-xl transition">
                  <CalendarCheck className="w-4 h-4" aria-hidden="true" /> Book Now
                </a>
                <a href={WA} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 bg-whatsapp hover:opacity-90 text-white font-bold px-5 py-3 rounded-xl transition">
                  <MessageCircle className="w-4 h-4" aria-hidden="true" /> WhatsApp Booking
                </a>
                <a href={`tel:${siteConfig.phone.booking1}`} className="inline-flex items-center gap-2 bg-white border border-primary text-primary hover:bg-primary hover:text-white font-bold px-5 py-3 rounded-xl transition">
                  <Phone className="w-4 h-4" aria-hidden="true" /> Call Now
                </a>
              </div>
            </div>
            {/* Show the whole 16:9 photo so none of the four temples is cropped */}
            <div className="lg:col-span-5 relative w-full aspect-video rounded-2xl overflow-hidden border border-gray-200 bg-white">
              <Image src={p.image.src} alt={p.image.alt} fill sizes="(max-width: 1024px) 100vw, 40vw" className="object-contain" priority />
            </div>
          </div>
          <dl className="grid grid-cols-2 md:grid-cols-4 gap-3 mt-8">
            {p.facts.map(([k, v]) => (
              <div key={k} className="rounded-xl border border-primary-100 bg-primary-50 px-4 py-3">
                <dt className="text-xs font-semibold text-gray-500 uppercase tracking-wide">{k}</dt>
                <dd className="text-sm sm:text-base font-semibold text-gray-900 mt-0.5">{v}</dd>
              </div>
            ))}
          </dl>
        </Container>
      </section>

      <Container className="py-12 md:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10 lg:gap-12">
          <article className="lg:col-span-2 text-gray-700 leading-relaxed">
            {p.sections.map((s, si) => (
              <section key={s.h2} id={s.id} className={`mb-12 scroll-mt-24${si === 0 ? " quick-answer" : ""}`}>
                <h2 className="text-xl font-semibold text-gray-900 mb-4">{s.h2}</h2>
                {s.blocks.map((b, bi) => <BlockView key={bi} b={b} k={`s${si}b${bi}`} />)}
              </section>
            ))}

            {isPillar && <ClusterHub />}

            <section className="mb-12">
              <h2 className="text-xl font-semibold text-gray-900 mb-4">Summary</h2>
              <p>{inline(p.conclusion, "concl")}</p>
              <p className="mt-3">{inline("For local rides, airport transfers and other trips from the capital, see our [cab service in Delhi](/cab-service-in-delhi).", "delhi-hub")}</p>
            </section>

            <section className="rounded-2xl border border-primary-100 bg-primary-50 p-6 sm:p-8">
              <h2 className="text-xl font-semibold text-gray-900 text-center">Book Your Char Dham Taxi</h2>
              <p className="text-gray-600 mt-2 max-w-xl mx-auto text-center">
                Send your pickup point, dates, number of passengers and the Dhams you want to cover. The written quote lists
                the per-km fare, estimated km, driver allowance, tolls, parking and state tax separately before you confirm.
                Cancellation terms are in our <Link href="/terms-conditions" className="text-primary font-semibold hover:underline">Terms &amp; Conditions</Link>.
              </p>
              <div className="flex flex-col sm:flex-row gap-3 justify-center mt-5">
                <a href={`tel:${siteConfig.phone.booking1}`} className="inline-flex items-center justify-center gap-2 bg-primary hover:bg-primary-dark text-white font-bold px-6 py-3 rounded-xl transition">
                  <Phone className="w-4 h-4" aria-hidden="true" /> {siteConfig.phone.booking1}
                </a>
                <a href={WA} target="_blank" rel="noopener noreferrer" className="inline-flex items-center justify-center gap-2 bg-white border border-primary text-primary hover:bg-primary hover:text-white font-bold px-6 py-3 rounded-xl transition">
                  <MessageCircle className="w-4 h-4" aria-hidden="true" /> WhatsApp for a quote
                </a>
              </div>
              <p className="text-xs text-gray-500 text-center mt-4">
                {siteConfig.fullName} · {siteConfig.url.replace(/^https?:\/\//, "")} · {siteConfig.email} · WZ-69, First Floor, Todapur Periphery Rd, Todapur, New Delhi 110012
              </p>
            </section>
          </article>

          <aside className="space-y-6 lg:sticky lg:top-24 self-start">
            <div id="book" className="rounded-2xl border border-primary-100 bg-primary-50 p-6 scroll-mt-24">
              <p className="text-base font-semibold text-gray-900">Char Dham taxi enquiry</p>
              <p className="text-sm text-gray-600 mt-1 mb-4">Tell us the trip; we reply with a written quote.</p>
              <CharDhamEnquiry pickup={p.pickup} trip={p.trip} />
            </div>

            <nav aria-label="Related Char Dham pages" className="rounded-2xl border border-gray-200 p-6">
              <p className="text-base font-semibold text-gray-900 mb-3">{isPillar ? "Popular starting points" : "More for your yatra"}</p>
              <ul className="space-y-2 text-sm">
                {!isPillar && (
                  <li>
                    <Link href={PILLAR.href} className="flex items-start gap-2 font-semibold text-primary hover:underline">
                      <MountainSnow className="w-4 h-4 mt-0.5 shrink-0" aria-hidden="true" /> {PILLAR.label}
                    </Link>
                  </li>
                )}
                {related.map((r) => {
                  const Icon = GROUP_ICON[r.group]
                  return (
                    <li key={r.slug}>
                      <Link href={charDhamHref(r.slug)} className="flex items-start gap-2 text-gray-700 hover:text-primary">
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

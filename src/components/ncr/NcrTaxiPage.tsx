import type { Metadata } from "next"
import Image from "next/image"
import Link from "next/link"
import { notFound } from "next/navigation"
import { Phone, MapPin, ArrowRight, Route } from "lucide-react"
import { siteConfig } from "@/src/config/site"
import { Container } from "@/src/components/common/Container"
import { Breadcrumb } from "@/src/components/common/Breadcrumb"
import { UpCityLinks } from "@/src/components/route/UpCityLinks"
import { FAQSection } from "@/src/components/faq/FAQSection"
import { CabSearchWidget } from "@/src/components/home/CabSearchWidget"
import { BlockView, inline } from "@/src/components/agra/AgraClusterPage"
import { NCR_LINKS, NCR_PAGES } from "@/src/data/ncrTaxi"
import type { NcrTaxiPage as Page } from "@/src/data/ncrTaxi/types"

export function ncrMetadata(slug: string): Metadata {
  const p = NCR_PAGES[slug]
  if (!p) return {}
  const url = `${siteConfig.url}/${slug}`
  return {
    title: p.metaTitle,
    description: p.metaDescription,
    keywords: [p.keyword, `cab service in ${p.city.toLowerCase()}`, `${p.city.toLowerCase()} taxi`, "go india cab"],
    alternates: { canonical: url },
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
    other: { "geo.region": p.stateCode, "geo.placename": `${p.city}, ${p.state}` },
  }
}

function jsonLd(p: Page) {
  const url = `${siteConfig.url}/${p.slug}`
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": `${siteConfig.url}#organization`,
        name: siteConfig.fullName,
        url: siteConfig.url,
        logo: `${siteConfig.url}${siteConfig.logo}`,
        telephone: siteConfig.phone.booking1,
        email: siteConfig.email,
        sameAs: Object.values(siteConfig.social),
      },
      {
        "@type": "TaxiService",
        "@id": `${url}#service`,
        name: p.h1,
        serviceType: p.keyword,
        description: p.metaDescription,
        url,
        provider: { "@id": `${siteConfig.url}#organization` },
        areaServed: [
          { "@type": "City", name: p.city, containedInPlace: { "@type": "State", name: p.state } },
          ...p.areas.slice(1).map((name) => ({ "@type": "Place", name })),
        ],
      },
    ],
  }
}

export function NcrTaxiPage({ slug }: { slug: string }) {
  const p = NCR_PAGES[slug]
  if (!p) notFound()
  const siblings = NCR_LINKS.filter((l) => l.href !== `/${slug}`)

  return (
    <div className="bg-white min-h-screen">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd(p)) }} />
      <CabSearchWidget />

      <section className="bg-white border-b border-gray-200 py-10 md:py-14">
        <Container>
          <Breadcrumb items={[{ label: "Home", href: "/" }, { label: "Taxi Services", href: "/taxi" }, { label: p.label }]} />
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center mt-6">
            <div className="lg:col-span-7 space-y-4">
              <h1 className="text-2xl sm:text-3xl lg:text-4xl font-semibold text-gray-900 leading-tight">{p.h1}</h1>
              {p.intro.map((t, i) => <p key={i} className="text-gray-600 text-base sm:text-base leading-relaxed">{inline(t, `intro${i}`)}</p>)}
              <div className="flex flex-wrap gap-3 pt-1">
                <a href={`tel:${siteConfig.phone.booking1}`} className="inline-flex items-center gap-2 bg-primary hover:bg-primary-dark text-white font-bold px-6 py-3 rounded-xl transition">
                  <Phone className="w-4 h-4" aria-hidden="true" /> Call {siteConfig.phone.booking1}
                </a>
                <a href="#search" className="inline-flex items-center gap-2 bg-white border border-primary text-primary hover:bg-primary hover:text-white font-bold px-6 py-3 rounded-xl transition">
                  Check Fare &amp; Book
                </a>
              </div>
            </div>
            <div className="lg:col-span-5 relative h-[220px] sm:h-[300px] rounded-2xl overflow-hidden border border-gray-200">
              <Image src={p.image.src} alt={p.image.alt} fill sizes="(max-width: 1024px) 100vw, 40vw" className="object-cover" priority />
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
              <section key={s.h2} id={s.id} className="mb-12 scroll-mt-24">
                <h2 className="text-xl font-semibold text-gray-900 mb-4">{s.h2}</h2>
                {s.blocks.map((b, bi) => <BlockView key={bi} b={b} k={`s${si}b${bi}`} />)}
              </section>
            ))}

            <section className="mb-12">
              <h2 className="text-xl font-semibold text-gray-900 mb-4">Book your {p.city} taxi with confidence</h2>
              <p>{inline(p.conclusion, "concl")}</p>
            </section>

            <section className="rounded-2xl border border-primary-100 bg-primary-50 p-6 sm:p-8 text-center">
              <h2 className="text-xl font-semibold text-gray-900">Need a cab in {p.city} now?</h2>
              <p className="text-gray-600 mt-2 max-w-xl mx-auto">
                Tell us your pickup point, time and number of passengers. You get a written fare with tolls and parking listed before you confirm.
              </p>
              <div className="flex flex-col sm:flex-row gap-3 justify-center mt-5">
                <a href={`tel:${siteConfig.phone.booking1}`} className="inline-flex items-center justify-center gap-2 bg-primary hover:bg-primary-dark text-white font-bold px-6 py-3 rounded-xl transition">
                  <Phone className="w-4 h-4" aria-hidden="true" /> {siteConfig.phone.booking1}
                </a>
                <a href="https://wa.me/919792000555" target="_blank" rel="noopener noreferrer" className="inline-flex items-center justify-center gap-2 bg-white border border-primary text-primary hover:bg-primary hover:text-white font-bold px-6 py-3 rounded-xl transition">
                  WhatsApp for a quote
                </a>
              </div>
            </section>
          </article>

          <aside className="space-y-6 lg:sticky lg:top-24 self-start">
            <div className="rounded-2xl border border-primary-100 bg-primary-50 p-6">
              <p className="text-base font-semibold text-gray-900">Book a taxi in {p.city}</p>
              <p className="text-sm text-gray-600 mt-1">24x7 booking support</p>
              <div className="mt-4 space-y-2">
                {[siteConfig.phone.booking1, siteConfig.phone.booking2].map((ph) => (
                  <a key={ph} href={`tel:${ph}`} className="flex items-center justify-center gap-2 w-full bg-primary hover:bg-primary-dark text-white font-bold py-3 rounded-xl transition">
                    <Phone className="w-4 h-4" aria-hidden="true" /> {ph}
                  </a>
                ))}
              </div>
              <Link href="/cab-service-in-delhi" className="mt-4 flex items-center justify-between text-sm font-semibold text-primary hover:underline">
                Why travellers choose Go India Cab <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
            </div>

            <nav aria-label={`Popular trips from ${p.city}`} className="rounded-2xl border border-gray-200 p-6">
              <p className="text-base font-semibold text-gray-900 mb-3">Popular trips from {p.city}</p>
              <ul className="space-y-2 text-sm">
                {p.trips.map((t) => (
                  <li key={t.href}>
                    <Link href={t.href} className="flex items-start gap-2 text-gray-700 hover:text-primary">
                      <Route className="w-4 h-4 text-primary mt-0.5 shrink-0" aria-hidden="true" /> {t.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>

            <nav aria-label="Taxi service in nearby NCR cities" className="rounded-2xl border border-gray-200 p-6">
              <p className="text-base font-semibold text-gray-900 mb-3">Taxi in nearby NCR cities</p>
              <ul className="space-y-2 text-sm">
                {siblings.map((l) => (
                  <li key={l.href}>
                    <Link href={l.href} className="flex items-start gap-2 text-gray-700 hover:text-primary">
                      <MapPin className="w-4 h-4 text-primary mt-0.5 shrink-0" aria-hidden="true" /> {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          </aside>
        </div>
      </Container>

      {p.state === "Uttar Pradesh" && <Container className="pb-12"><UpCityLinks /></Container>}

      <FAQSection faqs={p.faqs} title={`${p.label} – FAQs`} />
    </div>
  )
}

import type { Metadata } from "next"
import Image from "next/image"
import Link from "next/link"
import { notFound } from "next/navigation"
import { Phone, MessageCircle, ArrowRight, Car, Bus, FileText } from "lucide-react"
import { siteConfig } from "@/src/config/site"
import { Container } from "@/src/components/common/Container"
import { Breadcrumb } from "@/src/components/common/Breadcrumb"
import { FAQSection } from "@/src/components/faq/FAQSection"
import { CabSearchWidget } from "@/src/components/home/CabSearchWidget"
import { BlockView, inline } from "@/src/components/agra/AgraClusterPage"
import { GuestPhotoFigure } from "@/src/components/common/GuestPhotoFigure"
import { TempoNetwork } from "@/src/components/delhi/TempoNetwork"
import { DELHI_CLUSTER, TEMPO_SLUGS, CAR_SLUGS, delhiClusterHref } from "@/src/data/delhiCluster"
import { TEMPO_MAIN, CAR_MAIN, WA } from "@/src/data/delhiCluster/rates"
import type { DelhiClusterPage as Page } from "@/src/data/delhiCluster/types"

const mainOf = (p: Page) => p.main ?? (p.group === "tempo" ? TEMPO_MAIN : CAR_MAIN)

export function delhiClusterMetadata(slug: string): Metadata {
  const p = DELHI_CLUSTER[slug]
  if (!p) return {}
  const url = `${siteConfig.url}${delhiClusterHref(slug)}`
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

function jsonLd(p: Page) {
  const url = `${siteConfig.url}${delhiClusterHref(p.slug)}`
  const org = {
    "@type": "Organization",
    "@id": `${siteConfig.url}#organization`,
    name: siteConfig.fullName,
    url: siteConfig.url,
    logo: `${siteConfig.url}${siteConfig.logo}`,
    telephone: siteConfig.phone.booking1,
    email: siteConfig.email,
    address: {
      "@type": "PostalAddress",
      streetAddress: "WZ-69, First Floor, Todapur Periphery Rd, Todapur",
      addressLocality: "New Delhi",
      postalCode: "110012",
      addressCountry: "IN",
    },
    sameAs: Object.values(siteConfig.social),
  }
  const service = {
    "@type": "Service",
    "@id": `${url}#service`,
    name: p.h1,
    serviceType: p.keyword,
    description: p.metaDescription,
    url,
    image: `${siteConfig.url}${p.image.src}`,
    provider: { "@id": `${siteConfig.url}#organization` },
    areaServed: [{ "@type": "City", name: "Delhi" }, { "@type": "AdministrativeArea", name: "Delhi NCR" }],
  }
  return { "@context": "https://schema.org", "@graph": [org, service] }
}

export function DelhiClusterPage({ slug }: { slug: string }) {
  const p = DELHI_CLUSTER[slug]
  if (!p) notFound()
  const main = mainOf(p)
  const picked = p.related.map((s) => DELHI_CLUSTER[s]).filter(Boolean)
  // hand-picked pages first, then the rest of the cluster, so every page links every sister page
  const related = [...picked, ...Object.values(DELHI_CLUSTER).filter((x) => x.slug !== p.slug && !picked.includes(x))]

  return (
    <div className="bg-white min-h-screen">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd(p)) }} />

      {/* Search box first, same as the other service pages */}
      <CabSearchWidget />

      <section className="bg-white border-b border-gray-200 py-10 md:py-14">
        <Container>
          <Breadcrumb items={[{ label: main.label, href: main.href }, { label: p.label }]} />
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center mt-6">
            <div className="lg:col-span-7 space-y-4">
              <h1 className="text-2xl sm:text-3xl lg:text-4xl font-semibold text-gray-900 leading-tight">{p.h1}</h1>
              {p.intro.map((t, i) => <p key={i} className="text-gray-600 text-base sm:text-base leading-relaxed">{inline(t, `intro${i}`)}</p>)}
              <div className="flex flex-wrap gap-3 pt-1">
                <a href={`tel:${siteConfig.phone.booking1}`} className="inline-flex items-center gap-2 bg-primary hover:bg-primary-dark text-white font-bold px-5 py-3 rounded-xl transition">
                  <Phone className="w-4 h-4" aria-hidden="true" /> Call Now
                </a>
                <a href={WA} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 bg-whatsapp hover:opacity-90 text-white font-bold px-5 py-3 rounded-xl transition">
                  <MessageCircle className="w-4 h-4" aria-hidden="true" /> WhatsApp Booking
                </a>
                <a href="#search" className="inline-flex items-center gap-2 bg-white border border-primary text-primary hover:bg-primary hover:text-white font-bold px-5 py-3 rounded-xl transition">
                  <FileText className="w-4 h-4" aria-hidden="true" /> Get a Quote
                </a>
              </div>
            </div>
            <figure className="lg:col-span-5">
            <div
              className={`relative rounded-2xl overflow-hidden border border-gray-200 ${p.image.width ? "" : "h-[220px] sm:h-[300px]"}`}
              style={p.image.width ? { aspectRatio: `${p.image.width} / ${p.image.height}` } : undefined}
            >
              <Image src={p.image.src} alt={p.image.alt} fill sizes="(max-width: 1024px) 100vw, 40vw" className="object-cover" priority />
            </div>
            {p.image.caption && <figcaption className="text-sm text-gray-500 text-center mt-2">{p.image.caption}</figcaption>}
            </figure>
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
              <section key={s.h2} id={s.id} className="mb-12 scroll-mt-24 flow-root">
                <h2 className="text-xl font-semibold text-gray-900 mb-4">{s.h2}</h2>
                {s.photo && <GuestPhotoFigure photo={s.photo} />}
                {s.blocks.map((b, bi) => <BlockView key={bi} b={b} k={`s${si}b${bi}`} />)}
              </section>
            ))}

            <section className="mb-12">
              <h2 className="text-xl font-semibold text-gray-900 mb-4">Summary</h2>
              <p>{inline(p.conclusion, "concl")}</p>
              <p className="mt-3">{inline("For local rides, airport transfers and other trips from the capital, see our [cab service in Delhi](/cab-service-in-delhi).", "delhi-hub")}</p>
            </section>

            <section className="rounded-2xl border border-primary-100 bg-primary-50 p-6 sm:p-8 text-center">
              <h2 className="text-xl font-semibold text-gray-900">Get a written quote</h2>
              <p className="text-gray-600 mt-2 max-w-xl mx-auto">
                Send your pickup point, date, number of passengers and luggage. The quote lists the fare, driver allowance,
                tolls, parking and taxes separately before you confirm.
              </p>
              <div className="flex flex-col sm:flex-row gap-3 justify-center mt-5">
                <a href={`tel:${siteConfig.phone.booking1}`} className="inline-flex items-center justify-center gap-2 bg-primary hover:bg-primary-dark text-white font-bold px-6 py-3 rounded-xl transition">
                  <Phone className="w-4 h-4" aria-hidden="true" /> {siteConfig.phone.booking1}
                </a>
                <a href={WA} target="_blank" rel="noopener noreferrer" className="inline-flex items-center justify-center gap-2 bg-white border border-primary text-primary hover:bg-primary hover:text-white font-bold px-6 py-3 rounded-xl transition">
                  <MessageCircle className="w-4 h-4" aria-hidden="true" /> WhatsApp for a quote
                </a>
              </div>
            </section>
          </article>

          <aside className="space-y-6 lg:sticky lg:top-24 self-start">
            <div className="rounded-2xl border border-primary-100 bg-primary-50 p-6">
              <p className="text-base font-semibold text-gray-900">Book {/^([AEIOU]|XUV)/.test(p.label) ? "an" : "a"} {p.label.replace(/ in Delhi$/, "")}</p>
              <p className="text-sm text-gray-600 mt-1">Call or WhatsApp with your trip details.</p>
              <div className="mt-4 space-y-2">
                {[siteConfig.phone.booking1, siteConfig.phone.booking2].map((ph) => (
                  <a key={ph} href={`tel:${ph}`} className="flex items-center justify-center gap-2 w-full bg-primary hover:bg-primary-dark text-white font-bold py-3 rounded-xl transition">
                    <Phone className="w-4 h-4" aria-hidden="true" /> {ph}
                  </a>
                ))}
                <a href={WA} target="_blank" rel="noopener noreferrer" className="flex items-center justify-center gap-2 w-full bg-whatsapp hover:opacity-90 text-white font-bold py-3 rounded-xl transition">
                  <MessageCircle className="w-4 h-4" aria-hidden="true" /> WhatsApp
                </a>
              </div>
              <Link href={main.href} className="mt-4 flex items-center justify-between text-sm font-semibold text-primary hover:underline">
                {main.label} <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
            </div>

            {related.length > 0 && (
              <nav aria-label="Related pages" className="rounded-2xl border border-gray-200 p-6">
                <p className="text-base font-semibold text-gray-900 mb-3">Compare options</p>
                <ul className="space-y-2 text-sm">
                  {related.map((r) => (
                    <li key={r.slug}>
                      <Link href={delhiClusterHref(r.slug)} className="flex items-start gap-2 text-gray-700 hover:text-primary">
                        {r.group === "tempo" ? <Bus className="w-4 h-4 text-primary mt-0.5 shrink-0" aria-hidden="true" /> : <Car className="w-4 h-4 text-primary mt-0.5 shrink-0" aria-hidden="true" />} {r.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </nav>
            )}
          </aside>
        </div>
      </Container>

      {p.group === "tempo" && <TempoNetwork current={delhiClusterHref(p.slug)} wide />}

      <FAQSection faqs={p.faqs} title={`${p.label} – FAQs`} />
    </div>
  )
}

/** Link list for the main Tempo Traveller and Car Rental pages. */
export function DelhiClusterLinks({ group, title }: { group: "tempo" | "car"; title: string }) {
  const slugs = group === "tempo" ? TEMPO_SLUGS : CAR_SLUGS
  return (
    <section>
      <h2 className="text-xl md:text-2xl font-semibold text-dark mb-4">{title}</h2>
      <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        {slugs.map((s) => DELHI_CLUSTER[s]).filter(Boolean).map((c) => (
          <li key={c.slug}>
            <Link href={delhiClusterHref(c.slug)} className="block p-4 rounded-xl border border-border bg-white hover:border-primary transition-colors text-sm font-bold text-dark hover:text-primary">
              {c.label}
            </Link>
          </li>
        ))}
      </ul>
      <p className="mt-4 text-sm text-gray-600">
        For local, airport and outstation trips, see our{" "}
        <Link href="/cab-service-in-delhi" className="font-bold text-primary hover:underline">cab service in Delhi</Link>.
      </p>
    </section>
  )
}

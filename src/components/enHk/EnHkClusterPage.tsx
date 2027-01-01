import type { Metadata } from "next"
import Link from "next/link"
import Image from "next/image"
import { notFound } from "next/navigation"
import { Phone, MessageCircle, CalendarCheck, Calculator, ArrowRight, Landmark, Compass } from "lucide-react"
import { siteConfig } from "@/src/config/site"
import { Container } from "@/src/components/common/Container"
import { ScrollLink } from "@/src/components/common/ScrollLink"
import { Breadcrumb } from "@/src/components/common/Breadcrumb"
import { CabSearchWidget } from "@/src/components/home/CabSearchWidget"
import { FAQSection } from "@/src/components/faq/FAQSection"
import { JsonLd } from "@/src/components/seo/JsonLd"
import { BlockView, inline } from "@/src/components/agra/AgraClusterPage"
import { ClusterTripLinks } from "@/src/components/common/ClusterTripLinks"
import { GoldenTriangleEnquiry } from "@/src/components/goldenTriangle/GoldenTriangleEnquiry"
import { enHkClusterPages, getEnHkCluster, enHkClusterHref, HK_HUB_PATH, HK_PUBLISHED } from "@/src/data/enHkCluster"
import { zhHkClusterPages, zhHkClusterHref } from "@/src/data/zhHkCluster"

const abs = (path: string) => `${siteConfig.url}${path}`
const WA = "https://wa.me/919792000555"
const PUBLISHED = HK_PUBLISHED
const anchor = (i: number) => `part-${i + 1}`
const FACTS: [string, string][] = [
  ["Google rating", "4.9, 500+ reviews"],
  ["Booking advance", "15% to confirm"],
  ["Cabs", "Sedan, Ertiga, Innova Crysta, Tempo Traveller"],
  ["Quote", "Written, on WhatsApp"],
]

export function enHkClusterMetadata(slug: string): Metadata {
  const page = getEnHkCluster(slug)
  if (!page) return {}
  const url = abs(enHkClusterHref(slug))
  return {
    title: page.metaTitle,
    description: page.metaDescription,
    alternates: { canonical: url, languages: { "en-HK": url } },
    openGraph: {
      title: page.metaTitle,
      description: page.metaDescription,
      url,
      siteName: siteConfig.fullName,
      locale: "en_HK",
      type: "article",
      images: [page.hero].map((p) => ({ url: abs(p.src), width: p.width, height: p.height, alt: p.alt })),
    },
    robots: { index: true, follow: true, googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 } },
    other: { "content-language": "en-HK" },
  }
}

export function EnHkClusterPage({ slug }: { slug: string }) {
  const page = getEnHkCluster(slug)
  if (!page) notFound()
  const url = abs(enHkClusterHref(slug))
  const hero = page.hero
  const photos = [hero, ...page.sections.flatMap((s) => (s.photo ? [s.photo] : []))]
  const related = enHkClusterPages.filter((x) => x.slug !== page.slug)

  const webPage = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "@id": `${url}#webpage`,
    url,
    name: page.metaTitle,
    description: page.metaDescription,
    inLanguage: "en-HK",
    isPartOf: { "@type": "WebSite", name: siteConfig.fullName, url: siteConfig.url },
    about: page.guide ? { "@type": "Country", name: "India" } : { "@type": "Service", name: [page.h1, page.h1Tagline].filter(Boolean).join(" ") },
    datePublished: PUBLISHED,
    dateModified: PUBLISHED,
    image: photos.map((p) => ({ "@type": "ImageObject", contentUrl: abs(p.src), caption: p.alt, width: p.width, height: p.height })),
  }
  const service = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: [page.h1, page.h1Tagline].filter(Boolean).join(" "),
    serviceType: "Private car with driver",
    url,
    areaServed: { "@type": "Country", name: "India" },
    audience: { "@type": "Audience", audienceType: "Travellers from Hong Kong" },
    provider: { "@type": "Organization", name: siteConfig.fullName, url: siteConfig.url, telephone: siteConfig.phone.booking1, email: siteConfig.email },
  }

  const article = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: [page.h1, page.h1Tagline].filter(Boolean).join(" "),
    description: page.metaDescription,
    inLanguage: "en-HK",
    mainEntityOfPage: { "@id": `${url}#webpage` },
    image: photos.map((p) => abs(p.src)),
    datePublished: PUBLISHED,
    dateModified: PUBLISHED,
    author: { "@type": "Organization", name: siteConfig.fullName, url: siteConfig.url },
    publisher: { "@type": "Organization", name: siteConfig.fullName, url: siteConfig.url, logo: { "@type": "ImageObject", url: abs(siteConfig.logo) } },
  }

  const quoteHref = `${WA}?text=${encodeURIComponent(`Hi, please send a fare quote for: ${page.navTitle}`)}`
  // Photos keep their own shape (no crop); the matching text runs beside them.
  const figure = (m: typeof hero) => (
    <figure className={`mb-4 sm:float-right sm:ml-6 sm:mb-2 ${m.height > m.width ? "sm:w-60" : "sm:w-80"}`}>
      <Image src={m.src} alt={m.alt} title={m.caption} width={m.width} height={m.height} sizes="(max-width: 640px) 100vw, 320px" className="w-full h-auto rounded-2xl border border-gray-200" />
      <figcaption className="text-xs font-semibold text-gray-500 text-center mt-2">{m.caption}</figcaption>
    </figure>
  )

  return (
    <div className="bg-white min-h-screen" lang="en-HK">
      <JsonLd data={article} />
      <JsonLd data={webPage} />
      {!page.guide && <JsonLd data={service} />}

      <div id="top" className="scroll-mt-20"><CabSearchWidget /></div>

      <section className="bg-white border-b border-gray-200 py-10 md:py-14">
        <Container>
          <Breadcrumb
            items={[
              { label: "International Travellers", href: "/international-cab-service" },
              { label: "Cab in India from Hong Kong", href: HK_HUB_PATH },
              { label: page.navTitle },
            ]}
          />
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center mt-6">
            <div className="lg:col-span-7 space-y-4">
              <h1 className="text-[22px] sm:text-2xl lg:text-3xl font-semibold text-gray-900 leading-tight text-balance">
                {page.h1}
                {page.h1Tagline && (page.h1Stacked
                  ? <>{page.h1Plain ? " " : ": "}<span className="block text-primary mt-1">{page.h1Tagline}</span></>
                  : <> – <span className="text-primary">{page.h1Tagline}</span></>)}
              </h1>
              <p className="text-gray-600 text-base sm:text-base leading-relaxed">{inline(page.intro, "intro")}</p>
              <p className="text-sm text-gray-500">Updated January 2027 by the {siteConfig.fullName} team</p>
              <div className="flex flex-wrap gap-3 pt-1">
                <a href="#book" className="inline-flex items-center gap-2 bg-primary hover:bg-primary-dark text-white font-bold px-5 py-3 rounded-xl transition">
                  <CalendarCheck className="w-4 h-4" aria-hidden="true" /> Book Your Cab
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
            <figure className="lg:col-span-5">
              <Image src={hero.src} alt={hero.alt} title={hero.caption} width={hero.width} height={hero.height} priority sizes="(max-width: 1024px) 100vw, 640px" className="w-full h-auto rounded-2xl border border-gray-200" />
              <figcaption className="text-xs font-semibold text-gray-500 text-center mt-2">{hero.caption}</figcaption>
            </figure>
          </div>
          <dl className="grid grid-cols-2 md:grid-cols-4 gap-3 mt-8">
            {FACTS.map(([k, v]) => (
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
            <section className="mb-12 rounded-2xl border border-primary/30 bg-gray-light p-6 quick-answer">
              <p className="text-sm font-semibold uppercase tracking-wide text-primary">Quick answer</p>
              <p className="text-lg font-semibold text-gray-900 mt-2">{page.quick.q}</p>
              <p className="mt-2 text-base">{inline(page.quick.a, "quick")}</p>
            </section>

            {page.sections.map((s, i) => (
              <section key={s.heading} id={anchor(i)} className="mb-12 flow-root scroll-mt-24">
                <h2 className="text-xl font-semibold text-gray-900 mb-4">{s.heading}</h2>
                {s.photo && figure(s.photo)}
                {s.blocks.map((b, bi) => <BlockView key={bi} b={b} k={`s${i}b${bi}`} />)}
              </section>
            ))}

            <ClusterTripLinks path={`/en-hk/${page.slug}`} />

            <section className="mb-12">
              <h2 className="text-xl font-semibold text-gray-900 mb-4">More India guides for Hong Kong travellers</h2>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {[
                  { href: HK_HUB_PATH, title: "Cab in India from Hong Kong", note: "Main page: rates, routes, airport pickup and booking for visitors from Hong Kong" },
                  ...related.map((r) => ({ href: enHkClusterHref(r.slug), title: r.navTitle, note: r.navNote })),
                ].map((c) => (
                  <li key={c.href}>
                    <Link href={c.href} className="block h-full rounded-xl border border-gray-200 bg-white p-4 hover:border-primary transition">
                      <span className="block font-semibold text-primary">{c.title}</span>
                      <span className="block text-sm text-gray-600 mt-1">{c.note}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </section>

            <section className="mb-12" lang="zh-HK">
              <h2 className="text-xl font-semibold text-gray-900 mb-4">中文版：香港旅客印度 Cab 指南</h2>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {zhHkClusterPages.map((r) => (
                  <li key={r.slug}>
                    <Link href={zhHkClusterHref(r.slug)} hrefLang="zh-HK" className="block h-full rounded-xl border border-gray-200 bg-white p-4 hover:border-primary transition">
                      <span className="block font-semibold text-primary">{r.navTitle}</span>
                      <span className="block text-sm text-gray-600 mt-1">{r.navNote}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </section>

            <section className="rounded-2xl border border-primary-100 bg-primary-50 p-6 sm:p-8">
              <h2 className="text-xl font-semibold text-gray-900 text-center">{page.ctaHeading}</h2>
              <p className="text-gray-600 mt-2 max-w-xl mx-auto text-center">Send your dates and places on WhatsApp, or use the form on this page. We reply with the cab, a clear price and your pickup plan. <Link href="/terms-conditions" className="text-primary font-semibold hover:underline">Terms &amp; Conditions</Link>.</p>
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
              <p className="text-base font-semibold text-gray-900">Book your cab and driver in India</p>
              <p className="text-sm text-gray-600 mt-1 mb-4">Tell us the trip; we reply with a written quote.</p>
              <GoldenTriangleEnquiry trip="Custom plan" topic="Hong Kong travellers" />
            </div>

            <nav aria-label="More guides for Hong Kong travellers" className="rounded-2xl border border-gray-200 p-6">
              <p className="text-base font-semibold text-gray-900 mb-3">More for your trip</p>
              <ul className="space-y-2 text-sm">
                <li>
                  <Link href={HK_HUB_PATH} className="flex items-start gap-2 font-semibold text-primary hover:underline">
                    <Landmark className="w-4 h-4 mt-0.5 shrink-0" aria-hidden="true" /> Cab in India from Hong Kong
                  </Link>
                </li>
                {related.map((r) => (
                  <li key={r.slug}>
                    <Link href={enHkClusterHref(r.slug)} className="flex items-start gap-2 text-gray-700 hover:text-primary">
                      <ArrowRight className="w-4 h-4 text-primary mt-0.5 shrink-0" aria-hidden="true" /> {r.navTitle}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>

            <nav aria-label="In this guide" className="rounded-2xl border border-gray-200 p-6">
              <p className="text-base font-semibold text-gray-900 mb-3">In this guide</p>
              <ol className="space-y-2 text-sm">
                {page.sections.map((s, i) => (
                  <li key={s.heading} className="flex gap-2">
                    <Compass className="w-4 h-4 text-primary mt-0.5 shrink-0" aria-hidden="true" />
                    <ScrollLink to={anchor(i)} className="text-gray-700 hover:text-primary">{s.heading}</ScrollLink>
                  </li>
                ))}
              </ol>
            </nav>
          </aside>
        </div>
      </Container>

      <FAQSection faqs={page.faqs} title={`${page.navTitle}: frequently asked questions`} />
    </div>
  )
}

export { enHkClusterPages }

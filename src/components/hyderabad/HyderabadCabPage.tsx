import type { Metadata } from "next"
import Link from "next/link"
import Image from "next/image"
import { siteConfig } from "@/src/config/site"
import { Container } from "@/src/components/common/Container"
import { Breadcrumb } from "@/src/components/common/Breadcrumb"
import { CabSearchWidget } from "@/src/components/home/CabSearchWidget"
import { FAQSection } from "@/src/components/faq/FAQSection"
import { JsonLd } from "@/src/components/seo/JsonLd"
import { inline } from "@/src/components/agra/AgraClusterPage"
import { GuestPhotoFigure } from "@/src/components/common/GuestPhotoFigure"
import { HYDERABAD, HYDERABAD_HERO, HYDERABAD_PHOTOS, hyderabadSections, hyderabadFaqs } from "@/src/data/hyderabad/outstationHyderabad"
import type { Block } from "@/src/data/enUsCluster/types"

const URL_ = `${siteConfig.url}${HYDERABAD.path}`
const HERO = HYDERABAD_HERO
const WA = "https://wa.me/919792000555"
const PUBLISHED = "2026-12-22"

export const hyderabadMetadata: Metadata = {
  title: HYDERABAD.metaTitle,
  description: HYDERABAD.metaDescription,
  keywords: ["outstation cabs in hyderabad", "outstation car rental in hyderabad", "best cab service in hyderabad", "best cabs in hyderabad", "outstation cab services in hyderabad"],
  alternates: { canonical: URL_ },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 } },
  openGraph: { title: HYDERABAD.metaTitle, description: HYDERABAD.metaDescription, url: URL_, siteName: siteConfig.fullName, locale: "en_IN", type: "website", images: [{ url: `${siteConfig.url}${HERO.src}`, alt: HERO.alt }] },
  twitter: { card: "summary_large_image", title: HYDERABAD.metaTitle, description: HYDERABAD.metaDescription },
}

function Blocks({ blocks, id }: { blocks: Block[]; id: string }) {
  return (
    <>
      {blocks.map((b, i) => {
        if (b.t === "p") return <p key={i} className="text-gray-text text-lg leading-relaxed mt-4 first:mt-0">{inline(b.text, `${id}p${i}`)}</p>
        if (b.t === "h3") return <h3 key={i} className="text-lg font-semibold text-dark mt-7">{b.text}</h3>
        if (b.t === "ol") {
          return (
            <ol key={i} className="space-y-3 mt-5">
              {b.items.map((item, j) => (
                <li key={j} className="flex gap-3 text-dark">
                  <span className="w-7 h-7 rounded-full bg-primary text-white text-xs font-bold flex items-center justify-center shrink-0">{j + 1}</span>
                  <span className="pt-0.5 leading-relaxed text-lg">{inline(item, `${id}o${i}-${j}`)}</span>
                </li>
              ))}
            </ol>
          )
        }
        return (
          <div key={i} className="overflow-x-auto rounded-2xl border border-border mt-5">
            <table className="w-full text-sm">
              {b.caption && <caption className="text-start text-xs text-gray-500 px-4 pt-3">{b.caption}</caption>}
              <thead className="bg-primary text-white">
                <tr>{b.head.map((h) => <th key={h} scope="col" className="px-4 py-3 text-start font-semibold">{h}</th>)}</tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {b.rows.map((r, j) => (
                  <tr key={j} className="even:bg-gray-50">
                    {r.map((c, k) => <td key={k} className={`px-4 py-3 ${k === 0 ? "font-semibold text-dark" : "text-gray-text"}`}>{inline(c, `${id}t${i}-${j}-${k}`)}</td>)}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )
      })}
    </>
  )
}

export function HyderabadCabPage() {
  const anchor = (i: number) => `part-${i + 1}`
  const title = HYDERABAD.metaTitle
  const service = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: "Outstation cabs in Hyderabad",
    serviceType: "Taxi and cab booking",
    url: URL_,
    areaServed: { "@type": "City", name: "Hyderabad", containedInPlace: { "@type": "State", name: "Telangana" } },
    provider: { "@type": "Organization", name: siteConfig.fullName, url: siteConfig.url, telephone: siteConfig.phone.booking1, email: siteConfig.email },
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Outstation cab services in Hyderabad",
      itemListElement: ["Airport transfer", "Local cab", "Hourly rental", "Outstation cab"].map((n) => ({ "@type": "Offer", itemOffered: { "@type": "Service", name: `${n} in Hyderabad` } })),
    },
  }
  const webPage = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "@id": `${URL_}#webpage`,
    url: URL_,
    name: title,
    description: HYDERABAD.metaDescription,
    inLanguage: "en-IN",
    isPartOf: { "@type": "WebSite", name: siteConfig.fullName, url: siteConfig.url },
    about: { "@type": "Service", name: "Outstation cabs in Hyderabad" },
    datePublished: PUBLISHED,
    dateModified: PUBLISHED,
    primaryImageOfPage: { "@type": "ImageObject", contentUrl: `${siteConfig.url}${HERO.src}`, caption: HERO.alt },
  }
  const article = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: HYDERABAD.h1,
    description: HYDERABAD.metaDescription,
    inLanguage: "en-IN",
    mainEntityOfPage: { "@id": `${URL_}#webpage` },
    image: [HERO.src, ...Object.values(HYDERABAD_PHOTOS).map((p) => p.src)].map((s) => `${siteConfig.url}${s}`),
    datePublished: PUBLISHED,
    dateModified: PUBLISHED,
    author: { "@type": "Organization", name: siteConfig.fullName, url: siteConfig.url },
    publisher: { "@type": "Organization", name: siteConfig.fullName, url: siteConfig.url, logo: { "@type": "ImageObject", url: `${siteConfig.url}${siteConfig.logo}` } },
  }

  return (
    <div className="bg-white" lang="en-IN">
      <JsonLd data={service} />
      <JsonLd data={webPage} />
      <JsonLd data={article} />

      <div id="top" className="scroll-mt-20"><CabSearchWidget /></div>

      <div className="bg-gray-light py-10 md:py-14 border-b border-border">
        <Container>
          <Breadcrumb items={[{ label: "Popular routes", href: "/popular-routes" }, { label: "Outstation cabs in Hyderabad" }]} />
          <div className="grid lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7">
              <h1 className="text-2xl md:text-4xl font-semibold text-dark leading-tight">
                {HYDERABAD.h1} – <span className="text-primary">{HYDERABAD.h1Tagline}</span>
              </h1>
              <p className="text-gray-text text-lg mt-4 leading-relaxed">{HYDERABAD.intro}</p>
              <p className="text-sm text-gray-500 mt-3">Updated December 2026 by the {siteConfig.fullName} team</p>
            </div>
            <figure className="lg:col-span-5 w-full max-w-sm mx-auto lg:ms-auto">
              <Image src={HERO.src} alt={HERO.alt} title={HERO.caption} width={HERO.width} height={HERO.height} priority sizes="(max-width: 1024px) 100vw, 400px" className="w-full h-auto rounded-2xl border border-border" />
              <figcaption className="text-xs font-semibold text-gray-500 text-center mt-2">{HERO.caption}</figcaption>
            </figure>
          </div>
        </Container>
      </div>

      <Container className="py-14 md:py-20">
        <div className="max-w-4xl mx-auto space-y-14">
          <aside className="rounded-2xl border border-primary/30 bg-gray-light p-6">
            <p className="text-sm font-bold uppercase tracking-wide text-primary">Quick answer</p>
            <p className="text-xl font-bold text-dark mt-2">{HYDERABAD.quick.q}</p>
            <p className="text-gray-text text-lg leading-relaxed mt-2">{inline(HYDERABAD.quick.a, "quick")}</p>
          </aside>

          <nav aria-label="In this guide" className="rounded-2xl border border-border p-6">
            <h2 className="text-lg font-semibold text-dark">In this guide</h2>
            <ol className="grid sm:grid-cols-2 gap-x-6 gap-y-2 mt-4">
              {hyderabadSections.map((s, i) => (
                <li key={s.heading} className="flex gap-3">
                  <span className="w-6 h-6 rounded-full bg-primary text-white text-xs font-bold flex items-center justify-center shrink-0 mt-0.5">{i + 1}</span>
                  <a href={`#${anchor(i)}`} className="text-dark hover:text-primary hover:underline">{s.heading}</a>
                </li>
              ))}
            </ol>
          </nav>

          {hyderabadSections.map((s, i) => (
            <section key={s.heading} id={anchor(i)} className="flow-root scroll-mt-24">
              <h2 className="text-xl md:text-2xl font-semibold text-dark mb-4">{s.heading}</h2>
              {HYDERABAD_PHOTOS[i] && <GuestPhotoFigure photo={HYDERABAD_PHOTOS[i]} />}
              <Blocks blocks={s.blocks} id={`s${i}`} />
            </section>
          ))}

          <section className="rounded-2xl bg-gray-light border border-border p-6 md:p-8">
            <h2 className="text-lg md:text-xl font-semibold text-dark">Other cab services you may need</h2>
            <ol className="space-y-3 mt-5">
              {[
                { label: "Outstation taxi routes", href: "/taxi", note: "one-way and round-trip fares for city pairs" },
                { label: "Popular cab routes", href: "/popular-routes", note: "city pages and popular journeys" },
                { label: "International travelers", href: "/international-cab-service", note: "how we work with overseas guests" },
                { label: "About Go India Cab", href: "/about-us", note: "who we are and how we work" },
                { label: "Cab service in Mumbai", href: "/cab-service-in-mumbai", note: "airport, city and outstation taxi" },
                { label: "Contact us", href: "/contact-us", note: "phone, WhatsApp and email" },
              ].map((l, j) => (
                <li key={l.href} className="flex gap-3">
                  <span className="w-7 h-7 rounded-full bg-primary text-white text-xs font-bold flex items-center justify-center shrink-0">{j + 1}</span>
                  <span className="text-lg leading-relaxed">
                    <Link href={l.href} className="font-semibold text-primary hover:underline">{l.label}</Link>
                    <span className="text-gray-text"> – {l.note}</span>
                  </span>
                </li>
              ))}
            </ol>
          </section>
        </div>
      </Container>

      <FAQSection faqs={hyderabadFaqs} title="Outstation cabs in Hyderabad: frequently asked questions" />

      <section className="bg-white border-t border-gray-200 py-12 md:py-16">
        <Container>
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-xl md:text-2xl font-semibold text-gray-900">Book your Hyderabad outstation cab with a written fare</h2>
            <p className="text-gray-600 mt-3">Enter your pickup and drop in the search box, or send your plan on WhatsApp. We reply with the vehicle, the fare breakup and your driver's details.</p>
            <div className="flex flex-col sm:flex-row gap-3 justify-center mt-6">
              <a href="#top" className="rounded-xl bg-accent hover:bg-accent-dark text-white font-bold px-6 py-3 transition">Search and book</a>
              <a href={WA} className="rounded-xl border border-primary text-primary font-bold px-6 py-3 hover:bg-primary hover:text-white transition">Message us on WhatsApp</a>
              <a href={`tel:${siteConfig.phone.booking1}`} className="rounded-xl border border-primary text-primary font-bold px-6 py-3 hover:bg-primary hover:text-white transition">{siteConfig.phone.booking1}</a>
            </div>
          </div>
        </Container>
      </section>
    </div>
  )
}

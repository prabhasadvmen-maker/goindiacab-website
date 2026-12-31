import type { Metadata } from "next"
import { CUST } from "@/src/data/city/photos"
import Link from "next/link"
import Image from "next/image"
import { siteConfig } from "@/src/config/site"
import { Container } from "@/src/components/common/Container"
import { Breadcrumb } from "@/src/components/common/Breadcrumb"
import { CabSearchWidget } from "@/src/components/home/CabSearchWidget"
import { FAQSection } from "@/src/components/faq/FAQSection"
import { JsonLd } from "@/src/components/seo/JsonLd"
import { BookingForm } from "@/src/components/booking/BookingForm"
import { ScrollLink } from "@/src/components/common/ScrollLink"
import { Button } from "@/src/components/common/Button"
import { Star, ShieldCheck, Headphones, Phone, MapPin } from "lucide-react"
import { inline } from "@/src/components/agra/AgraClusterPage"
import { GuestPhotoFigure } from "@/src/components/common/GuestPhotoFigure"
import type { CityPageData } from "@/src/data/city/types"
import { gujaratLinks, withCityLinks } from "@/src/data/city/gujaratLinks"
import type { Block } from "@/src/data/enUsCluster/types"
import { AgraRateList, type AgraRates } from "@/src/components/route/AgraRateList"

const WA = "https://wa.me/919792000555"
const PUBLISHED = "2026-12-22"

const BASE_LINKS = [
  { label: "Outstation taxi routes", href: "/taxi", note: "one-way and round-trip fares for city pairs" },
  { label: "Popular cab routes", href: "/popular-routes", note: "city pages and popular journeys" },
  { label: "About Go India Cab", href: "/about-us", note: "who we are and how we work" },
  { label: "Contact us", href: "/contact-us", note: "phone, WhatsApp and email" },
]

export function cityMetadata(c: CityPageData): Metadata {
  const URL_ = `${siteConfig.url}${c.path}`
  return {
    title: c.metaTitle,
    description: c.metaDescription,
    keywords: c.keywords,
    alternates: { canonical: URL_ },
    robots: { index: true, follow: true, googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 } },
    openGraph: { title: c.metaTitle, description: c.metaDescription, url: URL_, siteName: siteConfig.fullName, locale: "en_IN", type: "website", images: [{ url: `${siteConfig.url}${c.hero.src}`, alt: c.hero.alt }] },
    twitter: { card: "summary_large_image", title: c.metaTitle, description: c.metaDescription },
  }
}

function Blocks({ blocks, id }: { blocks: Block[]; id: string }) {
  return (
    <>
      {blocks.map((b, i) => {
        if (b.t === "p") return <p key={i} className="text-gray-text text-base leading-relaxed mt-4 first:mt-0">{inline(b.text, `${id}p${i}`)}</p>
        if (b.t === "h3") return <h3 key={i} className="text-lg font-semibold text-dark mt-7">{b.text}</h3>
        if (b.t === "ol") {
          return (
            <ol key={i} className="space-y-3 mt-5">
              {b.items.map((item, j) => (
                <li key={j} className="flex gap-3 text-dark">
                  <span className="w-7 h-7 rounded-full bg-primary text-white text-xs font-bold flex items-center justify-center shrink-0">{j + 1}</span>
                  <span className="pt-0.5 leading-relaxed text-base">{inline(item, `${id}o${i}-${j}`)}</span>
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

export function CityCabPage({ c, rates }: { c: CityPageData; rates?: AgraRates | null }) {
  const URL_ = `${siteConfig.url}${c.path}`
  const HERO = c.hero
  const gujarat = gujaratLinks(c.path)
  const sections = withCityLinks(c.sections, c.path)
  const anchor = (i: number) => `part-${i + 1}`
  const title = c.metaTitle
  const service = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: c.serviceName ?? `Cab service in ${c.name}`,
    serviceType: "Taxi and cab booking",
    url: URL_,
    areaServed: { "@type": "City", name: c.name, containedInPlace: { "@type": "State", name: c.state } },
    provider: { "@type": "Organization", name: siteConfig.fullName, url: siteConfig.url, telephone: siteConfig.phone.booking1, email: siteConfig.email },
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: `Cab services in ${c.name}`,
      itemListElement: c.offers.map((n) => ({ "@type": "Offer", itemOffered: { "@type": "Service", name: `${n} in ${c.name}` } })),
    },
  }
  const webPage = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "@id": `${URL_}#webpage`,
    url: URL_,
    name: title,
    description: c.metaDescription,
    inLanguage: "en-IN",
    isPartOf: { "@type": "WebSite", name: siteConfig.fullName, url: siteConfig.url },
    about: { "@type": "Service", name: c.serviceName ?? `Cab service in ${c.name}` },
    datePublished: PUBLISHED,
    dateModified: PUBLISHED,
    primaryImageOfPage: { "@type": "ImageObject", contentUrl: `${siteConfig.url}${HERO.src}`, caption: HERO.alt },
  }
  const article = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: c.h1,
    description: c.metaDescription,
    inLanguage: "en-IN",
    mainEntityOfPage: { "@id": `${URL_}#webpage` },
    image: [HERO.src, ...Object.values(c.photos).map((p) => p.src)].map((s) => `${siteConfig.url}${s}`),
    datePublished: PUBLISHED,
    dateModified: PUBLISHED,
    author: { "@type": "Organization", name: siteConfig.fullName, url: siteConfig.url },
    publisher: { "@type": "Organization", name: siteConfig.fullName, url: siteConfig.url, logo: { "@type": "ImageObject", url: `${siteConfig.url}${siteConfig.logo}` } },
  }

  if (c.layout === "route" && c.route) {
    const r = c.route
    const NumberBadge = ({ n }: { n: number }) => (
      <span className="w-6 h-6 rounded-full bg-primary text-white text-xs font-bold flex items-center justify-center flex-shrink-0">{n}</span>
    )
    const cars = [
      { badge: "Economy / Executive", badgeColor: "bg-primary-100 text-primary", btn: "bg-primary hover:bg-primary-dark text-white", photo: "/vehicles/sedan.png", zoom: "", title: "Sedan Cab", sub: "Dzire, Etios or equivalent", specs: ["4 Passengers", "2 Luggage Bags", "Full AC"] },
      { badge: "Family / Spacious", badgeColor: "bg-accent-100 text-accent-ink", btn: "bg-accent hover:bg-accent-dark text-white", photo: r.newFleet ? "/vehicles/ertiga-2024.png" : "/vehicles/ertiga.png", zoom: r.newFleet ? "" : "scale-150", title: "SUV / Ertiga", sub: "Ertiga, Carens or equivalent", specs: ["6 Passengers", "4 Luggage Bags", "Dual AC"] },
      { badge: "Premium / Group", badgeColor: "bg-primary-100 text-primary-dark", btn: "bg-primary-dark hover:bg-primary text-white", photo: r.newFleet ? "/vehicles/innova-crysta-2024.png" : "/vehicles/innova-crysta-cab.png", zoom: "", title: "Innova Crysta", sub: "Innova Crysta", specs: ["7 Passengers", "Extra Luggage", "Luxury Seats"] },
      ...(r.newFleet ? [{ badge: "Group / Tour", badgeColor: "bg-accent-100 text-accent-ink", btn: "bg-accent hover:bg-accent-dark text-white", photo: "/vehicles/force-urbania-group-van-crop.jpg", zoom: "", cover: true, title: "Tempo Traveller", sub: "Force Urbania or equivalent", specs: ["9 to 16 Passengers", "Large Luggage Space", "Pushback Seats"] }] : []),
    ] as { badge: string; badgeColor: string; btn: string; photo: string; zoom: string; cover?: boolean; title: string; sub: string; specs: string[] }[]
    const coverPhoto = [HERO, ...Object.values(CUST)].find((p) => p.src === r.cover.src)
    const tallCover = !r.cover.contain && !!coverPhoto && coverPhoto.height >= coverPhoto.width
    return (
      <div className="bg-white min-h-screen" lang="en-IN">
        <JsonLd data={service} />
        <JsonLd data={webPage} />
        <JsonLd data={article} />
        <CabSearchWidget heading={c.heroHeading} />

        <div className="bg-white py-12 md:py-16 text-gray-900 border-b border-gray-200">
          <Container>
            <Breadcrumb items={[{ label: "Popular routes", href: "/popular-routes" }, { label: c.crumb ?? `Cab service in ${c.name}` }]} />
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center mt-6">
              <div className="lg:col-span-7 space-y-5">
                <span className="inline-flex items-center gap-2 bg-primary-50 border border-primary-100 text-primary text-xs font-black uppercase tracking-wider px-3.5 py-1.5 rounded-full">{r.badge}</span>
                <h1 className="text-2xl sm:text-4xl font-semibold text-gray-900 leading-tight">{c.h1}</h1>
                <p className="text-gray-600 text-sm sm:text-base leading-relaxed max-w-2xl">{c.intro}</p>
                <div className="flex flex-wrap gap-3 pt-1">
                  <div className="flex items-center gap-2 bg-primary-50 px-3.5 py-2 rounded-xl border border-primary-100"><Star className="w-4 h-4 text-primary fill-primary" /><span className="text-xs font-bold text-gray-800">4.9 / 5 Rated</span></div>
                  <div className="flex items-center gap-2 bg-primary-50 px-3.5 py-2 rounded-xl border border-primary-100"><ShieldCheck className="w-4 h-4 text-emerald-600" /><span className="text-xs font-bold text-gray-800">Transparent Fares</span></div>
                  <div className="flex items-center gap-2 bg-primary-50 px-3.5 py-2 rounded-xl border border-primary-100"><Headphones className="w-4 h-4 text-primary" /><span className="text-xs font-bold text-gray-800">24/7 Support</span></div>
                </div>
                <div className="flex flex-wrap gap-3 pt-1">
                  <ScrollLink to="book"><Button size="lg" variant="accent">{r.ctaLabel}</Button></ScrollLink>
                  <a href={`tel:${siteConfig.phone.booking1}`} className="inline-flex items-center gap-2 bg-white border border-primary text-primary font-bold text-sm px-5 py-3 rounded-xl hover:bg-primary hover:text-white transition"><Phone className="w-4 h-4" /> {siteConfig.phone.booking1}</a>
                </div>
              </div>
              <div className={`lg:col-span-5 relative rounded-2xl overflow-hidden shadow-2xl ${tallCover ? `${coverPhoto.height > coverPhoto.width ? "aspect-[4/5]" : "aspect-square"} w-full max-w-[440px] mx-auto` : "h-[280px] md:h-[380px]"}`}>
                <Image src={r.cover.src} alt={r.cover.alt} fill sizes="(max-width: 768px) 100vw, 42vw" className={r.cover.contain ? "object-contain p-6 bg-gray-50" : "object-cover"} style={r.cover.position && !tallCover ? { objectPosition: r.cover.position } : undefined} priority />
              </div>
            </div>
          </Container>
        </div>

        <div className="bg-gray-50 border-b border-border py-10">
          <Container>
            <h2 className="text-lg font-semibold text-dark mb-6">{c.vehiclesTitle ?? `Vehicle Options for ${c.name}`}</h2>
            <div className={`grid grid-cols-1 md:grid-cols-2 gap-5 ${cars.length > 3 ? "lg:grid-cols-4" : "md:grid-cols-3"}`}>
              {cars.map((car) => (
                <div key={car.title} className="bg-white rounded-2xl border border-border p-5 shadow-sm space-y-3 flex flex-col justify-between">
                  <div>
                    <span className={`${car.badgeColor} text-[10px] font-black px-2.5 py-1 rounded-full uppercase`}>{car.badge}</span>
                    <div className={car.cover ? "relative aspect-[17/10] w-full my-3 rounded-xl overflow-hidden" : "relative h-36 mt-3"}><Image src={car.photo} alt={`${car.title} for a trip with Go India Cab`} fill sizes="(max-width: 768px) 90vw, 30vw" className={`${car.cover ? "object-cover" : "object-contain"} ${car.zoom}`} /></div>
                    <h3 className="text-base font-semibold text-dark mt-2">{car.title}</h3>
                    <p className="text-xs text-gray-text font-medium">{car.sub}</p>
                    <ul className="mt-3 space-y-1.5 text-xs text-dark">
                      {car.specs.map((sp, si) => (<li key={sp} className="flex items-center gap-2 font-bold"><NumberBadge n={si + 1} /> {sp}</li>))}
                    </ul>
                  </div>
                  <a href={`tel:${siteConfig.phone.booking1}`} className={`w-full py-2.5 ${car.btn} font-extrabold text-xs text-center rounded-xl transition block`}>Book {car.title}</a>
                  <Link href={r.moreHref} className="block text-center text-xs font-bold text-primary hover:underline">{r.moreLabel} →</Link>
                </div>
              ))}
            </div>
          </Container>
        </div>

        <Container className="py-16 md:py-20">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            <div className="lg:col-span-2 space-y-12">
              <aside className="rounded-2xl border border-primary/30 bg-gray-light p-6">
                <p className="text-sm font-semibold uppercase tracking-wide text-primary">Quick answer</p>
                <p className="text-lg font-semibold text-dark mt-2">{c.quick.q}</p>
                <p className="text-gray-text text-base leading-relaxed mt-2">{inline(c.quick.a, "quick")}</p>
              </aside>

              {r.mapTo && <section className="scroll-mt-20">
                <h2 className="text-xl sm:text-2xl font-semibold text-dark mb-5">{r.mapTitle ?? `Delhi to ${c.name} Route Map`}</h2>
                <div className="h-[320px] sm:h-[420px] rounded-2xl overflow-hidden border border-border">
                  <iframe title={`Driving route to ${c.name} on Google Maps`} src={`https://maps.google.com/maps?saddr=${r.mapFrom}&daddr=${r.mapTo}&dirflg=d&output=embed`} className="w-full h-full" loading="lazy" referrerPolicy="no-referrer-when-downgrade" />
                </div>
                <a href={`https://www.google.com/maps/dir/?api=1&origin=${r.mapFrom}&destination=${r.mapTo}&travelmode=driving`} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 mt-3 text-sm font-bold text-primary hover:underline"><MapPin className="w-4 h-4" /> Open route in Google Maps</a>
              </section>}

              {rates && r.rates && <AgraRateList rates={rates} from={r.rates.fromLabel} to={r.rates.toLabel} />}

              <nav aria-label="In this guide" className="rounded-2xl border border-border p-6">
                <h2 className="text-lg font-semibold text-dark">In this guide</h2>
                <ol className="grid sm:grid-cols-2 gap-x-6 gap-y-2 mt-4">
                  {c.sections.map((s, i) => (
                    <li key={s.heading} className="flex gap-3">
                      <span className="w-6 h-6 rounded-full bg-primary text-white text-xs font-bold flex items-center justify-center shrink-0 mt-0.5">{i + 1}</span>
                      <ScrollLink to={anchor(i)} className="text-dark hover:text-primary hover:underline">{s.heading}</ScrollLink>
                    </li>
                  ))}
                </ol>
              </nav>

              {sections.map((s, i) => (
                <section key={s.heading} id={anchor(i)} className="flow-root scroll-mt-24">
                  <h2 className="text-xl sm:text-2xl font-semibold text-dark mb-4">{s.heading}</h2>
                  {c.photos[i] && <GuestPhotoFigure photo={c.photos[i]} />}
                  <Blocks blocks={s.blocks} id={`s${i}`} />
                </section>
              ))}

              {c.hub && (
                <section className="rounded-2xl border border-border p-6 md:p-8">
                  <h2 className="text-xl font-semibold text-dark">{c.hub.heading}</h2>
                  <p className="text-gray-text mt-2 leading-relaxed">{c.hub.intro}</p>
                  <div className="grid sm:grid-cols-2 gap-6 mt-6">
                    {c.hub.groups.map((g) => (
                      <div key={g.title}>
                        <h3 className="font-semibold text-dark">{g.title}</h3>
                        <ol className="mt-3 space-y-2">
                          {g.items.map((it, k) => (
                            <li key={it.href} className="flex gap-3 text-sm"><span className="w-6 h-6 rounded-full bg-primary text-white text-xs font-bold flex items-center justify-center shrink-0">{k + 1}</span><Link href={it.href} className="text-primary hover:underline font-semibold pt-0.5">{it.label}</Link></li>
                          ))}
                        </ol>
                      </div>
                    ))}
                  </div>
                </section>
              )}

              {gujarat && (
                <section className="rounded-2xl border border-border p-6 md:p-8">
                  <h2 className="text-xl font-semibold text-dark">Gujarat cab service near {c.name}</h2>
                  <p className="text-gray-text mt-2 leading-relaxed">The closest cities by road come first. Each page has its own fares, distances and travel advice.</p>
                  <ul className="grid sm:grid-cols-2 gap-3 mt-5">
                    {gujarat.near.map((l) => (
                      <li key={l.href} className="rounded-xl border border-border bg-gray-light px-4 py-3">
                        <Link href={l.href} className="text-primary hover:underline font-bold">{l.label}</Link>
                        <span className="block text-sm text-gray-text">{l.note}</span>
                      </li>
                    ))}
                  </ul>
                  <h3 className="font-semibold text-dark mt-7">Other cities in Gujarat</h3>
                  <ul className="mt-3 space-y-2 text-sm">
                    {gujarat.regions.map((g) => (
                      <li key={g.region} className="leading-7">
                        <span className="font-bold text-dark">{g.region}: </span>
                        {g.items.map((l, k) => (
                          <span key={l.href}>{k > 0 && ", "}<Link href={l.href} className="text-primary hover:underline font-semibold">{l.label}</Link></span>
                        ))}
                      </li>
                    ))}
                  </ul>
                </section>
              )}

              <div className="bg-primary-50 border border-primary-100 rounded-2xl p-6 space-y-3">
                <h3 className="font-semibold text-dark text-base">Related Routes &amp; Services</h3>
                <ul className="space-y-2 text-sm">
                  {[...c.related, ...BASE_LINKS].map((l) => (
                    <li key={l.href}><Link href={l.href} className="text-primary hover:underline font-semibold">{l.label} →</Link><span className="text-gray-text ml-2">{l.note}</span></li>
                  ))}
                </ul>
              </div>

              <div className="pt-8 border-t border-border">
                <FAQSection faqs={c.faqs} title={c.faqTitle ?? `Cab service in ${c.name}: frequently asked questions`} subtitle={`Common queries about ${c.crumb ?? `cab service in ${c.name}`}.`} />
              </div>
            </div>

            <div className="lg:col-span-1" id="book">
              <div className="lg:sticky lg:top-28 lg:max-h-[calc(100vh-8rem)] lg:overflow-y-auto lg:[scrollbar-width:thin] space-y-6">
                <BookingForm variant="sidebar" />
                <div className="bg-gradient-to-br from-primary to-primary rounded-2xl p-6 text-white text-center space-y-4">
                  <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center mx-auto"><Phone className="w-6 h-6" /></div>
                  <p className="font-semibold text-base">Need Instant Booking?</p>
                  <p className="text-xs text-primary-100 leading-relaxed">Call our team for a fare estimate and quick driver assignment.</p>
                  <a href={`tel:${siteConfig.phone.booking1}`} className="block w-full py-3 bg-white text-primary font-black text-sm uppercase rounded-xl hover:bg-gray-100 transition">Call {siteConfig.phone.booking1}</a>
                </div>
                <div className="bg-gray-50 p-5 rounded-2xl border border-border space-y-3">
                  <h4 className="font-semibold text-sm text-dark">Why Go India Cab?</h4>
                  <ul className="space-y-2 text-xs text-dark font-semibold">
                    {["Instant WhatsApp & Call Booking", "Multiple payment options (Cash/UPI/Cards)", "Clean & sanitized AC vehicles", "Doorstep pickup & drop-off"].map((item, i) => (
                      <li key={item} className="flex items-center gap-2"><NumberBadge n={i + 1} /><span>{item}</span></li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </Container>
      </div>
    )
  }

  return (
    <div className="bg-white" lang="en-IN">
      <JsonLd data={service} />
      <JsonLd data={webPage} />
      <JsonLd data={article} />

      <div id="top" className="scroll-mt-20"><CabSearchWidget heading={c.heroHeading} /></div>

      <div className="bg-gray-light py-10 md:py-14 border-b border-border">
        <Container>
          <Breadcrumb items={[{ label: "Popular routes", href: "/popular-routes" }, { label: `Cab service in ${c.name}` }]} />
          <div className="grid lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7">
              <h1 className="text-2xl md:text-4xl font-semibold text-dark leading-tight">
                {c.h1}
              </h1>
              <p className="text-primary text-base md:text-lg font-semibold mt-2">{c.h1Tagline}</p>
              <p className="text-gray-text text-base mt-4 leading-relaxed">{c.intro}</p>
              <p className="text-sm text-gray-500 mt-3">Updated December 2026 by the {siteConfig.fullName} team</p>
            </div>
            <figure className="lg:col-span-5 w-full max-w-sm mx-auto lg:ms-auto">
              <Image src={HERO.src} alt={HERO.alt} title={HERO.caption} width={HERO.width} height={HERO.height} priority sizes="(max-width: 1024px) 100vw, 400px" className="w-full h-auto drop-shadow-xl" />
              <figcaption className="text-xs font-semibold text-gray-500 text-center mt-2">{HERO.caption}</figcaption>
            </figure>
          </div>
        </Container>
      </div>

      <Container className="py-14 md:py-20">
        <div className="max-w-4xl mx-auto space-y-14">
          <aside className="rounded-2xl border border-primary/30 bg-gray-light p-6">
            <p className="text-sm font-semibold uppercase tracking-wide text-primary">Quick answer</p>
            <p className="text-lg font-semibold text-dark mt-2">{c.quick.q}</p>
            <p className="text-gray-text text-base leading-relaxed mt-2">{inline(c.quick.a, "quick")}</p>
          </aside>

          <nav aria-label="In this guide" className="rounded-2xl border border-border p-6">
            <h2 className="text-lg font-semibold text-dark">In this guide</h2>
            <ol className="grid sm:grid-cols-2 gap-x-6 gap-y-2 mt-4">
              {c.sections.map((s, i) => (
                <li key={s.heading} className="flex gap-3">
                  <span className="w-6 h-6 rounded-full bg-primary text-white text-xs font-bold flex items-center justify-center shrink-0 mt-0.5">{i + 1}</span>
                  <ScrollLink to={anchor(i)} className="text-dark hover:text-primary hover:underline">{s.heading}</ScrollLink>
                </li>
              ))}
            </ol>
          </nav>

          {c.sections.map((s, i) => (
            <section key={s.heading} id={anchor(i)} className="flow-root scroll-mt-24">
              <h2 className="text-xl md:text-2xl font-semibold text-dark mb-4">{s.heading}</h2>
              {c.photos[i] && <GuestPhotoFigure photo={c.photos[i]} />}
              <Blocks blocks={s.blocks} id={`s${i}`} />
            </section>
          ))}

          <section className="rounded-2xl bg-gray-light border border-border p-6 md:p-8">
            <h2 className="text-lg md:text-xl font-semibold text-dark">Other cab services you may need</h2>
            <ol className="space-y-3 mt-5">
              {[...c.related, ...BASE_LINKS].map((l, j) => (
                <li key={l.href} className="flex gap-3">
                  <span className="w-7 h-7 rounded-full bg-primary text-white text-xs font-bold flex items-center justify-center shrink-0">{j + 1}</span>
                  <span className="text-base leading-relaxed">
                    <Link href={l.href} className="font-semibold text-primary hover:underline">{l.label}</Link>
                    <span className="text-gray-text"> – {l.note}</span>
                  </span>
                </li>
              ))}
            </ol>
          </section>
        </div>
      </Container>

      <FAQSection faqs={c.faqs} title={`Cab service in ${c.name}: frequently asked questions`} />

      <section className="bg-white border-t border-gray-200 py-12 md:py-16">
        <Container>
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-xl md:text-2xl font-semibold text-gray-900">Book your {c.name} cab with a written fare</h2>
            <p className="text-gray-600 mt-3">Enter your pickup and drop in the search box, or send your plan on WhatsApp. We reply with the vehicle, the fare breakup and your driver's details.</p>
            <div className="flex flex-col sm:flex-row gap-3 justify-center mt-6">
              <ScrollLink to="top" className="rounded-xl bg-accent hover:bg-accent-dark text-white font-bold px-6 py-3 transition">Search and book</ScrollLink>
              <a href={WA} className="rounded-xl border border-primary text-primary font-bold px-6 py-3 hover:bg-primary hover:text-white transition">Message us on WhatsApp</a>
              <a href={`tel:${siteConfig.phone.booking1}`} className="rounded-xl border border-primary text-primary font-bold px-6 py-3 hover:bg-primary hover:text-white transition">{siteConfig.phone.booking1}</a>
            </div>
          </div>
        </Container>
      </section>
    </div>
  )
}

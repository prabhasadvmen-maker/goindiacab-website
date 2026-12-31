import { FxAmount, FxNote, hasRupees } from "@/src/lib/fx"
import type { Metadata } from "next"
import type { ReactNode } from "react"
import Image from "next/image"
import Link from "next/link"
import { notFound } from "next/navigation"
import { CheckCircle2, Phone, MapPin, ArrowRight, Info } from "lucide-react"
import { siteConfig } from "@/src/config/site"
import { Container } from "@/src/components/common/Container"
import { Breadcrumb } from "@/src/components/common/Breadcrumb"
import { FAQSection } from "@/src/components/faq/FAQSection"
import { CabSearchWidget } from "@/src/components/home/CabSearchWidget"
import { CLUSTER, CLUSTER_GROUPS } from "@/src/data/agraCluster"
import { UpCityLinks } from "@/src/components/route/UpCityLinks"
import { MAIN } from "@/src/data/agraCluster/facts"
import { NCR_BY_CITY } from "@/src/data/ncrTaxi"
import type { Block, ClusterPage } from "@/src/data/agraCluster/types"

const linkClass = "text-primary font-semibold underline underline-offset-2 hover:text-primary-dark"

/** **bold** and [label](href) inline markup. */
export function inline(text: string, key: string): ReactNode[] {
  const out: ReactNode[] = []
  const re = /\*\*(.+?)\*\*|\[([^\]]+)\]\(([^)]+)\)/g
  let last = 0
  let i = 0
  let m: RegExpExecArray | null
  while ((m = re.exec(text))) {
    out.push(text.slice(last, m.index))
    if (m[1] !== undefined) out.push(<strong key={`${key}b${i}`} className="font-semibold text-gray-900">{m[1]}</strong>)
    else if (m[3].startsWith("tel:") || m[3].startsWith("http")) out.push(<a key={`${key}a${i}`} href={m[3]} className={linkClass}>{m[2]}</a>)
    else out.push(<Link key={`${key}l${i}`} href={m[3]} className={linkClass}>{m[2]}</Link>)
    last = m.index + m[0].length
    i++
  }
  out.push(text.slice(last))
  return out
}

export function BlockView({ b, k, fx = false }: { b: Block; k: string; fx?: boolean }) {
  switch (b.t) {
    case "p":
      return <p className="mb-4">{inline(b.text, k)}</p>
    case "h3":
      return <h3 className="text-[17px] font-semibold text-gray-900 mt-6 mb-2">{b.text}</h3>
    case "ul":
      return (
        <ul className="space-y-2 mb-4">
          {b.items.map((it, i) => (
            <li key={i} className="flex gap-2">
              <CheckCircle2 className="w-4 h-4 text-primary mt-1 shrink-0" aria-hidden="true" />
              <span>{inline(it, `${k}-${i}`)}</span>
            </li>
          ))}
        </ul>
      )
    case "ol":
      return (
        <ol className="space-y-3 mb-4">
          {b.items.map((it, i) => (
            <li key={i} className="flex gap-3">
              <span className="w-7 h-7 rounded-full bg-primary text-white text-xs font-bold flex items-center justify-center shrink-0">{i + 1}</span>
              <span className="pt-0.5">{inline(it, `${k}-${i}`)}</span>
            </li>
          ))}
        </ol>
      )
    case "table":
      return (
        <>
        <div className="overflow-x-auto rounded-2xl border border-gray-200 mb-4">
          <table className="w-full text-sm">
            {b.caption && <caption className="text-start text-xs text-gray-500 px-4 pt-3">{b.caption}</caption>}
            <thead className="bg-primary text-white">
              <tr>{b.head.map((h) => <th key={h} scope="col" className="px-4 py-3 text-start font-semibold">{h}{fx && <FxAmount text={h} className="text-white/80" />}</th>)}</tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {b.rows.map((r, i) => (
                <tr key={i} className="even:bg-gray-50">
                  {r.map((c, j) => <td key={j} className={`px-4 py-3 ${j === 0 ? "font-semibold text-gray-900" : ""}`}>{inline(c, `${k}-${i}-${j}`)}{fx && <FxAmount text={c} />}</td>)}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        {fx && [...b.head, ...b.rows.flat()].some(hasRupees) && <div className="-mt-3 mb-4"><FxNote /></div>}
        </>
      )
    case "note":
      return (
        <div className="flex gap-3 rounded-xl border border-primary-100 bg-primary-50 p-4 mb-4 text-sm">
          <Info className="w-5 h-5 text-primary shrink-0" aria-hidden="true" />
          <p>{inline(b.text, k)}</p>
        </div>
      )
    case "map": {
      const q = new URLSearchParams({ saddr: b.origin, daddr: b.via ? `${b.via} to:${b.destination}` : b.destination, output: "embed" })
      const open = new URLSearchParams({ api: "1", origin: b.origin, destination: b.destination, travelmode: "driving", ...(b.via ? { waypoints: b.via.replace(/ to:/g, "|") } : {}) })
      return (
        <figure className="mb-4">
          <div className="aspect-[4/3] sm:aspect-[16/9] w-full overflow-hidden rounded-2xl border border-gray-200 bg-gray-50">
            <iframe title={b.title} src={`https://maps.google.com/maps?${q}`} className="w-full h-full" loading="lazy" referrerPolicy="no-referrer-when-downgrade" />
          </div>
          <figcaption className="text-xs text-gray-500 mt-2">
            {b.title}.{" "}
            <a href={`https://www.google.com/maps/dir/?${open}`} target="_blank" rel="noopener noreferrer" className={linkClass}>Open in Google Maps</a>
          </figcaption>
        </figure>
      )
    }
    case "stops":
      return (
        <div className="mb-4">
          <p className="font-semibold text-gray-900 mb-3">{b.title}</p>
          <ol className="relative border-l-2 border-primary-100 ml-3 space-y-4">
            {b.stops.map((s, i) => (
              <li key={`${i}-${s.name}`} className="ml-5">
                <span className="absolute -left-[9px] w-4 h-4 rounded-full bg-primary border-2 border-white" aria-hidden="true" />
                <p className="font-semibold text-gray-900">{s.name} <span className="text-xs font-medium text-primary">· {s.km}</span></p>
                <p className="text-sm text-gray-600">{s.note}</p>
              </li>
            ))}
          </ol>
        </div>
      )
  }
}

export function clusterMetadata(slug: string): Metadata {
  const p = CLUSTER[slug]
  if (!p) return {}
  const url = `${siteConfig.url}/${slug}`
  return {
    title: p.metaTitle,
    description: p.metaDescription,
    keywords: [p.keyword, "delhi to agra cab", "go india cab"],
    alternates: { canonical: url },
    openGraph: {
      title: p.metaTitle,
      description: p.metaDescription,
      url,
      siteName: siteConfig.fullName,
      type: p.kind === "info" ? "article" : "website",
      locale: "en_IN",
      images: [{ url: `${siteConfig.url}${p.image.src}`, alt: p.image.alt }],
    },
    twitter: { card: "summary_large_image", title: p.metaTitle, description: p.metaDescription },
  }
}

function jsonLd(p: ClusterPage) {
  const url = `${siteConfig.url}/${p.slug}`
  const org = {
    "@type": "Organization",
    "@id": `${siteConfig.url}#organization`,
    name: siteConfig.fullName,
    url: siteConfig.url,
    logo: `${siteConfig.url}${siteConfig.logo}`,
    telephone: siteConfig.phone.booking1,
    email: siteConfig.email,
    sameAs: Object.values(siteConfig.social),
  }
  const main =
    p.kind === "info"
      ? {
          "@type": "Article",
          "@id": `${url}#article`,
          headline: p.h1,
          description: p.metaDescription,
          image: `${siteConfig.url}${p.image.src}`,
          author: { "@id": `${siteConfig.url}#organization` },
          publisher: { "@id": `${siteConfig.url}#organization` },
          mainEntityOfPage: url,
          inLanguage: "en-IN",
        }
      : {
          "@type": "TaxiService",
          "@id": `${url}#service`,
          name: p.h1,
          serviceType: p.keyword,
          description: p.metaDescription,
          url,
          provider: { "@id": `${siteConfig.url}#organization` },
          areaServed: [{ "@type": "City", name: "Delhi" }, { "@type": "City", name: "Agra" }],
        }
  return { "@context": "https://schema.org", "@graph": [org, main] }
}

export function AgraClusterPage({ slug }: { slug: string }) {
  const p = CLUSTER[slug]
  if (!p) notFound()
  const related = p.related.map((s) => CLUSTER[s]).filter(Boolean)
  const originCity = p.slug.split("-to-agra")[0]
  const localTaxi = p.kind === "location" ? NCR_BY_CITY[originCity] : undefined

  return (
    <div className="bg-white min-h-screen">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd(p)) }} />
      <CabSearchWidget />

      <section className="bg-white border-b border-gray-200 py-10 md:py-14">
        <Container>
          <Breadcrumb items={[{ label: "Home", href: "/" }, { label: MAIN.label, href: MAIN.href }, { label: p.label }]} />
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center mt-6">
            <div className="lg:col-span-7 space-y-4">
              <ul className="flex flex-wrap gap-2" aria-label="Topics">
                {["Agra", p.label, "Taj Mahal", "Road Trip", "One Day Trip", "Yamuna Expressway"].map((tag) => (
                  <li key={tag} className="text-sm font-semibold text-primary bg-primary/10 px-3 py-1 rounded-full">{tag}</li>
                ))}
              </ul>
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
              <Image src={p.image.src} alt={p.image.alt} fill sizes="(max-width: 1024px) 100vw, 40vw" className="object-cover" style={p.image.position ? { objectPosition: p.image.position } : undefined} priority />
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
              <h2 className="text-xl font-semibold text-gray-900 mb-4">Conclusion</h2>
              <p>{inline(p.conclusion, "concl")}</p>
              <p className="mt-3">{inline("For local rides, airport transfers and other trips from the capital, see our [cab service in Delhi](/cab-service-in-delhi).", "delhi-hub")}</p>
            </section>

            <section className="rounded-2xl border border-primary-100 bg-primary-50 p-6 sm:p-8 text-center">
              <h2 className="text-xl font-semibold text-gray-900">Ready to book?</h2>
              <p className="text-gray-600 mt-2 max-w-xl mx-auto">
                Share your pickup point, travel date and group size. You will get a written fare with tolls, parking and driver
                allowance listed before you confirm.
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
              <p className="text-base font-semibold text-gray-900">Book your Agra cab</p>
              <p className="text-sm text-gray-600 mt-1">24x7 booking support</p>
              <div className="mt-4 space-y-2">
                {[siteConfig.phone.booking1, siteConfig.phone.booking2].map((ph) => (
                  <a key={ph} href={`tel:${ph}`} className="flex items-center justify-center gap-2 w-full bg-primary hover:bg-primary-dark text-white font-bold py-3 rounded-xl transition">
                    <Phone className="w-4 h-4" aria-hidden="true" /> {ph}
                  </a>
                ))}
              </div>
              <Link href={MAIN.href} className="mt-4 flex items-center justify-between text-sm font-semibold text-primary hover:underline">
                {p.kind === "info" ? "Book a taxi from Delhi to Agra" : "All Delhi to Agra cab options"} <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
              {localTaxi && (
                <Link href={localTaxi} className="mt-2 flex items-center justify-between text-sm font-semibold text-primary hover:underline">
                  Local taxi in {originCity.charAt(0).toUpperCase() + originCity.slice(1)} <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Link>
              )}
            </div>

            {related.length > 0 && (
              <nav aria-label="Related Delhi to Agra pages" className="rounded-2xl border border-gray-200 p-6">
                <p className="text-base font-semibold text-gray-900 mb-3">Related pages</p>
                <ul className="space-y-2 text-sm">
                  {related.map((r) => (
                    <li key={r.slug}>
                      <Link href={`/${r.slug}`} className="flex items-start gap-2 text-gray-700 hover:text-primary">
                        <MapPin className="w-4 h-4 text-primary mt-0.5 shrink-0" aria-hidden="true" /> {r.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </nav>
            )}
          </aside>
        </div>
      </Container>

      <Container className="pb-12"><UpCityLinks /></Container>

      <FAQSection faqs={p.faqs} title={`${p.label} – FAQs`} />
    </div>
  )
}

/** Two link sections for the existing main Delhi → Agra page. */
export function AgraClusterLinks() {
  return (
    <>
      {CLUSTER_GROUPS.map((g) => (
        <section key={g.title}>
          <h2 className="text-xl md:text-2xl font-semibold text-dark mb-4">{g.title}</h2>
          <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {g.slugs.map((s) => CLUSTER[s]).filter(Boolean).map((c) => (
              <li key={c.slug}>
                <Link href={`/${c.slug}`} className="block p-4 rounded-xl border border-border bg-white hover:border-primary transition-colors text-sm font-bold text-dark hover:text-primary">
                  {c.label}
                </Link>
              </li>
            ))}
          </ul>
        </section>
      ))}
      <UpCityLinks />
    </>
  )
}

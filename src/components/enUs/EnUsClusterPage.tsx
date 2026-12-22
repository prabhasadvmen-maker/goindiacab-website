import type { Metadata } from "next"
import Link from "next/link"
import Image from "next/image"
import { notFound } from "next/navigation"
import { siteConfig } from "@/src/config/site"
import { Container } from "@/src/components/common/Container"
import { Breadcrumb } from "@/src/components/common/Breadcrumb"
import { GuestPhotoFigure } from "@/src/components/common/GuestPhotoFigure"
import { CabSearchWidget } from "@/src/components/home/CabSearchWidget"
import { FAQSection } from "@/src/components/faq/FAQSection"
import { JsonLd } from "@/src/components/seo/JsonLd"
import { inline } from "@/src/components/agra/AgraClusterPage"
import { enUsClusterPages, getEnUsCluster, enUsClusterHref, US_HUB_PATH } from "@/src/data/enUsCluster"
import type { Block } from "@/src/data/enUsCluster/types"

const abs = (path: string) => `${siteConfig.url}${path}`
const WA = "https://wa.me/919792000555"
const PUBLISHED = "2026-12-22"
const anchor = (i: number) => `part-${i + 1}`

export function enUsClusterMetadata(slug: string): Metadata {
  const page = getEnUsCluster(slug)
  if (!page) return {}
  const url = abs(enUsClusterHref(slug))
  return {
    title: page.metaTitle,
    description: page.metaDescription,
    alternates: { canonical: url, languages: { "en-US": url } },
    openGraph: {
      title: page.metaTitle,
      description: page.metaDescription,
      url,
      siteName: siteConfig.fullName,
      locale: "en_US",
      type: "article",
      images: page.photos.map((p) => ({ url: abs(p.src), width: p.width, height: p.height, alt: p.alt })),
    },
    robots: { index: true, follow: true, googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 } },
    other: { "content-language": "en-US" },
  }
}

function Blocks({ blocks, id }: { blocks: Block[]; id: string }) {
  return (
    <>
      {blocks.map((b, i) => {
        if (b.t === "p") return <p key={i} className="text-gray-text text-lg leading-relaxed mt-4 first:mt-0">{inline(b.text, `${id}p${i}`)}</p>
        if (b.t === "h3") return <h3 key={i} className="text-xl font-bold text-dark mt-7">{b.text}</h3>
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
          <div key={i} className="overflow-x-auto rounded-2xl border border-border mt-5 clear-both">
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

export function EnUsClusterPage({ slug }: { slug: string }) {
  const page = getEnUsCluster(slug)
  if (!page) notFound()
  const url = abs(enUsClusterHref(slug))
  const [hero, second, third] = page.photos
  const related = page.related.map((s) => getEnUsCluster(s)).filter((x): x is NonNullable<typeof x> => Boolean(x))
  // Photos 2 and 3 sit beside the sections named in photoAt (default 1 and 4); tables are left full width.
  const hasTable = (at: number) => page.sections[at]?.blocks.some((b) => b.t === "table")
  let [secondAt, thirdAt] = page.photoAt ?? [1, 4]
  if (hasTable(secondAt)) secondAt += 1
  if (hasTable(thirdAt)) thirdAt += 1

  const webPage = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "@id": `${url}#webpage`,
    url,
    name: page.metaTitle,
    description: page.metaDescription,
    inLanguage: "en-US",
    isPartOf: { "@type": "WebSite", name: siteConfig.fullName, url: siteConfig.url },
    about: { "@type": "Service", name: page.h1 },
    datePublished: PUBLISHED,
    dateModified: PUBLISHED,
    image: page.photos.map((p) => ({ "@type": "ImageObject", contentUrl: abs(p.src), caption: p.alt, width: p.width, height: p.height })),
  }
  const service = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: page.h1,
    serviceType: "Private car with driver",
    url,
    areaServed: { "@type": "Country", name: "India" },
    audience: { "@type": "Audience", audienceType: "Travelers from the United States" },
    provider: { "@type": "Organization", name: siteConfig.fullName, url: siteConfig.url, telephone: siteConfig.phone.booking1, email: siteConfig.email },
  }

  const article = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: page.h1,
    description: page.metaDescription,
    inLanguage: "en-US",
    mainEntityOfPage: { "@id": `${url}#webpage` },
    image: page.photos.map((p) => abs(p.src)),
    datePublished: PUBLISHED,
    dateModified: PUBLISHED,
    author: { "@type": "Organization", name: siteConfig.fullName, url: siteConfig.url },
    publisher: { "@type": "Organization", name: siteConfig.fullName, url: siteConfig.url, logo: { "@type": "ImageObject", url: abs(siteConfig.logo) } },
  }

  return (
    <div className="bg-white" lang="en-US">
      <JsonLd data={article} />
      <JsonLd data={webPage} />
      <JsonLd data={service} />

      <div id="top" className="scroll-mt-20"><CabSearchWidget /></div>

      <div className="bg-gray-light py-10 md:py-14 border-b border-border">
        <Container>
          <Breadcrumb
            items={[
              { label: "International cab service", href: "/international-cab-service" },
              { label: "Private driver for US travelers", href: US_HUB_PATH },
              { label: page.navTitle },
            ]}
          />
          <div className="grid lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7">
              <h1 className="text-3xl md:text-5xl font-bold text-dark leading-tight">
                {page.h1}
                {page.h1Tagline && <> – <span className="text-primary">{page.h1Tagline}</span></>}
              </h1>
              <p className="text-gray-text text-lg mt-4 leading-relaxed">{inline(page.intro, "intro")}</p>
              <p className="text-sm text-gray-500 mt-3">Updated December 2026 by the {siteConfig.fullName} team</p>
            </div>
            <figure className={`lg:col-span-5 w-full mx-auto lg:ms-auto ${hero.height > hero.width ? "max-w-xs" : "max-w-md"}`}>
              <Image src={hero.src} alt={hero.alt} title={hero.caption} width={hero.width} height={hero.height} priority sizes="(max-width: 1024px) 100vw, 440px" className="w-full h-auto rounded-2xl border border-border" />
              <figcaption className="text-xs font-semibold text-gray-500 text-center mt-2">{hero.caption}</figcaption>
            </figure>
          </div>
        </Container>
      </div>

      <Container className="py-14 md:py-20">
        <div className="max-w-4xl mx-auto space-y-14">
          <aside className="rounded-2xl border border-primary/30 bg-gray-light p-6">
            <p className="text-sm font-bold uppercase tracking-wide text-primary">Quick answer</p>
            <p className="text-xl font-bold text-dark mt-2">{page.quick.q}</p>
            <p className="text-gray-text text-lg leading-relaxed mt-2">{inline(page.quick.a, "quick")}</p>
          </aside>

          <nav aria-label="In this guide" className="rounded-2xl border border-border p-6">
            <h2 className="text-lg font-bold text-dark">In this guide</h2>
            <ol className="grid sm:grid-cols-2 gap-x-6 gap-y-2 mt-4">
              {page.sections.map((s, i) => (
                <li key={s.heading} className="flex gap-3">
                  <span className="w-6 h-6 rounded-full bg-primary text-white text-xs font-bold flex items-center justify-center shrink-0 mt-0.5">{i + 1}</span>
                  <a href={`#${anchor(i)}`} className="text-dark hover:text-primary hover:underline">{s.heading}</a>
                </li>
              ))}
            </ol>
          </nav>

          {page.sections.map((s, i) => (
            <section key={s.heading} id={anchor(i)} className="flow-root scroll-mt-24">
              <h2 className="text-2xl md:text-3xl font-bold text-dark mb-4">{s.heading}</h2>
              {i === secondAt && <GuestPhotoFigure photo={second} />}
              {i === thirdAt && <GuestPhotoFigure photo={third} />}
              <Blocks blocks={s.blocks} id={`s${i}`} />
            </section>
          ))}

          <section className="rounded-2xl bg-gray-light border border-border p-6 md:p-8">
            <h2 className="text-xl md:text-2xl font-bold text-dark">More guides for US travelers</h2>
            <ol className="space-y-3 mt-5">
              {related.map((r, j) => (
                <li key={r.slug} className="flex gap-3">
                  <span className="w-7 h-7 rounded-full bg-primary text-white text-xs font-bold flex items-center justify-center shrink-0">{j + 1}</span>
                  <span className="text-lg leading-relaxed">
                    <Link href={enUsClusterHref(r.slug)} className="font-semibold text-primary hover:underline">{r.navTitle}</Link>
                    <span className="text-gray-text"> – {r.navNote}</span>
                  </span>
                </li>
              ))}
              <li className="flex gap-3">
                <span className="w-7 h-7 rounded-full bg-primary text-white text-xs font-bold flex items-center justify-center shrink-0">{related.length + 1}</span>
                <span className="text-lg leading-relaxed">
                  <Link href={US_HUB_PATH} className="font-semibold text-primary hover:underline">Private car with driver for US travelers</Link>
                  <span className="text-gray-text"> – the main guide with every guide below it</span>
                </span>
              </li>
            </ol>
          </section>
        </div>
      </Container>

      <FAQSection faqs={page.faqs} title={`${page.navTitle}: frequently asked questions`} />

      <section className="bg-white border-t border-gray-200 py-12 md:py-16">
        <Container>
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-2xl md:text-3xl font-bold text-gray-900">{page.ctaHeading}</h2>
            <p className="text-gray-600 mt-3">Send your dates and places on WhatsApp, or use the search box at the top of this page. We reply with the vehicle, the fare breakup and your pickup plan.</p>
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

export { enUsClusterPages }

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
import { frMuClusterPages, getFrMuCluster, frMuClusterHref, MU_HUB_PATH, MU_PUBLISHED } from "@/src/data/frMuCluster"

const abs = (path: string) => `${siteConfig.url}${path}`
const WA = "https://wa.me/919792000555"
const PUBLISHED = MU_PUBLISHED
const anchor = (i: number) => `part-${i + 1}`
const FACTS: [string, string][] = [
  ["Note Google", "4,9 sur 500+ avis"],
  ["Acompte", "15 % pour confirmer"],
  ["Véhicules", "Sedan, Ertiga, Innova Crysta, Tempo Traveller"],
  ["Devis", "Écrit, par WhatsApp"],
]

export function frMuClusterMetadata(slug: string): Metadata {
  const page = getFrMuCluster(slug)
  if (!page) return {}
  const url = abs(frMuClusterHref(slug))
  return {
    title: page.metaTitle,
    description: page.metaDescription,
    alternates: { canonical: url, languages: { "fr-MU": url } },
    openGraph: {
      title: page.metaTitle,
      description: page.metaDescription,
      url,
      siteName: siteConfig.fullName,
      locale: "fr_MU",
      type: "article",
      images: page.photos.map((p) => ({ url: abs(p.src), width: p.width, height: p.height, alt: p.alt })),
    },
    robots: { index: true, follow: true, googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 } },
    other: { "content-language": "fr-MU" },
  }
}

export function FrMuClusterPage({ slug }: { slug: string }) {
  const page = getFrMuCluster(slug)
  if (!page) notFound()
  const url = abs(frMuClusterHref(slug))
  const [hero, second, third] = page.photos
  const related = frMuClusterPages.filter((x) => x.slug !== page.slug)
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
    inLanguage: "fr-MU",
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
    audience: { "@type": "Audience", audienceType: "Voyageurs de Maurice" },
    provider: { "@type": "Organization", name: siteConfig.fullName, url: siteConfig.url, telephone: siteConfig.phone.booking1, email: siteConfig.email },
  }

  const article = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: page.h1,
    description: page.metaDescription,
    inLanguage: "fr-MU",
    mainEntityOfPage: { "@id": `${url}#webpage` },
    image: page.photos.map((p) => abs(p.src)),
    datePublished: PUBLISHED,
    dateModified: PUBLISHED,
    author: { "@type": "Organization", name: siteConfig.fullName, url: siteConfig.url },
    publisher: { "@type": "Organization", name: siteConfig.fullName, url: siteConfig.url, logo: { "@type": "ImageObject", url: abs(siteConfig.logo) } },
  }

  const quoteHref = `${WA}?text=${encodeURIComponent(`Bonjour, je souhaite un devis pour : ${page.navTitle}`)}`
  const figure = (m: typeof hero) => {
    const portrait = m.height > m.width * 1.15
    return (
      <figure className="mb-4 sm:float-right sm:ml-6 sm:mb-2 sm:w-64">
        <div className={`relative overflow-hidden rounded-2xl border border-gray-200 ${portrait ? "aspect-[4/5]" : "aspect-[4/3]"}`}>
          <Image src={m.src} alt={m.alt} title={m.caption} fill sizes="(max-width: 640px) 100vw, 256px" className="object-cover" style={{ objectPosition: portrait ? "50% 40%" : "50% 50%" }} />
        </div>
        <figcaption className="text-xs font-semibold text-gray-500 text-center mt-2">{m.caption}</figcaption>
      </figure>
    )
  }

  return (
    <div className="bg-white min-h-screen" lang="fr-MU">
      <JsonLd data={article} />
      <JsonLd data={webPage} />
      <JsonLd data={service} />

      <div id="top" className="scroll-mt-20"><CabSearchWidget /></div>

      <section className="bg-white border-b border-gray-200 py-10 md:py-14">
        <Container>
          <Breadcrumb
            items={[
              { label: "Voyageurs internationaux", href: "/international-cab-service" },
              { label: "Voiture avec chauffeur en Inde", href: MU_HUB_PATH },
              { label: page.navTitle },
            ]}
          />
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center mt-6">
            <div className="lg:col-span-7 space-y-4">
              <h1 className="text-[22px] sm:text-2xl lg:text-3xl font-semibold text-gray-900 leading-tight">
                {page.h1}
                {page.h1Tagline && <> – <span className="text-primary">{page.h1Tagline}</span></>}
              </h1>
              <p className="text-gray-600 text-base sm:text-base leading-relaxed">{inline(page.intro, "intro")}</p>
              <p className="text-sm text-gray-500">Mis à jour en décembre 2026 par l'équipe {siteConfig.fullName}</p>
              <div className="flex flex-wrap gap-3 pt-1">
                <a href="#book" className="inline-flex items-center gap-2 bg-primary hover:bg-primary-dark text-white font-bold px-5 py-3 rounded-xl transition">
                  <CalendarCheck className="w-4 h-4" aria-hidden="true" /> Réserver un taxi
                </a>
                <a href={quoteHref} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 bg-white border border-primary text-primary hover:bg-primary hover:text-white font-bold px-5 py-3 rounded-xl transition">
                  <Calculator className="w-4 h-4" aria-hidden="true" /> Demander un devis
                </a>
                <a href={WA} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 bg-whatsapp hover:opacity-90 text-white font-bold px-5 py-3 rounded-xl transition">
                  <MessageCircle className="w-4 h-4" aria-hidden="true" /> Réserver par WhatsApp
                </a>
                <a href={`tel:${siteConfig.phone.booking1}`} className="inline-flex items-center gap-2 bg-white border border-primary text-primary hover:bg-primary hover:text-white font-bold px-5 py-3 rounded-xl transition">
                  <Phone className="w-4 h-4" aria-hidden="true" /> Appeler
                </a>
              </div>
            </div>
            <div className="lg:col-span-5 relative w-full aspect-[3/2] rounded-2xl overflow-hidden border border-gray-200 bg-gray-100">
              <Image src={hero.src} alt={hero.alt} title={hero.caption} fill priority unoptimized sizes="(max-width: 1024px) 100vw, 640px" className="object-cover" style={{ objectPosition: hero.height > hero.width ? "50% 35%" : "50% 40%" }} />
            </div>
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
              <p className="text-sm font-semibold uppercase tracking-wide text-primary">En bref</p>
              <p className="text-lg font-semibold text-gray-900 mt-2">{page.quick.q}</p>
              <p className="mt-2 text-base">{inline(page.quick.a, "quick")}</p>
            </section>

            {page.sections.map((s, i) => (
              <section key={s.heading} id={anchor(i)} className="mb-12 flow-root scroll-mt-24">
                <h2 className="text-xl font-semibold text-gray-900 mb-4">{s.heading}</h2>
                {i === secondAt && figure(second)}
                {i === thirdAt && figure(third)}
                {s.blocks.map((b, bi) => <BlockView key={bi} b={b} k={`s${i}b${bi}`} />)}
              </section>
            ))}

            <ClusterTripLinks path={`/fr-mu/${page.slug}`} />

            <section className="rounded-2xl border border-primary-100 bg-primary-50 p-6 sm:p-8">
              <h2 className="text-xl font-semibold text-gray-900 text-center">{page.ctaHeading}</h2>
              <p className="text-gray-600 mt-2 max-w-xl mx-auto text-center">Envoyez vos dates et vos lieux par WhatsApp ou par le formulaire de cette page. Vous recevez le véhicule, le détail du prix et le plan de prise en charge. <Link href="/terms-conditions" className="text-primary font-semibold hover:underline">Conditions générales</Link>.</p>
              <div className="flex flex-col sm:flex-row gap-3 justify-center mt-5">
                <a href={`tel:${siteConfig.phone.booking1}`} className="inline-flex items-center justify-center gap-2 bg-primary hover:bg-primary-dark text-white font-bold px-6 py-3 rounded-xl transition">
                  <Phone className="w-4 h-4" aria-hidden="true" /> {siteConfig.phone.booking1}
                </a>
                <a href={quoteHref} target="_blank" rel="noopener noreferrer" className="inline-flex items-center justify-center gap-2 bg-white border border-primary text-primary hover:bg-primary hover:text-white font-bold px-6 py-3 rounded-xl transition">
                  <MessageCircle className="w-4 h-4" aria-hidden="true" /> Demander un devis
                </a>
              </div>
              <p className="text-xs text-gray-500 text-center mt-4">
                {siteConfig.fullName} · {siteConfig.url.replace(/^https?:\/\//, "")} · {siteConfig.email} · WZ-69, First Floor, Todapur Periphery Rd, Todapur, New Delhi 110012
              </p>
            </section>
          </article>

          <aside className="space-y-6 lg:sticky lg:top-24 self-start">
            <div id="book" className="rounded-2xl border border-primary-100 bg-primary-50 p-6 scroll-mt-24">
              <p className="text-base font-semibold text-gray-900">Réservez votre chauffeur en Inde</p>
              <p className="text-sm text-gray-600 mt-1 mb-4">Décrivez votre voyage ; nous envoyons un devis écrit.</p>
              <GoldenTriangleEnquiry trip="Custom plan" topic="voyageurs de Maurice" lang="fr" />
            </div>

            <nav aria-label="Autres guides pour les Mauriciens" className="rounded-2xl border border-gray-200 p-6">
              <p className="text-base font-semibold text-gray-900 mb-3">Pour votre voyage</p>
              <ul className="space-y-2 text-sm">
                <li>
                  <Link href={MU_HUB_PATH} className="flex items-start gap-2 font-semibold text-primary hover:underline">
                    <Landmark className="w-4 h-4 mt-0.5 shrink-0" aria-hidden="true" /> Voiture avec chauffeur en Inde
                  </Link>
                </li>
                {related.map((r) => (
                  <li key={r.slug}>
                    <Link href={frMuClusterHref(r.slug)} className="flex items-start gap-2 text-gray-700 hover:text-primary">
                      <ArrowRight className="w-4 h-4 text-primary mt-0.5 shrink-0" aria-hidden="true" /> {r.navTitle}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>

            <nav aria-label="Sur cette page" className="rounded-2xl border border-gray-200 p-6">
              <p className="text-base font-semibold text-gray-900 mb-3">Sur cette page</p>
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

      <FAQSection faqs={page.faqs} title={`${page.navTitle}: questions fréquentes`} />
    </div>
  )
}

export { frMuClusterPages }

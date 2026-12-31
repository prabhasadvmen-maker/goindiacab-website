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
import { GoldenTriangleEnquiry } from "@/src/components/goldenTriangle/GoldenTriangleEnquiry"
import { chClusterPages, getChCluster, chClusterHref, CH_HUB_PATH, CH_PUBLISHED, type ChLang } from "@/src/data/chCluster"

const abs = (path: string) => `${siteConfig.url}${path}`
const WA = "https://wa.me/919792000555"
const PUBLISHED = CH_PUBLISHED
const anchor = (i: number) => `part-${i + 1}`
/** Interface wording for the two language versions of the Swiss guides. */
const T = {
  de: {
    code: "de-CH", og: "de_CH", colon: ":", country: "Indien",
    facts: [
      ["Google-Bewertung", "4.9 bei über 500 Bewertungen"],
      ["Anzahlung", "15 % bei der Buchung"],
      ["Fahrzeuge", "Limousine, Ertiga, Innova Crysta, Kleinbus"],
      ["Offerte", "Schriftlich, auch per WhatsApp"],
    ],
    audience: "Reisende aus der Schweiz",
    intl: "Internationale Gäste", hub: "Indien mit Fahrer", hubNote: "Hauptseite für die Schweiz: Autos, Preise in Franken und Buchung",
    updated: "Stand Dezember 2026, geschrieben vom Team von",
    book: "Fahrer reservieren", quote: "Offerte verlangen", whatsapp: "WhatsApp schreiben", call: "Anrufen",
    quick: "Das Wichtigste zuerst", more: "Weitere Indien-Ratgeber für die Schweiz",
    cta: "Nennen Sie uns Reisedaten, Personenzahl und Orte, per WhatsApp oder über das Formular. Sie bekommen einen Fahrzeugvorschlag und eine Offerte mit allen Posten.", terms: "Geschäftsbedingungen",
    formTitle: "Auto mit Fahrer anfragen", formText: "Kurz beschreiben genügt. Die Offerte kommt schriftlich.",
    moreShort: "Passende Ratgeber", toc: "Inhalt dieser Seite", faq: ": Fragen und Antworten",
    greeting: "Grüezi, ich hätte gern eine Offerte für: ",
  },
  fr: {
    code: "fr-CH", og: "fr_CH", colon: "\u00a0:", country: "Inde",
    facts: [
      ["Avis Google", "4,9 sur plus de 500 avis"],
      ["Acompte", "15 % à la réservation"],
      ["Véhicules", "Berline, Ertiga, Innova Crysta, minibus"],
      ["Devis", "Écrit, aussi par WhatsApp"],
    ],
    audience: "Voyageurs de Suisse",
    intl: "Voyageurs internationaux", hub: "Voiture avec chauffeur en Inde", hubNote: "Page principale pour la Suisse romande : voitures, trajets et réservation",
    updated: "Mis à jour en décembre 2026 par l'équipe de",
    book: "Réserver un chauffeur", quote: "Recevoir un devis", whatsapp: "Écrire sur WhatsApp", call: "Appeler",
    quick: "La réponse en bref", more: "Autres guides sur l'Inde pour les Romands",
    cta: "Donnez-nous vos dates, le nombre de voyageurs et les villes, par WhatsApp ou avec le formulaire. Vous recevez une proposition de véhicule et un devis détaillé.", terms: "Conditions générales",
    formTitle: "Demander une voiture avec chauffeur", formText: "Quelques lignes suffisent. Le devis arrive par écrit.",
    moreShort: "À lire aussi", toc: "Sommaire de la page", faq: "\u00a0: questions fréquentes",
    greeting: "Bonjour, j'aimerais recevoir un devis pour : ",
  },
} as const

const fullH1 = (page: { h1: string; h1Tagline?: string }) => [page.h1, page.h1Tagline].filter(Boolean).join(": ")

export function chClusterMetadata(lang: ChLang, slug: string): Metadata {
  const page = getChCluster(lang, slug)
  const t = T[lang]
  if (!page) return {}
  const url = abs(chClusterHref(lang, slug))
  return {
    title: page.metaTitle,
    description: page.metaDescription,
    alternates: { canonical: url, languages: { [t.code]: url } },
    openGraph: {
      title: page.metaTitle,
      description: page.metaDescription,
      url,
      siteName: siteConfig.fullName,
      locale: t.og,
      type: "article",
      images: [page.hero].map((p) => ({ url: abs(p.src), width: p.width, height: p.height, alt: p.alt })),
    },
    robots: { index: true, follow: true, googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 } },
    other: { "content-language": t.code },
  }
}

export function ChClusterPage({ lang, slug }: { lang: ChLang; slug: string }) {
  const page = getChCluster(lang, slug)
  const t = T[lang]
  const hub = CH_HUB_PATH[lang]
  if (!page) notFound()
  const url = abs(chClusterHref(lang, slug))
  const hero = page.hero
  const photos = [hero, ...page.sections.flatMap((s) => (s.photo ? [s.photo] : []))]
  const related = chClusterPages[lang].filter((x) => x.slug !== page.slug)

  const webPage = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "@id": `${url}#webpage`,
    url,
    name: page.metaTitle,
    description: page.metaDescription,
    inLanguage: t.code,
    isPartOf: { "@type": "WebSite", name: siteConfig.fullName, url: siteConfig.url },
    about: page.guide ? { "@type": "Country", name: t.country } : { "@type": "Service", name: fullH1(page) },
    datePublished: PUBLISHED,
    dateModified: PUBLISHED,
    image: photos.map((p) => ({ "@type": "ImageObject", contentUrl: abs(p.src), caption: p.alt, width: p.width, height: p.height })),
  }
  const service = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: fullH1(page),
    serviceType: "Private car with driver",
    url,
    areaServed: { "@type": "Country", name: "India" },
    audience: { "@type": "Audience", audienceType: t.audience },
    provider: { "@type": "Organization", name: siteConfig.fullName, url: siteConfig.url, telephone: siteConfig.phone.booking1, email: siteConfig.email },
  }

  const article = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: fullH1(page),
    description: page.metaDescription,
    inLanguage: t.code,
    mainEntityOfPage: { "@id": `${url}#webpage` },
    image: photos.map((p) => abs(p.src)),
    datePublished: PUBLISHED,
    dateModified: PUBLISHED,
    author: { "@type": "Organization", name: siteConfig.fullName, url: siteConfig.url },
    publisher: { "@type": "Organization", name: siteConfig.fullName, url: siteConfig.url, logo: { "@type": "ImageObject", url: abs(siteConfig.logo) } },
  }

  const quoteHref = `${WA}?text=${encodeURIComponent(t.greeting + page.navTitle)}`
  // Photos keep their own shape (no crop); the matching text runs beside them.
  const figure = (m: typeof hero) => (
    <figure className={`mb-4 sm:float-right sm:ml-6 sm:mb-2 ${m.height > m.width * 2 ? "mx-auto w-52 sm:w-36" : m.height > m.width ? "sm:w-60" : "sm:w-80"}`}>
      <Image src={m.src} alt={m.alt} title={m.caption} width={m.width} height={m.height} sizes="(max-width: 640px) 100vw, 320px" className="w-full h-auto rounded-2xl border border-gray-200" />
      <figcaption className="text-xs font-semibold text-gray-500 text-center mt-2">{m.caption}</figcaption>
    </figure>
  )

  return (
    <div className="bg-white min-h-screen" lang={t.code}>
      <JsonLd data={article} />
      <JsonLd data={webPage} />
      {!page.guide && <JsonLd data={service} />}

      <div id="top" className="scroll-mt-20"><CabSearchWidget /></div>

      <section className="bg-white border-b border-gray-200 py-10 md:py-14">
        <Container>
          <Breadcrumb
            items={[
              { label: t.intl, href: "/international-cab-service" },
              { label: t.hub, href: hub },
              { label: page.navTitle },
            ]}
          />
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center mt-6">
            <div className="lg:col-span-7 space-y-4">
              <h1 className="text-[22px] sm:text-2xl lg:text-3xl font-semibold text-gray-900 leading-tight">
                {page.h1}
                {page.h1Tagline && (page.h1Stacked
                  ? <>{t.colon} <span className="block text-primary mt-1">{page.h1Tagline}</span></>
                  : <> – <span className="text-primary">{page.h1Tagline}</span></>)}
              </h1>
              <p className="text-gray-600 text-base sm:text-base leading-relaxed">{inline(page.intro, "intro")}</p>
              <p className="text-sm text-gray-500">{t.updated} {siteConfig.fullName}</p>
              <div className="flex flex-wrap gap-3 pt-1">
                <a href="#book" className="inline-flex items-center gap-2 bg-primary hover:bg-primary-dark text-white font-bold px-5 py-3 rounded-xl transition">
                  <CalendarCheck className="w-4 h-4" aria-hidden="true" /> {t.book}
                </a>
                <a href={quoteHref} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 bg-white border border-primary text-primary hover:bg-primary hover:text-white font-bold px-5 py-3 rounded-xl transition">
                  <Calculator className="w-4 h-4" aria-hidden="true" /> {t.quote}
                </a>
                <a href={WA} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 bg-whatsapp hover:opacity-90 text-white font-bold px-5 py-3 rounded-xl transition">
                  <MessageCircle className="w-4 h-4" aria-hidden="true" /> {t.whatsapp}
                </a>
                <a href={`tel:${siteConfig.phone.booking1}`} className="inline-flex items-center gap-2 bg-white border border-primary text-primary hover:bg-primary hover:text-white font-bold px-5 py-3 rounded-xl transition">
                  <Phone className="w-4 h-4" aria-hidden="true" /> {t.call}
                </a>
              </div>
            </div>
            <figure className="lg:col-span-5">
              <Image src={hero.src} alt={hero.alt} title={hero.caption} width={hero.width} height={hero.height} priority sizes="(max-width: 1024px) 100vw, 640px" className="w-full h-auto rounded-2xl border border-gray-200" />
              <figcaption className="text-xs font-semibold text-gray-500 text-center mt-2">{hero.caption}</figcaption>
            </figure>
          </div>
          <dl className="grid grid-cols-2 md:grid-cols-4 gap-3 mt-8">
            {t.facts.map(([k, v]) => (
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
              <p className="text-sm font-semibold uppercase tracking-wide text-primary">{t.quick}</p>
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

            <section className="mb-12">
              <h2 className="text-xl font-semibold text-gray-900 mb-4">{t.more}</h2>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {[
                  { href: hub, title: t.hub, note: t.hubNote },
                  ...related.map((r) => ({ href: chClusterHref(lang, r.slug), title: r.navTitle, note: r.navNote })),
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

            <section className="rounded-2xl border border-primary-100 bg-primary-50 p-6 sm:p-8">
              <h2 className="text-xl font-semibold text-gray-900 text-center">{page.ctaHeading}</h2>
              <p className="text-gray-600 mt-2 max-w-xl mx-auto text-center">{t.cta} <Link href="/terms-conditions" className="text-primary font-semibold hover:underline">{t.terms}</Link>.</p>
              <div className="flex flex-col sm:flex-row gap-3 justify-center mt-5">
                <a href={`tel:${siteConfig.phone.booking1}`} className="inline-flex items-center justify-center gap-2 bg-primary hover:bg-primary-dark text-white font-bold px-6 py-3 rounded-xl transition">
                  <Phone className="w-4 h-4" aria-hidden="true" /> {siteConfig.phone.booking1}
                </a>
                <a href={quoteHref} target="_blank" rel="noopener noreferrer" className="inline-flex items-center justify-center gap-2 bg-white border border-primary text-primary hover:bg-primary hover:text-white font-bold px-6 py-3 rounded-xl transition">
                  <MessageCircle className="w-4 h-4" aria-hidden="true" /> {t.quote}
                </a>
              </div>
              <p className="text-xs text-gray-500 text-center mt-4">
                {siteConfig.fullName} · {siteConfig.url.replace(/^https?:\/\//, "")} · {siteConfig.email} · WZ-69, First Floor, Todapur Periphery Rd, Todapur, New Delhi 110012
              </p>
            </section>
          </article>

          <aside className="space-y-6 lg:sticky lg:top-24 self-start">
            <div id="book" className="rounded-2xl border border-primary-100 bg-primary-50 p-6 scroll-mt-24">
              <p className="text-base font-semibold text-gray-900">{t.formTitle}</p>
              <p className="text-sm text-gray-600 mt-1 mb-4">{t.formText}</p>
              <GoldenTriangleEnquiry trip="Custom plan" topic={t.audience} lang={lang} />
            </div>

            <nav aria-label={t.moreShort} className="rounded-2xl border border-gray-200 p-6">
              <p className="text-base font-semibold text-gray-900 mb-3">{t.moreShort}</p>
              <ul className="space-y-2 text-sm">
                <li>
                  <Link href={hub} className="flex items-start gap-2 font-semibold text-primary hover:underline">
                    <Landmark className="w-4 h-4 mt-0.5 shrink-0" aria-hidden="true" /> {t.hub}
                  </Link>
                </li>
                {related.map((r) => (
                  <li key={r.slug}>
                    <Link href={chClusterHref(lang, r.slug)} className="flex items-start gap-2 text-gray-700 hover:text-primary">
                      <ArrowRight className="w-4 h-4 text-primary mt-0.5 shrink-0" aria-hidden="true" /> {r.navTitle}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>

            <nav aria-label={t.toc} className="rounded-2xl border border-gray-200 p-6">
              <p className="text-base font-semibold text-gray-900 mb-3">{t.toc}</p>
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

      <FAQSection faqs={page.faqs} title={`${page.navTitle}${t.faq}`} />
    </div>
  )
}

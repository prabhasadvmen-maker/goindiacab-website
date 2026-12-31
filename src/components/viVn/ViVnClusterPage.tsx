import type { Metadata } from "next"
import Link from "next/link"
import Image from "next/image"
import { notFound } from "next/navigation"
import { Phone, MessageCircle, CalendarCheck, Calculator, ArrowRight, Landmark, Compass, CheckCircle2 } from "lucide-react"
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
import { viVnClusterPages, getViVnCluster, viVnClusterHref, VN_HUB_PATH, VN_PUBLISHED } from "@/src/data/viVnCluster"

const abs = (path: string) => `${siteConfig.url}${path}`
const WA = "https://wa.me/919792000555"
const PUBLISHED = VN_PUBLISHED
const anchor = (i: number) => `part-${i + 1}`
const FACTS: [string, string][] = [
  ["Đánh giá Google", "4,9 trên 5, hơn 500 nhận xét"],
  ["Đặt cọc", "15% để giữ xe"],
  ["Loại xe", "Sedan, Ertiga, Innova Crysta, Tempo Traveller"],
  ["Báo giá", "Bằng văn bản, qua WhatsApp"],
]

export function viVnClusterMetadata(slug: string): Metadata {
  const page = getViVnCluster(slug)
  if (!page) return {}
  const url = abs(viVnClusterHref(slug))
  return {
    title: page.metaTitle,
    description: page.metaDescription,
    alternates: { canonical: url, languages: { "vi-VN": url } },
    openGraph: {
      title: page.metaTitle,
      description: page.metaDescription,
      url,
      siteName: siteConfig.fullName,
      locale: "vi_VN",
      type: "article",
      images: [page.hero].map((p) => ({ url: abs(p.src), width: p.width, height: p.height, alt: p.alt })),
    },
    robots: { index: true, follow: true, googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 } },
    other: { "content-language": "vi-VN" },
  }
}

export function ViVnClusterPage({ slug }: { slug: string }) {
  const page = getViVnCluster(slug)
  if (!page) notFound()
  const url = abs(viVnClusterHref(slug))
  const hero = page.hero
  const photos = [hero, ...page.sections.flatMap((s) => (s.photo ? [s.photo] : []))]
  const related = viVnClusterPages.filter((x) => x.slug !== page.slug)

  const webPage = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "@id": `${url}#webpage`,
    url,
    name: page.metaTitle,
    description: page.metaDescription,
    inLanguage: "vi-VN",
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
    audience: { "@type": "Audience", audienceType: "Du khách Việt Nam" },
    provider: { "@type": "Organization", name: siteConfig.fullName, url: siteConfig.url, telephone: siteConfig.phone.booking1, email: siteConfig.email },
  }

  const article = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: [page.h1, page.h1Tagline].filter(Boolean).join(" "),
    description: page.metaDescription,
    inLanguage: "vi-VN",
    mainEntityOfPage: { "@id": `${url}#webpage` },
    image: photos.map((p) => abs(p.src)),
    datePublished: PUBLISHED,
    dateModified: PUBLISHED,
    author: { "@type": "Organization", name: siteConfig.fullName, url: siteConfig.url },
    publisher: { "@type": "Organization", name: siteConfig.fullName, url: siteConfig.url, logo: { "@type": "ImageObject", url: abs(siteConfig.logo) } },
  }

  const quoteHref = `${WA}?text=${encodeURIComponent(`Xin chào, tôi muốn hỏi giá taxi (cab quote, Vietnam). Tôi vừa đọc trang: ${page.navTitle}`)}`
  // Photos keep their own shape (no crop); the matching text runs beside them.
  const figure = (m: typeof hero) => (
    <figure className={`mb-4 sm:float-right sm:ml-6 sm:mb-2 ${m.height > m.width ? "sm:w-60" : "sm:w-80"}`}>
      <Image src={m.src} alt={m.alt} title={m.caption} width={m.width} height={m.height} sizes="(max-width: 640px) 100vw, 320px" className="w-full h-auto rounded-2xl border border-gray-200" />
      <figcaption className="text-xs font-semibold text-gray-500 text-center mt-2">{m.caption}</figcaption>
    </figure>
  )

  return (
    <div className="bg-white min-h-screen" lang="vi-VN">
      <JsonLd data={article} />
      <JsonLd data={webPage} />
      {!page.guide && <JsonLd data={service} />}

      <div id="top" className="scroll-mt-20"><CabSearchWidget /></div>

      <section className="bg-white border-b border-gray-200 py-10 md:py-14">
        <Container>
          <Breadcrumb
            items={[
              { label: "Du khách quốc tế", href: "/international-cab-service" },
              { label: "Taxi du lịch Ấn Độ có tài xế riêng", href: VN_HUB_PATH },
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
              <ul className="space-y-2 text-base text-gray-700">
                {page.heroPoints.map((t, i) => (
                  <li key={i} className="flex gap-2">
                    <CheckCircle2 className="w-4 h-4 text-primary mt-1 shrink-0" aria-hidden="true" />
                    <span>{inline(t, `hero-${i}`)}</span>
                  </li>
                ))}
              </ul>
              <p className="text-sm text-gray-500">Cập nhật tháng 12/2026 bởi {siteConfig.fullName}</p>
              <div className="flex flex-wrap gap-3 pt-1">
                <a href="#book" className="inline-flex items-center gap-2 bg-primary hover:bg-primary-dark text-white font-bold px-5 py-3 rounded-xl transition">
                  <CalendarCheck className="w-4 h-4" aria-hidden="true" /> Đặt taxi
                </a>
                <a href={quoteHref} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 bg-white border border-primary text-primary hover:bg-primary hover:text-white font-bold px-5 py-3 rounded-xl transition">
                  <Calculator className="w-4 h-4" aria-hidden="true" /> Nhận báo giá
                </a>
                <a href={WA} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 bg-whatsapp hover:opacity-90 text-white font-bold px-5 py-3 rounded-xl transition">
                  <MessageCircle className="w-4 h-4" aria-hidden="true" /> Đặt qua WhatsApp
                </a>
                <a href={`tel:${siteConfig.phone.booking1}`} className="inline-flex items-center gap-2 bg-white border border-primary text-primary hover:bg-primary hover:text-white font-bold px-5 py-3 rounded-xl transition">
                  <Phone className="w-4 h-4" aria-hidden="true" /> Gọi điện
                </a>
              </div>
            </div>
            <figure className="lg:col-span-5">
              <Image src={hero.src} alt={hero.alt} title={hero.caption} width={hero.width} height={hero.height} priority sizes="(max-width: 1024px) 100vw, 640px" className="w-full aspect-[4/3] object-cover rounded-2xl border border-gray-200" style={{ objectPosition: page.heroPos ?? "50% 40%" }} />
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
              <p className="text-sm font-semibold uppercase tracking-wide text-primary">Trả lời nhanh</p>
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

            <ClusterTripLinks path={`/vi-vn/${page.slug}`} />

            <section className="mb-12">
              <h2 className="text-xl font-semibold text-gray-900 mb-4">Các trang khác về taxi và du lịch Ấn Độ</h2>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {[
                  { href: VN_HUB_PATH, title: "Taxi du lịch Ấn Độ có tài xế riêng", note: "Trang chính: giá theo đồng, các tuyến đường, đón sân bay và cách đặt xe" },
                  ...related.map((r) => ({ href: viVnClusterHref(r.slug), title: r.navTitle, note: r.navNote })),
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
              <p className="text-gray-600 mt-2 max-w-xl mx-auto text-center">Gửi ngày đi và nơi muốn đến qua WhatsApp, hoặc dùng biểu mẫu trên trang. Chúng tôi trả lời bằng loại xe phù hợp, giá rõ ràng và kế hoạch đón. <Link href="/terms-conditions" className="text-primary font-semibold hover:underline">Điều khoản (tiếng Anh)</Link>.</p>
              <div className="flex flex-col sm:flex-row gap-3 justify-center mt-5">
                <a href={`tel:${siteConfig.phone.booking1}`} className="inline-flex items-center justify-center gap-2 bg-primary hover:bg-primary-dark text-white font-bold px-6 py-3 rounded-xl transition">
                  <Phone className="w-4 h-4" aria-hidden="true" /> {siteConfig.phone.booking1}
                </a>
                <a href={quoteHref} target="_blank" rel="noopener noreferrer" className="inline-flex items-center justify-center gap-2 bg-white border border-primary text-primary hover:bg-primary hover:text-white font-bold px-6 py-3 rounded-xl transition">
                  <MessageCircle className="w-4 h-4" aria-hidden="true" /> Nhận báo giá
                </a>
              </div>
              <p className="text-xs text-gray-500 text-center mt-4">
                {siteConfig.fullName} · {siteConfig.url.replace(/^https?:\/\//, "")} · {siteConfig.email} · WZ-69, First Floor, Todapur Periphery Rd, Todapur, New Delhi 110012
              </p>
            </section>
          </article>

          <aside className="space-y-6 lg:sticky lg:top-24 self-start">
            <div id="book" className="rounded-2xl border border-primary-100 bg-primary-50 p-6 scroll-mt-24">
              <p className="text-base font-semibold text-gray-900">Đặt taxi có tài xế ở Ấn Độ</p>
              <p className="text-sm text-gray-600 mt-1 mb-4">Cho biết lịch trình, chúng tôi gửi lại báo giá bằng văn bản.</p>
              <GoldenTriangleEnquiry trip="Custom plan" topic="du khách Việt Nam" lang="vi" />
            </div>

            <nav aria-label="Trang khác cho du khách Việt" className="rounded-2xl border border-gray-200 p-6">
              <p className="text-base font-semibold text-gray-900 mb-3">Đọc thêm cho chuyến đi</p>
              <ul className="space-y-2 text-sm">
                <li>
                  <Link href={VN_HUB_PATH} className="flex items-start gap-2 font-semibold text-primary hover:underline">
                    <Landmark className="w-4 h-4 mt-0.5 shrink-0" aria-hidden="true" /> Taxi du lịch Ấn Độ có tài xế riêng
                  </Link>
                </li>
                {related.map((r) => (
                  <li key={r.slug}>
                    <Link href={viVnClusterHref(r.slug)} className="flex items-start gap-2 text-gray-700 hover:text-primary">
                      <ArrowRight className="w-4 h-4 text-primary mt-0.5 shrink-0" aria-hidden="true" /> {r.navTitle}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>

            <nav aria-label="Nội dung trang này" className="rounded-2xl border border-gray-200 p-6">
              <p className="text-base font-semibold text-gray-900 mb-3">Nội dung trang này</p>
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

      <FAQSection faqs={page.faqs} title={`${page.navTitle}: câu hỏi thường gặp`} />
    </div>
  )
}

export { viVnClusterPages }

import type { Metadata } from "next"
import Link from "next/link"
import Image from "next/image"
import { notFound } from "next/navigation"
import { Phone, Mail, CalendarCheck, Calculator, ArrowRight, Landmark, Compass } from "lucide-react"
import { siteConfig } from "@/src/config/site"
import { Container } from "@/src/components/common/Container"
import { ScrollLink } from "@/src/components/common/ScrollLink"
import { Breadcrumb } from "@/src/components/common/Breadcrumb"
import { CabSearchWidget } from "@/src/components/home/CabSearchWidget"
import { FAQSection } from "@/src/components/faq/FAQSection"
import { JsonLd } from "@/src/components/seo/JsonLd"
import { BlockView, inline } from "@/src/components/agra/AgraClusterPage"
import { ClusterTripLinks } from "@/src/components/common/ClusterTripLinks"
import { zhCnClusterPages, getZhCnCluster, zhClusterHref, ZH_HUB_PATH, ZH_PUBLISHED } from "@/src/data/zhCnCluster"
import { EMAIL, MAIL } from "@/src/data/zhCnCluster/shared"

const abs = (path: string) => `${siteConfig.url}${path}`
const PUBLISHED = ZH_PUBLISHED
const anchor = (i: number) => `part-${i + 1}`
const FACTS: [string, string][] = [
  ["Google 评分", "4.9 分，500+ 条评价"],
  ["预订定金", "15% 确认订单"],
  ["车型", "轿车、Ertiga、Innova Crysta、小巴"],
  ["联系方式", "电子邮件书面报价"],
]

export function zhCnClusterMetadata(slug: string): Metadata {
  const page = getZhCnCluster(slug)
  if (!page) return {}
  const url = abs(zhClusterHref(slug))
  return {
    title: page.metaTitle,
    description: page.metaDescription,
    alternates: { canonical: url, languages: { "zh-CN": url } },
    openGraph: {
      title: page.metaTitle,
      description: page.metaDescription,
      url,
      siteName: siteConfig.fullName,
      locale: "zh_CN",
      type: "article",
      images: page.photos.map((p) => ({ url: abs(p.src), width: p.width, height: p.height, alt: p.alt })),
    },
    robots: { index: true, follow: true, googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 } },
    other: { "content-language": "zh-CN" },
  }
}

export function ZhCnClusterPage({ slug }: { slug: string }) {
  const page = getZhCnCluster(slug)
  if (!page) notFound()
  const url = abs(zhClusterHref(slug))
  const [hero, second, third] = page.photos
  const related = zhCnClusterPages.filter((x) => x.slug !== page.slug)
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
    inLanguage: "zh-CN",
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
    serviceType: "带司机的包车",
    url,
    areaServed: { "@type": "Country", name: "India" },
    audience: { "@type": "Audience", audienceType: "中国旅客" },
    provider: { "@type": "Organization", name: siteConfig.fullName, url: siteConfig.url, telephone: siteConfig.phone.booking1, email: siteConfig.email },
  }

  const article = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: page.h1,
    description: page.metaDescription,
    inLanguage: "zh-CN",
    mainEntityOfPage: { "@id": `${url}#webpage` },
    image: page.photos.map((p) => abs(p.src)),
    datePublished: PUBLISHED,
    dateModified: PUBLISHED,
    author: { "@type": "Organization", name: siteConfig.fullName, url: siteConfig.url },
    publisher: { "@type": "Organization", name: siteConfig.fullName, url: siteConfig.url, logo: { "@type": "ImageObject", url: abs(siteConfig.logo) } },
  }

  const quoteHref = `${MAIL}?subject=${encodeURIComponent(`询价：${page.navTitle}`)}`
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
    <div className="bg-white min-h-screen" lang="zh-CN">
      <JsonLd data={article} />
      <JsonLd data={webPage} />
      <JsonLd data={service} />

      <div id="top" className="scroll-mt-20"><CabSearchWidget /></div>

      <section className="bg-white border-b border-gray-200 py-10 md:py-14">
        <Container>
          <Breadcrumb
            items={[
              { label: "国际旅客用车服务", href: "/international-cab-service" },
              { label: "中国游客印度包车", href: ZH_HUB_PATH },
              { label: page.navTitle },
            ]}
          />
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center mt-6">
            <div className="lg:col-span-7 space-y-4">
              <h1 className="text-2xl sm:text-3xl lg:text-4xl font-semibold text-gray-900 leading-tight">
                {page.h1}
                {page.h1Tagline && <> – <span className="text-primary">{page.h1Tagline}</span></>}
              </h1>
              <p className="text-gray-600 text-base sm:text-base leading-relaxed">{inline(page.intro, "intro")}</p>
              <p className="text-sm text-gray-500">{siteConfig.fullName} 团队更新于 2026 年 12 月</p>
              <div className="flex flex-wrap gap-3 pt-1">
                <a href="#book" className="inline-flex items-center gap-2 bg-primary hover:bg-primary-dark text-white font-bold px-5 py-3 rounded-xl transition">
                  <CalendarCheck className="w-4 h-4" aria-hidden="true" /> 预订车辆
                </a>
                <a href={quoteHref} className="inline-flex items-center gap-2 bg-white border border-primary text-primary hover:bg-primary hover:text-white font-bold px-5 py-3 rounded-xl transition">
                  <Calculator className="w-4 h-4" aria-hidden="true" /> 获取报价
                </a>
                <a href={MAIL} className="inline-flex items-center gap-2 bg-white border border-primary text-primary hover:bg-primary hover:text-white font-bold px-5 py-3 rounded-xl transition">
                  <Mail className="w-4 h-4" aria-hidden="true" /> 邮件预订
                </a>
                <a href={`tel:${siteConfig.phone.booking1}`} className="inline-flex items-center gap-2 bg-white border border-primary text-primary hover:bg-primary hover:text-white font-bold px-5 py-3 rounded-xl transition">
                  <Phone className="w-4 h-4" aria-hidden="true" /> 电话联系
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
              <p className="text-sm font-semibold uppercase tracking-wide text-primary">快速回答</p>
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

            <ClusterTripLinks path={`/zh-cn/${page.slug}`} />

            <section className="rounded-2xl border border-primary-100 bg-primary-50 p-6 sm:p-8">
              <h2 className="text-xl font-semibold text-gray-900 text-center">{page.ctaHeading}</h2>
              <p className="text-gray-600 mt-2 max-w-xl mx-auto text-center">发邮件写明日期、城市和人数，我们以书面形式回复车型、价格明细和接送安排。<Link href="/terms-conditions" className="text-primary font-semibold hover:underline">条款与条件</Link>。</p>
              <div className="flex flex-col sm:flex-row gap-3 justify-center mt-5">
                <a href={`tel:${siteConfig.phone.booking1}`} className="inline-flex items-center justify-center gap-2 bg-primary hover:bg-primary-dark text-white font-bold px-6 py-3 rounded-xl transition">
                  <Phone className="w-4 h-4" aria-hidden="true" /> {siteConfig.phone.booking1}
                </a>
                <a href={quoteHref} className="inline-flex items-center justify-center gap-2 bg-white border border-primary text-primary hover:bg-primary hover:text-white font-bold px-6 py-3 rounded-xl transition">
                  <Mail className="w-4 h-4" aria-hidden="true" /> {EMAIL}
                </a>
              </div>
              <p className="text-xs text-gray-500 text-center mt-4">
                {siteConfig.fullName} · {siteConfig.url.replace(/^https?:\/\//, "")} · {siteConfig.email} · WZ-69, First Floor, Todapur Periphery Rd, Todapur, New Delhi 110012
              </p>
            </section>
          </article>

          <aside className="space-y-6 lg:sticky lg:top-24 self-start">
            <div id="book" className="rounded-2xl border border-primary-100 bg-primary-50 p-6 scroll-mt-24">
              <p className="text-base font-semibold text-gray-900">预订印度包车</p>
              <p className="text-sm text-gray-600 mt-1 mb-3">邮件里请写明：</p>
              <ul className="text-sm text-gray-700 list-disc pl-5 space-y-1 mb-4">
                <li>出行日期和航班号</li>
                <li>想去的城市</li>
                <li>大人、儿童人数和行李件数</li>
                <li>您的手机号</li>
              </ul>
              <a href={quoteHref} className="flex items-center justify-center gap-2 bg-primary hover:bg-primary-dark text-white font-bold px-5 py-3 rounded-xl transition">
                <Mail className="w-4 h-4" aria-hidden="true" /> 发邮件询价
              </a>
              <p className="text-xs text-gray-500 text-center mt-2 break-all">{EMAIL}</p>
            </div>

            <nav aria-label="更多印度出行指南" className="rounded-2xl border border-gray-200 p-6">
              <p className="text-base font-semibold text-gray-900 mb-3">更多出行指南</p>
              <ul className="space-y-2 text-sm">
                <li>
                  <Link href={ZH_HUB_PATH} className="flex items-start gap-2 font-semibold text-primary hover:underline">
                    <Landmark className="w-4 h-4 mt-0.5 shrink-0" aria-hidden="true" /> 中国游客印度包车主页
                  </Link>
                </li>
                {related.map((r) => (
                  <li key={r.slug}>
                    <Link href={zhClusterHref(r.slug)} className="flex items-start gap-2 text-gray-700 hover:text-primary">
                      <ArrowRight className="w-4 h-4 text-primary mt-0.5 shrink-0" aria-hidden="true" /> {r.navTitle}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>

            <nav aria-label="本页目录" className="rounded-2xl border border-gray-200 p-6">
              <p className="text-base font-semibold text-gray-900 mb-3">本页目录</p>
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

      <FAQSection faqs={page.faqs} title={`${page.navTitle}：常见问题`} />
    </div>
  )
}


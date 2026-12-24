import type { ReactNode } from "react"
import type { Metadata } from "next"
import Image from "next/image"
import Link from "next/link"
import { Phone, MessageCircle, Car, Star, ShieldCheck, Headphones, MapPin } from "lucide-react"
import { siteConfig } from "@/src/config/site"
import { Container } from "@/src/components/common/Container"
import { Breadcrumb } from "@/src/components/common/Breadcrumb"
import { Button } from "@/src/components/common/Button"
import { BookingForm } from "@/src/components/booking/BookingForm"
import { FAQSection } from "@/src/components/faq/FAQSection"
import { CabSearchWidget } from "@/src/components/home/CabSearchWidget"
import { BlockView } from "@/src/components/agra/AgraClusterPage"
import { DHAMS } from "@/src/app/haridwar-to-char-dham-yatra-taxi/data"
import { CHAR_DHAM_CODES, fillPricesDeep, getFareZones } from "@/src/lib/fareZones"
import type { Section } from "@/src/data/agraCluster/types"

export type LongPageConfig = {
  path: string
  title: string
  description: (sedanRate: string, fleet: Vehicle[]) => string
  keywords: string[]
  hero: string
  heroAlt: string
  crumb: string
  eyebrow: string
  h1: string
  intro: string
  pickup: string
  google: string
  mapsLink: string
  mapHeading: string
  mapText: string
  planHeading: string
  planText: string
  answerHeading: string
  answer: { days: string; km: string; extra: string }
  rateHeading: string
  faqTitle: string
  related: string[][]
  /** Cluster pages: own trip name, quick answer, rate rows; hide blocks that do not fit the topic. */
  tripName?: string
  answerText?: string[]
  hideCards?: boolean
  hideDhams?: boolean
  data: { RATES?: Vehicle[]; FLEET: Vehicle[]; LEGS: Leg[]; GUIDE: Section[]; FAQS: { question: string; answer: string }[] }
}
export type Vehicle = { name: string; seats: string; best: string; rate: string; trip: string; photo?: string }
export type Leg = { day: string; from: string; to: string; km: string; time: string; night: string; text: string }

const WA = "https://wa.me/919792000555"
const PILLAR = "/char-dham-yatra-taxi-service"

async function content(c: LongPageConfig) {
  const zones = await getFareZones()
  return fillPricesDeep(c.data, { zones, codes: CHAR_DHAM_CODES })
}

export async function longPageMetadata(c: LongPageConfig): Promise<Metadata> {
  const { FLEET } = await content(c)
  const description = c.description(FLEET[0].rate.replace("/km", ""), FLEET)
  const url = `${siteConfig.url}${c.path}`
  return {
    title: c.title,
    description,
    keywords: c.keywords,
    alternates: { canonical: url },
    robots: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 },
    openGraph: { type: "website", title: c.title, description, url, siteName: siteConfig.fullName, locale: "en_IN", images: [{ url: `${siteConfig.url}${c.hero}`, alt: c.heroAlt }] },
    twitter: { card: "summary_large_image", title: c.title, description },
  }
}

const Num = ({ n }: { n: number }) => <span className="w-6 h-6 rounded-full bg-primary text-white text-xs font-bold flex items-center justify-center flex-shrink-0">{n}</span>

/** Text before the first sub-heading, then one grey card per sub-heading, as on the Delhi to Agra page. */
function SectionBody({ section, k }: { section: Section; k: string }) {
  const groups: Section["blocks"][] = [[]]
  for (const b of section.blocks) {
    if (b.t === "h3") groups.push([b])
    else groups[groups.length - 1].push(b.t === "ul" ? { ...b, t: "ol" } : b)
  }
  const [lead, ...cards] = groups
  return (
    <>
      {lead.map((b, i) => <BlockView key={i} b={b} k={`${k}b${i}`} />)}
      {cards.length > 0 && (
        <div className="mt-6 space-y-5">
          {cards.map(([head, ...rest], ci) => (
            <div key={ci} className="bg-gray-50 p-6 rounded-xl border border-border">
              {head.t === "h3" && <h3 className="text-xl font-black text-dark mb-3">{head.text}</h3>}
              <div className="text-sm">{rest.map((b, i) => <BlockView key={i} b={b} k={`${k}c${ci}-${i}`} />)}</div>
            </div>
          ))}
        </div>
      )}
    </>
  )
}

export async function CharDhamLongPage({ c, afterMap, children }: { c: LongPageConfig; afterMap?: ReactNode; children?: ReactNode }) {
  const { FLEET: fleet, LEGS: legs, GUIDE: guide, FAQS: faqs, RATES: rates } = await content(c)
  const description = c.description(fleet[0].rate.replace("/km", ""), fleet)
  const tripName = c.tripName ?? "Char Dham Yatra"
  const URL = `${siteConfig.url}${c.path}`
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      { "@type": "Organization", "@id": `${siteConfig.url}#organization`, name: siteConfig.fullName, url: siteConfig.url, telephone: siteConfig.phone.booking1, email: siteConfig.email, sameAs: Object.values(siteConfig.social) },
      { "@type": "WebPage", "@id": `${URL}#webpage`, url: URL, name: c.title, description, inLanguage: "en-IN", dateModified: "2026-12-24", speakable: { "@type": "SpeakableSpecification", cssSelector: ["h1", "#answer p"] } },
      { "@type": "TaxiService", "@id": `${URL}#service`, name: c.crumb, url: URL, provider: { "@id": `${siteConfig.url}#organization` }, areaServed: [c.pickup, ...(c.hideDhams ? [] : DHAMS.map((d) => d.name))] },
      { "@type": "TouristTrip", name: `${tripName} from ${c.pickup}`, itinerary: { "@type": "ItemList", itemListElement: legs.map((l, i) => ({ "@type": "ListItem", position: i + 1, name: `${l.from} to ${l.to}` })) } },
      { "@type": "BreadcrumbList", itemListElement: [{ "@type": "ListItem", position: 1, name: "Home", item: siteConfig.url }, { "@type": "ListItem", position: 2, name: c.crumb, item: URL }] },
    ],
  }
  const from = c.pickup
  const answers = c.answerText ? fillPricesDeep(c.answerText, { zones: await getFareZones(), codes: CHAR_DHAM_CODES }) : []
  const h2 = "text-2xl sm:text-3xl font-black text-dark mb-5"
  const cards = [
    { v: fleet[0], badge: "Economy / Executive", badgeColor: "bg-primary-100 text-primary", btn: "bg-primary hover:bg-primary-dark text-white", zoom: "", title: "Sedan Cab", sub: "Dzire, Etios or equivalent", specs: ["4 Passengers", "2 Luggage Bags", "Full AC"] },
    { v: fleet[1], badge: "Family / Spacious", badgeColor: "bg-accent-100 text-accent-ink", btn: "bg-accent hover:bg-accent-dark text-white", zoom: "scale-150", title: "SUV / Ertiga", sub: "Ertiga, Carens or equivalent", specs: ["6 Passengers", "4 Luggage Bags", "Dual AC"] },
    { v: fleet[2], badge: "Premium / Group", badgeColor: "bg-primary-100 text-primary-dark", btn: "bg-primary-dark hover:bg-primary text-white", zoom: "", title: "Innova Crysta", sub: "Innova Crysta", specs: ["6 to 7 Passengers", "Extra Luggage", "Comfort Seats"] },
  ]

  return (
    <div className="bg-white min-h-screen">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
      <CabSearchWidget />

      {/* Hero */}
      <div className="bg-white py-12 md:py-16 text-gray-900 border-b border-gray-200">
        <Container>
          <Breadcrumb items={[{ label: "Home", href: "/" }, { label: c.crumb }]} />
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center mt-6">
            <div className="lg:col-span-7 space-y-5">
              <span className="inline-flex items-center gap-2 bg-primary-50 border border-primary-100 text-primary text-xs font-black uppercase tracking-wider px-3.5 py-1.5 rounded-full">
                <Car className="w-4 h-4" /> Go India Cab – {c.eyebrow}
              </span>
              <h1 className="text-3xl sm:text-5xl font-black text-gray-900 leading-tight">{c.h1}</h1>
              <p className="text-gray-600 text-sm sm:text-base leading-relaxed max-w-2xl">{c.intro}</p>
              <div className="flex flex-wrap gap-3 pt-1">
                {[{ Icon: Star, text: "4.8 / 5 Rated" }, { Icon: ShieldCheck, text: "Transparent Fares" }, { Icon: Headphones, text: "24/7 Support" }].map(({ Icon, text }) => (
                  <div key={text} className="flex items-center gap-2 bg-primary-50 px-3.5 py-2 rounded-xl border border-primary-100">
                    <Icon className="w-4 h-4 text-primary" />
                    <span className="text-xs font-bold text-gray-800">{text}</span>
                  </div>
                ))}
              </div>
              <div className="flex flex-wrap gap-3 pt-1">
                <Link href="#book"><Button size="lg" variant="accent">Get Char Dham Cab Fare</Button></Link>
                <a href={`tel:${siteConfig.phone.booking1}`} className="inline-flex items-center gap-2 bg-white border border-primary text-primary font-bold text-sm px-5 py-3 rounded-xl hover:bg-primary hover:text-white transition">
                  <Phone className="w-4 h-4" /> {siteConfig.phone.booking1}
                </a>
                <a href={WA} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 bg-white border border-primary text-primary font-bold text-sm px-5 py-3 rounded-xl hover:bg-primary hover:text-white transition">
                  <MessageCircle className="w-4 h-4" /> WhatsApp
                </a>
              </div>
            </div>
            <div className="lg:col-span-5 relative w-full aspect-video rounded-2xl overflow-hidden shadow-2xl">
              <Image src={c.hero} alt={c.heroAlt} fill sizes="(max-width: 1024px) 100vw, 42vw" className="object-cover" priority />
            </div>
          </div>
        </Container>
      </div>

      {/* Fleet cards */}
      {!c.hideCards && (
      <div className="bg-gray-50 border-b border-border py-10">
        <Container>
          <h2 className="text-xl font-black text-dark mb-6">Vehicle Options for {tripName}</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {cards.map((c) => (
              <div key={c.title} className="bg-white rounded-2xl border border-border p-5 shadow-sm space-y-3 flex flex-col justify-between">
                <div>
                  <span className={`${c.badgeColor} text-[10px] font-black px-2.5 py-1 rounded-full uppercase`}>{c.badge}</span>
                  <div className="relative h-36 mt-3">
                    <Image src={c.v.photo!} alt={`${c.title} for ${tripName} from ${from}`} fill sizes="(max-width: 768px) 90vw, 30vw" className={`object-contain ${c.zoom}`} />
                  </div>
                  <h3 className="text-base font-black text-dark mt-2">{c.title}</h3>
                  <p className="text-xs text-gray-text font-medium">{c.sub}</p>
                  <p className="text-sm font-black text-primary mt-2">{c.v.rate}</p>
                  <ul className="mt-3 space-y-1.5 text-xs text-dark">
                    {c.specs.map((x, i) => <li key={x} className="flex items-center gap-2 font-bold"><Num n={i + 1} /> {x}</li>)}
                  </ul>
                </div>
                <a href={`tel:${siteConfig.phone.booking1}`} className={`w-full py-2.5 ${c.btn} font-extrabold text-xs text-center rounded-xl transition block`}>Book {c.title}</a>
              </div>
            ))}
          </div>
        </Container>
      </div>
      )}

      <Container className="py-16 md:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          <div className="lg:col-span-2 space-y-12 min-w-0 text-gray-text leading-relaxed">
            <section id="answer" className="scroll-mt-28">
              <h2 className={h2}>{c.answerHeading}</h2>
              {c.answerText ? answers.map((text, i) => <BlockView key={i} b={{ t: "p", text }} k={`a${i}`} />) : (
                <>
              <p className="mb-3">Book one vehicle with a driver for about <strong>{c.answer.days}</strong> and follow the order <strong>Yamunotri, Gangotri, Kedarnath, Badrinath</strong>. The circuit from {c.pickup} and back is about <strong>{c.answer.km}</strong>. The estimated km charge is <strong>{fleet[0].trip}</strong> in a sedan and <strong>{fleet[2].trip}</strong> in an Innova Crysta, before driver allowance, tolls, parking, state tax and GST.</p>
              <p>{c.answer.extra}</p>
                </>
              )}
              {!c.hideDhams && c.path !== PILLAR && (
                <BlockView k="pillar" b={{ t: "p", text: `Starting from ${from} is one of several options. For all departure cities, the route maps of the four Dhams and the full 2027 guide, see our main [Char Dham Yatra taxi service](${PILLAR}) page.` }} />
              )}
            </section>

            <section id="plan" className="scroll-mt-28">
              <h2 className={h2}>{c.planHeading}</h2>
              <p className="mb-4">{c.planText}</p>
              <BlockView k="iti" b={{ t: "table", head: ["Day", "Route", "Distance", "Time", "Night stay"], rows: legs.map((l) => [l.day, `${l.from} to ${l.to}`, l.km, l.time, l.night]) }} />
              <ol className="mt-8 ml-3 border-l-2 border-primary-100 space-y-6">
                {legs.map((l, i) => (
                  <li key={l.day} className="relative pl-7">
                    <span className="absolute -left-[17px] top-5 w-8 h-8 rounded-full bg-primary text-white text-xs font-black flex items-center justify-center">{i + 1}</span>
                    <div className="bg-gray-50 p-6 rounded-xl border border-border">
                      <h3 className="text-xl font-black text-dark">{l.day}: {l.from} to {l.to}</h3>
                      <p className="text-xs font-bold text-primary mt-1 mb-3">{l.km} · {l.time} · Night stay: {l.night}</p>
                      <p className="text-sm">{l.text}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </section>

            <section id="map" className="scroll-mt-28">
              <h2 className={h2}>{c.mapHeading}</h2>
              <p className="mb-4">{c.mapText}</p>
              <div className="h-[320px] sm:h-[420px] rounded-2xl overflow-hidden border border-border">
                <iframe title={`Google Map of the Char Dham driving route from ${c.pickup}`} src={c.google} className="w-full h-full" loading="lazy" referrerPolicy="no-referrer-when-downgrade" />
              </div>
              <a href={c.mapsLink} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 mt-3 text-sm font-bold text-primary hover:underline">
                <MapPin className="w-4 h-4" /> Open route in Google Maps
              </a>
            </section>

            {afterMap}

            <section id="rates" className="scroll-mt-28">
              <h2 className={h2}>{c.rateHeading}</h2>
              <BlockView k="rates" b={{ t: "table", head: ["Vehicle", "Seats", "Best for", "Rate", c.tripName ? "Estimate for this trip" : "Full circuit estimate"], rows: (rates ?? fleet).map((v) => [v.name, v.seats, v.best, v.rate, v.trip]), caption: "Estimate = approximate km × per-km rate, with the Char Dham hill surcharge. It is not a final bill. Extras are listed in your written quote." }} />
            </section>

            {!c.hideDhams && (
            <section id="dhams" className="scroll-mt-28">
              <h2 className={h2}>The Four Dhams: Height, Access and Tips</h2>
              <div className="space-y-5">
                {DHAMS.map((d) => (
                  <div key={d.id} className="bg-gray-50 p-6 rounded-xl border border-border">
                    <h3 className="text-xl font-black text-dark">{d.name} Dham</h3>
                    <p className="text-xs font-bold text-primary mt-1 mb-3">{d.deity} · {d.height}</p>
                    <p className="text-sm mb-2"><strong>How to reach:</strong> {d.access}.</p>
                    <p className="text-sm mb-2"><strong>Tip:</strong> {d.tip}</p>
                    <Link href={d.href} className="text-sm font-bold text-primary hover:underline">{d.name} taxi details →</Link>
                  </div>
                ))}
              </div>
            </section>
            )}

            {guide.map((s, si) => (
              <section key={s.id} id={s.id} className="scroll-mt-28">
                <h2 className={h2}>{s.h2}</h2>
                <SectionBody section={s} k={`g${si}`} />
              </section>
            ))}

            {children}

            <div className="bg-primary-50 border border-primary-100 rounded-2xl p-6 space-y-3">
              <h3 className="font-black text-dark text-base">Related Routes &amp; Services</h3>
              <ul className="space-y-2 text-sm">
                {c.related.map(([href, label, note]) => (
                  <li key={href}>
                    <Link href={href} className="text-primary hover:underline font-semibold">{label} →</Link>
                    <span className="text-gray-text ml-2">{note}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div id="faq" className="pt-8 border-t border-border">
              <FAQSection faqs={faqs} title={c.faqTitle} />
            </div>
          </div>

          <div className="lg:col-span-1" id="book">
            <div className="lg:sticky lg:top-28 lg:max-h-[calc(100vh-8rem)] lg:overflow-y-auto lg:[scrollbar-width:thin] space-y-6">
              <BookingForm variant="sidebar" />
              <div className="bg-primary rounded-2xl p-6 text-white text-center space-y-4">
                <p className="font-black text-lg">Need Instant Booking?</p>
                <p className="text-xs text-primary-100 leading-relaxed">Call our team for a fare estimate and quick driver assignment.</p>
                <a href={`tel:${siteConfig.phone.booking1}`} className="block w-full py-3 bg-white text-primary font-black text-sm uppercase rounded-xl hover:bg-gray-100 transition">Call {siteConfig.phone.booking1}</a>
              </div>
              <div className="bg-gray-50 p-5 rounded-2xl border border-border space-y-3">
                <h4 className="font-extrabold text-sm text-dark">Why Go India Cab?</h4>
                <ul className="space-y-2 text-xs text-dark font-semibold">
                  {["Instant WhatsApp & Call Booking", "Multiple payment options (Cash/UPI/Cards)", "Clean & sanitized AC vehicles", "Doorstep pickup & drop-off"].map((item, i) => (
                    <li key={item} className="flex items-center gap-2"><Num n={i + 1} /> <span>{item}</span></li>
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

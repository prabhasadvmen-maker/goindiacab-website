import Link from "next/link"
import { siteConfig } from "@/src/config/site"
import { inline } from "@/src/components/agra/AgraClusterPage"
import { GuestPhotoFigure } from "@/src/components/common/GuestPhotoFigure"
import { JsonLd } from "@/src/components/seo/JsonLd"
import { FAQSection } from "@/src/components/faq/FAQSection"
import { HUB_DESTINATIONS, canonicalRouteSlug, routeDocContent, routeHref, destinationLink } from "@/src/lib/routePages"
import { zonedFareText, type FareZone } from "@/src/lib/fareZones"
import type { Block } from "@/src/data/enUsCluster/types"
import type { TaxiRich } from "@/src/data/taxiRich"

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
        return <DataTable key={i} head={b.head} rows={b.rows} caption={b.caption} />
      })}
    </>
  )
}

function DataTable({ head, rows, caption }: { head: string[]; rows: string[][]; caption?: string }) {
  return (
    <div className="overflow-x-auto rounded-2xl border border-border mt-5">
      <table className="w-full text-sm">
        {caption && <caption className="text-start text-xs text-gray-500 px-4 pt-3">{caption}</caption>}
        <thead className="bg-primary text-white">
          <tr>{head.map((h) => <th key={h} scope="col" className="px-4 py-3 text-start font-semibold whitespace-nowrap">{h}</th>)}</tr>
        </thead>
        <tbody className="divide-y divide-gray-100">
          {rows.map((r, j) => (
            <tr key={j} className="even:bg-gray-50">
              {r.map((c, k) => <td key={k} className={`px-4 py-3 ${k === 0 ? "font-semibold text-dark" : "text-gray-text"}`}>{c}</td>)}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

function findCar(doc: { fareTable: { carType: string }[] }, key: string) {
  return (doc.fareTable as { carType: string; oneWay: string; roundTrip: string; extraKm: string; capacity: string }[]).find((r) => r.carType.toLowerCase().includes(key))
}

function FareTables({ rich }: { rich: TaxiRich }) {
  if (rich.fare.mode === "cards") return <CardFareTables rich={rich} />
  const docs = rich.fare.slugs.map((s) => ({ s, doc: routeDocContent[canonicalRouteSlug(s)] })).filter((x) => x.doc)
  const rows = docs.map(({ s, doc }) => {
    const sedan = findCar(doc, "sedan"), ertiga = findCar(doc, "ertiga"), innova = findCar(doc, "innova"), hatch = findCar(doc, "hatchback")
    return [doc.destination, doc.distance, doc.travelTime, hatch?.oneWay ?? "On request", sedan?.oneWay ?? "On request", sedan?.roundTrip ?? "On request", ertiga?.oneWay ?? "On request", innova?.oneWay ?? "On request"]
  })
  if (rich.fare.roundTripTable) {
    const cell = (doc: (typeof docs)[number]["doc"], key: string) => findCar(doc, key)?.roundTrip ?? "On request"
    return (
      <>
        <DataTable
          head={["One way from Delhi to", "Hatchback", "Sedan", "Ertiga", "Innova Crysta"]}
          rows={rows.map((r) => [r[0], r[3], r[4], r[6], r[7]])}
          caption="One way cab fares from Delhi, in rupees. Tolls, parking and state taxes are listed separately in your quote."
        />
        <DataTable
          head={["Round trip from Delhi to", "Sedan", "Ertiga", "Innova Crysta", "Tempo Traveller"]}
          rows={docs.map(({ doc }) => [doc.destination, cell(doc, "sedan"), cell(doc, "ertiga"), cell(doc, "innova"), cell(doc, "tempo")])}
          caption="Round trip fares from Delhi. Extra days and sightseeing change the amount."
        />
      </>
    )
  }
  const tempo = docs.map(({ doc }) => ({ doc, t: findCar(doc, "tempo") })).filter((x) => x.t)
  return (
    <>
      <DataTable
        head={["Destination", "Distance", "Drive time", "Hatchback one-way", "Sedan one-way", "Sedan round trip", "Ertiga one-way", "Innova Crysta one-way"]}
        rows={rows}
        caption="Fares from Delhi, in rupees. Tolls, parking and state taxes are listed separately in your quote."
      />
      {tempo.length > 0 && (
        <DataTable
          head={["Destination", "Tempo Traveller (9 to 16 seats) one-way", "Tempo Traveller round trip"]}
          rows={tempo.map(({ doc, t }) => [doc.destination, t!.oneWay, t!.roundTrip])}
          caption="Group van fares from Delhi; the exact amount depends on the seat count and your dates."
        />
      )}
    </>
  )
}

function PerKm({ rich }: { rich: TaxiRich }) {
  const doc = routeDocContent[canonicalRouteSlug(rich.fare.perKmDoc)]
  if (!doc) return null
  const rows = (doc.fareTable as { carType: string; capacity: string; extraKm: string }[]).map((r) => [r.carType, r.capacity, r.extraKm])
  return <DataTable head={["Vehicle", "Seats", "Extra kilometer rate"]} rows={rows} caption="Applies to distance beyond the package, such as sightseeing and detours." />
}

function CardFareTables({ rich }: { rich: TaxiRich }) {
  const rows = rich.fare.slugs.map(destinationLink).filter((d): d is NonNullable<ReturnType<typeof destinationLink>> => Boolean(d)).map((d) => [`Delhi to ${d.name}`, d.distance || "On request", d.duration || "On request", d.fare ? `from ${d.fare}` : "On request"])
  const full = (rich.fare.fullDocs ?? []).map((sl) => routeDocContent[canonicalRouteSlug(sl)]).filter(Boolean)
  return (
    <>
      <DataTable head={["Route", "Distance", "Drive time", "Starting fare"]} rows={rows} caption="Starting fares from Delhi, in rupees. Your quote lists tolls, parking and state taxes separately." />
      {full.map((doc) => (
        <DataTable key={doc.destination} head={["Delhi to " + doc.destination, "One-way", "Round trip"]} rows={(doc.fareTable as { carType: string; oneWay: string; roundTrip: string }[]).map((r) => [r.carType, r.oneWay, r.roundTrip])} caption={"Fares by vehicle for the Delhi to " + doc.destination + " route."} />
      ))}
    </>
  )
}

function CharDham({ zones }: { zones: FareZone[] }) {
  const rows = ["kedarnath-cab-service", "badrinath-cab-service", "gangotri-cab-service", "yamunotri-cab-service"]
    .map(destinationLink)
    .filter((d): d is NonNullable<ReturnType<typeof destinationLink>> => Boolean(d))
    .map((d) => [`Delhi to ${d.name}`, d.distance || "On request", d.duration || "On request", d.fare ? `from ${zonedFareText(d.fare, d.name, zones)}` : "On request"])
  if (!rows.length) return null
  return <DataTable head={["Route", "Distance", "Drive time", "Starting fare"]} rows={rows} caption="Starting fares with the Char Dham surcharge applied. Exact amounts show in the search box." />
}

const WA = "https://wa.me/919792000555"

export function TaxiRichContent({ rich, url, zones, h1 }: { rich: TaxiRich; url: string; zones: FareZone[]; h1: string }) {
  const service = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: h1,
    serviceType: "Outstation taxi service",
    url,
    areaServed: [{ "@type": "State", name: rich.state }, { "@type": "City", name: "Delhi" }],
    provider: { "@type": "Organization", name: siteConfig.fullName, url: siteConfig.url, telephone: siteConfig.phone.booking1 },
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: `Delhi to ${rich.state} taxi routes`,
      itemListElement: HUB_DESTINATIONS[rich.slug].slugs.map(destinationLink).filter(Boolean).map((d) => ({ "@type": "Offer", itemOffered: { "@type": "Service", name: `Delhi to ${d!.name} taxi`, url: `${siteConfig.url}${d!.href}` } })),
    },
  }
  const article = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: h1,
    description: rich.metaDescription,
    inLanguage: "en-IN",
    mainEntityOfPage: url,
    image: Object.values(rich.photos).map((p) => `${siteConfig.url}${p.src}`),
    datePublished: "2026-12-23",
    dateModified: rich.updated ?? "2026-12-23",
    author: { "@type": "Organization", name: siteConfig.fullName, url: siteConfig.url },
    publisher: { "@type": "Organization", name: siteConfig.fullName, url: siteConfig.url, logo: { "@type": "ImageObject", url: `${siteConfig.url}${siteConfig.logo}` } },
  }
  const anchor = (i: number) => `part-${i + 1}`
  return (
    <>
      <JsonLd data={service} />
      <JsonLd data={article} />

      <nav aria-label="In this guide" className="rounded-2xl border border-border p-6">
        <h2 className="text-lg font-semibold text-dark">In this guide</h2>
        <ol className="grid sm:grid-cols-2 gap-x-6 gap-y-2 mt-4">
          {rich.sections.map((s, i) => (
            <li key={s.heading} className="flex gap-3">
              <span className="w-6 h-6 rounded-full bg-primary text-white text-xs font-bold flex items-center justify-center shrink-0 mt-0.5">{i + 1}</span>
              <a href={`#${anchor(i)}`} className="text-dark hover:text-primary hover:underline">{s.heading}</a>
            </li>
          ))}
        </ol>
      </nav>

      {rich.sections.map((s, i) => {
        const photo = rich.photos[i]
        const lastTable = s.blocks.map((b) => b.t).lastIndexOf("table")
        const hasTable = lastTable >= 0
        return (
          <section key={s.heading} id={anchor(i)} className="flow-root scroll-mt-24">
            <h2 className="text-2xl font-semibold text-dark mb-4">{s.heading}</h2>
            {photo && !hasTable && <GuestPhotoFigure photo={photo} />}
            <Blocks blocks={hasTable && photo ? s.blocks.slice(0, lastTable + 1) : s.blocks} id={`s${i}`} />
            {s.slot === "fares" && <FareTables rich={rich} />}
            {s.slot === "perkm" && <PerKm rich={rich} />}
            {s.slot === "chardham" && <CharDham zones={zones} />}
            {photo && hasTable && (
              <div className="mt-6 flow-root">
                <GuestPhotoFigure photo={photo} />
                <Blocks blocks={s.blocks.slice(lastTable + 1)} id={`s${i}b`} />
              </div>
            )}
          </section>
        )
      })}

      <section className="rounded-2xl bg-gray-light border border-border p-6 md:p-8">
        <h2 className="text-lg md:text-xl font-semibold text-dark">Book a taxi for your {rich.state} trip</h2>
        <p className="text-gray-text text-lg leading-relaxed mt-3">Use the booking form on this page, or send your plan on WhatsApp and we will reply with the vehicle, the fare breakup and your driver's details.</p>
        <div className="flex flex-col sm:flex-row gap-3 mt-5">
          <a href={WA} className="rounded-xl border border-primary text-primary font-bold px-6 py-3 text-center hover:bg-primary hover:text-white transition">Message us on WhatsApp</a>
          <a href={`tel:${siteConfig.phone.booking1}`} className="rounded-xl border border-primary text-primary font-bold px-6 py-3 text-center hover:bg-primary hover:text-white transition">{siteConfig.phone.booking1}</a>
        </div>
        <p className="text-sm text-gray-500 mt-4">Also see: <Link href="/taxi" className="text-primary hover:underline">outstation taxi routes</Link> and <Link href="/popular-routes" className="text-primary hover:underline">popular cab routes</Link>.</p>
      </section>

      <div className="pt-8 border-t border-border">
        <FAQSection faqs={rich.faqs} title={`Delhi to ${rich.state} taxi: frequently asked questions`} subtitle={`Fares, routes, cars and timing for a taxi from Delhi to ${rich.state}.`} />
      </div>
    </>
  )
}

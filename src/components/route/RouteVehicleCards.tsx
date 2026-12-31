import Image from "next/image"
import { siteConfig } from "@/src/config/site"
import { Container } from "@/src/components/common/Container"
import type { RouteDocContent } from "@/src/types"

// Same three cards as the Char Dham pages; rates come from the route's own fare table.
const CARDS = [
  { match: /sedan/i, badge: "Economy / Executive", badgeColor: "bg-primary-100 text-primary", btn: "bg-primary hover:bg-primary-dark text-white", zoom: "", photo: "/vehicles/sedan.png", title: "Sedan Cab", sub: "Dzire, Etios or equivalent", specs: ["4 Passengers", "2 Luggage Bags", "Full AC"] },
  { match: /ertiga|suv/i, badge: "Family / Spacious", badgeColor: "bg-accent-100 text-accent-ink", btn: "bg-accent hover:bg-accent-dark text-white", zoom: "scale-150", photo: "/vehicles/ertiga.png", title: "SUV / Ertiga", sub: "Ertiga, Carens or equivalent", specs: ["6 Passengers", "4 Luggage Bags", "Dual AC"] },
  { match: /innova|crysta/i, badge: "Premium / Group", badgeColor: "bg-primary-100 text-primary-dark", btn: "bg-primary-dark hover:bg-primary text-white", zoom: "", photo: "/vehicles/innova-crysta-cab.png", title: "Innova Crysta", sub: "Innova Crysta", specs: ["6 to 7 Passengers", "Extra Luggage", "Comfort Seats"] },
]

export function RouteVehicleCards({ doc }: { doc: RouteDocContent }) {
  return (
    <div className="bg-gray-50 border-b border-border py-10">
      <Container>
        <h2 className="text-lg font-semibold text-dark mb-6">Vehicle Options for Delhi to {doc.destination} Cab</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {CARDS.map((c) => (
            <div key={c.title} className="bg-white rounded-2xl border border-border p-5 shadow-sm space-y-3 flex flex-col justify-between">
              <div>
                <span className={`${c.badgeColor} text-[10px] font-black px-2.5 py-1 rounded-full uppercase`}>{c.badge}</span>
                <div className="relative h-36 mt-3">
                  <Image src={c.photo} alt={`${c.title} for Delhi to ${doc.destination} trip`} fill sizes="(max-width: 768px) 90vw, 30vw" className={`object-contain ${c.zoom}`} />
                </div>
                <h3 className="text-base font-semibold text-dark mt-2">{c.title}</h3>
                <p className="text-xs text-gray-text font-medium">{c.sub}</p>
                <p className="text-sm font-black text-primary mt-2">{doc.fareTable.find((r) => c.match.test(r.carType))?.extraKm}</p>
                <ul className="mt-3 space-y-1.5 text-xs text-dark">
                  {c.specs.map((x, i) => (
                    <li key={x} className="flex items-center gap-2 font-bold">
                      <span className="w-6 h-6 rounded-full bg-primary text-white text-xs font-bold flex items-center justify-center flex-shrink-0">{i + 1}</span> {x}
                    </li>
                  ))}
                </ul>
              </div>
              <a href={`tel:${siteConfig.phone.booking1}`} className={`w-full py-2.5 ${c.btn} font-extrabold text-xs text-center rounded-xl transition block`}>Book {c.title}</a>
            </div>
          ))}
        </div>
      </Container>
    </div>
  )
}

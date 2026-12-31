"use client"

import { openDatePicker } from "@/src/lib/openDatePicker";
import { useState, type FormEvent } from "react"
import { track } from "@/src/lib/analytics"
import { MessageCircle, Phone } from "lucide-react"
import { siteConfig } from "@/src/config/site"
import { enquiryText } from "./enquiryText"

const WA_NUMBER = siteConfig.phone.booking1.replace(/\D/g, "")

export const GT_TRIPS = [
  "Golden Triangle round trip (Delhi – Agra – Jaipur – Delhi)",
  "One way transfer",
  "Airport pickup and transfer",
  "Custom plan",
]

const VEHICLES = ["Sedan (Dzire / Etios)", "Ertiga / Carens", "Innova Crysta", "Tempo Traveller (group)", "Not sure, please suggest"]

const field = "w-full rounded-xl border border-gray-300 bg-white px-3 py-2.5 text-sm text-gray-900 focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
const label = "block text-xs font-semibold text-gray-600 mb-1"

type Props = { trip?: string; pickup?: string; drop?: string; flight?: boolean; topic?: string; lang?: string }

/**
 * Golden Triangle booking form. It stores nothing: on submit it opens WhatsApp with the details
 * filled in, so the request reaches the booking number directly.
 */
export function GoldenTriangleEnquiry({ trip = GT_TRIPS[0], pickup = "Delhi", drop = "", flight = false, topic = "Golden Triangle", lang }: Props) {
  const L = enquiryText(lang)
  const tripLabel = [L.t1, L.t2, L.t3, L.t4]
  const [sent, setSent] = useState(false)

  function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const d = new FormData(e.currentTarget)
    const v = (k: string) => String(d.get(k) ?? "").trim()
    const lines = [
      `${topic} taxi booking request`,
      `Name: ${v("name") || "-"}`,
      `Trip: ${v("trip")}`,
      `Pickup: ${v("pickup")}`,
      `Drop: ${v("drop") || "-"}`,
      `Date: ${v("date") || "not fixed yet"}`,
      `Passengers: ${v("pax")}`,
      `Vehicle: ${v("vehicle")}`,
      v("flight") ? `Flight: ${v("flight")}` : "",
      v("notes") ? `Notes: ${v("notes")}` : "",
    ].filter(Boolean)
    window.open(`https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(lines.join("\n"))}`, "_blank", "noopener,noreferrer")
    track("enquiry_submit", { form: "golden_triangle" })
    setSent(true)
  }

  return (
    <form onSubmit={submit} className="space-y-3" aria-label={`${topic} taxi booking`}>
      <div>
        <label htmlFor="gt-name" className={label}>{L.name}</label>
        <input id="gt-name" name="name" autoComplete="name" className={field} placeholder={L.namePh} />
      </div>
      <div>
        <label htmlFor="gt-trip" className={label}>{L.trip}</label>
        <select id="gt-trip" name="trip" defaultValue={GT_TRIPS.includes(trip) ? trip : GT_TRIPS[0]} className={field}>
          {GT_TRIPS.map((t, i) => <option key={t} value={t}>{tripLabel[i] ?? t}</option>)}
        </select>
      </div>
      <div className="grid grid-cols-2 gap-3">
        <div className="min-w-0">
          <label htmlFor="gt-pickup" className={label}>{L.pickup}</label>
          <input id="gt-pickup" name="pickup" required defaultValue={pickup} className={field} />
        </div>
        <div className="min-w-0">
          <label htmlFor="gt-drop" className={label}>{L.drop}</label>
          <input id="gt-drop" name="drop" defaultValue={drop} className={field} placeholder={L.dropPh} />
        </div>
      </div>
      <div className="grid grid-cols-2 gap-3">
        <div className="min-w-0">
          <label htmlFor="gt-date" className={label}>{L.date}</label>
          <input onClick={openDatePicker} id="gt-date" name="date" type="date" className={`${field} block h-[42px] min-w-0 appearance-none [&::-webkit-date-and-time-value]:text-left`} />
        </div>
        <div className="min-w-0">
          <label htmlFor="gt-pax" className={label}>{L.pax}</label>
          <input id="gt-pax" name="pax" type="number" min={1} max={26} required defaultValue={2} className={`${field} block h-[42px] min-w-0`} />
        </div>
      </div>
      <div>
        <label htmlFor="gt-vehicle" className={label}>{L.vehicle}</label>
        <select id="gt-vehicle" name="vehicle" className={field}>
          {VEHICLES.map((t, i) => <option key={t} value={t}>{i === VEHICLES.length - 1 ? L.vNot : t}</option>)}
        </select>
      </div>
      {flight && (
        <div>
          <label htmlFor="gt-flight" className={label}>Flight number (optional)</label>
          <input id="gt-flight" name="flight" className={field} placeholder="e.g. AI 102" />
        </div>
      )}
      <div>
        <label htmlFor="gt-notes" className={label}>{L.notes}</label>
        <textarea id="gt-notes" name="notes" rows={2} className={field} placeholder={L.notesPh} />
      </div>
      <button type="submit" className="flex items-center justify-center gap-2 w-full bg-accent hover:bg-accent-dark text-white font-bold py-3 rounded-xl transition">
        <MessageCircle className="w-4 h-4" aria-hidden="true" /> {L.book}
      </button>
      <p className="text-xs text-gray-500" role="status">
        {sent
          ? L.sent
          : L.hint}
      </p>
      <a href={`tel:${siteConfig.phone.booking1}`} className="flex items-center justify-center gap-2 w-full border border-primary text-primary hover:bg-primary hover:text-white font-bold py-2.5 rounded-xl transition text-sm">
        <Phone className="w-4 h-4" aria-hidden="true" /> {L.call} <bdi dir="ltr">{siteConfig.phone.booking1}</bdi>
      </a>
    </form>
  )
}

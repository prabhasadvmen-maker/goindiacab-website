"use client"

import { useState, type FormEvent } from "react"
import { MessageCircle, Phone } from "lucide-react"
import { siteConfig } from "@/src/config/site"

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

type Props = { trip?: string; pickup?: string; drop?: string; flight?: boolean }

/**
 * Golden Triangle booking form. It stores nothing: on submit it opens WhatsApp with the details
 * filled in, so the request reaches the booking number directly.
 */
export function GoldenTriangleEnquiry({ trip = GT_TRIPS[0], pickup = "Delhi", drop = "", flight = false }: Props) {
  const [sent, setSent] = useState(false)

  function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const d = new FormData(e.currentTarget)
    const v = (k: string) => String(d.get(k) ?? "").trim()
    const lines = [
      "Golden Triangle taxi booking request",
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
    setSent(true)
  }

  return (
    <form onSubmit={submit} className="space-y-3" aria-label="Golden Triangle taxi booking">
      <div>
        <label htmlFor="gt-name" className={label}>Your name</label>
        <input id="gt-name" name="name" autoComplete="name" className={field} placeholder="Name" />
      </div>
      <div>
        <label htmlFor="gt-trip" className={label}>Trip type</label>
        <select id="gt-trip" name="trip" defaultValue={GT_TRIPS.includes(trip) ? trip : GT_TRIPS[0]} className={field}>
          {GT_TRIPS.map((t) => <option key={t}>{t}</option>)}
        </select>
      </div>
      <div className="grid grid-cols-2 gap-3">
        <div>
          <label htmlFor="gt-pickup" className={label}>Pickup</label>
          <input id="gt-pickup" name="pickup" required defaultValue={pickup} className={field} />
        </div>
        <div>
          <label htmlFor="gt-drop" className={label}>Drop</label>
          <input id="gt-drop" name="drop" defaultValue={drop} className={field} placeholder="City or hotel" />
        </div>
      </div>
      <div className="grid grid-cols-2 gap-3">
        <div>
          <label htmlFor="gt-date" className={label}>Pickup date</label>
          <input id="gt-date" name="date" type="date" className={field} />
        </div>
        <div>
          <label htmlFor="gt-pax" className={label}>Passengers</label>
          <input id="gt-pax" name="pax" type="number" min={1} max={26} required defaultValue={2} className={field} />
        </div>
      </div>
      <div>
        <label htmlFor="gt-vehicle" className={label}>Vehicle</label>
        <select id="gt-vehicle" name="vehicle" className={field}>
          {VEHICLES.map((t) => <option key={t}>{t}</option>)}
        </select>
      </div>
      {flight && (
        <div>
          <label htmlFor="gt-flight" className={label}>Flight number (optional)</label>
          <input id="gt-flight" name="flight" className={field} placeholder="e.g. AI 102" />
        </div>
      )}
      <div>
        <label htmlFor="gt-notes" className={label}>Anything else (optional)</label>
        <textarea id="gt-notes" name="notes" rows={2} className={field} placeholder="Number of days, hotels, stops you want…" />
      </div>
      <button type="submit" className="flex items-center justify-center gap-2 w-full bg-[#25D366] hover:opacity-90 text-white font-bold py-3 rounded-xl transition">
        <MessageCircle className="w-4 h-4" aria-hidden="true" /> Book Your Taxi
      </button>
      <p className="text-xs text-gray-500" role="status">
        {sent
          ? "WhatsApp has opened with your details. Send the message and we reply with a written quote."
          : "Opens WhatsApp with these details filled in. Nothing is booked until you accept a written quote."}
      </p>
      <a href={`tel:${siteConfig.phone.booking1}`} className="flex items-center justify-center gap-2 w-full border border-primary text-primary hover:bg-primary hover:text-white font-bold py-2.5 rounded-xl transition text-sm">
        <Phone className="w-4 h-4" aria-hidden="true" /> Call {siteConfig.phone.booking1}
      </a>
    </form>
  )
}

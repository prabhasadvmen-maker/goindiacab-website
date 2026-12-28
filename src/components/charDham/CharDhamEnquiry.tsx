"use client"

import { openDatePicker } from "@/src/lib/openDatePicker";
import { useState, type FormEvent } from "react"
import { track } from "@/src/lib/analytics"
import { MessageCircle, Phone } from "lucide-react"
import { siteConfig } from "@/src/config/site"

const WA_NUMBER = siteConfig.phone.booking1.replace(/\D/g, "")

const TRIPS = [
  "Char Dham (all four Dhams)",
  "Do Dham (Kedarnath + Badrinath)",
  "Kedarnath only",
  "Badrinath only",
  "Gangotri only",
  "Yamunotri only",
  "Gangotri + Yamunotri",
]

const VEHICLES = ["Sedan (Dzire / Etios)", "Ertiga / Carens", "Innova Crysta", "Tempo Traveller (9–20 seats)", "Not sure, please suggest"]

const field = "w-full rounded-xl border border-gray-300 bg-white px-3 py-2.5 text-sm text-gray-900 focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
const label = "block text-xs font-semibold text-gray-600 mb-1"

/**
 * Char Dham enquiry form. It does not store anything: on submit it opens WhatsApp with the
 * details filled in, so the enquiry reaches the booking number directly.
 */
export function CharDhamEnquiry({ pickup = "Delhi", trip = TRIPS[0] }: { pickup?: string; trip?: string }) {
  const [sent, setSent] = useState(false)

  function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const d = new FormData(e.currentTarget)
    const v = (k: string) => String(d.get(k) ?? "").trim()
    const lines = [
      "Char Dham taxi enquiry",
      `Name: ${v("name") || "-"}`,
      `Trip: ${v("trip")}`,
      `Pickup location: ${v("pickup")}`,
      `Pickup date: ${v("date") || "not fixed yet"}`,
      `Passengers: ${v("pax")}`,
      `Vehicle: ${v("vehicle")}`,
      v("notes") ? `Notes: ${v("notes")}` : "",
    ].filter(Boolean)
    window.open(`https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(lines.join("\n"))}`, "_blank", "noopener,noreferrer")
    track("enquiry_submit", { form: "char_dham" })
    setSent(true)
  }

  return (
    <form onSubmit={submit} className="space-y-3" aria-label="Char Dham taxi enquiry">
      <div>
        <label htmlFor="cd-name" className={label}>Your name</label>
        <input id="cd-name" name="name" autoComplete="name" className={field} placeholder="Name" />
      </div>
      <div>
        <label htmlFor="cd-trip" className={label}>Yatra</label>
        <select id="cd-trip" name="trip" defaultValue={TRIPS.includes(trip) ? trip : TRIPS[0]} className={field}>
          {TRIPS.map((t) => <option key={t}>{t}</option>)}
        </select>
      </div>
      <div className="grid grid-cols-2 gap-3">
        <div>
          <label htmlFor="cd-pickup" className={label}>Pickup location</label>
          <input id="cd-pickup" name="pickup" required defaultValue={pickup} className={field} />
        </div>
        <div>
          <label htmlFor="cd-date" className={label}>Pickup date</label>
          <input onClick={openDatePicker} id="cd-date" name="date" type="date" className={field} />
        </div>
      </div>
      <div className="grid grid-cols-2 gap-3">
        <div>
          <label htmlFor="cd-pax" className={label}>Passengers</label>
          <input id="cd-pax" name="pax" type="number" min={1} max={26} required defaultValue={4} className={field} />
        </div>
        <div>
          <label htmlFor="cd-vehicle" className={label}>Vehicle</label>
          <select id="cd-vehicle" name="vehicle" className={field}>
            {VEHICLES.map((t) => <option key={t}>{t}</option>)}
          </select>
        </div>
      </div>
      <div>
        <label htmlFor="cd-notes" className={label}>Anything else (optional)</label>
        <textarea id="cd-notes" name="notes" rows={2} className={field} placeholder="Elderly passengers, helicopter booked, number of days…" />
      </div>
      <button type="submit" className="flex items-center justify-center gap-2 w-full bg-whatsapp hover:opacity-90 text-white font-bold py-3 rounded-xl transition">
        <MessageCircle className="w-4 h-4" aria-hidden="true" /> Book Your Char Dham Taxi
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

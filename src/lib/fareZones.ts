// Fare zones on the website's pages.
//
// The SuperAdmin sets destination surcharges in the admin panel (Website → Fleet → Fare Zones), e.g.
// Yamunotri, Gangotri, Kedarnath and Badrinath at +70% on the per-km rate. The backend applies them to every
// search, coupon and booking (backend/services/webZoneService.js). Pages that print rates or fare estimates
// for those places read the same zones here, so the page and the search always agree.
//
// Pages are static and re-read the zones at most once an hour (ISR). If the API cannot be reached (for
// example during a local build), the four Char Dham zones at +70% are used, so a page never shows the
// lower, non-zone rate by mistake.
//
// Price tokens: data files write prices as tokens that are filled in when the page is rendered.
//   {{r:11}}              per-km rate:   11 → "18.7" (with +70%)
//   {{k:19800}}           km charge:     19800 → "33,700" (scaled, rounded to ₹100)
//   {{fr:1800:2100:11}}   km range × rate → "₹33,700 – ₹39,300"
//   {{pp:46800:5500:12}}  per person:    (km charge × factor + fixed extras) ÷ people, rounded to ₹100
// Any token may name its zone(s) with @code or @code+code (e.g. {{k:7000@kedarnath}}); otherwise the page's zones are used.
import type { FareZone } from "@/src/lib/api"

export type { FareZone }

export const CHAR_DHAM_CODES = ["yamunotri", "gangotri", "kedarnath", "badrinath"] as const

/** Used only when the API cannot be reached: the defaults the admin panel starts with. */
export const FALLBACK_ZONES: FareZone[] = [
  { code: "yamunotri", name: "Yamunotri Dham", group: "Char Dham", keywords: ["yamunotri", "janki chatti", "jankichatti", "kharsali", "hanuman chatti"], surchargePercent: 70, tripTypes: ["oneway", "roundtrip", "airport"], vehicleTypes: [] },
  { code: "gangotri", name: "Gangotri Dham", group: "Char Dham", keywords: ["gangotri", "harsil", "dharali"], surchargePercent: 70, tripTypes: ["oneway", "roundtrip", "airport"], vehicleTypes: [] },
  { code: "kedarnath", name: "Kedarnath Dham", group: "Char Dham", keywords: ["kedarnath", "gaurikund", "sonprayag"], surchargePercent: 70, tripTypes: ["oneway", "roundtrip", "airport"], vehicleTypes: [] },
  { code: "badrinath", name: "Badrinath Dham", group: "Char Dham", keywords: ["badrinath", "mana village"], surchargePercent: 70, tripTypes: ["oneway", "roundtrip", "airport"], vehicleTypes: [] },
]

/** How often pages re-read the zones (seconds). */
export const ZONE_REVALIDATE = 3600

/** Active zones from the API (cached for an hour), or the fallback when the API is unavailable. */
export async function getFareZones(): Promise<FareZone[]> {
  const base = process.env.NEXT_PUBLIC_API_URL || ""
  if (!/^https?:\/\//.test(base)) return FALLBACK_ZONES
  try {
    const res = await fetch(`${base}/api/web-config`, { next: { revalidate: ZONE_REVALIDATE, tags: ["fare-zones"] } })
    if (!res.ok) return FALLBACK_ZONES
    const data = (await res.json()) as { fareZones?: FareZone[] }
    // An older API without zones: keep the fallback. An empty list from a current API means "no surcharges".
    return Array.isArray(data.fareZones) ? data.fareZones : FALLBACK_ZONES
  } catch {
    return FALLBACK_ZONES
  }
}

/** Same normalising as the backend: lower case, accents and punctuation removed, padded with spaces. */
const norm = (s: string) =>
  ` ${String(s || "")
    .normalize("NFKD")
    .replace(/[̀-ͯ]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, " ")
    .trim()} `

/** Surcharge % for zone codes (the highest one applies, as in the backend). */
export function zonePercent(zones: FareZone[], codes: readonly string[]): number {
  return zones.filter((z) => codes.includes(z.code)).reduce((m, z) => Math.max(m, Number(z.surchargePercent) || 0), 0)
}

/** Surcharge % for a place name such as "Kedarnath" or "Delhi to Gaurikund" (0 when no zone matches). */
export function placePercent(zones: FareZone[], place: string): number {
  const p = norm(place)
  return zones.reduce((m, z) => {
    const hit = (z.keywords || []).some((k) => {
      const kk = norm(k).trim()
      return kk.length > 0 && p.includes(` ${kk} `)
    })
    return hit ? Math.max(m, Number(z.surchargePercent) || 0) : m
  }, 0)
}

const factorOf = (pct: number) => 1 + (Number(pct) || 0) / 100
const r100 = (n: number) => Math.round(n / 100) * 100
const fmt = (n: number) => n.toLocaleString("en-IN")
/** Per-km rates keep one decimal (₹18.7), whole numbers stay whole (₹11). */
export const fmtRate = (n: number) => fmt(Math.round(n * 10) / 10)

/** A per-km rate after a surcharge. */
export const zonedRate = (rate: number, pct: number) => Math.round(rate * factorOf(pct) * 10) / 10

/** A km-based amount (₹) after a surcharge, rounded to ₹100. */
export const zonedAmount = (amount: number, pct: number) => r100(amount * factorOf(pct))

export type PriceContext = { zones: FareZone[]; codes: readonly string[] }

const TOKEN = /\{\{(r|k|fr|pp):([0-9.:,]+)(?:@([a-z0-9+-]+))?\}\}/g

/** Fills the price tokens in one string. */
export function fillPrices(text: string, ctx: PriceContext): string {
  if (!text.includes("{{")) return text
  return text.replace(TOKEN, (_m, kind: string, args: string, zone?: string) => {
    const pct = zonePercent(ctx.zones, zone ? zone.split("+") : ctx.codes)
    const f = factorOf(pct)
    const n = args.split(":").map((x) => Number(x.replace(/,/g, "")))
    switch (kind) {
      case "r":
        return fmtRate(n[0] * f)
      case "k":
        return fmt(r100(n[0] * f))
      case "fr":
        return `₹${fmt(r100(n[0] * n[2] * f))} – ₹${fmt(r100(n[1] * n[2] * f))}`
      case "pp":
        return fmt(r100((n[0] * f + n[1]) / n[2]))
      default:
        return _m
    }
  })
}

/** Fills price tokens in every string of a page object (text, tables, FAQs, metadata). */
export function fillPricesDeep<T>(value: T, ctx: PriceContext): T {
  if (typeof value === "string") return fillPrices(value, ctx) as T
  if (Array.isArray(value)) return value.map((v) => fillPricesDeep(v, ctx)) as T
  if (value && typeof value === "object") {
    return Object.fromEntries(Object.entries(value as Record<string, unknown>).map(([k, v]) => [k, fillPricesDeep(v, ctx)])) as T
  }
  return value
}

/** Token helpers for data files. */
export const T = {
  rate: (rate: number, zone?: string) => `{{r:${rate}${zone ? `@${zone}` : ""}}}`,
  amount: (amount: number, zone?: string) => `{{k:${amount}${zone ? `@${zone}` : ""}}}`,
  range: (kmLo: number, kmHi: number, rate: number, zone?: string) => `{{fr:${kmLo}:${kmHi}:${rate}${zone ? `@${zone}` : ""}}}`,
  perPerson: (kmCharge: number, fixed: number, people: number) => `{{pp:${kmCharge}:${fixed}:${people}}}`,
}

/**
 * A route's "starting fare" text (e.g. "₹ 7,000") with the zone surcharge of the place it goes to.
 * Starting fares are per-km fares, so the whole amount is scaled, rounded to ₹100, keeping the original spacing.
 */
export function zonedFareText(fare: string, place: string, zones: FareZone[]): string {
  const pct = placePercent(zones, place)
  const n = Number(String(fare || "").replace(/[^\d]/g, ""))
  if (!pct || !n) return fare
  return `₹${/^₹\s/.test(fare) ? " " : ""}${fmt(zonedAmount(n, pct))}`
}

/** Zone codes a Char Dham page is priced for: one Dham's page uses that Dham, every other page the whole circuit. */
export function charDhamPageCodes(slug: string): readonly string[] {
  const hit = CHAR_DHAM_CODES.filter((c) => slug.includes(c))
  return hit.length ? hit : CHAR_DHAM_CODES
}

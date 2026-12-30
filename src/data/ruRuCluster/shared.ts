import type { AePage } from "@/src/data/enAeCluster/shared"
import { table } from "@/src/data/enUsCluster/types"

export { S, Q } from "@/src/data/enAeCluster/shared"
export { h3, ol, table } from "@/src/data/enUsCluster/types"
export { fleetTable } from "@/src/data/intl/fleet"
/** Same page shape as the UAE and Nepal guides. */
export type RuPage = AePage
export const HUB = "/ru-ru/private-car-with-driver-delhi-india"
export const AIRPORT = "/ru-ru/taxi-aeroport-deli"
export const TAJ = "/ru-ru/taj-mahal-iz-deli"
export const TRIANGLE = "/ru-ru/zolotoy-treugolnik-indii"
export const JAIPUR = "/ru-ru/dzhaypur-radzhasthan-taxi"
export const RISHIKESH = "/ru-ru/rishikesh-yoga-tur"
export const HIMALAYA = "/ru-ru/gimalai-manali-kasol"
export const GROUP = "/ru-ru/gruppovye-tury-v-indiyu"
export const GOA = "/ru-ru/iz-goa-v-deli-agru"
export const VARANASI = "/ru-ru/varanasi-vrindavan-taxi"
export const WA = "https://wa.me/919792000555"

// ₹1 ≈ 0,89 ₽ (market rate, 22 December 2026), the same rate as on the Russian main page.
const RUB = 0.89
const n = (x: number) => String(Math.round(x)).replace(/\B(?=(\d{3})+(?!\d))/g, "\u00a0")
export const rub = (rupees: number) => "≈" + n(Math.round((rupees * RUB) / 10) * 10) + "\u00a0₽"
export const both = (rupees: number) => "₹" + n(rupees) + " (" + rub(rupees) + ")"
export const RATE_NOTE = "Рубли указаны для ориентира: ₹1 ≈ 0,89 ₽, рыночный курс на 22 декабря 2026 года."

/** Full-day cars inside Delhi NCR. */
export const cityTable = (caption: string) =>
  table(
    ["Автомобиль", "Мест", "8 ч / 80 км", "10 ч / 100 км"],
    [
      ["Седан (Dzire, Etios)", "4", both(2000), both(2400)],
      ["Maruti Ertiga", "6", both(2500), both(3000)],
      ["Toyota Innova", "6", both(3000), both(3500)],
      ["Innova Crysta", "6", both(3500), both(4000)],
      ["Tempo Traveller", "12", both(5500), both(6000)],
      ["Tempo Traveller", "16", both(6000), both(6800)],
    ],
    caption
  )

const FLEET: [string, string, number][] = [
  ["Седан (Dzire, Etios)", "2–3", 11],
  ["Maruti Ertiga, Kia Carens", "3–4", 14],
  ["Toyota Innova Crysta", "4–5", 16],
  ["Tempo Traveller, 9 мест", "6–7", 20],
  ["Tempo Traveller, 12 мест", "8–10", 22],
  ["Tempo Traveller, 16 мест", "11–14", 25],
  ["Tempo Traveller, 20 мест", "15–18", 28],
  ["Tempo Traveller, 26 мест", "19–24", 32],
]
/** Whole fleet for several trip lengths: 250 km a day at the published per-km rate plus ₹500 a day for the driver. */
export const tripDaysTable = (days: number[], caption: string) =>
  table(
    ["Автомобиль", "Человек с багажом", ...days.map((d) => d + (d < 5 ? " дня" : " дней"))],
    FLEET.map(([name, people, perKm]) => [name, people, ...days.map((d) => both((perKm * 250 + 500) * d))]),
    caption
  )

/** Photo by its path under public/, with its real size, honest caption and alt text. */
export const img = (path: string, width: number, height: number, caption: string, alt: string) => ({ src: `/${path}`, width, height, caption, alt })

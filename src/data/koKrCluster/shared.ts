import type { AePage } from "@/src/data/enAeCluster/shared"

export { S, Q } from "@/src/data/enAeCluster/shared"
/** Same page shape as the UAE guides. */
export type KrPage = AePage
export const HUB = "/ko-kr/private-car-with-driver-delhi-india"
export const WA = "https://wa.me/919792000555"

/** Addresses of the Korean guides, used for links inside the text. */
export const L = {
  taj: "/ko-kr/taj-mahal-taxi-from-korea",
  visa: "/ko-kr/india-visa-for-koreans",
  tour: "/ko-kr/india-tour-taxi-from-korea",
  ganga: "/ko-kr/varanasi-ayodhya-taxi-from-korea",
  pilgrimage: "/ko-kr/buddhist-pilgrimage-taxi-from-korea",
  golden: "/ko-kr/golden-triangle-rajasthan-taxi-from-korea",
  business: "/ko-kr/gurgaon-noida-business-taxi-from-korea",
  yoga: "/ko-kr/rishikesh-yoga-taxi-from-korea",
}

/** 1 rupee = 14.25 won (Seoul Money Brokerage, 31 December 2026), the same rate as "ko" in src/data/intl/fleet.ts. */
const fmt = (n: number) => String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g, ",")
export const won = (rupees: number) => `약\u00a0${fmt(Math.round((rupees * 14.25) / 100) * 100)}원`
export const fare = (rupees: number) => `₹${fmt(rupees)}(${won(rupees)})`

/** Photo by its full path under public/, with its real size, honest caption and alt text. */
export const img = (src: string, width: number, height: number, caption: string, alt: string) => ({ src, width, height, caption, alt })

import type { Block } from "@/src/data/enUsCluster/types"
import type { AePage } from "@/src/data/enAeCluster/shared"

export { S, Q } from "@/src/data/enAeCluster/shared"
/** Same page shape as the UAE guides, plus short facts under the hero text and the part of the hero photo to keep in view. */
export type VnPage = AePage & { heroPoints: string[]; heroPos?: string }
export const HUB = "/vi-vn/private-car-with-driver-delhi-india"
export const WA = "https://wa.me/919792000555"
/** Addresses of the Vietnamese guides, for links in the text. */
export const L = {
  pilgrim: "/vi-vn/taxi-hanh-huong-an-do-tu-dong-tam",
  group: "/vi-vn/thue-xe-tour-doan-an-do",
  visa: "/vi-vn/visa-an-do-cho-nguoi-viet",
  taj: "/vi-vn/taxi-delhi-taj-mahal-agra",
  triangle: "/vi-vn/tour-an-do-tam-giac-vang",
  airport: "/vi-vn/taxi-san-bay-delhi",
  varanasi: "/vi-vn/taxi-varanasi-song-hang",
  ladakh: "/vi-vn/tour-ladakh-kashmir",
  weather: "/vi-vn/thoi-tiet-an-do",
}

const dots = (n: number) => String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ".")
/** Amount in dong only: ₹1 = 277 VND (31 December 2026), rounded to the nearest thousand. Same rate as "vi" in intl/fleet.ts. */
export const vnd = (rupees: number) => `${dots(Math.round((rupees * 277) / 1000) * 1000)}\u00a0₫`
/** Rupees with the amount in dong. */
export const g = (rupees: number) => `₹${dots(rupees)} (${vnd(rupees)})`

/** Photo by its full path under public/, with its real size, honest caption and alt text. */
export const img = (src: string, width: number, height: number, caption: string, alt: string) => ({ src, width, height, caption, alt })

/** Ticked list. BlockView draws it, but the shared Block type does not list it. */
export const ul = (...items: string[]) => ({ t: "ul", items }) as unknown as Block

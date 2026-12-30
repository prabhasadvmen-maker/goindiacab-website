import type { DePage } from "@/src/data/deDeCluster/shared"
import { TH_PHOTOS } from "./photos"

export { S, Q } from "@/src/data/deDeCluster/shared"

/** Same page shape as the German guides: every photo sits beside the section it belongs to. */
export type ThPage = DePage
export const HUB = "/th-th/private-car-with-driver-delhi-india"
export const GROUP = "/th-th/india-group-tour-from-thailand"
export const BUDDHA = "/th-th/buddhist-pilgrimage-from-thailand"
export const VISA = "/th-th/india-visa-for-thai"
export const TAJ = "/th-th/taj-mahal-agra-from-thailand"
export const VARANASI = "/th-th/varanasi-ganges-from-thailand"
export const COST = "/th-th/india-trip-cost-from-thailand"
export const WEATHER = "/th-th/india-weather-best-time"
export const KASHMIR = "/th-th/kashmir-tour-from-thailand"
export const WA = "https://wa.me/919792000555"
export const EVISA = "https://indianvisaonline.gov.in/evisa/tvoa.html"
export const img = (name: keyof typeof TH_PHOTOS, caption: string, alt: string) => {
  const [width, height, ext = "webp"] = TH_PHOTOS[name] as readonly [number, number, string?]
  return { src: `/${name}.${ext}`, width, height, caption, alt }
}

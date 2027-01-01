import type { AePage } from "@/src/data/enAeCluster/shared"
import { hkd } from "@/src/data/enHkCluster/shared"

export { S, Q } from "@/src/data/enAeCluster/shared"
export { HUB, WA, L as EN, hkd, img } from "@/src/data/enHkCluster/shared"
/** Same page shape as the other country guides. Traditional Chinese for Hong Kong. */
export type ZhHkPage = AePage
export const L = {
  group: "/zh-hk/india-tour-group-hong-kong",
  cost: "/zh-hk/india-travel-cost-weather-hong-kong",
  buddhist: "/zh-hk/buddhist-pilgrimage-hong-kong",
  ganges: "/zh-hk/ganges-yoga-trip-hong-kong",
}
export const fare = (rupees: number) => `₹${String(Math.round(rupees)).replace(/\B(?=(\d{3})+(?!\d))/g, ",")}（${hkd(rupees)}）`

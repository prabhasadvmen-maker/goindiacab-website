import { uttarakhandRich, type TaxiRich } from "./uttarakhand"
import { uttarPradeshRich } from "./uttarPradesh"
import { rajasthanRich } from "./rajasthan"
import { punjabRich } from "./punjab"
import { jammuKashmirRich } from "./jammuKashmir"
import { himachalRich } from "./himachal"

export type { TaxiRich }

export const TAXI_RICH: Record<string, TaxiRich> = {
  [uttarakhandRich.slug]: uttarakhandRich,
  [uttarPradeshRich.slug]: uttarPradeshRich,
  [rajasthanRich.slug]: rajasthanRich,
  [punjabRich.slug]: punjabRich,
  [jammuKashmirRich.slug]: jammuKashmirRich,
  [himachalRich.slug]: himachalRich,
}

import type { Ext } from "./types"
import { DELHI_EXT, SHIMLA_EXT, MANALI_EXT, AMRITSAR_EXT } from "./b1"
import { KASAULI_EXT, DHARAMSHALA_EXT, DALHOUSIE_EXT, HARIDWAR_EXT } from "./b2"
import { DEHRADUN_EXT, JAIPUR_EXT, RISHIKESH_EXT, MUSSOORIE_EXT } from "./b3"
import { T } from "./b4"

const join = (a: Ext, b?: Ext): Ext => (b ? { sections: [...a.sections, ...b.sections], faqs: [...a.faqs, ...b.faqs] } : a)

const BASE: Record<string, Ext> = {
  "chandigarh-to-delhi-cab-service": DELHI_EXT,
  "chandigarh-to-shimla-cab-service": SHIMLA_EXT,
  "chandigarh-to-manali-cab-service": MANALI_EXT,
  "chandigarh-to-amritsar-cab-service": AMRITSAR_EXT,
  "chandigarh-to-kasauli-cab-service": KASAULI_EXT,
  "chandigarh-to-dharamshala-cab-service": DHARAMSHALA_EXT,
  "chandigarh-to-dalhousie-cab-service": DALHOUSIE_EXT,
  "chandigarh-to-haridwar-cab-service": HARIDWAR_EXT,
  "chandigarh-to-dehradun-cab-service": DEHRADUN_EXT,
  "chandigarh-to-jaipur-cab-service": JAIPUR_EXT,
  "chandigarh-to-rishikesh-cab-service": RISHIKESH_EXT,
  "chandigarh-to-mussoorie-cab-service": MUSSOORIE_EXT,
}

export const EXT_B: Record<string, Ext> = Object.fromEntries(Object.entries(BASE).map(([k, v]) => [k, join(v, T[k])]))

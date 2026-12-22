import type { Ext } from "./types"
import { SEDAN_EXT, DZIRE_EXT } from "./c1"
import { ERTIGA_EXT, CRYSTA_EXT } from "./c2"
import { HYCROSS_EXT, TEMPO_EXT } from "./c3"
import { SEDAN_EXT2, DZIRE_EXT2, ERTIGA_EXT2, CRYSTA_EXT2, HYCROSS_EXT2, TEMPO_EXT2 } from "./c4"
import { ERTIGA_EXT3, CRYSTA_EXT3, HYCROSS_EXT3, TEMPO_EXT3 } from "./c5"

const join = (a: Ext, b: Ext): Ext => ({ sections: [...a.sections, ...b.sections], faqs: [...a.faqs, ...b.faqs] })

export const EXT_C: Record<string, Ext> = {
  "sedan-taxi-in-chandigarh": join(SEDAN_EXT, SEDAN_EXT2),
  "swift-dzire-on-rent-in-chandigarh": join(DZIRE_EXT, DZIRE_EXT2),
  "ertiga-on-rent-in-chandigarh": join(join(ERTIGA_EXT, ERTIGA_EXT2), ERTIGA_EXT3),
  "innova-crysta-on-rent-in-chandigarh": join(join(CRYSTA_EXT, CRYSTA_EXT2), CRYSTA_EXT3),
  "innova-hycross-on-rent-in-chandigarh": join(join(HYCROSS_EXT, HYCROSS_EXT2), HYCROSS_EXT3),
  "tempo-traveller-on-rent-in-chandigarh": join(join(TEMPO_EXT, TEMPO_EXT2), TEMPO_EXT3),
}

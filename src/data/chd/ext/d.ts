import type { Ext } from "./types"
import { SHIMLA_MANALI_EXT, HIMACHAL_EXT } from "./d1"
import { PUNJAB_EXT, FAMILY_EXT } from "./d2"
import { CORPORATE_EXT, WEDDING_EXT } from "./d3"
import { SM_EXT2, HIMACHAL_EXT2, PUNJAB_EXT2, FAMILY_EXT2, CORPORATE_EXT2, WEDDING_EXT2 } from "./d4"
import { HIMACHAL_EXT3, PUNJAB_EXT3, FAMILY_EXT3, CORPORATE_EXT3, WEDDING_EXT3 } from "./d5"

const join = (a: Ext, b: Ext): Ext => ({ sections: [...a.sections, ...b.sections], faqs: [...a.faqs, ...b.faqs] })

export const EXT_D: Record<string, Ext> = {
  "chandigarh-to-shimla-manali-tour-package": join(SHIMLA_MANALI_EXT, SM_EXT2),
  "chandigarh-to-himachal-taxi-tour": join(join(HIMACHAL_EXT, HIMACHAL_EXT2), HIMACHAL_EXT3),
  "chandigarh-to-punjab-taxi-tour": join(join(PUNJAB_EXT, PUNJAB_EXT2), PUNJAB_EXT3),
  "family-tour-cab-in-chandigarh": join(join(FAMILY_EXT, FAMILY_EXT2), FAMILY_EXT3),
  "corporate-taxi-service-in-chandigarh": join(join(CORPORATE_EXT, CORPORATE_EXT2), CORPORATE_EXT3),
  "wedding-car-rental-in-chandigarh": join(join(WEDDING_EXT, WEDDING_EXT2), WEDDING_EXT3),
}

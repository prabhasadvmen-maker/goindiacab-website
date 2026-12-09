import type { InternationalPage } from "@/src/data/internationalPages"
import { nbNO } from "./nb-NO"
import { daDK } from "./da-DK"
import { fiFI } from "./fi-FI"
import { elGR } from "./el-GR"
import { csCZ } from "./cs-CZ"
import { roRO } from "./ro-RO"
import { huHU } from "./hu-HU"
import { ukUA } from "./uk-UA"

// Tier B pages in their own languages (approved: "Haan, Tier B shuru"). Arabic, Spanish and ru-KZ markets await a merge decision.
export const tierBPages: InternationalPage[] = [nbNO, daDK, fiFI, elGR, csCZ, roRO, huHU, ukUA]

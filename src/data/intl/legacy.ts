import type { InternationalPage } from "@/src/data/internationalPages"
import { enUS } from "./en-US"
import { enGB } from "./en-GB"
import { enCA } from "./en-CA"
import { enAU } from "./en-AU"
import { enSG } from "./en-SG"
import { deDE } from "./de-DE"
import { frFR } from "./fr-FR"
import { itIT } from "./it-IT"
import { esES } from "./es-ES"
import { jaJP } from "./ja-JP"
import { arAE } from "./ar-AE"
import { deCH } from "./de-CH"
import { nlNL } from "./nl-NL"
import { enNZ } from "./en-NZ"
import { frMU } from "./fr-MU"
import { plPL } from "./pl-PL"
import { enFJ } from "./en-FJ"
import { deAT } from "./de-AT"
import { frBE } from "./fr-BE"
import { svSE } from "./sv-SE"
import { frCH } from "./fr-CH"
import { itCH } from "./it-CH"
import { nlBE } from "./nl-BE"

// The original 23 country pages, rewritten in 2026 to the Tier A standard. Same URLs, same order as before.
// The previous auto-generated content is kept in docs/international-seo/internationalPages.legacy-backup.ts.txt.
export const legacyPages: InternationalPage[] = [
  enUS, enGB, enCA, enAU, enSG, deDE, frFR, itIT, esES, jaJP, arAE, deCH,
  nlNL, enNZ, frMU, plPL, enFJ, deAT, frBE, svSE, frCH, itCH, nlBE,
]

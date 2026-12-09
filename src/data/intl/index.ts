import type { InternationalPage } from "@/src/data/internationalPages"
import { enMY } from "./en-MY"
import { enMV } from "./en-MV"
import { enIE } from "./en-IE"
import { enPH } from "./en-PH"
import { enZA } from "./en-ZA"
import { enNP } from "./en-NP"
import { enLK } from "./en-LK"
import { ruRU } from "./ru-RU"
import { thTH } from "./th-TH"
import { koKR } from "./ko-KR"
import { idID } from "./id-ID"
import { viVN } from "./vi-VN"
import { ptPT } from "./pt-PT"
import { ptBR } from "./pt-BR"
import { esMX } from "./es-MX"
import { trTR } from "./tr-TR"
import { arSA } from "./ar-SA"
import { heIL } from "./he-IL"

// Tier A country pages (approved: "Tier A se shuru"). Each page is written for its market, not a country-name swap.
export const tierAPages: InternationalPage[] = [
  enMY, ruRU, thTH, koKR, enMV, idID, enIE, ptPT, trTR,
  enPH, arSA, enZA, ptBR, esMX, viVN, heIL, enNP, enLK,
]

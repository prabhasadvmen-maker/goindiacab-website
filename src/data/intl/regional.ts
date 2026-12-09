import type { InternationalPage } from "@/src/data/internationalPages"
import { esLATAM } from "./es-LATAM"
import { arREGION } from "./ar-REGION"
import { ruKZ } from "./ru-KZ"

// Regional pages (approved: "Regional pages"), instead of near-duplicate country pages:
// es = Argentina, Chile, Colombia, Peru; ar = Qatar, Kuwait, Oman, Jordan, Egypt; ru-KZ = Kazakhstan (medical travel).
export const regionalPages: InternationalPage[] = [esLATAM, arREGION, ruKZ]

import type { GTPage } from "./types"
import { EXISTING, EXTRAS_NOTE, RATE, TAJ_NOTE, VEHICLE, YAMUNA_TOLL, est, fareTable, range } from "./shared"
import { GT_IMG } from "./pillar"
import { days3 } from "./threeDays"
import { days4 } from "./fourDays"
import { days5 } from "./fiveDays"
import { days6 } from "./sixDays"


export const itineraryPages: GTPage[] = [days3, days4, days5, days6]

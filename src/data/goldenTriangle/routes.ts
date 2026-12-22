import type { GTPage } from "./types"
import { EXISTING, EXTRAS_NOTE, RATE, TAJ_NOTE, VEHICLE, YAMUNA_TOLL, est, fareTable } from "./shared"
import { GT_IMG } from "./pillar"
import { agraToJaipur } from "./agraJaipur"
import { jaipurToDelhi } from "./jaipurDelhi"
import { agraToDelhi } from "./agraDelhi"

export const routePages: GTPage[] = [agraToJaipur, jaipurToDelhi, agraToDelhi]

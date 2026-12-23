import type { GTPage } from "../types"
import { ranthambore } from "./ranthambore"
import { pushkar } from "./pushkar"
import { udaipur } from "./udaipur"
import { jodhpur } from "./jodhpur"
import { jaisalmer } from "./jaisalmer"
import { varanasi } from "./varanasi"
import { khajuraho } from "./khajuraho"
import { amritsar } from "./amritsar"
import { haridwar } from "./haridwar"
import { rishikesh } from "./rishikesh"
import { extensionPages2 } from "../ext2"

export const extensionPages: GTPage[] = [ranthambore, pushkar, udaipur, jodhpur, jaisalmer, varanasi, khajuraho, amritsar, haridwar, rishikesh, ...extensionPages2]

import type { Ext } from "./types"
import { EXT_C } from "./c"
import { EXT_D } from "./d"
import { EXT_B } from "./b"
import { EXT_A } from "./a"
import { T1 } from "./t1"
import { T2 } from "./t2"
import { T3 } from "./t3"
import { T4 } from "./t4"

const base: Record<string, Ext> = { ...EXT_A, ...EXT_B, ...EXT_C, ...EXT_D }
const join = (a: Ext, b?: Ext): Ext => (b ? { sections: [...a.sections, ...b.sections], faqs: [...a.faqs, ...b.faqs] } : a)

export const EXT: Record<string, Ext> = Object.fromEntries(Object.entries(base).map(([k, v]) => [k, join(join(join(join(v, T1[k]), T2[k]), T3[k]), T4[k])]))

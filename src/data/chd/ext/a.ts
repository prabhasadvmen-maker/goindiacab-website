import type { Ext } from "./types"
import { A_EXT } from "./a1"
import { A_EXT2 } from "./a2"

const join = (a: Ext, b?: Ext): Ext => (b ? { sections: [...a.sections, ...b.sections], faqs: [...a.faqs, ...b.faqs] } : a)

export const EXT_A: Record<string, Ext> = Object.fromEntries(Object.entries(A_EXT).map(([k, v]) => [k, join(v, A_EXT2[k])]))

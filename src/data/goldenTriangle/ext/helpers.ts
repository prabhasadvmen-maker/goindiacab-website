import type { Block, GTPage } from "../types"
import { fareTable, range, RATE } from "../shared"
import { TP } from "./tourPhotos"

export { range, RATE }

/** Width and height of each guest photo in public/guest-photos. */
const DIM: Record<string, [number, number]> = {
  "amber-fort-jaipur-ganesh-pol-group": [960, 1280],
  "amber-fort-jaipur-steps-group": [960, 1280],
  "buland-darwaza-fatehpur-sikri-guests-peace-sign": [768, 1024],
  "couple-at-taj-mahal-agra-reflecting-pool": [900, 1200],
  "delhi-airport-arrival-guests-with-goindiacab-sign": [946, 946],
  "delhi-airport-garland-welcome-tempo-traveller": [960, 1280],
  "delhi-airport-innova-guests": [960, 1200],
  "delhi-airport-pickup-welcome": [960, 1200],
  "delhi-airport-welcome-sign-guests-with-driver": [960, 1280],
  "fatehpur-sikri-buland-darwaza-guests-selfie": [1024, 792],
  "fatehpur-sikri-buland-darwaza-tour-group": [768, 1024],
  "fatehpur-sikri-jama-masjid-tour-group": [1200, 900],
  "fatehpur-sikri-palace-courtyard-guests": [1024, 768],
  "fatehpur-sikri-panch-mahal-guests-selfie": [1200, 900],
  "fatehpur-sikri-panch-mahal-tour-group": [900, 1200],
  "fatehpur-sikri-red-sandstone-palace-group": [900, 1200],
  "fatehpur-sikri-salim-chishti-tomb-guests": [1024, 768],
  "golden-triangle-group-van-leather-seats-interior": [747, 1600],
  "golden-triangle-group-van-sunset-private-driver": [1280, 960],
  "guest-with-guide-fatehpur-sikri-courtyard": [900, 1200],
  "guests-with-guide-at-car-park-india": [768, 1024],
  "guests-with-guide-beside-car-india": [900, 1200],
  "hawa-mahal-jaipur-guests-golden-triangle-car-tour": [528, 580],
  "india-gate-delhi-guests-golden-triangle-private-car": [1280, 960],
  "india-gate-delhi-guests-with-driver": [576, 920],
  "india-gate-delhi-international-guests": [1200, 900],
  "india-gate-delhi-tour-group": [1200, 900],
  "rajasthan-camel-ride-guest": [576, 1050],
  "rajasthan-traditional-dress-guests": [576, 1170],
  "rajasthan-turban-garland-welcome": [1200, 900],
  "taj-mahal-agra-family-and-friends-group": [1200, 900],
  "taj-mahal-agra-family-group": [1200, 900],
  "taj-mahal-agra-group-tour": [1200, 900],
  "taj-mahal-agra-guests-in-sarees-namaste": [1200, 900],
  "taj-mahal-agra-guests-in-sarees": [1200, 900],
  "taj-mahal-agra-guests-on-bench-golden-triangle-car-tour": [960, 1280],
  "taj-mahal-agra-guests-on-bench": [960, 1280],
  "taj-mahal-agra-international-tour-group": [1200, 900],
  "taj-mahal-agra-large-tour-group": [1200, 900],
  "taj-mahal-agra-youth-group": [1200, 900],
  "taj-mahal-gate-agra-large-group": [1200, 900],
  "taj-mahal-gate-agra-tour-group": [1200, 900],
  "taj-mahal-marble-wall-tour-group": [1200, 900],
  "travellers-selfie-red-sandstone-monument-india": [1024, 792],
  "us-guests-rajasthan-turbans-garlands": [1200, 900],
  "varanasi-ghats-boats-on-the-ganges": [720, 479],
}

type Photo = NonNullable<GTPage["photos"]>[number]

/** A guest photo placed in the section whose H2 equals `section`. */
export const photo = (section: string, key: string, alt: string, caption: string): Photo => {
  const tp = TP[key]
  const [width, height] = tp ?? DIM[key]
  return { section, src: `/${tp ? "tour-photos" : "guest-photos"}/${key}.jpg`, alt, width, height, caption }
}

export const hero = (key: string, alt: string, position = "50% 50%"): GTPage["image"] => ({ src: `/${TP[key] ? "tour-photos" : "guest-photos"}/${key}.jpg`, alt, photo: true, position })

export const P = (text: string): Block => ({ t: "p", text })
export const UL = (...items: string[]): Block => ({ t: "ul", items })
export const OL = (...items: string[]): Block => ({ t: "ol", items })
export const NOTE = (text: string): Block => ({ t: "note", text })
export const TABLE = (head: string[], rows: string[][], caption?: string): Block => ({ t: "table", head, rows, caption })
export const MAP = (title: string, origin: string, destination: string, via?: string): Block => ({ t: "map", title, origin, destination, via })
export const FARES = (lo: number, hi: number, caption: string): Block => fareTable(lo, hi, caption)
export const FAQ = (question: string, answer: string) => ({ question, answer })

/** Estimate for a km range in the three cars, as plain text for a paragraph. */
export const sedanRange = (lo: number, hi: number) => range(lo, hi, RATE.sedan)
export const crystaRange = (lo: number, hi: number) => range(lo, hi, RATE.crysta)
export const ertigaRange = (lo: number, hi: number) => range(lo, hi, RATE.ertiga)

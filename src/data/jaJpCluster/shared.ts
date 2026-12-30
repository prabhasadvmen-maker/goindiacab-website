import type { AePage } from "@/src/data/enAeCluster/shared"

export { S, Q } from "@/src/data/enAeCluster/shared"
/** Same page shape as the UAE and Malaysia guides. */
export type JpPage = AePage
export const HUB = "/ja-jp/private-car-with-driver-delhi-india"
export const WA = "https://wa.me/919792000555"

/** Real pixel size of every photo in public/jp. */
const SIZE = {
  "delhi-airport-arrival-driver-welcome": [
    960,
    1280
  ],
  "delhi-airport-traveller-name-sign": [
    960,
    1280
  ],
  "delhi-airport-innova-luggage": [
    960,
    1200
  ],
  "family-taj-mahal-agra": [
    1400,
    1000
  ],
  "couple-agra-fort": [
    1400,
    1050
  ],
  "friends-itimad-ud-daulah": [
    1400,
    933
  ],
  "visitors-saris-taj-mahal": [
    1080,
    720
  ],
  "visitor-pool-taj-mahal": [
    1400,
    933
  ],
  "boat-ganges-varanasi": [
    1400,
    934
  ],
  "traveller-sadhus-namaste": [
    1400,
    1000
  ],
  "travellers-stone-temple-carving": [
    1080,
    720
  ],
  "travellers-saris-garden": [
    1400,
    1000
  ],
  "guests-driver-innova-crysta": [
    1120,
    1400
  ],
  "guests-guide-white-car": [
    900,
    1200
  ],
  "guests-suitcases-goindiacab": [
    960,
    960
  ],
  "couple-hotel-dinner": [
    1400,
    1000
  ],
  "couple-red-fort-delhi": [
    1400,
    788
  ],
  "four-guests-airport-sign": [
    946,
    946
  ],
  "friends-humayun-tomb": [
    1400,
    788
  ],
  "friends-rickshaw-old-delhi": [
    960,
    640
  ],
  "couple-lotus-temple": [
    1400,
    1050
  ],
  "group-india-gate": [
    1200,
    900
  ],
  "friends-hawa-mahal-jaipur": [
    528,
    580
  ],
  "travellers-amber-fort-lake": [
    1400,
    788
  ],
  "couple-peacock-gate-jaipur": [
    1290,
    860
  ],
  "group-fatehpur-sikri": [
    1024,
    768
  ],
  "guests-turbans-rajasthan": [
    1200,
    900
  ],
  "couple-indian-bazaar": [
    900,
    600
  ],
  "travellers-cycle-rickshaws": [
    1400,
    1000
  ],
  "friends-rooftop-rajasthan": [
    1230,
    820
  ],
  "visitor-local-women": [
    1266,
    844
  ],
  "friends-taj-mahal-garden": [
    1400,
    1050
  ],
  "guests-guide-car-park": [
    768,
    1024
  ],
  "night-arrival-garlands": [
    1400,
    1000
  ],
  "family-garlands-car": [
    788,
    1400
  ],
  "visitors-gurudwara-kitchen": [
    1400,
    933
  ]
} as const

/** Photo from public/jp with an honest caption and alt text. */
export const img = (name: keyof typeof SIZE, caption: string, alt: string) => ({ src: `/jp/${name}.webp`, width: SIZE[name][0], height: SIZE[name][1], caption, alt })

/** Addresses of the Japan guides, used for links inside the text. */
export const L = {
  visa: "/ja-jp/india-visa-for-japanese",
  taj: "/ja-jp/taj-mahal-tour-from-japan",
  buddha: "/ja-jp/buddhist-pilgrimage-from-japan",
  biz: "/ja-jp/india-business-trip-from-japan",
  delhi: "/ja-jp/delhi-airport-sightseeing-from-japan",
  golden: "/ja-jp/golden-triangle-tour-from-japan",
  cost: "/ja-jp/india-travel-cost-safety-from-japan",
}

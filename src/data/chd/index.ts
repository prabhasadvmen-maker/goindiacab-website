import type { CityPageData } from "@/src/data/city/types"
import { EXT } from "./ext"
import { varySections, vary } from "./vary"
import { CHD_PAGES, CLUSTER_TITLES, chdHref, type ClusterId } from "./registry"
import { LOCAL_TAXI } from "./a1"
import { AIRPORT_TAXI } from "./a2"
import { OUTSTATION } from "./a3"
import { ONE_WAY } from "./a4"
import { ROUND_TRIP } from "./a5"
import { SIGHTSEEING } from "./a6"
import { RAILWAY } from "./a7"
import { TRICITY } from "./a8"
import { TO_DELHI } from "./b1"
import { TO_SHIMLA } from "./b2"
import { TO_MANALI } from "./b3"
import { TO_AMRITSAR } from "./b4"
import { TO_KASAULI } from "./b5"
import { TO_DHARAMSHALA } from "./b6"
import { TO_DALHOUSIE } from "./b7"
import { TO_HARIDWAR } from "./b8"
import { TO_DEHRADUN } from "./b9"
import { TO_JAIPUR } from "./b10"
import { TO_RISHIKESH } from "./b11"
import { TO_MUSSOORIE } from "./b12"
import { SEDAN, DZIRE, ERTIGA } from "./c-a"
import { CRYSTA, HYCROSS, TEMPO } from "./c-b"
import { SHIMLA_MANALI, HIMACHAL, PUNJAB } from "./d-a"
import { FAMILY, CORPORATE, WEDDING } from "./d-b"

const RAW: CityPageData[] = [
  LOCAL_TAXI, AIRPORT_TAXI, OUTSTATION, ONE_WAY, ROUND_TRIP, SIGHTSEEING, RAILWAY, TRICITY,
  TO_DELHI, TO_SHIMLA, TO_MANALI, TO_AMRITSAR, TO_KASAULI, TO_DHARAMSHALA, TO_DALHOUSIE, TO_HARIDWAR, TO_DEHRADUN, TO_JAIPUR, TO_RISHIKESH, TO_MUSSOORIE,
  SEDAN, DZIRE, ERTIGA, CRYSTA, HYCROSS, TEMPO,
  SHIMLA_MANALI, HIMACHAL, PUNJAB, FAMILY, CORPORATE, WEDDING,
]


function withExt(d: CityPageData): CityPageData {
  const slug = d.path.slice(1)
  const e = EXT[slug]
  const secs = e ? [...d.sections.slice(0, -1), ...varySections(e.sections, slug), d.sections[d.sections.length - 1]] : d.sections
  const faqs = e ? [...d.faqs, ...e.faqs.map((f) => ({ ...f, answer: vary(f.answer, slug) }))] : d.faqs
  const groups = (Object.keys(CLUSTER_TITLES) as ClusterId[]).map((id) => ({
    title: CLUSTER_TITLES[id],
    items: CHD_PAGES.filter((x) => x.cluster === id && chdHref(x.slug) !== d.path).map((x) => ({ label: x.label, href: chdHref(x.slug) })),
  }))
  return {
    ...d,
    sections: secs,
    faqs,
    hub: { heading: "More Chandigarh cab guides", intro: "Every guide below is a separate page with its own fares, routes and planning notes.", groups },
  }
}

export const CHD_DATA: CityPageData[] = RAW.map(withExt)
export const CHD_BY_SLUG: Record<string, CityPageData> = Object.fromEntries(CHD_DATA.map((d) => [d.path.slice(1), d]))

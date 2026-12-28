import type { Section } from "@/src/data/enUsCluster/types"

/**
 * Links between all the Gujarat city pages. To add a city: add it to CITIES here, and it appears
 * on every other Gujarat page. "near" lists the closest cities by road, nearest first.
 */
type City = { name: string; region: string; label: string; note: string; near: string[] }

const CITIES: Record<string, City> = {
  "ahmedabad": { name: "Ahmedabad", region: "Central", label: "Ahmedabad cab service", note: "airport, city hire and Rajasthan trips", near: ["gandhinagar", "nadiad", "anand", "mehsana", "vadodara", "surendranagar"] },
  "gandhinagar": { name: "Gandhinagar", region: "Central", label: "Taxi service in Gandhinagar", note: "Akshardham and GIFT City", near: ["ahmedabad", "mehsana", "nadiad", "anand", "palanpur", "vadodara"] },
  "vadodara": { name: "Vadodara", region: "Central", label: "Vadodara taxi service", note: "Pavagadh and the Statue of Unity", near: ["anand", "nadiad", "bharuch", "ekta-nagar", "ahmedabad", "gandhinagar"] },
  "anand": { name: "Anand", region: "Central", label: "Cab service in Anand", note: "Vidyanagar, Karamsad and Dakor", near: ["nadiad", "vadodara", "ahmedabad", "gandhinagar", "bharuch", "ekta-nagar"] },
  "nadiad": { name: "Nadiad", region: "Central", label: "Nadiad taxi service", note: "Santram Mandir and hospital trips", near: ["anand", "ahmedabad", "vadodara", "gandhinagar", "mehsana", "bharuch"] },
  "ekta-nagar": { name: "Ekta Nagar", region: "South", label: "Statue of Unity cab, Ekta Nagar", note: "Kevadia, the dam and Poicha", near: ["vadodara", "bharuch", "anand", "nadiad", "surat", "navsari"] },
  "surat": { name: "Surat", region: "South", label: "Taxi service in Surat", note: "Mumbai, Saputara and airport runs", near: ["navsari", "bharuch", "valsad", "vapi", "vadodara", "ekta-nagar"] },
  "bharuch": { name: "Bharuch", region: "South", label: "Bharuch and Ankleshwar taxi", note: "Dahej, plants and the Narmada", near: ["surat", "vadodara", "ekta-nagar", "navsari", "anand", "nadiad"] },
  "navsari": { name: "Navsari", region: "South", label: "Navsari cab service", note: "Dandi, Surat and Mumbai airport", near: ["surat", "valsad", "vapi", "bharuch", "vadodara", "ekta-nagar"] },
  "valsad": { name: "Valsad", region: "South", label: "Cab service in Valsad", note: "Tithal beach and hill towns", near: ["vapi", "navsari", "surat", "bharuch", "ekta-nagar", "vadodara"] },
  "vapi": { name: "Vapi", region: "South", label: "Taxi service in Vapi", note: "Daman, Silvassa and Mumbai", near: ["valsad", "navsari", "surat", "bharuch", "ekta-nagar", "vadodara"] },
  "rajkot": { name: "Rajkot", region: "Saurashtra and Kutch", label: "Rajkot cab service", note: "the centre of Saurashtra", near: ["morbi", "jamnagar", "junagadh", "surendranagar", "bhavnagar", "porbandar"] },
  "jamnagar": { name: "Jamnagar", region: "Saurashtra and Kutch", label: "Jamnagar taxi service", note: "the road to Dwarka", near: ["rajkot", "morbi", "porbandar", "dwarka", "junagadh", "surendranagar"] },
  "dwarka": { name: "Dwarka", region: "Saurashtra and Kutch", label: "Dwarka taxi service", note: "Nageshwar and Bet Dwarka", near: ["porbandar", "jamnagar", "junagadh", "rajkot", "morbi", "somnath"] },
  "somnath": { name: "Somnath", region: "Saurashtra and Kutch", label: "Cab service in Somnath", note: "Jyotirlinga, Gir and Diu", near: ["junagadh", "porbandar", "rajkot", "jamnagar", "dwarka", "morbi"] },
  "junagadh": { name: "Junagadh", region: "Saurashtra and Kutch", label: "Junagadh cab service", note: "Girnar and Sasan Gir", near: ["somnath", "rajkot", "porbandar", "jamnagar", "morbi", "surendranagar"] },
  "porbandar": { name: "Porbandar", region: "Saurashtra and Kutch", label: "Porbandar taxi service", note: "Kirti Mandir and the coast road", near: ["dwarka", "junagadh", "jamnagar", "somnath", "rajkot", "morbi"] },
  "bhavnagar": { name: "Bhavnagar", region: "Saurashtra and Kutch", label: "Bhavnagar cab service", note: "Palitana and Alang", near: ["surendranagar", "ahmedabad", "anand", "nadiad", "rajkot", "gandhinagar"] },
  "surendranagar": { name: "Surendranagar", region: "Saurashtra and Kutch", label: "Surendranagar taxi service", note: "Chotila and the Little Rann", near: ["rajkot", "morbi", "ahmedabad", "gandhinagar", "mehsana", "nadiad"] },
  "morbi": { name: "Morbi", region: "Saurashtra and Kutch", label: "Taxi service in Morbi", note: "the tile factories and Rajkot", near: ["rajkot", "jamnagar", "surendranagar", "junagadh", "bhuj", "mehsana"] },
  "bhuj": { name: "Bhuj", region: "Saurashtra and Kutch", label: "Bhuj cab service", note: "White Rann, Mandvi and Dholavira", near: ["morbi", "rajkot", "jamnagar", "surendranagar", "junagadh", "mehsana"] },
  "mehsana": { name: "Mehsana", region: "North", label: "Mehsana taxi service", note: "Modhera, Patan and Bahucharaji", near: ["gandhinagar", "palanpur", "ahmedabad", "nadiad", "surendranagar", "anand"] },
  "palanpur": { name: "Palanpur", region: "North", label: "Palanpur cab service", note: "Ambaji and Mount Abu", near: ["mehsana", "gandhinagar", "ahmedabad", "nadiad", "surendranagar", "anand"] },
}

const PREFIX = "/cab-service-in-"
const slugOf = (path: string) => path.replace(PREFIX, "")
const item = (slug: string) => ({ href: PREFIX + slug, label: CITIES[slug].label, note: CITIES[slug].note })

/** Nearest cities first, then every other Gujarat city by region. Null for pages outside the list. */
export function gujaratLinks(path: string) {
  const self = slugOf(path)
  const city = CITIES[self]
  if (!city) return null
  const rest = Object.keys(CITIES).filter((s) => s !== self && !city.near.includes(s))
  const regions = [...new Set(rest.map((s) => CITIES[s].region))]
  return {
    near: city.near.map(item),
    regions: regions.map((region) => ({ region, items: rest.filter((s) => CITIES[s].region === region).map(item) })),
  }
}

const WORDS = Object.entries(CITIES).flatMap(([slug, c]) =>
  (slug === "ekta-nagar" ? ["Statue of Unity", "Ekta Nagar", "Kevadia"] : [c.name]).map((word) => ({ slug, word }))
)

/** Turns the first plain mention of each other Gujarat city into a link: one per paragraph, ten per page. */
export function withCityLinks(sections: Section[], path: string): Section[] {
  const self = slugOf(path)
  if (!CITIES[self]) return sections
  const done = new Set([self])
  // Cities the writer has already linked by hand.
  for (const m of JSON.stringify(sections).matchAll(/\]\(\/cab-service-in-([a-z-]+)\)/g)) done.add(m[1])
  let added = 0
  const link = (text: string) => {
    if (added >= 10 || text.includes("](")) return text
    // Odd pieces are bold text, which cannot hold a link.
    const parts = text.split(/(\*\*.+?\*\*)/)
    for (let i = 0; i < parts.length; i += 2) {
      const hits = WORDS.filter((w) => !done.has(w.slug))
        .map((w) => ({ ...w, at: parts[i].search(new RegExp(`\\b${w.word}\\b`)) }))
        .filter((w) => w.at >= 0)
        .sort((a, b) => a.at - b.at)
      if (!hits.length) continue
      const { slug, word, at } = hits[0]
      parts[i] = `${parts[i].slice(0, at)}[${word}](${PREFIX}${slug})${parts[i].slice(at + word.length)}`
      done.add(slug)
      added++
      return parts.join("")
    }
    return text
  }
  return sections.map((s) => ({ ...s, blocks: s.blocks.map((b) => (b.t === "p" ? { ...b, text: link(b.text) } : b)) }))
}

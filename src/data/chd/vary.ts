import type { Block, Section } from "@/src/data/enUsCluster/types"

/** Phrase groups that recur on many cluster pages; each page picks its own wording deterministically. */
const GROUPS: [string, string[]][] = [
  ["They are shown as separate lines at current rates, so you see each item before you pay.", [
    "Each of these appears as its own line in the quote, at the rates in force on your date.",
    "You see every one of them itemised before you pay, at current rates.",
    "They are listed line by line at today's rates, and nothing is added after you confirm.",
    "The quote breaks them out separately, so you can check each amount before paying.",
    "They sit on their own lines in the fare breakup, priced at current rates.",
  ]],
  ["Receive the driver's name, phone number and car plate before you travel.", [
    "The driver's name, number and car plate reach you before the ride.",
    "Before you leave, you get the driver's name, phone number and the car's plate.",
    "We send the driver's details and the plate number ahead of your trip.",
    "Expect the driver's name, contact number and vehicle plate before departure.",
    "Keep the message with the driver's name, number and plate; it arrives before the trip.",
  ]],
  ["Enter the route in the search box, and the one-way option appears with its fare if it is available.", [
    "Type the route into the search box; if a one-way fare exists for your date, it shows up there.",
    "Search the route, and any available one-way fare is displayed with the quote.",
    "Put the route in the search box and check whether a one-way option is listed for your date.",
    "A search on the route shows the one-way fare when one is available.",
    "Run the route through the search box; one-way pricing is shown if the date allows it.",
  ]],
  ["Enter the route in the search box, and the quote appears before you pay.", [
    "Search the route, and the quote is shown before any payment.",
    "Type the route in the search box and read the quote before you pay.",
    "The quote appears as soon as you search the route, ahead of payment.",
    "Put the route in the search box; the fare is shown before you commit.",
    "Check the route in the search box to see the quote first.",
  ]],
  ["Share the driver's details with someone at home.", [
    "Pass the driver's details to someone at home.",
    "Send the driver's number to a family member.",
    "Let a friend or relative have the driver's details.",
    "Keep someone at home informed with the driver's name and number.",
    "Tell a person at home who is driving you, and share the number.",
  ]],
  ["Driver allowance, tolls, parking and state taxes are listed separately.", [
    "Driver allowance, tolls, parking and any state tax come as separate lines.",
    "The driver's allowance, toll plazas, parking and state taxes are quoted on their own lines.",
    "Allowance, tolls, parking and state taxes are not folded into the base figure.",
    "Tolls, parking, the driver's allowance and state taxes are itemised apart from this number.",
    "Extras such as allowance, tolls, parking and state tax are shown separately.",
  ]],
  ["The table shows the indicative base distance charge for a round trip, calculated as twice the route distance at the published per-kilometer rate.", [
    "In the table, the round trip is priced as twice the one-way distance at the published per-kilometer rate, which gives an indicative base charge.",
    "The figures below are an indicative base charge: double the one-way kilometers, multiplied by the published rate.",
    "For a rough number, the table doubles the route distance and applies the published per-kilometer rate.",
    "The base charge in the table is the return distance, which is twice the route length, at the published rate.",
    "Below is an indicative base figure, worked out as two times the route distance at the published per-kilometer rate.",
  ]],
  ["We confirm the exact car when your booking is accepted.", [
    "The exact car is confirmed once your booking is accepted.",
    "You learn the exact model when we accept the booking.",
    "We name the exact car when the booking is confirmed.",
    "The final car is assigned when we accept your request.",
    "Your booking confirmation names the exact car.",
  ]],
  ["Approximate distances; the exact route varies with your pickup and drop.", [
    "Distances are approximate and shift with your pickup and drop.",
    "Figures are rounded; your own pickup and drop change the exact distance.",
    "Rounded distances; the real route depends on where you start and finish.",
    "Approximate figures only, since the route depends on your addresses.",
    "These are rough distances that vary by pickup and drop point.",
  ]],
  ["A 15% advance confirms the booking.", [
    "You pay a 15% advance to confirm.",
    "A 15% advance locks the booking.",
    "The booking is confirmed with a 15% advance.",
    "Paying 15% in advance confirms your ride.",
    "A 15% payment up front confirms the reservation.",
  ]],
  ["Read the fare lines and pay the advance.", [
    "Go through the fare lines and pay the advance.",
    "Check each fare line, then pay the advance.",
    "Review the fare breakup and pay the advance to confirm.",
    "Read the breakup and settle the advance.",
    "Look over the fare lines, then pay the advance.",
  ]],
]

function hash(s: string) {
  let h = 5381
  for (let i = 0; i < s.length; i++) h = ((h << 5) + h + s.charCodeAt(i)) >>> 0
  return h
}

export function vary(text: string, seed: string): string {
  let out = text
  for (const [from, opts] of GROUPS) {
    if (!out.includes(from)) continue
    const pick = opts[hash(seed + from) % opts.length]
    out = out.split(from).join(pick)
  }
  return out
}

export function varyBlocks(blocks: Block[], seed: string): Block[] {
  return blocks.map((b) => {
    if (b.t === "p" || b.t === "h3") return { ...b, text: vary(b.text, seed) }
    if (b.t === "ol") return { ...b, items: b.items.map((x) => vary(x, seed)) }
    if (b.t === "table") return { ...b, rows: b.rows.map((r) => r.map((c) => vary(c, seed))), caption: b.caption ? vary(b.caption, seed) : b.caption }
    return b
  })
}

export function varySections(sections: Section[], seed: string): Section[] {
  return sections.map((s) => ({ ...s, blocks: varyBlocks(s.blocks, seed) }))
}

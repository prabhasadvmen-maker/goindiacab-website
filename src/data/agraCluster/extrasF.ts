import { RATE, est } from "./facts"
import type { Extra } from "./extrasA"

const p = (h2: string, text: string) => ({ h2, blocks: [{ t: "p" as const, text }] })

export const extrasF: Record<string, Extra> = {
  "delhi-to-agra-ertiga-taxi": {
    sections: [p("Ertiga for small office groups", "Teams of four to six colleagues often prefer one Ertiga to two sedans for a client visit or a Saturday outing to Agra. Everyone travels together, the cost per head is lower, and planning is simpler with a single driver. GST invoices are available for company bookings. For city meetings, see our [Ertiga cab in Delhi](/delhi/ertiga-cab-service) or the [Kia Carens taxi](/delhi/kia-carens-cab-service).")],
    faqs: [],
  },
  "delhi-to-agra-innova-crysta-taxi": {
    sections: [p("Booking a Crysta for overseas family visitors", "Relatives visiting from abroad usually arrive with heavy luggage and jet lag. A Crysta collected straight from the airport, with captain seats for the elders and room for every suitcase, makes their first trip to the Taj far easier. Share the flight details and the Agra hotel, and the driver will handle the rest.")],
    faqs: [],
  },
  "delhi-to-agra-tempo-traveller": {
    sections: [p("Cancellation and changes for groups", "Group plans change: headcounts drop, dates move. Tell us as early as possible. A smaller vehicle can often be swapped in if numbers fall well before the travel date. The exact cancellation and change terms are on your booking confirmation, so share them with your group's organiser.")],
    faqs: [],
  },
  "delhi-airport-to-agra-taxi": {
    sections: [p("Domestic arrivals connecting to Agra", "If you are flying into Delhi from another Indian city, you will usually land at Terminal 1 or 3. Domestic arrivals are faster through the terminal than international ones, so give the driver your expected exit time. Many domestic travellers land in the morning and reach Agra by early afternoon, leaving time for Agra Fort or Mehtab Bagh the same day.")],
    faqs: [],
  },
  "noida-to-agra-taxi": {
    sections: [
      p("Booking a Noida to Agra taxi in peak season", "From October to March, and over long weekends, Noida residents book early. Families planning a Saturday Taj trip should confirm their car by Wednesday. Office teams booking Tempo Travellers should do so at least a week ahead. Weekday trips usually need only a day's notice for a sedan or Ertiga."),
      p("Noida pickups at night", "Late-night and very early pickups are available from every Noida sector. If your departure is before 6 AM, a night charge may apply, and it is shown in the quote. Leaving Noida at 4 AM gets you to the Taj by sunrise in most seasons."),
    ],
    faqs: [],
  },
  "gurgaon-to-agra-taxi": {
    sections: [
      p("Booking a Gurgaon to Agra taxi in peak season", "Corporate Gurugram drives weekend demand for Agra, with teams and visiting executives booking Innova Crystas and Tempo Travellers from October to March. Book at least three days ahead for cars, and a week ahead for group vehicles and holiday weekends."),
      p("Gurgaon pickups at night", "Very early starts are common from Gurugram because of the longer drive. A 4 AM pickup reaches the Taj around sunrise; a night charge may apply before 6 AM, shown in your quote."),
    ],
    faqs: [],
  },
  "ghaziabad-to-agra-taxi": {
    sections: [
      p("Booking a Ghaziabad to Agra taxi in peak season", "Wedding season, Diwali and the winter holidays bring high demand from Ghaziabad's large residential townships. Families should book three to five days ahead, especially for Ertigas and Innova Crystas. For a Tempo Traveller for a family function, book at least a week in advance."),
      p("Ghaziabad pickups at night", `Early-morning pickups from Ghaziabad are routine. A 4:30 AM start from Indirapuram gets you to the Taj soon after it opens. Driving before 6 AM may carry a night charge, which will be listed in the quote. A same-day sedan trip from Ghaziabad has a base of about ${est(480, RATE.sedan)}.`),
      p("Ghaziabad to Agra for senior citizens", "For elderly parents visiting the Taj, choose an Innova Crysta for easier entry and exit, start around 7 AM rather than at dawn, and limit the day to the Taj and one more sight. Wheelchairs can be requested at the Taj entry. Confirm availability on arrival."),
    ],
    faqs: [],
  },
  "faridabad-to-agra-taxi": {
    sections: [
      p("Booking a Faridabad to Agra taxi in peak season", "Demand from Faridabad peaks during the winter holidays, around Janmashtami and Holi in Mathura and Vrindavan, and on long weekends. Book cars three to five days in advance during these periods, and Tempo Travellers at least a week ahead."),
      p("Faridabad pickups at night", `NH-19 is open around the clock, so very early pickups are straightforward. A 4:30 AM start reaches the Taj around opening time. A night charge may apply before 6 AM and is shown in the quote. A same-day sedan trip from Faridabad has a base of about ${est(420, RATE.sedan)}.`),
      p("Faridabad to Agra for senior citizens", "For elderly travellers, an Innova Crysta and a 7 AM start make the day much easier. NH-19's frequent stops mean washroom breaks are never far away, and the driver can drop elders as close to the Taj entry as the parking rules allow."),
    ],
    faqs: [],
  },
  "delhi-to-agra-distance": {
    sections: [p("Distance for cyclists and bikers", "Two-wheelers and cycles are not permitted on the Yamuna Expressway, so riders use NH-19 through Faridabad, Palwal and Mathura, about 210 km. Plan for a full day by bicycle, or five to six hours by motorcycle with breaks. Ride during daylight, as NH-19 carries heavy truck traffic at night.")],
    faqs: [{ question: "Can I cover Delhi to Agra by bike?", answer: "Yes, but only via NH-19 through Faridabad, Palwal and Mathura, because two-wheelers are not permitted on the Yamuna Expressway. Expect about five to six hours with breaks." }],
  },
  "delhi-to-agra-route-map": {
    sections: [p("Route for motorcycles", "Two-wheelers are not allowed on the Yamuna Expressway. Motorcyclists heading to Agra should take NH-19 via Faridabad, Palwal, Kosi Kalan and Mathura, which is shown as the alternative route on this page. Ride in daylight and take a break every 60 to 90 minutes.")],
    faqs: [{ question: "Can motorcycles use the Yamuna Expressway?", answer: "No. Two-wheelers are not permitted on the expressway; riders should take NH-19 through Faridabad, Palwal and Mathura instead." }],
  },
  "delhi-to-agra-toll-charges": {
    sections: [p("Two-wheelers and toll", "Two-wheelers are not permitted on the Yamuna Expressway, so the expressway toll does not apply to them. On national highways such as NH-19, two-wheelers are generally exempt from toll. Riders heading to Agra take NH-19 instead of the expressway.")],
    faqs: [{ question: "Do motorcycles pay toll on the way to Agra?", answer: "Two-wheelers are not allowed on the Yamuna Expressway, and on national highways such as NH-19 they are generally exempt from toll." }],
  },
  "delhi-to-agra-one-day-trip-guide": {
    sections: [p("Rainy day plan", "If it rains, the Taj's marble gets slippery and the gardens muddy, but the monument is often less crowded and the light can be dramatic. Wear shoes with grip, carry an umbrella, and spend more time in Agra Fort's covered halls. Allow extra driving time, as Agra's low-lying roads flood quickly in heavy showers.")],
    faqs: [],
  },
  "best-time-to-visit-taj-mahal-from-delhi": {
    sections: [p("Best time for a first visit", "For a first visit, aim for a weekday between mid-October and mid-November, or in February. Leave Delhi by 6 AM, or stay the night before for sunrise. Avoid public holidays. This gives you the best combination of weather, light and manageable crowds.")],
    faqs: [],
  },
  "delhi-to-agra-travel-guide": {
    sections: [p("Agra for business travellers", "Agra is a major centre for leather footwear, handicrafts and marble work, and Firozabad's glass industry is close by. Business travellers usually book a sedan or Innova Crysta on a round trip so the car can wait at each factory or office. Many combine a morning of meetings with a late-afternoon visit to the Taj or Mehtab Bagh before driving back.")],
    faqs: [],
  },
}

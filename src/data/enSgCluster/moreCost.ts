import { p, h3, ol, table, type ClusterPage } from "@/src/data/enUsCluster/types"

export const moreCost: Pick<ClusterPage, "sections" | "faqs"> = {
  sections: [
    {
      heading: "What you are paying for",
      blocks: [
        p("A per-kilometre rate can look like pure fuel money until you see what sits inside it. The fare covers the vehicle, its fuel, routine upkeep, commercial permits and insurance, and the time of a driver who knows the roads. The operator also arranges the booking and answers the phone when a flight is late."),
        p("That is why very low offers deserve a question or two. Something has to give: an older car, a driver on very long hours, missing permits or income made up from shop commissions. You do not need the most expensive quote, but you do want one whose numbers add up."),
        h3("Driver hours and your safety"),
        p("A tired driver is the real risk on Indian highways. Plan days that end at a sensible hour, avoid back-to-back overnight runs and allow him a meal break. If you want to travel through the night, say so at booking time so that arrangements can be made instead of being improvised at midnight."),
      ],
    },
    {
      heading: "Worked example 4: Haridwar and Rishikesh over two days",
      blocks: [
        p("A Singapore family wants to see the evening aarti on the Ganges and spend a night by the river. Delhi to [Haridwar](/en-sg/char-dham-yatra-from-singapore) is about 220 km and Rishikesh a little further, so a round trip with local running comes to roughly 500 billable km."),
        table(
          ["Vehicle", "Rate per km", "Distance charge for 500 km"],
          [
            ["Sedan", "₹11", "₹5,500"],
            ["Ertiga", "₹14", "₹7,000"],
            ["Innova Crysta", "₹16", "₹8,000"],
          ],
          "Illustration only. Driver allowance, tolls, parking, state entry tax and GST are added; a daily minimum distance may apply."
        ),
        p("The road crosses from Delhi through Uttar Pradesh into Uttarakhand, so state entry tax is part of this trip. Ask for it to be written into the quote."),
      ],
    },
    {
      heading: "Worked example 5: Amritsar with the Golden Temple",
      blocks: [
        p("[Amritsar](/en-sg/golden-temple-amritsar-trip) is about 450 km from Delhi. By road that is a full day each way, so a three-day plan is realistic: drive there, spend a day with the Golden Temple and the border ceremony, drive back."),
        p("At roughly 1,000 billable km, distance charges are about ₹11,000 in a sedan, ₹14,000 in an Ertiga and ₹16,000 in an Innova Crysta, plus three days of driver allowance, tolls, parking and taxes."),
        p("Compare that with flying or taking a fast train to Amritsar and hiring a local car there. For one or two people the train is often cheaper and quicker. For a family of five with elders and luggage, keeping one car door to door may be worth the difference. We are happy to quote the local-only version too."),
      ],
    },
    {
      heading: "Airport transfers: the smallest booking",
      blocks: [
        p("Not every visit needs a car all day. Many travellers from Singapore book only the arrival and departure and use the metro or app cabs in between."),
        table(
          ["From Delhi Airport T3 to", "Typical drive", "What changes the price"],
          [
            ["Aerocity", "10–15 minutes", "Vehicle size and parking"],
            ["Gurgaon", "30–60 minutes", "Tolls and state entry"],
            ["Central Delhi", "35–60 minutes", "Vehicle size"],
            ["Noida", "60–90 minutes", "Distance, tolls, state entry"],
          ],
          "Transfer fares are quoted for your exact address and arrival time."
        ),
        p("Give the flight number and number of bags. A transfer quoted for two people with cabin bags will not suit a family with five suitcases, and changing the car at midnight is difficult."),
        h3("Late arrivals"),
        p("Flights from Changi often land late in the evening or after midnight. Ask whether a night charge applies to your pickup time so that it appears in the quote rather than on the receipt."),
      ],
    },
    {
      heading: "Comparing with what you pay in Singapore",
      blocks: [
        p("Visitors are often surprised that a car and driver for a whole day in Delhi can cost about what a few longer taxi rides would at home. The comparison is useful but incomplete, because the two services are built differently."),
        table(
          ["", "Singapore habit", "India with a driver"],
          [
            ["Unit of payment", "Each ride, metered or app-priced", "Day package or distance"],
            ["Waiting", "You find a new ride", "The car waits for you"],
            ["Luggage between stops", "Carried with you", "Stays in the car"],
            ["Tips", "Uncommon", "Customary, not compulsory"],
            ["Extras", "Surcharges on the meter", "Tolls, parking, tax listed in the quote"],
          ],
          "Match the service to the day, not to the habit."
        ),
      ],
    },
    {
      heading: "Changes, cancellations and disputes",
      blocks: [
        p("Plans move. Flights are rescheduled, a meeting is added, a relative falls ill. The cheapest booking is the one whose rules you understood before anything changed."),
        ol(
          "Ask how much notice is needed to change the date without a charge.",
          "Ask what happens to your advance if you cancel.",
          "Ask what happens if your flight is delayed by several hours.",
          "Keep agreed changes in writing on WhatsApp.",
          "At the end of the trip, check hours, kilometres and extras against the quote before paying the balance."
        ),
        p("If a figure looks wrong, raise it politely and ask for the log. Most differences come from extra kilometres nobody noticed adding up, and a written quote makes them quick to resolve."),
      ],
    },
    {
      heading: "A template message for your quote request",
      blocks: [
        p("A complete first message gets a complete first answer. Copy this list, fill it in and send it."),
        ol(
          "Travel dates and arrival and departure flight numbers.",
          "Number of adults and children, and number of large bags.",
          "Hotel or home addresses in India.",
          "Day-by-day plan, even if rough.",
          "Preferred car, or ask for our suggestion.",
          "Whether you want an English-comfortable driver.",
          "Invoice details if a company is paying."
        ),
        p("We reply with the vehicle, the basis of charging, what is included and what is extra. If something in the reply is unclear, ask before paying the advance."),
      ],
    },
  ],
  faqs: [
    { question: "How much is a car with driver for a week in India?", answer: "It depends on distance. Seven city days on 8 hour packages start at about ₹14,000 in a sedan before extras. A week of touring is billed per km, so send the route for a figure." },
    { question: "Is one-way cheaper than a round trip?", answer: "A one-way fare is lower than a round trip but more than half of it, because the car has to return." },
    { question: "Are night charges applied for airport pickups?", answer: "They may be, depending on the time. Ask for them to be shown in your quote." },
    { question: "Can I get an invoice for my company?", answer: "Yes. Send the company details when you book and ask for extras to be itemised." },
  ],
}

import { p, h3, ol, table, type ClusterPage } from "@/src/data/enUsCluster/types"
import { PHOTO } from "@/src/data/enUsCluster/photos"
import { WA, localRatesTable, outstationRatesTable } from "@/src/data/enUsCluster/shared"

export const driverCost: ClusterPage = {
  slug: "private-driver-in-india-cost",
  navTitle: "Private driver cost in India",
  navNote: "Hourly packages, per-km rates, extra charges and worked budgets",
  metaTitle: "Private Driver in India Cost 2026 – from ₹2,000/Day",
  metaDescription: "What a private driver in India costs Singapore visitors: Delhi day packages from ₹2,000, outstation from ₹11/km, extra charges, tips and examples.",
  h1: "Private Driver in India Cost",
  h1Tagline: "Real Rates and Worked Budgets for Singapore Visitors",
  ctaHeading: "Ask for your own fare breakup",
  primaryKeyword: "private driver in india",
  intro: "Singapore taxi fares are metered and predictable. Hiring a car with a driver in India works differently: you pay by the **day package** or by the **kilometre**, and a few charges sit outside the headline rate. This page shows our published numbers and works through real trips. [Ask for a quote](" + WA + ") with your schedule.",
  quick: {
    q: "How much does a private driver cost in India per day?",
    a: "In Delhi NCR, a sedan with driver starts at **₹2,000 for 8 hours and 80 km**, an Ertiga at ₹2,500 and an Innova Crysta at ₹3,500. For trips between cities, the rate starts at **₹11 per km** for a sedan and ₹16 per km for an Innova Crysta. Tolls, parking, state tax, night charges and GST are extra unless your quote says otherwise.",
  },
  photos: [PHOTO.besideCar, PHOTO.airportInnova, PHOTO.redStone],
  photoAt: [3, 8],
  sections: [
    {
      heading: "Two ways of charging, and when each applies",
      blocks: [
        p("Almost every chauffeured car quote in North India is one of two types. A **local package** buys a block of hours and kilometres inside one city region. An **outstation** fare covers travel between cities and is built around distance. Knowing which one you are looking at prevents most billing surprises."),
        table(
          ["", "Local package", "Outstation fare"],
          [
            ["Used for", "Meetings, sightseeing, family visits in Delhi NCR", "Agra, Jaipur, Haridwar, Punjab and beyond"],
            ["Basis", "8 hours/80 km or 10 hours/100 km", "Kilometres travelled, pickup to return"],
            ["Waiting", "Included within the hours", "Included while you sightsee"],
            ["Overrun", "Extra km and extra hours", "Extra km"],
            ["Driver allowance", "Usually not for a day package", "Applies on outstation trips"],
          ],
          "Your written quote states which basis applies."
        ),
        p("Point-to-point transfers, such as an airport run, are a third, simpler case: one fixed price from the terminal to your address."),
      ],
    },
    {
      heading: "Delhi NCR day package rates",
      blocks: [
        localRatesTable(),
        p("The package clock and odometer count from pickup. A business visitor with three meetings between Gurgaon and central Delhi will usually fit inside 8 hours and 80 km, but a round trip from Noida to Gurgaon plus dinner in South Delhi can push past it. When in doubt, book the 10-hour, 100 km package."),
        h3("Which package should you choose?"),
        table(
          ["Your day", "Package that usually fits"],
          [
            ["Airport pickup, one meeting, hotel", "8 hours / 80 km"],
            ["Full sightseeing in Delhi", "8 hours / 80 km"],
            ["Meetings in Gurgaon and Noida with dinner", "10 hours / 100 km"],
            ["Wedding functions until late", "10 hours plus extra hours; ask about night charges"],
          ],
          "Share your addresses and we will say which is cheaper."
        ),
      ],
    },
    {
      heading: "Outstation per-kilometre rates",
      blocks: [
        outstationRatesTable(),
        p("Kilometres are counted for the whole journey, including the car's return leg where it applies. That is why a one-way drop is not simply half the price of a round trip. Operators also commonly apply a **minimum distance per day** on multi-day outstation hire, so a quiet rest day in [Jaipur](/en-sg/jaipur-rajasthan-road-trip) is not free. Ask what the minimum is and how days are counted."),
      ],
    },
    {
      heading: "Charges outside the headline rate",
      blocks: [
        p("This is the section to read twice. A low rate with many additions can cost more than a higher all-in figure. Ask every provider, including us, to list these."),
        table(
          ["Charge", "What it is", "What to ask"],
          [
            ["Tolls", "Paid at highway booths", "Included or paid as incurred?"],
            ["Parking", "Airport, monument and market parking", "Who pays at the gate?"],
            ["State entry tax", "Charged when a commercial car enters another state", "Is it in the quote?"],
            ["Driver allowance", "For the driver on outstation or long days", "Amount per day or night?"],
            ["Night charge", "Driving late at night", "Which hours count?"],
            ["GST", "Government tax on the service", "Added on top or included?"],
          ],
          "A good quote answers all six before you pay."
        ),
        h3("Airport parking"),
        p("At Delhi Airport there is a parking or entry charge when a car waits to meet you. It is small but real, and worth knowing about so it does not feel like an add-on at the kerb."),
      ],
    },
    {
      heading: "Worked example 1: two business days in Gurgaon",
      blocks: [
        p("A consultant lands from Singapore on Monday night, has meetings on Tuesday and Wednesday and flies home on Wednesday night."),
        table(
          ["Item", "Sedan", "Innova Crysta"],
          [
            ["Tuesday, 10 hours / 100 km", "₹2,400", "₹4,000"],
            ["Wednesday, 10 hours / 100 km", "₹2,400", "₹4,000"],
            ["Package subtotal", "₹4,800", "₹8,000"],
          ],
          "Airport transfers, tolls, parking, extra hours or km and GST are added as applicable."
        ),
        p("If Wednesday ends with a drive straight to the airport and the total passes 10 hours, extra time is billed at the agreed rate. Our [business travel and airport transfer guide](/en-sg/delhi-business-travel-airport-transfer) covers this pattern. Sending the flight time in advance lets us quote the day correctly instead of adjusting it afterwards."),
      ],
    },
    {
      heading: "Worked example 2: a family day of visits",
      blocks: [
        p("Grandparents, two parents and two children want to see relatives in Dwarka, Rohini and Lajpat Nagar in one day. These areas are far apart, so the kilometres matter more than the hours."),
        p("Six people need an Ertiga at the least, and an Innova Crysta is more comfortable with elders. A 10-hour, 100 km package is **₹3,000** for the Ertiga and **₹4,000** for the Crysta. If the loop reaches 120 km, the extra 20 km adds ₹300 in the Ertiga at ₹15 per km, or ₹400 in the Crysta at ₹20 per km."),
        p("Planning the visits in a geographic order saves more money than negotiating the rate. Send the addresses and your driver can suggest the sequence."),
      ],
    },
    {
      heading: "Worked example 3: Agra, and a three-city loop",
      blocks: [
        h3("Same-day Taj Mahal"),
        p("Our published Delhi to Agra same-day round trip is **₹5,311** in a sedan, **₹6,464** in an Ertiga and **₹8,385** in an Innova Crysta, with driver allowance and GST included; tolls, parking and entry tax are extra. The [Taj Mahal day trip guide](/en-sg/taj-mahal-day-trip-from-delhi) shows the timings."),
        h3("Delhi, Agra and Jaipur"),
        p("Treat the loop as about 800 billable km. Distance charges come to roughly ₹8,800 in a sedan, ₹11,200 in an Ertiga and ₹12,800 in a Crysta, before driver allowance, tolls, parking, state tax and GST. A daily minimum can raise the total if you linger. See the [Golden Triangle guide](/en-sg/golden-triangle-tour-with-driver-from-singapore) for itineraries."),
      ],
    },
    {
      heading: "How to read rupee prices from Singapore",
      blocks: [
        p("We quote and bill in **Indian rupees**. When you pay by card, your bank converts the amount to Singapore dollars at its own rate and may add a foreign transaction fee. We do not set that rate, so check your bank's terms or a current converter before comparing with a Singapore-dollar offer."),
        p("Some agencies quote in foreign currency with a margin built into the conversion. Comparing in rupees keeps every offer on the same footing."),
        h3("Advance and balance"),
        p("A part payment, 15% on our bookings, confirms the car. The balance is paid as stated in your confirmation. Ask for the cancellation and date-change terms in writing, and keep the receipt."),
      ],
    },
    {
      heading: "Tipping your driver",
      blocks: [
        p("Tipping is not compulsory, and no driver should demand it. It is, however, customary for good service in India, which may feel unfamiliar coming from Singapore, where tipping is uncommon."),
        table(
          ["Situation", "What visitors often give"],
          [
            ["Airport transfer", "Round up or a small note"],
            ["Full day in the city", "A few hundred rupees if pleased"],
            ["Multi-day trip", "A few hundred rupees per day, handed over at the end"],
          ],
          "A guide to custom, not a charge. Give what the service deserves."
        ),
        p("Give the tip directly to the driver in cash. If something went wrong, tell us; a clear complaint helps more than a silent smaller tip."),
      ],
    },
    {
      heading: "Private driver, app cab or self-drive?",
      blocks: [
        table(
          ["Option", "Strengths", "Limits"],
          [
            ["Car with driver", "Waits for you, one car all day, handles parking", "Pay for idle time within the package"],
            ["App cab", "Cheap for single short rides", "Wait for each ride; surge pricing; hard with luggage or elders"],
            ["Self-drive", "Freedom on your own schedule", "Unfamiliar traffic; licence and insurance rules apply"],
            ["Metro", "Fast and very cheap in Delhi", "Crowded at peak; last-mile transfer needed"],
          ],
          "Mix them: metro for one errand, a hired car for the heavy days."
        ),
        p("For a single short ride, an app cab is likely cheaper than any package, and we would rather say so. A driver earns their fee when you have several stops, tight timings, luggage or family members who should not be standing on a pavement."),
        p("Self-drive is rarely worth it for a short visit. Visitors need an International Driving Permit along with their Singapore licence, and Delhi traffic is a hard place to learn local habits."),
      ],
    },
    {
      heading: "Choosing a vehicle without overpaying",
      blocks: [
        table(
          ["Passengers and bags", "Economical choice", "Comfort choice"],
          [
            ["1–2 with cabin bags", "Sedan", "Sedan"],
            ["3 with check-in luggage", "Sedan", "Ertiga"],
            ["4–5 with luggage", "Ertiga", "Innova Crysta"],
            ["6 adults", "Innova Crysta", "Two cars or Tempo Traveller"],
            ["8–12", "12-seat Tempo Traveller", "16-seat Tempo Traveller"],
          ],
          "Luggage decides the car more often than seats do."
        ),
        p("Upgrading for the long drive days and using a sedan for city errands can be sensible on a week-long visit. Ask us to quote each day separately so you can see the difference."),
      ],
    },
    {
      heading: "How to check that a quote is fair",
      blocks: [
        ol(
          "Confirm the car model, not only \"sedan\" or \"SUV\".",
          "Ask how many hours and kilometres are included, and the price beyond them.",
          "Get the list of extras: tolls, parking, state tax, allowance, night charge and GST.",
          "For outstation trips, ask about the daily minimum distance.",
          "Check the advance amount and refund terms.",
          "Ask for the driver's name, phone number and vehicle number before travel.",
          "Make sure the vehicle is a commercial taxi with a yellow or black-and-yellow plate or the equivalent permit."
        ),
        p("Be cautious with a price far below others. It may exclude most of the items above, or rely on commissions from shop visits."),
      ],
    },
    {
      heading: "Ways to keep the cost down",
      blocks: [
        ol(
          "Group meetings by area so that the car is not crossing the city twice.",
          "Book a transfer only, not a full day, when you have a single fixed destination.",
          "Choose the car by real luggage, not by habit.",
          "Plan a round trip instead of two one-way bookings on the same day.",
          "Avoid late-night returns when a slightly earlier start gives the same visit.",
          "Send the full schedule at once so one quote covers everything."
        ),
        p("The cheapest saving is often time. A 6 AM departure for Agra avoids both traffic and the extra hours it causes."),
      ],
    },
    {
      heading: "What affects the price on your dates",
      blocks: [
        p("The published rates are a base. The total for a particular trip moves with a handful of things that you can often control."),
        table(
          ["Factor", "Effect on total", "Can you influence it?"],
          [
            ["Distance", "The largest part of an outstation fare", "Yes, by ordering stops sensibly"],
            ["Vehicle size", "A Crysta costs more per km than a sedan", "Yes, match it to real luggage"],
            ["Number of days", "Adds allowance and daily minimums", "Partly, by avoiding idle days"],
            ["Time of day", "Night driving may add a charge", "Yes, start earlier"],
            ["Route", "Tolls and state tax differ by road", "Sometimes"],
            ["Season and festivals", "Cars are in heavy demand", "Book earlier"],
          ],
          "Ask us to show the effect of a change before you decide."
        ),
        p("Wedding season in Delhi, roughly the cooler months on auspicious dates, and long festival weekends are the times when cars are hardest to find. If your Singapore trip is built around a family event on such a date, confirm the car as soon as the date is fixed."),
      ],
    },
    {
      heading: "Invoices, payment records and company travel",
      blocks: [
        p("Business travellers usually need paperwork that their finance team accepts. Tell us at the time of booking, not after the trip."),
        ol(
          "Give the company name, address and any tax number you want shown.",
          "Say whether you need one invoice for the whole visit or one per day.",
          "Ask for extras such as tolls and parking to be itemised.",
          "Keep your payment confirmation and the card statement showing the Singapore-dollar amount.",
          "Note personal legs separately if your company will not pay for sightseeing."
        ),
        p("A driver's log of start and end times and odometer readings is the simplest way to settle any question about extra hours or kilometres. Check the figures with the driver at the end of each day, while both of you remember the route."),
      ],
    },
    {
      heading: "What good service should look like",
      blocks: [
        p("Price is only half of value. For the fare you pay, it is reasonable to expect a clean, air-conditioned car, a driver who arrives a little early, seat belts that work, and clear communication when traffic changes the plan."),
        p("It is not reasonable for a driver to insist on a shop, restaurant or hotel you did not ask for, or to request extra cash for items already in your quote. If that happens, message our team with the details while the trip is still running so that it can be addressed."),
        p("Ask for a driver with comfortable English if that matters to you. For monument history, hire a licensed guide; a driver's job is to get you there safely and on time."),
        p("For pickup arrangements and more on travelling from Singapore, see the [Delhi taxi with driver page](/en-sg/private-car-with-driver-delhi-india) and the [India visa and first trip guide](/en-sg/india-visa-first-trip-guide-for-singaporeans)."),
      ],
    },
  ],
  faqs: [
    { question: "What is the cheapest car with driver in Delhi?", answer: "A sedan on an 8 hour, 80 km package, from ₹2,000. Tolls, parking and GST are added as applicable." },
    { question: "How much is an Innova with driver per day?", answer: "In Delhi NCR, a Toyota Innova is ₹3,000 and an Innova Crysta ₹3,500 for 8 hours and 80 km. Outstation, the Innova Crysta is ₹16 per km." },
    { question: "Is fuel included?", answer: "Yes. The package or per-km rate includes the car, fuel and driver. Tolls, parking, taxes and allowances are listed separately unless your quote states otherwise." },
    { question: "Do I pay for the driver's hotel and meals?", answer: "On outstation trips this is covered by the driver allowance in your quote. You do not need to book the driver a room unless your quote says so." },
    { question: "What happens if my meeting runs over?", answer: "Extra hours and kilometres beyond the package are charged at the agreed rates. Ask for those rates before the day starts." },
    { question: "Can I pay in Singapore dollars?", answer: "Fares are in Indian rupees. A card payment is converted by your bank, which may add its own fee." },
    { question: "Is tipping expected in India?", answer: "It is customary for good service but never compulsory. Give it directly to the driver." },
    { question: "Can a Singaporean drive in India instead?", answer: "Foreign visitors generally need an International Driving Permit together with their home licence. For a short trip, a car with driver is usually simpler." },
    { question: "How much advance do I pay?", answer: "15% confirms the booking. The balance is paid as agreed in your confirmation." },
    { question: "Can one driver stay with us for the whole trip?", answer: "Yes, multi-day bookings normally keep the same car and driver. Tell us the full schedule when you ask for a quote." },
  ],
  related: ["taj-mahal-day-trip-from-delhi", "golden-triangle-tour-with-driver-from-singapore", "india-visa-first-trip-guide-for-singaporeans"],
}

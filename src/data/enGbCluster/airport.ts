import { p, h3, ol, table, type ClusterPage } from "@/src/data/enUsCluster/types"
import { PHOTO } from "@/src/data/enUsCluster/photos"
import { WA, localRatesTable, outstationRatesTable } from "@/src/data/enUsCluster/shared"

export const airport: ClusterPage = {
  slug: "delhi-airport-taxi-from-uk",
  navTitle: "Delhi airport taxi",
  navNote: "Meeting your driver at Terminal 3, night arrivals, phones, bags and fares",
  metaTitle: "Delhi Airport Taxi Booking from UK – ₹11/km",
  metaDescription:
    "Book a Delhi airport taxi from the UK: driver meets you at Terminal 3, onward trips from ₹11/km. Night arrival tips, car sizes and FAQs by Go India Cab.",
  h1: "Landing from Britain? Your Delhi Airport Taxi",
  ctaHeading: "Send us your flight number",
  primaryKeyword: "delhi airport taxi",
  intro:
    "After eight or nine hours in the air, the last thing you want is to haggle on a pavement. A pre-booked **Delhi airport taxi** means a named driver, a known car and a price agreed while you were still at home. Here is how the pickup works for travellers arriving from the UK, step by step.",
  quick: {
    q: "Can I book a Delhi airport taxi from the UK?",
    a: "Yes. Send your **flight number, arrival date, destination and luggage count** by WhatsApp. You get a written quote and, once confirmed with a **15% advance**, the driver's name, phone number and car registration. Onward journeys start at **₹11 per km**; a Delhi day package starts at **₹2,000**.",
  },
  photos: [PHOTO.airportSign, PHOTO.airportWelcome, PHOTO.airportTempo],
  photoAt: [2, 11],
  sections: [
    {
      heading: "Pre-booked car or a taxi at the rank?",
      blocks: [
        p("Delhi airport has official prepaid taxi counters and app-based cabs, and both can be perfectly good. They suit a traveller with one bag, a working Indian payment method and a simple hotel address. A pre-booked car earns its place when the flight lands at an awkward hour, when you have children or older relatives, when the suitcases are many, or when your destination is outside Delhi altogether."),
        table(
          ["Option", "Works well when", "Watch out for"],
          [
            ["Prepaid counter", "Solo, light luggage, city address", "Queues and small vehicles"],
            ["App cab", "You have data and a payment method", "Pickup zone walk and cancellations"],
            ["Pre-booked driver", "Night arrival, family, long onward drive", "Needs your correct flight details"],
          ],
          "A general comparison, not a criticism of any service."
        ),
        p("What you should never do is accept a ride from someone who approaches you inside or just outside the terminal. Claims that your hotel has closed, a road is blocked or your booking was cancelled are old tricks. Ring your hotel or us to check."),
      ],
    },
    {
      heading: "Which terminal will you arrive at?",
      blocks: [
        p("Long-haul flights from London, and most international connections from Manchester, Birmingham, Edinburgh and Glasgow through the Gulf or Europe, arrive at **Terminal 3** of Indira Gandhi International Airport. If you connect through another Indian city such as Mumbai, you will clear some formalities there and may land in Delhi at a domestic terminal."),
        p("Terminal numbers and airline allocations can change, so check your ticket or the airport's website a day or two before travel. When booking, send us the full flight number of the **leg that lands in Delhi**, not only the first leg out of Britain."),
        p("Delhi's traveller-heavy season brings works and lane changes around the forecourt from time to time. That is why the meeting point is confirmed close to your travel date and not fixed months in advance."),
      ],
    },
    {
      heading: "Step by step: from aircraft door to car door",
      blocks: [
        ol(
          "Follow signs to immigration. Have your passport and [visa](/en-gb/india-visa-for-uk-citizens) or OCI card ready, plus the onward address.",
          "Complete any arrival formality currently required; check the rules before you fly.",
          "Collect bags from the belt shown for your flight. Count them before leaving.",
          "Visit an ATM or currency desk if you want rupees; take only what you need for the first day.",
          "Connect your phone and message the driver that you are approaching customs.",
          "Walk out to the agreed arrivals point and look for your name or our sign.",
          "Match the car registration with your confirmation, load up and go."
        ),
        p("Complete the [India e-Arrival Card online](/blog/india-e-arrival-card) and the Air Suvidha health form before you leave home; both are free."),
        p("The whole process commonly takes 45 to 90 minutes. When several long-haul flights arrive together, immigration queues stretch. Do not worry about the clock; keep the driver informed and he will be at the point when you come out."),
      ],
    },
    {
      heading: "Staying in touch when your UK phone is new to India",
      blocks: [
        p("Most airport confusion is really phone confusion. Before leaving the UK, switch on international roaming or add an India bundle, and check what your network charges per day, as rates vary widely. An eSIM bought in advance is another route if your handset supports it."),
        p("Airport Wi-Fi is available, but its sign-in may ask for a code sent by text, which fails if your number cannot receive messages abroad. Save the driver's number with the **+91** prefix so that WhatsApp finds it. Take a screenshot of the booking confirmation in case you have no signal at all."),
        p("Carry a printed copy too. A dead battery after a film-heavy flight is very common, and a sheet of paper with the car number never needs charging."),
      ],
    },
    {
      heading: "Night and early-morning arrivals",
      blocks: [
        p("Delhi's airport is busy all night, so there is nothing unusual about meeting a car at 1 am. Ask in advance whether a night charge applies and see it written in the quote. Tell your hotel you are arriving after midnight; some properties release rooms or ask for early check-in payment."),
        p("A common trap: a booking for a room on the date you land at 2 am may need to be made for the **previous night**, because the hotel day starts the afternoon before. Check this when you reserve, or you may find your room is not ready until noon."),
        p("Heading straight to Agra, Jaipur or Punjab at night is possible but not always wise, particularly in the December and January fog. We will tell you honestly if a short sleep first is the better plan."),
      ],
    },
    {
      heading: "Where you might be going, and how long it takes",
      blocks: [
        table(
          ["From T3 to", "Approx. distance", "Typical time"],
          [
            ["Aerocity hotels", "3–5 km", "10–20 min"],
            ["Connaught Place", "15 km", "30–60 min"],
            ["Karol Bagh / Paharganj", "15–18 km", "35–70 min"],
            ["South Delhi", "12–18 km", "30–60 min"],
            ["Gurugram", "12–20 km", "25–50 min"],
            ["Noida", "35–45 km", "60–90 min"],
          ],
          "Approximate; peak traffic can push times well beyond these."
        ),
        p("Early morning is the quickest time to cross the city. Between about 8 and 11 am and again from 5 to 9 pm, the same trip can take twice as long. Factor this in if you have a train or a second flight to catch."),
      ],
    },
    {
      heading: "Straight out of the city: popular onward drives",
      blocks: [
        table(
          ["From Delhi Airport to", "Approx. distance", "Details"],
          [
            ["Agra", "230 km", "[Delhi Airport to Agra](/delhi-airport-to-agra-taxi)"],
            ["Jaipur", "260 km", "[Delhi Airport to Jaipur](/delhi-airport-to-jaipur-taxi)"],
            ["Chandigarh", "260 km", "[Delhi to Chandigarh](/delhi-to-chandigarh-cab)"],
            ["Jalandhar", "385 km", "[Delhi to Punjab guide](/en-gb/delhi-to-punjab-taxi-from-uk)"],
            ["Amritsar", "460 km", "[Delhi to Amritsar](/delhi-to-amritsar-cab-service)"],
          ],
          "Approximate road distances."
        ),
        outstationRatesTable(),
        p("[Delhi to Agra](/en-gb/delhi-to-agra-taxi-for-uk-travellers) is published at **₹3,774** for a one-way sedan and Delhi to Amritsar at **₹8,896**. For any other address your quote is worked out on distance, with tolls, parking, state tax, driver allowance and GST shown separately where they are not included."),
      ],
    },
    {
      heading: "Using the car for your first day",
      blocks: [
        p("Some travellers go to the hotel, sleep for a few hours and then want to see something gentle. A local package lets the same booking cover sightseeing, shopping or a visit to relatives."),
        localRatesTable(),
        p("A soft first afternoon might be Humayun's Tomb, a drive past India Gate and an early dinner. Save Old Delhi's crowded lanes for when you have slept properly. The [Delhi taxi service page](/en-gb/delhi-taxi-service-for-uk-visitors) has longer day plans."),
      ],
    },
    {
      heading: "Matching the vehicle to your bags",
      blocks: [
        table(
          ["Party", "Luggage", "Sensible choice"],
          [
            ["1–2 adults", "2 large cases", "Sedan"],
            ["2 adults, 2 children", "3–4 cases", "Ertiga or Innova Crysta"],
            ["4–5 adults", "5 or more cases", "Innova Crysta with carrier, or two cars"],
            ["6 or more", "Any", "Tempo Traveller"],
          ],
          "Send case sizes if you are close to a limit."
        ),
        p("UK long-haul allowances are generous, and Indian sedans have modest boots, sometimes partly filled by a fuel cylinder. If in doubt, step up a size. It is much easier to book a larger car at home than to find one at 3 am."),
      ],
    },
    {
      heading: "Money on arrival",
      blocks: [
        p("You do not need a large bundle of rupees at the airport. Cash is useful for tips, small stalls and monument extras. Cards work in hotels and larger shops, while India's UPI payment system is mostly set up around Indian bank accounts, though options for visitors have been appearing."),
        p("Tell your bank you are travelling if it asks customers to do so, and decline the offer to be charged in pounds at a foreign ATM or card machine; being charged in rupees and letting your own bank convert is normally cheaper. Indian currency rules limit how many rupees you may carry in or out, so exchange at the airport or in town rather than hunting for notes in the UK."),
      ],
    },
    {
      heading: "If your flight is late, early or cancelled",
      blocks: [
        p("Give us the flight number so the arrival can be checked. For long delays, missed connections or a cancellation, message us as soon as you know, even from the departure airport. A rebooked flight on a different day needs a new pickup slot."),
        p("If a suitcase does not arrive, report it at the airline desk in the baggage hall before leaving, and tell the driver you will be longer. Ask the airline to deliver the bag to your address and give a local phone number."),
        p("Check the cancellation and waiting terms in your confirmation and in our [terms and conditions](/terms-conditions) so that there are no surprises."),
      ],
    },
    {
      heading: "Travelling with children",
      blocks: [
        p("Children arrive tired, hungry or wide awake, rarely in between. Keep a snack, water, wipes and a light layer in the cabin bag. Bring your own car seat or booster if your child uses one at home, as you should not assume an Indian taxi will have it."),
        p("Ask the driver to keep the air conditioning moderate. The difference between a chilly aircraft, a warm kerb and a cold car can upset small stomachs. If you have a long onward drive, plan a proper stop after two hours, not a dash past a petrol pump."),
      ],
    },
    {
      heading: "Older travellers and limited mobility",
      blocks: [
        p("Request wheelchair assistance from your airline before you fly; airport staff handle the journey through the terminal. Tell us the traveller will arrive with assistance, as they may come out later than other passengers."),
        p("A higher vehicle such as an Ertiga or Innova Crysta is easier to step into than a low sedan. A folding wheelchair takes real boot space, so mention it. The driver helps with bags but cannot provide personal or medical care, so arrange a companion where that is needed."),
      ],
    },
    {
      heading: "Going back: the Delhi airport drop",
      blocks: [
        p("For departures, aim to reach the terminal at least three hours before an international flight. Set the hotel pickup from the traffic, not from the map: an evening run from central or north Delhi can take well over an hour."),
        p("Entry to Indian terminals is normally limited to ticketed passengers with identification, so have the ticket ready on your phone or on paper. Before the car leaves, check the boot, the door pockets and the seat for passports, chargers and children's toys."),
      ],
    },
    {
      heading: "Seasonal things that affect an airport pickup",
      blocks: [
        h3("Winter fog"),
        p("Between late December and January, fog can delay or divert flights. Keep your plans for the arrival day loose."),
        h3("Summer heat"),
        p("In May and June the walk to the car can feel like opening an oven, even at night. Have water ready."),
        h3("Monsoon rain"),
        p("Heavy showers flood some Delhi underpasses and slow the city. Add time for departures."),
        h3("National events and festivals"),
        p("Republic Day rehearsals in January and large summits can close central roads. Your driver will route round them."),
      ],
    },
    {
      heading: "What to send us when you book",
      blocks: [
        ol(
          "Lead traveller's name as it should appear on the sign.",
          "Flight number, arrival date and time in India.",
          "Full destination address or map pin.",
          "Adults, children and number of large and small bags.",
          "A UK mobile with +44 that works on WhatsApp.",
          "Anything special: wheelchair, child seat of your own, extra stop."
        ),
        p("Message us on [WhatsApp](" + WA + "). India is 5 hours 30 minutes ahead of the UK in winter and 4 hours 30 minutes in British Summer Time. More services are on the [car and driver page for UK travellers](/en-gb/private-car-with-driver-delhi-india). If your trip is a classic first visit, read the [golden triangle tour from the UK](/en-gb/golden-triangle-tour-from-uk)."),
      ],
    },
    {
      heading: "A calm arrival, in short",
      blocks: [
        p("Book before you fly, send the correct arrival date, make sure your phone will work, count your cases honestly and keep a paper copy of the car number. Those five habits prevent nearly every airport problem we hear about."),
        p("Then sit back. The first view of Delhi from the back seat, with someone else handling the horns and roundabouts, is a good way to begin."),
      ],
    },
  ],
  faqs: [
    { question: "Where will the Delhi airport taxi driver meet me?", answer: "At an agreed point in Terminal 3 arrivals, confirmed with your booking details close to the travel date. Message the driver as you approach customs." },
    { question: "How much is a taxi from Delhi Airport to the city?", answer: "City transfers are quoted to your address before travel. If you want the car for sightseeing too, a Delhi local package starts at ₹2,000 for 8 hours and 80 km in a sedan." },
    { question: "What happens if my flight from London is delayed?", answer: "Send your flight number when booking and message us about significant delays. The pickup is adjusted; check your confirmation for waiting terms." },
    { question: "Is it safe to take a taxi from Delhi Airport at night?", answer: "A pre-booked car with a known driver and registration, or an official prepaid counter, are sensible choices. Do not go with anyone who approaches you unasked." },
    { question: "How long does it take to get out of the airport?", answer: "Usually 45 to 90 minutes for immigration and baggage, sometimes longer when many international flights land together." },
    { question: "Can I pay in pounds?", answer: "Fares are quoted in Indian rupees. Card payments are converted by your bank. The booking page shows accepted methods." },
    { question: "Do I need to pay in advance?", answer: "A 15% advance confirms the booking; the balance is paid as set out in your confirmation." },
    { question: "Can you take me from the airport directly to Agra?", answer: "Yes. The published one-way sedan fare from Delhi to Agra is ₹3,774. Tell us your Agra hotel and arrival time." },
    { question: "Which car should four adults with big suitcases book?", answer: "An Innova Crysta with a roof carrier if available, or a second car. Four adults with four large cases will not fit a sedan." },
    { question: "Will the driver speak English?", answer: "Drivers speak Hindi and many manage travel English. If clear English matters to you, ask when booking." },
    { question: "How do I contact the driver from a UK number?", answer: "Save the number with +91 and use WhatsApp over roaming or airport Wi-Fi. Keep a screenshot and a paper copy of your confirmation." },
    { question: "Can the driver wait while I get a local SIM?", answer: "A short stop can usually be fitted in; tell us beforehand, and ask about waiting charges if it may be long." },
    { question: "Are child seats available?", answer: "Do not assume so. Bring your own car seat or booster and check with us that the vehicle has suitable belts." },
    { question: "Can I book a return airport drop at the same time?", answer: "Yes. Send the pickup address, flight time and bag count, and we include both journeys in the written quote." },
    { question: "What time should I leave the hotel for a flight to London?", answer: "Aim to be at the terminal three hours before departure, then add realistic traffic time with a margin of at least 45 minutes." },
  ],
  related: ["delhi-to-punjab-taxi-from-uk", "delhi-taxi-service-for-uk-visitors", "golden-triangle-tour-from-uk"],
}

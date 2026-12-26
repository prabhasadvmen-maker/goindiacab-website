import type { InternationalPage } from "@/src/data/internationalPages"
import { p, h3, ul, ol, table, localRates, outstationRates, EN_RATES, WA } from "./helpers"

export const enBM: InternationalPage = {
  locale: "en-BM",
  code: "bm",
  country: "Bermuda",
  short: "Bermuda",
  flag: "🇧🇲",
  lang: "en",
  inlineLinks: true,
  related: ["en-US", "en-CA", "en-GB", "en-IM", "en-LU"],
  h1: "A Long Flight From the Atlantic, Then Let Someone Else Drive",
  h1Tagline: "private cars in India for Bermuda travellers",
  metaTitle: "Private Driver in India for Bermuda Travellers | 2027",
  metaDescription:
    "Flying from Bermuda to India? Book a private car and driver: Delhi airport pickup, Taj Mahal, Rajasthan and hill towns, with published rupee rates.",
  metaDescriptionShort: "Private driver in India for travellers from Bermuda",
  primaryKeyword: "private driver India from Bermuda",
  secondaryKeywords: ["Bermuda to India travel", "car with driver India", "Delhi airport pickup", "Taj Mahal tour by private car", "Rajasthan private tour"],
  intro:
    "From Hamilton or St. George's to Delhi is one of the longer journeys a traveller can make. Have your transport settled before you leave: search above or [WhatsApp your plan](" + WA + ").",
  sections: [
    {
      kind: "intro",
      heading: "Make a once in a lifetime distance worth it",
      blocks: [
        p("Going from a mid-Atlantic island to North India takes well over a day of flying and waiting. Having spent that effort, you do not want to lose mornings haggling for taxis or puzzling over train bookings. A **private car with a driver** turns the trip into a simple sequence: wake, load the bags and go."),
        p("**Go India Cab** is based in Delhi. We provide the vehicle and the person at the wheel; you set the route and the pace. Every quote is written and itemised, so there is nothing to work out at the roadside. Hotels, flights and licensed guides are booked by you or your travel adviser."),
        p("The contrast with home is striking. Bermuda has a low speed limit and small roads where you know every bend. India has expressways, mountain hairpins and city traffic that follows habits of its own. Visitors are far better off as passengers."),
      ],
    },
    {
      kind: "why",
      heading: "What a booked driver changes",
      blocks: [
        ul(
          "**Arrival is handled:** someone is expecting you, whatever the hour.",
          "**Bags stay packed in one vehicle** between cities.",
          "**You choose the stops**, from a tea stall to a fort on a hill.",
          "**Costs are visible:** distance, allowance, tolls, parking and taxes listed.",
          "**Help is reachable** by phone and WhatsApp while you are away.",
          "**No pressure shopping:** say no and drive on."
        ),
      ],
    },
    {
      kind: "airport",
      heading: "The route out: Bermuda to Delhi",
      blocks: [
        p("Travellers from **L.F. Wade International Airport** generally connect through London, New York, Boston or Toronto before flying on to Delhi. Some routes need two changes. Check transit visa rules for each connecting country according to your passport, and leave comfortable time between separately booked tickets."),
        p("India is **9 hours 30 minutes ahead** of Bermuda in winter and 8 hours 30 minutes in summer. That is a large shift. Many people feel it for three days, so keep the first days gentle and avoid a long drive immediately after landing."),
        p("You will arrive at **Indira Gandhi International Airport**. Share your flight number and any change of plan. Once through immigration and baggage, message the driver and meet at the arrivals pickup point."),
        h3("A night halt on the way"),
        p("Breaking the journey in London or the Gulf for a night can make a real difference for older travellers. If you do, send us the final flight, not the first one, so the pickup matches."),
        h3("Passport and visa"),
        p("Visa eligibility depends on the passport you hold, and Bermuda passports and British citizen passports may be treated in specific ways. Verify on the official Indian e-Visa portal or with the relevant consular office well before buying fares. Do not rely on a travel blog, including this page, for entry rules."),
      ],
    },
    {
      kind: "city",
      heading: "First stops: three cities, three moods",
      blocks: [
        h3("Delhi: give it two days"),
        p("Start slowly with a garden such as Lodhi Garden and Humayun's Tomb. Save Old Delhi, with Jama Masjid and the lanes around Chandni Chowk, for when you have slept. An hourly package keeps your car nearby; see [cab service in Delhi](/cab-service-in-delhi)."),
        h3("Agra: stay the night"),
        p("About 230 km by expressway, roughly four hours. Sleep in Agra and enter the Taj Mahal early. It is closed on Fridays. Across the river, the Mehtab Bagh gardens give a calm evening view."),
        h3("Jaipur: forts and colour"),
        p("Around 240 km further, with Fatehpur Sikri on the way. Amber Fort, the City Palace and Jantar Mantar fill two days, and there is good shopping for textiles and blue pottery."),
      ],
    },
    {
      kind: "outstation",
      heading: "Seventeen days: a suggested grand tour",
      blocks: [
        table(
          ["Days", "Where", "Purpose"],
          [
            ["1–3", "Delhi", "Recover and explore"],
            ["4–5", "Agra", "Taj Mahal and fort"],
            ["6–8", "Jaipur", "Forts and bazaars"],
            ["9–10", "Jodhpur", "Mehrangarh and old town"],
            ["11–13", "Udaipur", "Lakes and rest"],
            ["14–16", "Fly to Varanasi", "River at dawn and Sarnath"],
            ["17", "Fly to Delhi", "Homeward connection"],
          ],
          "A flexible outline. Flights inside India are booked separately."
        ),
        p("The pattern of two or three nights per stop matters more than the exact towns. It leaves room for tiredness and for the surprise you will want to stay longer for. See [Jodhpur](/delhi-to-jodhpur-cab-service), [Udaipur](/delhi-to-udaipur-cab-service) and [Varanasi](/popular-routes/cab-service-in-varanasi)."),
      ],
    },
    {
      kind: "other",
      heading: "Island people by water: lakes, rivers and holy ghats",
      blocks: [
        p("If water is what relaxes you, India has plenty away from the coast. Udaipur's lake boats, the ghats of [Pushkar](/delhi-to-pushkar-cab-service) and the fast green Ganga at [Rishikesh](/delhi-to-rishikesh-cab) each offer a different feeling. [Haridwar](/delhi-to-haridwar-cab-service) holds a well known evening ceremony where lamps are floated on the river."),
        p("Follow local advice before entering any river; currents can be strong and bathing places are not all safe for visitors."),
      ],
    },
    {
      kind: "other",
      heading: "Mountains, a landscape Bermuda lacks",
      blocks: [
        p("The Himalaya may be the greatest contrast of all. [Shimla](/delhi-to-shimla-cab) is the classic hill town, [Manali](/delhi-to-manali-cab) sits high in the Kullu valley and [Dharamshala](/delhi-to-dharamshala-cab-service) looks up at the Dhauladhar range. Allow a full day each way for the farther ones."),
        p("Roads wind for hours. Take motion sickness remedies if you need them, carry warm layers and expect changes during monsoon or snow."),
      ],
    },
    {
      kind: "other",
      heading: "The fleet",
      blocks: [
        h3("Sedan"),
        p("For two travellers with average luggage."),
        h3("Ertiga"),
        p("Extra room for a small family or a couple with large cases."),
        h3("Innova Crysta"),
        p("Our suggestion for long tours; legroom helps a jet lagged body. See the [Innova Crysta taxi](/delhi-to-agra-innova-crysta-taxi)."),
        h3("Tempo Traveller"),
        p("For a church group, sports club or extended family; see [tempo traveller on rent](/tempo-traveller-on-rent-in-delhi)."),
        p("Cars are air conditioned. Models in the same class vary, so tell us if a particular feature matters."),
      ],
    },
    {
      kind: "other",
      heading: "Rates within Delhi NCR",
      blocks: [p("All rates are in Indian rupees. Bermuda dollar card statements will show a converted amount, which may include your bank's foreign transaction fee."), localRates(EN_RATES)],
    },
    {
      kind: "other",
      heading: "Per kilometre rates beyond Delhi",
      blocks: [
        outstationRates(EN_RATES),
        p("A daily minimum distance and the car's return leg can apply to tours. Both should appear on your quote. A 15% advance holds the booking."),
      ],
    },
    {
      kind: "other",
      heading: "When to leave the island",
      blocks: [
        ul(
          "**November to February:** the finest weather for the plains, and a welcome escape from an Atlantic winter.",
          "**March:** warm and bright, with Holi colours.",
          "**April to June:** very hot; the hills are the sensible choice.",
          "**July to September:** monsoon, which also overlaps hurricane season at home and can disrupt departures.",
          "**October:** greenery after rain and the festival season."
        ),
        p("If you travel in hurricane months, choose flexible tickets and tell us as soon as a departure is in doubt."),
      ],
    },
    {
      kind: "other",
      heading: "Staying well far from home",
      blocks: [
        p("Arrange medical insurance with evacuation cover; home is a very long way. Visit your doctor about vaccinations and carry ample prescription medicine. Drink sealed water, eat hot freshly made food and rest when you need to."),
        p("The driver can take you to a hospital or pharmacy, and our office can help you find one, but we are not medical providers."),
      ],
    },
    {
      kind: "other",
      heading: "Manners, money and phones",
      blocks: [
        p("Remove shoes at temples and mosques, cover shoulders and knees and ask before photographing people. Carry small rupee notes. Tipping your driver is appreciated when service is good but is not compulsory."),
        p("Roaming from Bermuda can be expensive, so consider a local SIM or eSIM. Hotel wifi works well for calls home; remember that India's evening is Bermuda's morning."),
      ],
    },
    {
      kind: "other",
      heading: "Travelling as a multigenerational family",
      blocks: [
        p("Grandparents, parents and teenagers can share one itinerary if days are short. Choose ground floor or lift access rooms, keep drives under six hours and let those who tire easily skip a fort and wait in the shade. A Tempo Traveller keeps everyone together."),
        p("Child seats are not standard in Indian taxis. Bring a portable restraint if your child needs one and mention it when booking."),
      ],
    },
    {
      kind: "other",
      heading: "A shorter trip: nine days",
      blocks: [
        p("Not everyone can take three weeks. With nine days on the ground, stay three nights in Delhi to shake off the time difference, then go to Agra for one night, Jaipur for three and return to Delhi for two. This avoids internal flights, keeps every drive within a morning or a long afternoon and leaves a buffer before your return connection."),
        p("Resist adding Udaipur or Varanasi to this plan unless you fly and accept a faster pace. The island habit of taking time serves travellers well here."),
      ],
    },
    {
      kind: "other",
      heading: "India for golfers, cooks and cricket followers",
      blocks: [
        p("Personal interests make a journey memorable. Cricket supporters can plan around a match in Delhi or Jaipur, with tickets bought from official sellers and the car timed around crowd closures. Keen cooks can book a kitchen class and a spice market visit. Golfers will find courses around Delhi NCR, where guest access has to be arranged directly with each club."),
        p("Whatever the interest, send the venue address and timing in advance. The driver can drop you close to the entrance and wait at an agreed place."),
      ],
    },
    {
      kind: "other",
      heading: "When you have roots in India",
      blocks: [
        p("Some travellers are returning to see family or an ancestral town. Share the village or neighbourhood name with a nearby landmark, since rural addresses are often informal. Narrow lanes may require parking at the edge and walking or taking a small local vehicle."),
        p("Relatives may wish to ride along. Count them when choosing the car, because every seat matters on a long day."),
      ],
    },
    {
      kind: "other",
      heading: "If flights go wrong",
      blocks: [
        p("A missed connection in London or New York can delay you by a day. Message us as soon as you know. We will note the new arrival and tell you honestly if any charge applies, according to the terms on your quote. Keep your airline's written confirmation of the delay for your insurer."),
        p("Bags sometimes travel on a later flight. File the report at the airport before leaving, give your hotel address and carry one change of clothes and all medicines in the cabin."),
      ],
    },
    {
      kind: "other",
      heading: "What a day on tour looks like",
      blocks: [
        p("Breakfast at the hotel, bags loaded by eight, a tea stop mid-morning and arrival in the early afternoon. After check-in there is time for one sight and an unhurried dinner. On city days the car is at your disposal within the agreed hours and distance."),
        p("The driver will suggest start times that avoid traffic. You remain in charge: if you want a slow morning, say so the evening before."),
      ],
    },
    {
      kind: "other",
      heading: "Booking from Bermuda",
      blocks: [
        ol(
          "Send travel dates, route ideas and party size.",
          "Include international flight numbers.",
          "Confirm the vehicle and luggage count.",
          "Read the itemised quote and cancellation conditions.",
          "Pay the advance and keep the driver details with your documents."
        ),
      ],
    },
    {
      kind: "other",
      heading: "Jet lag and the first three days",
      blocks: [
        p("With India most of a working day ahead, your body will want breakfast at midnight. Arrange day one around a late start, daylight and a light meal. On day two, keep sightseeing to the morning. By day three most people can manage a full schedule."),
        p("Book your first hotel from the night before you land if your flight arrives after midnight, otherwise the room may not be ready until afternoon. Tell the hotel your arrival time so that the booking is not released."),
      ],
    },
    {
      kind: "other",
      heading: "Fatehpur Sikri and Ranakpur, two halts to keep",
      blocks: [
        p("**Fatehpur Sikri**, between Agra and Jaipur, is a Mughal city of red sandstone courts that was used only briefly. An official guide brings it to life in about two hours. **Ranakpur**, on the way to Udaipur, is a marble Jain temple with a forest of carved pillars; visiting hours for non worshippers are limited."),
        p("Both add time to the day, so set off early. If your energy is low, choose one of them and give it proper attention."),
      ],
    },
    {
      kind: "other",
      heading: "Shopping and shipping across an ocean",
      blocks: [
        p("Textiles, silver, painted furniture and marble inlay tempt many visitors. Shipping bulky items to Bermuda can cost more than the object, and import duty applies at home, so ask for a full delivered price in writing before buying."),
        p("Pay by a method that offers some protection, keep the invoice and photograph the item. Be very wary of gem deals that promise a profit on resale. Wildlife products and certain antiques cannot be exported at all."),
      ],
    },
    {
      kind: "other",
      heading: "Food for travellers used to the sea",
      blocks: [
        p("Inland North India is far from the ocean, so seafood is not the thing to order. Enjoy instead tandoor breads, lentils, paneer, grilled chicken or lamb, and Rajasthani thali platters. Ask for mild spice until you know your limits."),
        p("Choose busy places where food is served hot, peel your own fruit and skip uncertain ice. Carry oral rehydration salts. A day of plain rice and yoghurt puts most stomachs right, but see a doctor if symptoms persist."),
      ],
    },
    {
      kind: "other",
      heading: "Churches, temples and quiet corners",
      blocks: [
        p("Visitors of every faith can find places for reflection. Delhi has historic churches including St James near Kashmere Gate and the Cathedral Church of the Redemption near the government quarter. Gurdwaras welcome all, and the Lotus Temple is open to people of any belief."),
        p("Check service times directly and dress respectfully. Sunday traffic is usually lighter, which makes it a good morning for crossing the city."),
      ],
    },
    {
      kind: "other",
      heading: "Celebrating an occasion",
      blocks: [
        p("Anniversaries, significant birthdays and retirements often prompt this long journey. Tell us early if a particular day matters. You might time it for a lake view dinner in Udaipur or a dawn at the Taj Mahal. Reservations at hotels and restaurants are yours to make, and we plan the car around them."),
        p("Keep the celebration day free of long drives. A morning transfer on the previous day leaves you rested and ready."),
      ],
    },
    {
      kind: "other",
      heading: "Choosing hotels that work with a car",
      blocks: [
        p("Old city havelis are charming, but a car may not reach the door. Ask the hotel how guests and bags get there. Properties on the edge of town are easier to reach and may have parking, at the price of a longer ride to sights."),
        p("For tour days, a hotel on the side of town facing your next destination saves time in morning traffic. Send us the names when you have booked so we can flag any awkward access."),
      ],
    },
    {
      kind: "other",
      heading: "Coming home",
      blocks: [
        p("On the last night sleep near the airport or allow a very generous margin from Jaipur or Agra. International check-in closes well before departure and Delhi traffic is unpredictable. Repack liquids and sharp items, and keep receipts for anything you must declare."),
        p("Before stepping out of the car, check seats and pockets. Settle any balance as your quote describes and ask for a receipt. A note about what went well, or badly, is welcome once you are back on the island."),
      ],
    },
    {
      kind: "other",
      heading: "Weather day by day",
      blocks: [
        p("Winter mornings in Delhi can be colder than visitors expect from India, especially in open forts and on early drives. Desert nights cool quickly. By contrast, April afternoons can be fierce even for people used to humid summers, because the heat is dry and relentless."),
        p("Look at the forecast the evening before and dress in layers. Sunscreen, a hat and a refillable bottle are useful all year. In the monsoon, a light rain jacket and sandals that dry fast save a lot of discomfort."),
      ],
    },
    {
      kind: "other",
      heading: "Phones, plugs and power",
      blocks: [
        p("India uses 230 volts with round pin sockets, while Bermuda uses 120 volts. Check that chargers are dual voltage, which most phone and laptop adapters are, and bring a plug adapter. Hair appliances made for 120 volts may be damaged."),
        p("A power bank is useful on long days. Cars often have a charging socket, but bring your own cable and do not count on every port working."),
      ],
    },
    {
      kind: "other",
      heading: "Using money sensibly",
      blocks: [
        p("Bermuda dollars cannot be exchanged in India. Take a card and, as a reserve, some US dollars in clean notes, then draw rupees from a cash machine at the airport or a bank. Tell your card provider about the trip so payments are not blocked."),
        p("When a card machine offers to bill in your home currency, choosing rupees is usually cheaper. Split cash and cards between two places."),
      ],
    },
    {
      kind: "other",
      heading: "Insurance and paperwork for a very long trip",
      blocks: [
        p("Check that the policy covers the full dates, any hill travel and pre-existing conditions. Keep the insurer's emergency number beside our office number. Scan passports, visas, tickets and prescriptions to a secure place you can reach from any device."),
        p("Leave a copy of the route with family. With such a time difference, agree when you will normally be in touch so that a quiet night at home does not cause worry."),
      ],
    },
    {
      kind: "other",
      heading: "Travelling solo from the island",
      blocks: [
        p("Coming alone over such a distance calls for a little extra preparation. Send our office your hotel list, keep the driver's name and number plate in a message to someone at home and sit in the back seat. Daytime arrivals at new towns are easier on the nerves."),
        p("If anything feels wrong, ask to stop at a busy place and ring the office. You are never obliged to make conversation, visit a shop or share personal details."),
        p("Evening outings are simplest when the car is booked for them in advance, with a clear end time, so that you are not looking for transport after dark in an unfamiliar street."),
      ],
    },
    {
      kind: "other",
      heading: "If you only have a layover in Delhi",
      blocks: [
        p("Some Bermuda travellers pass through Delhi on the way to family or onward cities. With a long daytime connection and permission to enter India, a car can show you India Gate, Humayun's Tomb or a good lunch and return you to the terminal."),
        p("Allow generous time for immigration both ways and traffic in between. Without a valid visa you must stay airside, so confirm your entry status first. If the gap is short, it is wiser to rest at the airport than to race across the city."),
      ],
    },
    {
      kind: "book",
      heading: "Start planning from Bermuda",
      blocks: [p("Tell us when you land and where you want to go. We reply with a written quote.")],
    },
  ],
  faqs: [
    { question: "Can I book just a transfer from Delhi airport?", answer: "Yes. A single trip to your hotel can be booked without a tour; send the flight number, address and bag count." },
    { question: "Do I get the driver's details before I fly?", answer: "Name, phone number and registration are shared before pickup, so save them offline for your arrival." },
    { question: "Is a private car sensible for one traveller?", answer: "It costs more than trains or app taxis but gives flexibility, secure luggage space and a named contact." },
    { question: "Can I bring a lot of luggage?", answer: "Tell us the number and size of bags so that a suitable car is assigned." },
    { question: "How do I arrange a driver in India from Bermuda?", answer: "Send your dates and flights by form or WhatsApp; we reply with an itemised written quote." },
    { question: "What does a private car in India cost?", answer: "From ₹11 per km for a sedan and ₹16 for an Innova Crysta outstation, with allowance, tolls and taxes extra." },
    { question: "How big is the time difference?", answer: "India is 9 hours 30 minutes ahead in winter and 8 hours 30 minutes in summer." },
    { question: "Should I drive straight to Agra on arrival?", answer: "Better not. After such a long journey, sleep in Delhi first." },
    { question: "Do I need an Indian driving licence?", answer: "No. You are a passenger; the driver handles the road." },
    { question: "What happens if my flight is delayed?", answer: "Message us. The driver follows your flight, and any waiting charge is stated in your quote." },
    { question: "Which months are best?", answer: "November to February for Delhi and Rajasthan." },
    { question: "Can one driver stay for the whole tour?", answer: "Yes, on continuous tours the same driver normally stays with you." },
    { question: "Is a 17 day tour too long?", answer: "Not after such a journey; it allows rest days. Shorter versions are easy to arrange." },
  ],
}

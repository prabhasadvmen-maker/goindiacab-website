import { p, h3, ol, table } from "@/src/data/enUsCluster/types"
import { PHOTO } from "@/src/data/enUsCluster/photos"
import type { TaxiRich } from "./uttarakhand"

export const uttarPradeshRich: TaxiRich = {
  slug: "uttar-pradesh-taxi-service-from-delhi",
  state: "Uttar Pradesh",
  fare: { mode: "cards", perKmDoc: "chandigarh-cab", slugs: ["agra-cab-service", "mathura-cab-service", "vrindavan-cab-service", "lucknow-cab-service", "ayodhya-cab-service", "prayagraj-cab-service", "varanasi-cab-service"] },
  description:
    "Book a Delhi to Uttar Pradesh taxi with a driver for Agra, Mathura, Vrindavan, Lucknow, Ayodhya, Prayagraj and Varanasi. See starting fares for every route, choose one-way or round trip, and get your driver's details before the trip.",
  metaTitle: "Delhi to Uttar Pradesh Taxi: Agra, Varanasi, Ayodhya Fares",
  metaDescription:
    "Book a Delhi to Uttar Pradesh taxi for Agra, Mathura, Lucknow, Ayodhya, Prayagraj and Varanasi. Starting fares by route, one-way or round trip.",
  photos: { 6: PHOTO.ganges, 7: PHOTO.tajBench, 10: PHOTO.fsBuland },
  sections: [
    {
      heading: "Delhi to Uttar Pradesh taxi service: what you can book",
      blocks: [
        p("Uttar Pradesh is the state that surrounds Delhi on three sides, and it holds some of the most visited places in the country. Agra has the Taj Mahal, Mathura and Vrindavan are tied to Krishna, Ayodhya has the new Ram temple, Prayagraj sits at the Sangam, and Varanasi is among the oldest living cities in the world. Our Delhi to Uttar Pradesh taxi service connects all of them by road, with a car and a driver for the whole trip."),
        p("You can book a **one-way drop** if you plan to stay at your destination, a **round trip** if the same car should bring you back, or a **multi-city tour** that links several stops, such as Agra, Mathura and Vrindavan in one weekend. Short trips like Agra can be done in a single day. Long ones like Varanasi are better treated as a two or three-day plan."),
        p("Every booking comes with a written fare before you pay, the driver's name and phone number, and the car plate before the trip. We can pick you up from your home, a hotel, the Delhi airport or a railway station, and drop you at your hotel or the nearest point a car can reach."),
      ],
    },
    {
      heading: "Delhi to Uttar Pradesh taxi fare: price list by route",
      slot: "fares",
      blocks: [
        p("The table shows the distance, the usual driving time and the starting fare from Delhi to the main Uttar Pradesh destinations. The starting fare is for a standard car on a straightforward drop. Larger vehicles, peak dates and long pickups from the outer NCR cost more, and the exact amount for your trip shows in the search box before you pay."),
      ],
    },
    {
      heading: "Per-kilometer rates for sightseeing and extra distance",
      slot: "perkm",
      blocks: [
        p("A package fare covers the main road from Delhi to your drop. If you add local sightseeing, such as Fatehpur Sikri after the Taj Mahal, or a day trip from Varanasi to Sarnath, the extra distance is charged at the per-kilometer rate for your vehicle. These rates are shown below, so you can work out the cost of an extra stop before you decide."),
      ],
    },
    {
      heading: "What the fare includes and what you pay separately",
      blocks: [
        p("Before you accept any quote, look at how it is built. A low headline number often leaves out items that arrive later as extra charges. Our quote shows each of these on its own line."),
        ol(
          "**Distance charge.** The kilometers on your route, with a daily minimum on round trips.",
          "**Driver allowance.** A daily amount for the driver's food and rest, charged on trips that run overnight.",
          "**Expressway and highway tolls.** The tolls on your route at current rates. Rates change from time to time, so this page prints no toll amount.",
          "**Parking and monument entry.** Car parks near the Taj Mahal, Mathura and Vrindavan temples and the Varanasi ghats.",
          "**State entry and permits.** Charges for crossing a state border, where they apply.",
          "**Night driving.** An extra amount if the driver must travel late at night, always shown before you pay.",
          "**GST.** Added as applicable."
        ),
        p("Monument tickets, temple darshan passes and boat rides are separate from the cab fare. We tell you which of them are better bought online ahead of time, such as the Taj Mahal ticket."),
      ],
    },
    {
      heading: "One-way, round trip or multi-city: choosing the right booking",
      blocks: [
        p("Uttar Pradesh trips vary a lot in length, and the right booking changes with them. For a day trip to Agra or Mathura, a round trip with a few hours of waiting is the usual choice. The car and driver wait while you sightsee and bring you back the same evening."),
        p("For Lucknow, Ayodhya, Prayagraj or Varanasi, many travelers prefer a one-way drop and then take a train or a flight home. If you want to see more than one city, a multi-city booking is simpler. A common example is Delhi to Lucknow to Ayodhya to Varanasi and back to Delhi in five days. The same car and driver stay with you, and the quote covers the full distance."),
        p("If you are not sure about your return date, tell us. We can note the booking as open and confirm the final kilometers when you are back."),
      ],
    },
    {
      heading: "Expressways and roads from Delhi into Uttar Pradesh",
      blocks: [
        p("The Yamuna Expressway runs from Greater Noida to Agra and is the fastest way to the Taj Mahal. It is tolled and well kept, and a drive that once took five or six hours now usually takes under four. From Agra, the Agra–Lucknow Expressway continues east, which brings Lucknow within a long day's drive of Delhi."),
        p("Mathura and Vrindavan are on the Delhi–Agra corridor, and the drive from Delhi takes about three hours. For Ayodhya, Prayagraj and Varanasi, the road goes through Lucknow or Kanpur, and newer expressways in the east have improved the last stretch. The driver chooses the best route on the day, based on traffic and road works."),
        p("In winter, fog is the biggest risk on these fast roads. From December to early February, mornings can be thick with fog, and speeds drop sharply. A later start, after the fog lifts, is usually safer than an early one."),
      ],
    },
    {
      heading: "Destination guide: where the road leads",
      blocks: [
        h3("Delhi to Agra taxi"),
        p("Agra is about 233 km from Delhi, and most visitors come for the Taj Mahal, Agra Fort and, on the same day, Fatehpur Sikri. The Taj Mahal is closed to visitors on Fridays, so plan your day around that. Cars stop at a parking area some distance from the monument, and a short ride on an electric vehicle or a walk completes the trip. If you want more detail on this route, see our [Delhi to Agra cab service](/delhi-to-agra-cab-service) page."),
        h3("Delhi to Mathura and Vrindavan taxi"),
        p("Mathura, the birthplace of Krishna, and Vrindavan, where he is said to have grown up, are about 180 and 190 km from Delhi. Most visitors combine them in a single day. The old town lanes are narrow and often closed to cars near temples, so the driver drops you at the nearest point and waits. Janmashtami and Holi bring very large crowds, so book well ahead for those days."),
        h3("Delhi to Lucknow taxi"),
        p("Lucknow is about 550 km from Delhi, a day's journey on the expressways. The city is known for its Nawabi architecture at Bara Imambara and Rumi Darwaza, for chikankari embroidery in Aminabad and for its food. It also serves as the base for Ayodhya, which is about 135 km further east."),
        h3("Delhi to Ayodhya taxi"),
        p("Ayodhya is about 680 km from Delhi, and the new Ram temple draws pilgrims throughout the year. Roads near the temple are managed during peak hours, and vehicles stop at designated parking areas, from where local transport or a walk completes the trip. Plan an overnight halt, either in Lucknow on the way or in Ayodhya itself."),
        h3("Delhi to Prayagraj taxi"),
        p("Prayagraj, about 680 km from Delhi, is where the Ganga, Yamuna and the mythical Saraswati meet at the Triveni Sangam. The Magh Mela on the riverbank in January and February brings millions of visitors, and road diversions are common. Tell us your dates so we can plan the drop point."),
        h3("Delhi to Varanasi taxi"),
        p("Varanasi is about 820 km from Delhi, a trip of 14 hours or more in one go. Most travelers break the journey at Lucknow or Prayagraj. In Varanasi, the old city lanes cannot take cars, so your driver leaves you near the ghats or at your hotel's nearest road and you walk the final stretch. Sarnath, where the Buddha gave his first sermon, is a short drive away and fits into a half-day."),
      ],
    },
    {
      heading: "Taj Mahal, Fatehpur Sikri and the Agra day trip",
      blocks: [
        p("The Agra day trip is the most booked journey in this state. A good plan leaves Delhi by 6 AM, reaches the Taj Mahal when the gates open, visits Agra Fort in the late morning and ends at Fatehpur Sikri before the drive back. This pace keeps you ahead of the crowds and the afternoon heat."),
        p("A full-day tour that adds Mathura and Vrindavan makes a long day of about 12 to 14 hours on the road. Many travelers prefer to split it into two days. If you also plan Jaipur, see our [Golden Triangle private driver](/en-us/golden-triangle-private-driver-for-us-travelers) guide for how to combine the cities."),
      ],
    },
    {
      heading: "Choosing a vehicle: sedan, Ertiga, Innova Crysta or Tempo Traveller",
      blocks: [
        table(
          ["Vehicle", "Best for", "Notes for Uttar Pradesh routes"],
          [
            ["Sedan", "1 to 3 people, Agra, Mathura and Vrindavan day trips", "Comfortable on the expressway; two medium bags"],
            ["Ertiga", "Families of up to 6, multi-city trips", "Third row reduces luggage space when full"],
            ["Innova Crysta", "Long journeys to Lucknow, Ayodhya or Varanasi, and travelers with elders", "More legroom and a steadier ride over several hundred kilometers"],
            ["Tempo Traveller", "Groups of 9 to 16 on pilgrimage or family trips", "Pushback seats and an aisle; confirm the seat count for your date"],
          ],
          "We confirm the exact vehicle when your booking is accepted."
        ),
        p("For pilgrim groups, a Tempo Traveller keeps everyone together at temple entrances and parking areas. For couples and small families on a short Agra trip, a sedan is enough."),
      ],
    },
    {
      heading: "Best time to travel and what to expect",
      blocks: [
        table(
          ["Months", "What to expect", "Road notes"],
          [
            ["October to March", "Pleasant weather, the main tourist season", "Fog on expressways in December and January"],
            ["April to June", "Very hot, especially in Agra and Varanasi", "Start before sunrise; avoid afternoon sightseeing"],
            ["July to September", "Monsoon, green countryside, fewer crowds", "Heavy rain slows highways; Janmashtami crowds in Mathura"],
            ["November", "Dev Deepawali in Varanasi, Deepotsav in Ayodhya", "Hotels fill up weeks ahead; book the car early"],
          ],
          "General patterns; weather and dates vary by year."
        ),
        p("If you want a quiet trip, travel on a weekday and avoid festival dates. If you want to see the festivals, book your car and hotel well in advance, because roads close or divert around the main events."),
      ],
    },
    {
      heading: "Sample itineraries from Delhi",
      blocks: [
        ol(
          "**One day: Taj Mahal and Fatehpur Sikri.** Leave Delhi at 6 AM, spend the morning in Agra and the afternoon at Fatehpur Sikri, and return to Delhi by night.",
          "**Weekend, 2 days: Agra, Mathura and Vrindavan.** Day one at the Taj Mahal and Agra Fort, with a night in Agra. Day two at Mathura and Vrindavan before the drive back.",
          "**Five days: Lucknow, Ayodhya and Varanasi.** Drive to Lucknow on day one, visit Ayodhya on day two, reach Varanasi on day three, spend day four at the ghats and Sarnath, and return on day five.",
          "**Pilgrim circuit, 7 days.** Mathura, Vrindavan, Ayodhya, Prayagraj and Varanasi in a single loop with a driver who stays with the group."
        ),
        p("We adjust each plan to your dates and pace. Tell us how many days you have, and we will propose a route and a price for it."),
      ],
    },
    {
      heading: "City cab services inside Uttar Pradesh",
      blocks: [
        p("A trip from Delhi usually ends at one city, but the journey rarely stops there. Once you reach Uttar Pradesh, you may need an airport transfer, a station pickup or a day of local travel, and we have dedicated pages for four cities where travelers ask for exactly that."),
        ol(
          "[Cab service in Lucknow](/cab-service-in-lucknow): the state capital, airport and station transfers, a day among the imambaras, and trips to Ayodhya, Kanpur and Varanasi.",
          "[Cab service in Kanpur](/cab-service-in-kanpur): the industrial city on the Ganga, Kanpur Central pickups, drives to Lucknow airport, Bithoor and Prayagraj.",
          "[Cab service in Varanasi](/popular-routes/cab-service-in-varanasi): the city of the ghats, with Kashi Vishwanath darshan cabs, Ganga aarti, Sarnath, airport transfers and trips to Ayodhya and Prayagraj.",
          "[Cab service in Agra](/popular-routes/cab-service-in-agra): the Taj Mahal city, with sunrise cabs, airport and station transfers and drops to Delhi, Jaipur and Lucknow.",
          "[Best cab service in Noida](/popular-routes/best-cab-service-in-noida): Delhi airport transfers, Greater Noida cabs, corporate bookings and one-way taxis to Agra, Mathura, Jaipur and Haridwar.",          "[Cab service in Ayodhya](/popular-routes/cab-service-in-ayodhya): the Ram temple town, with airport and station transfers, darshan drops and trips to Lucknow, Varanasi and Prayagraj.",
          "[Cab service in Azamgarh](/cab-service-in-azamgarh): eastern Uttar Pradesh, Varanasi and Gorakhpur airport drops, and the Purvanchal Expressway to Lucknow."
        ),
        p("Each page lists distances, drive times and the way our fare is written, so you can compare before you book. For the road from the capital, the [Delhi to Lucknow cab](/delhi-to-lucknow-cab-service) page gives the one-way and round-trip details."),
      ],
    },
    {
      heading: "Practical tips for a smooth trip",
      blocks: [
        ol(
          "Buy the Taj Mahal ticket online and carry a photo ID.",
          "Dress modestly for temples in Mathura, Vrindavan, Ayodhya and Varanasi. Some shrines do not allow leather items or mobile phones inside.",
          "Keep cash for parking, small entry fees and local rides in the old lanes.",
          "Start early. Almost every route in Uttar Pradesh is easier before 8 AM.",
          "Share the driver's details with someone at home."
        ),
      ],
    },
    {
      heading: "Traveling with elders and children in Uttar Pradesh",
      blocks: [
        p("Many Uttar Pradesh trips are family pilgrimages, and elders often come along. A few choices make the journey easier. Choose a vehicle with easy steps, such as an Innova Crysta, and plan a break every two hours. Ask the driver for the nearest drop point at each temple, because some lanes cannot take cars and the last stretch is on foot."),
        p("At Varanasi and Vrindavan, a wheelchair or a rickshaw can be arranged locally. At the Taj Mahal, battery vehicles carry visitors from the car park to the gate. Tell us at booking if anyone in your group needs help, and we will plan the stops around it."),
      ],
    },
    {
      heading: "How to book your Delhi to Uttar Pradesh taxi",
      blocks: [
        ol(
          "Enter your Delhi pickup, your Uttar Pradesh destination and your date in the search box.",
          "Select one-way, round trip or a multi-city plan, and pick a vehicle.",
          "Read the fare breakup and pay the advance to confirm.",
          "Tell us about any special need, such as an early start, a child seat or a stop at a particular temple.",
          "Receive the driver's name, phone number and car plate before you travel."
        ),
        p("You can also call or message us on WhatsApp. On Google, Go India Cab is rated 4.9 across more than 500 customer reviews that you can read before you book."),
      ],
    },
  ],
  faqs: [
    {
      question: "What is the taxi fare from Delhi to Uttar Pradesh?",
      answer: "Fares start from about ₹3,774 for Mathura and ₹2,500 for Agra, and rise to ₹13,167 for Ayodhya and ₹15,605 for Varanasi. See the price list on this page for every route. The exact fare for your date appears in the search box.",
    },
    {
      question: "How far is Agra from Delhi by taxi?",
      answer: "Agra is about 233 km from Delhi, and the drive takes around four hours on the Yamuna Expressway. A day trip with the Taj Mahal and Fatehpur Sikri works well if you leave by 6 AM.",
    },
    {
      question: "Do you offer one-way taxi service from Delhi to Varanasi or Ayodhya?",
      answer: "Yes. A one-way drop takes you from Delhi to your destination and ends there. Varanasi is about 820 km and Ayodhya about 680 km, so most travelers plan an overnight halt on the way.",
    },
    {
      question: "Can I visit Mathura and Vrindavan in one day from Delhi?",
      answer: "Yes. Both are about 180 to 190 km from Delhi and close to each other. A round trip with waiting time covers the main temples in one day, though an overnight stay is more relaxed during festivals.",
    },
    {
      question: "Is the Taj Mahal open on all days?",
      answer: "The Taj Mahal is closed to visitors on Fridays. Plan your Agra trip for another day and buy your ticket online. Agra Fort and Fatehpur Sikri stay open, so they can be visited on a Friday.",
    },
    {
      question: "Which car is best for a family trip to Varanasi?",
      answer: "An Innova Crysta is a comfortable choice for a long drive with a family, because of its legroom and steady ride. An Ertiga also works for up to six people. For eight or more travelers, ask about a Tempo Traveller.",
    },
    {
      question: "Are tolls and parking included in the Uttar Pradesh taxi fare?",
      answer: "Your quote lists the distance charge, driver allowance, tolls, parking, state charges, night driving and GST on separate lines, so you see each item before you pay.",
    },
    {
      question: "What is the best time to travel to Uttar Pradesh by road?",
      answer: "October to March is the best season. Summers are very hot, and December and January can bring heavy fog on expressways. For festivals such as Dev Deepawali or Janmashtami, book the car well in advance.",
    },
    {
      question: "Can you plan a multi-city trip across Uttar Pradesh?",
      answer: "Yes. Share the cities, the number of days and your pace, and we will price the full plan. The same car and driver stay with you from the first pickup to the last drop.",
    },
    {
      question: "Do you provide a Tempo Traveller for pilgrim groups?",
      answer: "Yes. A Tempo Traveller seats nine to sixteen people. Send the number of travelers, the bags and your dates, and we will confirm the vehicle and the fare for your route.",
    },
  ],
}

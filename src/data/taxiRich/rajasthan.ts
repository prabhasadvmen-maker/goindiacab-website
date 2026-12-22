import { p, h3, ol, table } from "@/src/data/enUsCluster/types"
import { PHOTO } from "@/src/data/enUsCluster/photos"
import type { GuestPhoto } from "@/src/data/intlPhotos"
import type { TaxiRich } from "./uttarakhand"

const HAWA: GuestPhoto = { src: "/rajasthan-photos/jaipur-hawa-mahal-travellers.jpg", width: 528, height: 580, caption: "Travelers at Hawa Mahal, Jaipur", alt: "Travelers standing in front of the pink sandstone facade of Hawa Mahal in Jaipur" }
const CAMP: GuestPhoto = { src: "/rajasthan-photos/thar-desert-camp-dinner.jpg", width: 678, height: 452, caption: "A desert camp dinner in the Thar", alt: "Guests at a lantern-lit dinner in a desert camp in the Thar Desert near Jaisalmer" }

export const rajasthanRich: TaxiRich = {
  slug: "rajasthan-taxi-service-from-delhi",
  state: "Rajasthan",
  fare: { mode: "docs", perKmDoc: "jaipur-cab", slugs: ["jaipur-cab", "khatu-shyam-cab-service", "ajmer-cab-service", "pushkar-cab-service", "bikaner-cab-service", "chittorgarh-cab-service", "jodhpur-cab-service", "udaipur-cab-service", "mount-abu-cab-service", "jaisalmer-cab-service"] },
  description:
    "Book a Delhi to Rajasthan taxi with a driver for Jaipur, Pushkar, Jodhpur, Udaipur, Jaisalmer and Mount Abu. Compare one-way and round-trip fares by car in the price list, and get your driver's details before you travel.",
  metaTitle: "Delhi to Rajasthan Taxi: Jaipur, Udaipur & Jaisalmer Fares",
  metaDescription:
    "Book a Delhi to Rajasthan taxi for Jaipur, Pushkar, Jodhpur, Udaipur and Jaisalmer. See one-way and round-trip fares by car plus route tips.",
  photos: { 5: CAMP, 6: HAWA, 9: PHOTO.amberSteps },
  sections: [
    {
      heading: "Delhi to Rajasthan taxi service: what you can book",
      blocks: [
        p("Rajasthan starts about two hours south-west of Delhi and stretches to the Thar Desert on the Pakistan border. In that space sit the palaces of Jaipur, the lakes of Udaipur, the blue houses of Jodhpur and the sand dunes near Jaisalmer. A road trip is the best way to see them, because the distances are long and the trains do not go everywhere you want to stop. Our Delhi to Rajasthan taxi service gives you a car and a driver for the whole journey."),
        p("Three kinds of booking cover most plans. A **one-way drop** takes you from Delhi to a city and ends there. A **round trip** brings you back to Delhi in the same car. A **multi-city tour** joins several cities in one booking, such as Jaipur, Pushkar, Jodhpur and Udaipur in seven days. We also quote shorter drives like Khatu Shyam and Ajmer, and nearby trips to Alwar, Sariska and Ranthambore on request."),
        p("You see a written fare before you pay. The driver's name, phone number and the car plate reach you before the trip, and our team answers by phone and WhatsApp at any hour."),
      ],
    },
    {
      heading: "Delhi to Rajasthan taxi fare: price list by destination and car",
      slot: "fares",
      blocks: [
        p("The table shows distances, driving times and fares from Delhi for the main destinations in Rajasthan. Each fare is a range because the final amount depends on your date, your pickup point in Delhi or the NCR and your exact drop in the city. Your quote shows the exact figure before you pay."),
      ],
    },
    {
      heading: "Per-kilometer rates for local sightseeing and detours",
      slot: "perkm",
      blocks: [
        p("The fares above cover the main route from Delhi. Local sightseeing in Jaipur or a side trip from Udaipur is charged at the vehicle's per-kilometer rate, shown below. Rajasthan has many places worth a detour, so it helps to decide your stops before you start."),
      ],
    },
    {
      heading: "What the fare covers, and what you pay as you go",
      blocks: [
        p("Rajasthan trips often last a week, so small charges add up. A clear quote lists each of the following separately."),
        ol(
          "**Kilometers.** The distance charged, with a daily minimum on multi-day trips.",
          "**Driver allowance.** A fixed amount per day for the driver's meals and rest, especially when he stays overnight in another city.",
          "**Tolls.** Highway tolls on your route. Rates are revised from time to time, so we show them at current rates in your quote and not on this page.",
          "**Parking and entry charges.** Forts, palaces and city centres charge for parking, and some heritage areas charge vehicle entry.",
          "**State taxes.** Charges for entering Rajasthan, and for crossing into Gujarat if you go on to Mount Abu's neighbouring areas.",
          "**Night driving.** Any extra for late-night travel, shown before you confirm.",
          "**GST.** Added as applicable."
        ),
        p("Camp stays, fort tickets, camel rides and jeep safaris are separate from the car fare. We can suggest which ones to book ahead of time."),
      ],
    },
    {
      heading: "One-way, round trip or a multi-city Rajasthan tour",
      blocks: [
        p("The longer the trip, the more the booking type matters. For a short run to Jaipur or Khatu Shyam, a one-way or a same-day round trip is simple. For Jodhpur, Udaipur or Jaisalmer, which are 600 to 800 km from Delhi, a round trip with the same driver is usually the more comfortable choice, because you do not face the long drive back in a hurry."),
        p("A multi-city tour is where a private car shines. The driver knows the road between the cities, you stop where you like for tea or photographs, and your bags stay in the car. A tour of Jaipur, Jodhpur, Jaisalmer and Udaipur in eight days covers about 2,000 km, and the price is calculated on the total distance with a daily driver allowance."),
        p("Tell us how many days you have and which cities you want. We can show you the cost of two or three versions so you can compare them."),
      ],
    },
    {
      heading: "The road from Delhi to Rajasthan",
      blocks: [
        p("Most routes leave Delhi on the Delhi–Jaipur highway through Gurugram, Manesar, Behror and Kotputli. New expressway sections have cut the early part of the drive, and the driver picks the fastest combination on the day. The first hour inside Delhi and Gurugram is the slowest, so an early start helps."),
        p("Beyond Jaipur, the road splits. One branch goes to Ajmer and Pushkar and on to Jodhpur and Jaisalmer. Another goes south to Chittorgarh and Udaipur. Jodhpur to Udaipur is a mountain road with a few steep sections, and Mount Abu is reached by a hill road from Abu Road. Long straight stretches in the west can feel easy, but fatigue is the real danger, so a good driver stops every two hours."),
        p("Heat is the other factor. In May and June, daytime temperatures in the desert cross 45 degrees. We suggest leaving early, resting in the afternoon and driving again after sunset when the heat drops."),
      ],
    },
    {
      heading: "Destination guide: Jaipur, Pushkar, Jodhpur, Udaipur and Jaisalmer",
      blocks: [
        h3("Delhi to Jaipur taxi"),
        p("Jaipur is the closest big Rajasthan city, about 280 km from Delhi, and a drive of five to six hours. The Pink City has Amber Fort, City Palace, Jantar Mantar and Hawa Mahal, and its markets are famous for textiles and jewellery. A day is enough for the fort and the old city. Two days let you add Nahargarh, Jaigarh and a good dinner."),
        h3("Delhi to Khatu Shyam taxi"),
        p("Khatu Shyam is a pilgrimage site in Sikar district, 260 to 300 km from Delhi. The Phalguna fair in February or March draws huge crowds, and the roads near the temple are managed, so ask us about the exact drop point when you book. See also our [Delhi to Khatu Shyam cab service](/delhi-to-khatu-shyam-cab-service) page."),
        h3("Delhi to Ajmer and Pushkar taxi"),
        p("Ajmer has the Dargah Sharif, one of the most visited shrines in India, and Pushkar has the Brahma temple and the holy lake. The two towns are about 15 km apart, and the drive from Delhi is 400 to 450 km. The Pushkar Camel Fair in October or November fills every hotel, so book early for those dates."),
        h3("Delhi to Bikaner and Chittorgarh taxi"),
        p("Bikaner, 450 to 500 km away, is known for Junagarh Fort and the Karni Mata temple. Chittorgarh, 570 to 620 km away, has the largest fort in Rajasthan and works as a stop on the way to Udaipur."),
        h3("Delhi to Jodhpur taxi"),
        p("Jodhpur is 600 to 650 km from Delhi. Mehrangarh Fort stands above the blue houses of the old city, and the Umaid Bhawan Palace and Jaswant Thada are nearby. Plan an overnight halt in Jaipur or Ajmer, or leave at dawn for a long day on the road."),
        h3("Delhi to Udaipur and Mount Abu taxi"),
        p("Udaipur, 650 to 700 km away, is the city of lakes, with the City Palace and Lake Pichola. Mount Abu, 720 to 780 km away, is Rajasthan's only hill station and has the Dilwara temples. The two are about three to four hours apart and can be combined."),
        h3("Delhi to Jaisalmer taxi"),
        p("Jaisalmer is the farthest, at 750 to 800 km. The golden fort is a living town, and the Sam sand dunes are an hour away. Most travelers reach Jaisalmer from Jodhpur and plan a night in a desert camp. Our drivers know the safe approach roads for camps outside the town."),
      ],
    },
    {
      heading: "Choosing a vehicle for a Rajasthan road trip",
      blocks: [
        table(
          ["Vehicle", "Best for", "Notes for long Rajasthan drives"],
          [
            ["Sedan", "1 to 3 people, Jaipur or Pushkar", "Fine for a short trip; luggage space is limited on a multi-day tour"],
            ["Ertiga", "Families of up to 6", "A good value for Jaipur, Jodhpur and Udaipur"],
            ["Innova Crysta", "Long routes and elders", "More legroom and a steadier ride over several hundred kilometers"],
            ["Tempo Traveller", "Groups of 9 to 16, weddings, school and temple groups", "A single vehicle for the whole group; confirm seats and luggage"],
          ],
          "We confirm the exact model and seating when your booking is accepted."
        ),
        p("Weddings in Rajasthan, especially in Jaipur, Udaipur and Jodhpur, create demand for group vans and several cars at once. If you are traveling for a wedding, tell us the number of guests and the dates, and we will plan the vehicles and the arrival times."),
      ],
    },
    {
      heading: "Best time to visit Rajasthan",
      blocks: [
        table(
          ["Months", "What to expect", "Road notes"],
          [
            ["October to March", "Pleasant weather, the main tourist season", "Hotels in Jaipur and Udaipur fill up; book early"],
            ["April to June", "Very hot, 40 to 47 degrees in the desert", "Drive early morning and late evening"],
            ["July to September", "Monsoon, green hills, full lakes in Udaipur", "Fewer crowds; occasional road delays near Mount Abu"],
            ["Festival dates", "Pushkar Fair, Khatu Shyam fair, Holi, Diwali", "Roads near temples and fairs are diverted"],
          ],
          "General patterns; dates of festivals change every year."
        ),
        p("The cooler months are the easiest for a long road trip, and the monsoon is an underrated time to see Udaipur and the Aravalli hills. Avoid the desert in May and June unless you must travel then."),
      ],
    },
    {
      heading: "Sample itineraries from Delhi",
      blocks: [
        ol(
          "**Weekend, 2 days: Jaipur.** Leave Delhi early, visit Amber Fort and the old city on day one, and see City Palace and Hawa Mahal on day two before driving back.",
          "**Five days: Jaipur, Pushkar and Ajmer.** Jaipur on the first two days, Pushkar and Ajmer on day three, a stop at Khatu Shyam on the way back if you like.",
          "**Seven days: Jaipur, Jodhpur and Udaipur.** Jaipur, Pushkar, Jodhpur, Udaipur and back to Delhi, with one rest day.",
          "**Ten days: the full Rajasthan circuit.** Jaipur, Pushkar, Jodhpur, Jaisalmer, Udaipur and Chittorgarh, with a night in a desert camp."
        ),
        p("We build each plan around your dates, the number of people and the pace you like. If you are also planning Agra, see our [Rajasthan road trip with a driver](/en-us/rajasthan-road-trip-with-driver-for-us-travelers) guide and our [Golden Triangle private driver](/en-us/golden-triangle-private-driver-for-us-travelers) page."),
      ],
    },
    {
      heading: "Tips for a comfortable Rajasthan journey",
      blocks: [
        ol(
          "Start early on long days. A 6 AM start saves hours of Delhi traffic.",
          "Carry water, a hat and sunscreen in every season; the sun is strong even in winter.",
          "Book fort and palace tickets online where possible, and ask your driver about the quietest hours.",
          "Keep small notes for parking, tolls and camel rides.",
          "Share the driver's details with someone at home."
        ),
      ],
    },
    {
      heading: "Traveling with children and elders in Rajasthan",
      blocks: [
        p("Rajasthan is a state of long distances, and the pace matters more with children and elders. We suggest no more than five or six hours of driving a day for families with small children, with a long break at midday. Older travelers often prefer a ground-floor hotel room, a car with easy steps and a driver who can help with bags."),
        p("Forts such as Amber, Mehrangarh and Kumbhalgarh involve climbs and uneven stone floors. Ask the driver about the closest drop point, the lift or the vehicle that carries visitors uphill. A quiet early morning visit is more comfortable than a midday one in any season."),
      ],
    },
    {
      heading: "Weddings, camps and festival dates: book early",
      blocks: [
        p("Rajasthan is a favourite for destination weddings, and the peak season from November to February fills up cars and hotels together. Pushkar Fair, the Jaisalmer desert festival and Holi each bring their own rush. If your dates are fixed, book the car at the same time as the hotel, so that you are not left without a vehicle."),
        p("Desert camps are often outside the town on sandy tracks. A sedan can reach most of them, but some need a four-wheel drive for the last stretch. Tell us the name of your camp, and we will check how the last stretch is handled before you go."),
      ],
    },
    {
      heading: "How to book your Delhi to Rajasthan taxi",
      blocks: [
        ol(
          "Enter your Delhi pickup, your Rajasthan destination and the date in the search box.",
          "Choose one-way, round trip or a multi-city plan, and select your vehicle.",
          "Read the fare breakup and pay the advance to confirm.",
          "Send us any special request, such as an early start or a stop at a fort or temple.",
          "Receive the driver's name, phone number and car plate before you travel."
        ),
        p("You can also call or message us on WhatsApp and we will help plan the route. Go India Cab is rated 4.9 on Google across more than 500 reviews that you can read before you book."),
      ],
    },
  ],
  faqs: [
    {
      question: "What is the taxi fare from Delhi to Rajasthan?",
      answer: "Fares start from about ₹2,500 for a hatchback to Jaipur and go up with the distance. A sedan to Jaipur is typically ₹3,500 to ₹5,000 one-way, and Jaisalmer costs more. The price list on this page shows each destination by car.",
    },
    {
      question: "How far is Jaipur from Delhi by taxi?",
      answer: "Jaipur is about 280 km from Delhi, and the drive takes five to six hours. An early start avoids the worst of the Gurugram and Manesar traffic and helps you reach Jaipur by lunchtime.",
    },
    {
      question: "Do you offer one-way taxi service from Delhi to Rajasthan?",
      answer: "Yes. A one-way drop takes you from Delhi to your Rajasthan city and ends there. If you plan to return to Delhi, a round trip with the same car and driver is often more comfortable and better value.",
    },
    {
      question: "Can I book a multi-city Rajasthan tour with one driver?",
      answer: "Yes. Share the cities, the number of days and your pace, and we will price the full plan. The car and driver stay with you throughout, and the fare is based on the total distance and a daily driver allowance.",
    },
    {
      question: "How long does it take to drive from Delhi to Udaipur or Jaisalmer?",
      answer: "Udaipur takes eleven to thirteen hours and Jaisalmer thirteen to fifteen hours in one go. Most travelers break the journey in Jaipur, Ajmer or Jodhpur and treat the trip as two days.",
    },
    {
      question: "Which car is best for a family trip to Rajasthan?",
      answer: "An Ertiga suits a family of up to six with moderate luggage. An Innova Crysta gives more room and a steadier ride on long drives and is a good choice with elders. A sedan is fine for up to three people on a short trip.",
    },
    {
      question: "Are tolls, parking and driver allowance included in the fare?",
      answer: "Your quote lists kilometers, driver allowance, tolls, parking, state taxes, night charges and GST on separate lines, so you see each item before you pay.",
    },
    {
      question: "What is the best time to visit Rajasthan by road?",
      answer: "October to March is the best season, with pleasant weather. April to June is very hot in the desert, and July to September brings green hills and fewer crowds. Book early for festival dates such as the Pushkar Fair.",
    },
    {
      question: "Can you arrange a taxi from Delhi to Khatu Shyam?",
      answer: "Yes. Khatu Shyam is 260 to 300 km from Delhi. During the fair in February or March, roads near the temple are managed, so tell us your dates and we will plan the drop point and the timing.",
    },
    {
      question: "Do you provide a Tempo Traveller for Rajasthan weddings and group tours?",
      answer: "Yes. A Tempo Traveller seats nine to sixteen people with pushback seats. Send the number of guests, the bags and your dates, and we will confirm the vehicle and the fare.",
    },
  ],
}

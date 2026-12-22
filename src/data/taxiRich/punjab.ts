import { p, h3, ol, table } from "@/src/data/enUsCluster/types"
import type { GuestPhoto } from "@/src/data/intlPhotos"
import type { TaxiRich } from "./uttarakhand"

const VAN_FRONT: GuestPhoto = { src: "/hyderabad-photos/force-urbania-tourist-van-white-front-view.jpg", width: 800, height: 1067, caption: "A white group van with a tourist permit", alt: "White Force Urbania tourist van parked on a driveway, suited to group and family trips from Delhi to Punjab" }
const SEATS_TAN: GuestPhoto = { src: "/hyderabad-photos/urbania-interior-tan-leather-reclining-seats.jpg", width: 800, height: 1067, caption: "Reclining seats in a group van", alt: "Rows of tan leather reclining seats with a wide aisle inside a group van for long road trips" }
const GUESTS: GuestPhoto = { src: "/uttarakhand-photos/guests-and-driver-beside-white-toyota-go-india-cab.jpg", width: 800, height: 1067, caption: "Guests with their Go India Cab driver at pickup", alt: "Two guests standing with their driver beside a white Toyota with Go India Cab lettering on the rear window" }

export const punjabRich: TaxiRich = {
  slug: "punjab-taxi-service-from-delhi",
  state: "Punjab",
  fare: { mode: "cards", perKmDoc: "chandigarh-cab", fullDocs: ["chandigarh-cab"], slugs: ["chandigarh-cab", "ludhiana-cab-service", "jalandhar-cab-service", "amritsar-cab-service"] },
  description:
    "Book a Delhi to Punjab taxi with a driver for Amritsar, Chandigarh, Ludhiana, Jalandhar and Patiala. See starting fares by route, compare one-way and round-trip options, and get your driver's details before the trip.",
  metaTitle: "Delhi to Punjab Taxi: Amritsar & Chandigarh Cab Fares",
  metaDescription:
    "Book a Delhi to Punjab taxi for Amritsar, Chandigarh, Ludhiana and Jalandhar. Starting fares by route, one-way or round trip, and driver details in advance.",
  photos: { 5: GUESTS, 8: SEATS_TAN, 10: VAN_FRONT },
  sections: [
    {
      heading: "Delhi to Punjab taxi service: what you can book",
      blocks: [
        p("Punjab begins about 200 km north of Delhi on the Grand Trunk Road, one of the oldest highways in the world. The drive passes through Haryana's Panipat, Karnal and Ambala before it enters the state, and it rewards a traveler with dhabas, wide fields and a very different pace from Delhi. Our Delhi to Punjab taxi service gives you a car and a driver for trips to Chandigarh, Ludhiana, Jalandhar, Patiala, Amritsar and the towns in between."),
        p("Three kinds of booking suit this route. A **one-way drop** takes you from Delhi to a city and ends there. A **round trip** brings you back in the same car, which suits a family visit or a short break. A **multi-stop plan** joins several places, such as Chandigarh, Anandpur Sahib and Amritsar in one trip. We also arrange airport pickups at Delhi and transfers to and from Chandigarh and Amritsar airports."),
        p("Every booking comes with a written fare before you pay, the driver's name and phone number, and the car plate before you travel."),
      ],
    },
    {
      heading: "Delhi to Punjab taxi fare: price list by route",
      slot: "fares",
      blocks: [
        p("The first table shows distance, driving time and starting fare from Delhi to the main cities of Punjab and Chandigarh. The second table breaks the Chandigarh route down by vehicle, with one-way and round-trip amounts. The exact fare for your date and pickup point appears in the search box before you pay."),
      ],
    },
    {
      heading: "Extra kilometer rates for sightseeing and local use",
      slot: "perkm",
      blocks: [
        p("A package fare covers the main route from Delhi. If you add a side trip, such as Wagah border from Amritsar or Anandpur Sahib from Chandigarh, the extra distance is charged at your vehicle's per-kilometer rate, shown below. A good habit is to list your stops before you book, so that the quote includes them from the start."),
      ],
    },
    {
      heading: "What the fare includes and what is listed separately",
      blocks: [
        p("On a long highway route, small items change the bill. We show each of the following on its own line, so you can compare our quote with any other."),
        ol(
          "**Distance.** The kilometers charged, with a daily minimum on round trips.",
          "**Driver allowance.** A fixed amount per day when the driver stays overnight.",
          "**Tolls.** The toll plazas on the Delhi–Amritsar highway add up, and we list them at current rates in your quote. Rates are revised from time to time, so this page prints no figure.",
          "**Parking.** At the Golden Temple area, Chandigarh markets and city centres.",
          "**State taxes.** Entry charges for Punjab and Chandigarh, where they apply.",
          "**Night driving.** Any extra for late-night travel, shown before you confirm.",
          "**GST.** Added as applicable."
        ),
      ],
    },
    {
      heading: "One-way, round trip or multi-stop: what suits your plan",
      blocks: [
        p("Delhi to Chandigarh is a comfortable day trip for business or shopping. A same-day round trip is possible, but five hours each way is tiring, and an overnight stay is more relaxing. For Amritsar, which is about 450 km from Delhi, a one-way drop is common for travelers who then fly or take a train home, while families prefer a round trip with the same driver."),
        p("A multi-stop plan is useful if you want to combine Ludhiana or Patiala with Amritsar, or to take in Chandigarh on the way. Share your dates and the order of your stops, and we will price the full journey."),
      ],
    },
    {
      heading: "The road from Delhi to Punjab: highways and timing",
      blocks: [
        p("Almost every trip to Punjab leaves Delhi on the Grand Trunk Road and the national highway beside it. The road is mostly a wide, divided highway with toll plazas at regular intervals. Traffic is heaviest in the first hour out of Delhi, around Sonipat and Panipat, and again at the approach to Ambala, Ludhiana and Jalandhar."),
        p("Fog is the main seasonal risk. In December and January, dense fog on the Punjab plains can cut visibility to a few meters in the early morning, and speeds drop sharply. Late October and November can bring smoke from crop burning, which reduces visibility in the evening. A midday start in winter is usually safer than a 5 AM start."),
        p("Rest stops on this highway are plentiful, and the dhabas are a pleasure. Your driver will suggest a good one for a meal, which keeps the journey enjoyable."),
      ],
    },
    {
      heading: "Destination guide: Chandigarh, Ludhiana, Jalandhar and Amritsar",
      blocks: [
        h3("Delhi to Chandigarh taxi"),
        p("Chandigarh is about 250 km from Delhi and a drive of four and a half to five and a half hours. It is a planned city, with wide roads, gardens and the Rock Garden, Sukhna Lake and Sector 17 market. It is also a gateway to the hills of Himachal, and many travelers stop here on the way to Shimla or Kasauli. See our [Delhi to Chandigarh cab](/delhi-to-chandigarh-cab) page for more detail."),
        h3("Delhi to Ludhiana taxi"),
        p("Ludhiana is about 310 km from Delhi and the biggest industrial city in Punjab, known for hosiery and bicycle parts. Most travelers come for business or for a wedding, and a car with a driver is a comfortable way to attend several meetings in a day."),
        h3("Delhi to Jalandhar taxi"),
        p("Jalandhar, about 380 km away, is known for sports goods and for its link with the Punjabi diaspora. It is also on the way to Amritsar and Pathankot, which makes it a convenient halt on a longer trip."),
        h3("Delhi to Amritsar taxi"),
        p("Amritsar, about 450 km from Delhi, is the spiritual centre of Sikhism. The Golden Temple is open day and night, and the free community kitchen serves thousands of meals each day. Nearby are Jallianwala Bagh, the Partition Museum and the Attari–Wagah border, where a flag-lowering ceremony takes place every evening before sunset. Arrive early for the ceremony, because the stands fill up."),
        h3("Patiala and Anandpur Sahib"),
        p("Patiala has its fort and royal heritage, and Anandpur Sahib is a major Sikh pilgrimage site at the foothills of the Shivaliks. Both can be added to a Chandigarh or Amritsar trip. Tell us when you book, and we will plan the route."),
      ],
    },
    {
      heading: "Visiting the Golden Temple and Wagah border: practical advice",
      blocks: [
        p("Cars cannot go near the Golden Temple, and the streets around it are busy. Your driver will drop you at a parking area and wait. Cover your head, remove your shoes at the entrance and wash your feet in the water channel. Visitors with heavy bags are advised to leave them in the car."),
        p("The Wagah border ceremony is a short drive from the city. The route is controlled in the evening, and security checks apply to everyone. Carry a photo ID, and avoid taking large bags or electronic items you do not need. We suggest arriving about two hours before the ceremony to get a seat."),
      ],
    },
    {
      heading: "Choosing a vehicle for the Punjab highway",
      blocks: [
        table(
          ["Vehicle", "Best for", "Notes for Punjab routes"],
          [
            ["Sedan", "1 to 3 people, Chandigarh or Ludhiana for business", "Comfortable on the highway; two medium bags"],
            ["Ertiga or Carens", "Families of up to 6, Amritsar trips", "More room for luggage and gifts"],
            ["Innova Crysta", "Long trips, elders, wedding guests", "A steady ride and legroom over 450 km"],
            ["Tempo Traveller", "Groups of 9 to 16 for weddings and pilgrimages", "A single vehicle for the group; confirm seats and luggage"],
          ],
          "We confirm the exact vehicle when your booking is accepted."
        ),
        p("Weddings in Punjab are large, and families often need several cars or a group van to move guests together. Tell us the number of people and the dates, and we will plan the vehicles and the arrival times."),
      ],
    },
    {
      heading: "Best time to visit Punjab",
      blocks: [
        table(
          ["Months", "What to expect", "Road notes"],
          [
            ["October to March", "Cool, pleasant weather; the main season", "Fog on the highway in December and January"],
            ["April to June", "Hot, with temperatures above 40 degrees", "Start early; carry water"],
            ["July to September", "Monsoon, green fields", "Heavy rain can slow the highway"],
            ["Festival dates", "Lohri in January, Baisakhi in April, Diwali in autumn", "Amritsar fills up; book the car early"],
          ],
          "General patterns; festival dates change every year."
        ),
        p("The winter months are the best for sightseeing, and the Baisakhi festival in April is lively in Amritsar and Anandpur Sahib. Summer afternoons are better spent in a hotel or a cool building."),
      ],
    },
    {
      heading: "Sample itineraries from Delhi",
      blocks: [
        ol(
          "**Two days: Chandigarh.** Leave Delhi early, visit the Rock Garden and Sukhna Lake in the afternoon, stay overnight and return the next day.",
          "**Three days: Amritsar.** Drive to Amritsar on day one, visit the Golden Temple, Jallianwala Bagh and Wagah on day two, and return on day three.",
          "**Five days: Chandigarh, Anandpur Sahib and Amritsar.** A round trip with a stay in each city, suited to families and pilgrims.",
          "**Wedding trip, 2 to 4 days.** Pickup from Delhi, transfers during the events, and the return, with a group van for the family."
        ),
        p("We adjust each plan to your dates and pace. Tell us how many days you have, and we will propose a route and a price."),
      ],
    },
    {
      heading: "Eating on the road: dhabas between Delhi and Amritsar",
      blocks: [
        p("The Grand Trunk Road is famous for its food stops, and a good meal is part of the trip. Between Murthal and Ambala, there are dhabas known for parathas, lassi and dal makhani, and many open early to serve long-distance travelers. A driver who does this route often will know which ones are clean, which are crowded and which have space for a large vehicle."),
        p("We suggest a breakfast stop about two hours out of Delhi and a lunch stop near Ambala or Ludhiana. If someone in your group has dietary needs, such as vegetarian or no onion and garlic, tell the driver at the start so that he can plan the stops."),
      ],
    },
    {
      heading: "Weddings and family visits: how a Punjab trip is planned",
      blocks: [
        p("Many of our Punjab bookings are for family occasions: a wedding in Ludhiana, a ceremony in a village near Jalandhar, or a visit to relatives in Patiala. These trips have their own rhythm. Guests often arrive at different times, events run late into the night and there are several short drives between the venue and the hotel."),
        p("For a wedding, the best approach is to book the Delhi leg as one fare and agree a simple plan for local movement. A group van can carry the family from Delhi to the venue, while a sedan or an Ertiga stays at the hotel for local runs. Share the guest list, the arrival dates and the venue address, and we will suggest a plan and show the cost of each part."),
      ],
    },
    {
      heading: "Using Chandigarh as a base for the hills and Punjab",
      blocks: [
        p("Chandigarh sits at the point where the plains meet the Shivalik hills, which makes it a useful base. From here, Kasauli is about an hour and a half away, Shimla about three and a half hours, Anandpur Sahib about two hours and Patiala about an hour and a quarter. A traveler who wants a mix of city, hills and pilgrimage can use a single car for all of them."),
        p("If you plan to continue to Himachal Pradesh, you can end the booking at Chandigarh or continue the same car and driver on a longer plan. Tell us your intention when you book, and we will price it correctly."),
      ],
    },
    {
      heading: "Driver rest, long hours and a safer highway",
      blocks: [
        p("Delhi to Amritsar is a long highway day, and tired driving is the biggest risk on it. We plan the journey with a rest stop every two hours, and we ask the driver not to exceed a sensible number of hours in a day. If your plan needs a very long drive, such as Delhi to Amritsar and back in a single day, we will tell you honestly that it is tiring and suggest an overnight stay."),
        p("On the road, you can help by telling the driver early if you need a break, and by avoiding last-minute changes that add several hours. A relaxed pace is usually faster than a rushed one, because it avoids missed turns and mistakes."),
      ],
    },
    {
      heading: "How to book your Delhi to Punjab taxi",
      blocks: [
        ol(
          "Enter your Delhi pickup, your Punjab destination and the date in the search box.",
          "Choose one-way, round trip or a multi-stop plan, and pick a vehicle.",
          "Read the fare breakup and pay the advance to confirm.",
          "Tell us about any special need, such as an early start, a child seat or a visit to a particular gurdwara.",
          "Receive the driver's name, phone number and car plate before you travel."
        ),
        p("You can also call or message us on WhatsApp. Go India Cab is rated 4.9 on Google across more than 500 reviews that are open for anyone to read."),
      ],
    },
  ],
  faqs: [
    {
      question: "What is the taxi fare from Delhi to Punjab?",
      answer: "Fares start from about ₹3,000 for Chandigarh, ₹4,000 for Ludhiana, ₹4,800 for Jalandhar and ₹6,000 for Amritsar. The price list on this page shows every route. The exact fare for your date appears in the search box.",
    },
    {
      question: "How far is Amritsar from Delhi by taxi?",
      answer: "Amritsar is about 450 km from Delhi, and the drive takes around eight hours with a break. Many travelers split the day with a halt at Ambala or Jalandhar and arrive in time for the evening at the Golden Temple.",
    },
    {
      question: "Do you offer one-way taxi service from Delhi to Chandigarh?",
      answer: "Yes. A one-way drop takes you from Delhi to Chandigarh and ends there. The drive is about 250 km and takes four and a half to five and a half hours. A round trip is available if you want the same car back.",
    },
    {
      question: "Can I visit the Golden Temple and Wagah border in one trip?",
      answer: "Yes. Most travelers visit the Golden Temple in the morning, see Jallianwala Bagh in the afternoon and drive to the Wagah border for the evening ceremony. Allow a full day and arrive at the border about two hours early.",
    },
    {
      question: "Which car is best for a family trip to Amritsar?",
      answer: "An Ertiga or Carens suits a family of up to six with moderate luggage. An Innova Crysta gives more room and a steadier ride over 450 km, which helps with elders and children.",
    },
    {
      question: "Are tolls and parking included in the Punjab taxi fare?",
      answer: "Your quote lists the distance charge, driver allowance, tolls, parking, state charges, night driving and GST on separate lines, so you see each item before you pay.",
    },
    {
      question: "Is there fog on the Delhi to Amritsar highway in winter?",
      answer: "Yes. From December to early February, dense morning fog can cut visibility and speeds. We suggest a later start, after the fog lifts, and your driver will adjust the pace to the conditions.",
    },
    {
      question: "Can you plan a trip that covers Chandigarh, Anandpur Sahib and Amritsar?",
      answer: "Yes. Share the cities, the number of days and your pace, and we will price the full plan. The same car and driver stay with you from the first pickup to the last drop.",
    },
    {
      question: "Can I book a taxi for a Punjab wedding?",
      answer: "Yes. Tell us the number of guests, the dates and the places, and we will plan the cars or a Tempo Traveller. Book early for the wedding season in winter, because vehicles are in high demand.",
    },
    {
      question: "Do you provide a Tempo Traveller for groups going to Punjab?",
      answer: "Yes. A Tempo Traveller seats nine to sixteen people. Send the number of travelers, the bags and your dates, and we will confirm the vehicle and the fare for your route.",
    },
  ],
}

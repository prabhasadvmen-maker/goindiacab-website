import { p, h3, ol, table } from "@/src/data/enUsCluster/types"
import type { Ext } from "./types"
import { roundTripFares } from "../helpers"

export const DEHRADUN_EXT: Ext = {
  sections: [
    { heading: "Paonta Sahib: the stop that changes the Dehradun drive", blocks: [
      p("Paonta Sahib lies on the Yamuna, about 115 to 120 km from Chandigarh, and it is a notable Sikh shrine associated with Guru Gobind Singh, who spent several years here. The gurdwara sits on the river bank, and the setting is calm. Many travelers plan a stop of thirty to sixty minutes for darshan, tea and langar."),
      table(["Item", "Detail"], [
        ["Where", "On the Yamuna, at the Himachal and Uttarakhand border"],
        ["Time to allow", "30 to 60 minutes"],
        ["Dress", "Cover your head; remove shoes"],
        ["Food", "Langar is served; vegetarian meals are free"],
        ["Parking", "Available near the complex, with small fees at times"],
      ], "General guide; arrangements vary."),
    ]},
    { heading: "Dehradun for first-time visitors: a simple two-day plan", blocks: [
      table(["Time", "Day 1", "Day 2"], [
        ["Morning", "Arrive, check in; visit the Forest Research Institute", "Robber's Cave (Guchhupani)"],
        ["Afternoon", "Tapkeshwar temple and a local lunch", "Sahastradhara and nearby walks"],
        ["Evening", "Paltan Bazaar for shopping and snacks", "Mindrolling Monastery in Clement Town"],
      ], "A sample plan; adjust to the season and your interests."),
      p("Dehradun is a green city with a mix of colonial buildings, new malls and educational institutions. Weekdays are busy, and weekends fill with visitors heading to Mussoorie. Traffic around the Clock Tower and Rajpur Road can be heavy at peak hours."),
    ]},
    { heading: "Student and relocation moves: how to plan a one-way drop", blocks: [
      ol(
        "Share the number of suitcases, boxes and large items in advance.",
        "Ask for a car with enough boot space, and consider an Ertiga or Innova for heavy loads.",
        "Pack in boxes or sturdy bags that stack well.",
        "Label everything with a name and a phone number.",
        "Tell the driver the hostel or college gate, and any entry rules.",
        "Allow the driver time to load and unload, and thank him for the effort."
      ),
      p("For students, a one-way drop is often cheaper than several train and taxi legs, and it keeps the bags together."),
    ]},
    { heading: "A Dehradun fare example for three days", blocks: [
      p("A three-day trip with Dehradun and a day trip to Mussoorie covers about 340 km on the road for the round trip, plus around 120 km of local driving, so around 460 km. The table shows the base distance charge at the published rates."),
      roundTripFares(230, "Yardstick for a 460 km total route, shown as twice 230 km at the published per-km rate."),
    ]},
  ],
  faqs: [
    { question: "Is Paonta Sahib on the way to Dehradun?", answer: "Yes, on the usual foothill route. Many travelers stop there for darshan and langar." },
    { question: "Is Dehradun hot in summer?", answer: "The valley can be warm in May and June, while Mussoorie above it is cooler." },
    { question: "Can I move a student's belongings with a cab?", answer: "Yes. Tell us the quantity and the size, and we assign a car with enough space." },
    { question: "How is the traffic in Dehradun?", answer: "It is busy around the Clock Tower and Rajpur Road at peak hours. A driver who knows the city saves time." },
  ],
}

export const JAIPUR_EXT: Ext = {
  sections: [
    { heading: "Two ways to break the Chandigarh to Jaipur drive", blocks: [
      h3("A night in Delhi or the NCR"),
      p("This is the usual choice. You drive about 250 km to Delhi or Gurugram on day one, rest, and complete the remaining distance of about 280 km to Jaipur on day two. The first day is easy, and the second day starts fresh."),
      h3("A night on the highway"),
      p("Some travelers stop at a town on the way, such as Narnaul or Rewari, for a quieter stay. Options are limited, so book ahead and check reviews."),
      table(["Option", "Day 1", "Day 2", "Comment"], [
        ["Delhi night", "Chandigarh to Delhi, about 250 km", "Delhi to Jaipur, about 280 km", "Easiest on the body"],
        ["Highway night", "Chandigarh to a town on the way, about 350 km", "Remaining distance, about 200 km", "Less city traffic"],
        ["Single day", "Chandigarh to Jaipur, about 540 km", "None", "Long, with a very early start"],
      ], "Approximate distances."),
    ]},
    { heading: "Jaipur in two days: a practical plan", blocks: [
      table(["Time", "Day 1", "Day 2"], [
        ["Morning", "Amber Fort, early to avoid crowds", "Nahargarh and Jaigarh forts"],
        ["Afternoon", "City Palace and Jantar Mantar", "Albert Hall Museum or a cooking class"],
        ["Evening", "Hawa Mahal and the bazaars", "Sunset at a viewpoint, then a long dinner"],
      ], "A sample plan; opening hours vary."),
      p("Jaipur's old city is a grid of pink buildings with markets for textiles, jewellery and handicrafts. Bargain politely, and be aware that quality varies. Your driver can recommend shops, but treat any commission-driven suggestion with care."),
    ]},
    { heading: "Road conditions and tolls on a 540 km route", blocks: [
      p("A long route has several toll plazas, and the total toll depends on the vehicle class and the route. This page prints no toll amount, because rates change. In your quote, tolls appear on their own line at current rates."),
      ol(
        "Ask the driver which route he plans, and why.",
        "Keep small cash for any local fee.",
        "Expect slow stretches near towns and road works.",
        "Plan fuel and food stops; good ones are every 80 to 100 km.",
        "Do not drive when drowsy; ask for a rest stop."
      ),
    ]},
    { heading: "A Jaipur fare example for a four-day trip", blocks: [
      p("A four-day plan covers about 1,080 km on the road for the round trip, plus around 120 km of local driving, so around 1,200 km. The table shows the base distance charge at the published rates for that yardstick."),
      roundTripFares(600, "Yardstick for a 1,200 km total route, shown as twice 600 km at the published per-km rate."),
      p("A daily kilometer minimum applies on multi-day trips, and the quote shows it. For Rajasthan circuits, see our [Rajasthan taxi service from Delhi](/taxi/rajasthan-taxi-service-from-delhi) page."),
    ]},
  ],
  faqs: [
    { question: "Should I break the journey at Delhi?", answer: "For comfort, yes. A night in Delhi or the NCR splits the drive into two easy days." },
    { question: "How many days in Jaipur are enough?", answer: "Two days cover the main forts and the old city. Three allow a slower pace and a day trip." },
    { question: "Is Jaipur very hot in summer?", answer: "Yes. May and June often exceed 40 degrees. Visit forts early in the day." },
    { question: "Can I add Pushkar or Ajmer from Jaipur?", answer: "Yes. Both are a few hours away. Mention them when you book, so that the quote includes the extra distance." },
  ],
}

export const RISHIKESH_EXT: Ext = {
  sections: [
    { heading: "Yoga and wellness in Rishikesh: what is on offer", blocks: [
      p("Rishikesh has hundreds of ashrams and studios offering classes in yoga, meditation, breathwork and Ayurveda. Quality ranges widely, from serious traditional schools to short tourist sessions. Choose a place with a clear teaching lineage, transparent fees and good reviews, and avoid anyone who pressures you."),
      table(["Programme type", "Typical length", "Good for"], [
        ["Drop-in classes", "One to two hours", "A taste of yoga on a short trip"],
        ["Weekend retreats", "Two to three days", "A reset from city life"],
        ["Week-long courses", "Seven days", "Learning the basics with structure"],
        ["Teacher training", "Three to four weeks", "Serious practitioners"],
      ], "General guide; programmes vary."),
      p("Book your stay and classes directly with the provider. We provide the cab and the driver, and we can plan the arrival and departure around your schedule."),
    ]},
    { heading: "River rafting near Rishikesh: seasons, safety and rules", blocks: [
      p("The Ganga above Rishikesh offers popular rafting stretches, with rapids of different grades. Rafting is regulated, and operators must follow rules on safety gear, guides and the season. The season typically runs from autumn to spring, with water levels dropping in summer and the activity usually closed in the monsoon."),
      ol(
        "Choose a licensed operator, and ask about the safety equipment.",
        "Check the stretch and the grade, and pick one suited to your fitness and age.",
        "Follow the guide's instructions, and wear a helmet and life jacket.",
        "Do not raft after drinking alcohol.",
        "Check weather and water level on the day, and cancel if conditions are poor.",
        "Keep valuables at the base, in a locker."
      ),
      p("Rules about start points and seasons change, so check the current arrangements with your operator."),
    ]},
    { heading: "Neelkanth Mahadev, Beatles Ashram and Triveni Ghat: a sightseeing day", blocks: [
      table(["Time", "Place", "Notes"], [
        ["Morning", "Neelkanth Mahadev temple, about 30 km away", "A hilltop Shiva temple; the drive is scenic"],
        ["Afternoon", "Beatles Ashram near Laxman Jhula", "Murals on the old walls"],
        ["Evening", "Triveni Ghat aarti", "A calm riverside ritual"],
      ], "A sample plan; hours and rules vary."),
      p("Rishikesh is best experienced on foot. The driver drops you near the river, and you walk across the bridges and along the lanes."),
    ]},
    { heading: "A Rishikesh fare example for three days", blocks: [
      p("A three-day trip covers about 430 km on the road for the round trip, plus around 70 km of local driving, so about 500 km. The table shows the base distance charge at the published rates."),
      roundTripFares(250, "Yardstick for a 500 km total route, shown as twice 250 km at the published per-km rate."),
    ]},
  ],
  faqs: [
    { question: "Is alcohol sold in Rishikesh?", answer: "The town is largely vegetarian and alcohol-free around the holy areas. Respect the local norms." },
    { question: "Can I do yoga and rafting in the same trip?", answer: "Yes. Many travelers spend mornings on yoga and an afternoon on rafting, with a rest day in between." },
    { question: "Is Rishikesh safe for solo travelers?", answer: "It is widely used by solo travelers. Use common sense, choose reputed places and share your plans." },
    { question: "Can I visit Neelkanth Mahadev in a cab?", answer: "Yes. It is about 30 km from the town, and the driver can take you there and wait." },
  ],
}

export const MUSSOORIE_EXT: Ext = {
  sections: [
    { heading: "Mussoorie's Mall Road, Landour and Camel's Back Road", blocks: [
      p("Mussoorie has a few distinct zones. The Mall Road is the lively heart, running about 2 to 3 km with shops, cafes and amusement spots. Landour lies above, with old houses, a bell-towered church and a literary history. Camel's Back Road is a gentle walking road with views, named for a rock formation that looks like a camel."),
      table(["Zone", "Character", "Best time"], [
        ["Mall Road", "Busy and lively", "Evening"],
        ["Landour", "Quiet, old-world", "Morning and afternoon"],
        ["Camel's Back Road", "A pleasant walk", "Late afternoon"],
        ["Gun Hill", "Viewpoint with a ropeway", "Midday, for the view"],
        ["Kempty Falls", "Waterfall, about 15 km", "Morning, before crowds"],
      ], "General guide; hours and access vary."),
    ]},
    { heading: "Landour and Lal Tibba: a slower side of the hill station", blocks: [
      p("Landour offers a quieter experience. Walk along the road past old bungalows, stop at a small bakery or a cafe and look out from Lal Tibba, the highest point. The area has been home to writers and artists, and it still feels like a place for reading and conversation. Cars are restricted in parts, so the driver drops you at the nearest permitted point."),
      ol(
        "Wear comfortable shoes for the climb.",
        "Carry a jacket; the wind is cool at height.",
        "Start in the morning for the best views.",
        "Bring cash for small cafes.",
        "Be respectful of residents and private properties."
      ),
    ]},
    { heading: "Kempty Falls and the waterfalls near Mussoorie", blocks: [
      p("Kempty Falls is the best known, and it is crowded in summer. A visit in the morning on a weekday is more pleasant. Be careful near the water, because the pools can be slippery and strong currents can be dangerous. Follow the signs and any staff guidance. Other waterfalls in the area, such as Jharipani Falls, are quieter but may need a short walk."),
      p("The monsoon brings strong flows and landslide risk, and access can close. Check conditions before you go."),
    ]},
    { heading: "A Mussoorie fare example for three days", blocks: [
      p("A three-day trip covers about 410 km on the road for the round trip, plus around 90 km of local driving, so about 500 km. The table shows the base distance charge at the published rates."),
      roundTripFares(250, "Yardstick for a 500 km total route, shown as twice 250 km at the published per-km rate."),
      p("For the plains leg, see our [Chandigarh to Dehradun cab service](/chandigarh-to-dehradun-cab-service) page."),
    ]},
  ],
  faqs: [
    { question: "What is the best month to visit Mussoorie?", answer: "March to June and September to November are pleasant. Winter can bring snow, and the monsoon brings rain and fog." },
    { question: "Is Landour worth a visit?", answer: "Yes, for a quiet walk and views. Cars are restricted in parts, so plan to walk." },
    { question: "Can I visit Kempty Falls and Dehradun in one trip?", answer: "Yes. Kempty Falls lies on the way between Mussoorie and Dehradun." },
    { question: "Is the Mall Road open to cars?", answer: "It is largely closed to cars in the evening. The driver drops you nearby." },
  ],
}

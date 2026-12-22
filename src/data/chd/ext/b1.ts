import { p, h3, ol, table } from "@/src/data/enUsCluster/types"
import type { Ext } from "./types"
import { roundTripFares } from "../helpers"

export const DELHI_EXT: Ext = {
  sections: [
    { heading: "Drop points in Delhi and NCR: choosing the right one", blocks: [
      p("Delhi is a large city, and 'Delhi' on a booking can mean places an hour apart. Name the exact drop, and tell us the area, because the driver chooses the best entry road for it."),
      table(["Drop area", "Typical entry", "Planning note"], [
        ["Connaught Place and central Delhi", "Via the Ring Road or Mathura Road", "Heavy traffic in the afternoon"],
        ["IGI Airport", "Via NH 44 and the airport expressway", "Allow extra time for terminal approach and security"],
        ["Gurugram", "Via the Delhi bypass roads", "Peak hour jams are common"],
        ["Noida and Greater Noida", "Via the DND or Noida link roads", "Another half hour or more beyond central Delhi"],
        ["Old Delhi and Chandni Chowk", "Via Ring Road", "Narrow lanes; the driver drops at the nearest point"],
        ["Faridabad and Ghaziabad", "Via bypass roads", "Check the exact address"],
      ], "General notes; traffic conditions change daily."),
      p("A drop in Gurugram or Noida adds distance and time to the base Delhi fare. Tell us the exact address, and we price it correctly before you pay."),
    ]},
    { heading: "Timing a Delhi drive around traffic and fog", blocks: [
      p("The Chandigarh to Delhi highway is fast, but the last stretch into the capital slows at peak hours. A start that avoids Delhi's morning and evening peaks makes a visible difference."),
      table(["Leave Chandigarh at", "Likely Delhi arrival", "Comment"], [
        ["5:00 AM", "9:30 to 10:00 AM", "Meets the morning peak near Delhi"],
        ["6:30 AM", "11:00 to 11:30 AM", "A good compromise"],
        ["9:30 AM", "2:00 to 2:30 PM", "Avoids both peaks"],
        ["2:00 PM", "6:30 to 7:30 PM", "Meets the evening peak"],
      ], "A guide to timing; actual times depend on the day and conditions."),
      p("From December to February, dense fog can cut visibility on this highway in the early morning. If the weather is bad, a start after nine is safer, and the driver may slow down or wait."),
    ]},
    { heading: "Why Delhi travelers choose a cab over the train or bus", blocks: [
      ol(
        "**Door to door.** No station transfers on either side.",
        "**Luggage freedom.** Carry what you need without lifting it through crowds.",
        "**Flexible timing.** Leave when you are ready, not when a train departs.",
        "**Group value.** A car for four can cost less than four train tickets, plus transfers.",
        "**Privacy.** Take calls and work on the way.",
        "**Elders and children.** Fewer changes and fewer steps."
      ),
      p("For solo travelers on a tight budget, a train or bus can be cheaper. For a group, a family or a business trip, a cab usually wins."),
    ]},
    { heading: "A fare example for a family of five to Delhi", blocks: [
      p("A family of five with bags can choose between a sedan and an Ertiga. The published Delhi fares make the comparison simple."),
      table(["Car", "Published one-way", "Published round trip", "Fit for five"], [
        ["Sedan", "₹3,000", "₹5,500", "Tight with luggage"],
        ["Ertiga", "On request", "₹7,000", "Comfortable"],
        ["Innova Crysta", "On request", "₹8,000", "Very comfortable"],
        ["Tempo Traveller", "On request", "₹13,000", "More than needed"],
      ], "Published fares for the base distance; driver allowance, tolls and parking are separate lines."),
      roundTripFares(250, "Reference round trip for 250 km each way at the published per-km rates."),
    ]},
  ],
  faqs: [
    { question: "Can you drop me at a Gurugram or Noida address?", answer: "Yes. Tell us the exact address, and we quote the extra distance beyond central Delhi before you pay." },
    { question: "What is the best time to leave Chandigarh for Delhi?", answer: "Leaving around six-thirty or after nine-thirty avoids the worst of Delhi's peak traffic. In winter, avoid very early starts on foggy days." },
    { question: "Is the highway safe at night?", answer: "It is a major highway and widely used, but fog and fatigue make night driving harder. We advise a daytime start where you can." },
    { question: "Can I book a Delhi airport drop from Chandigarh?", answer: "Yes. Tell us your flight time, and we plan the start with a buffer for traffic and check-in." },
  ],
}

export const SHIMLA_EXT: Ext = {
  sections: [
    { heading: "The Shimla road section by section: what to expect and where to stop", blocks: [
      h3("Zirakpur to Kalka"),
      p("A four-lane road with heavy traffic near Zirakpur and Pinjore. This is the plains section, and the pace is quick once you clear the junction."),
      h3("Parwanoo to Solan"),
      p("The climb begins. The road is wide, and roadside restaurants offer breakfast and tea with valley views. This is the most common halt, and it is a good place to stretch."),
      h3("Solan to Shoghi"),
      p("The road narrows, and the traffic includes trucks and buses. The final approach to Shimla goes through Shoghi, and from there the town begins to appear on the ridge."),
      h3("Into Shimla"),
      p("Entry roads wind through the town. Your driver knows which road leads to your hotel. If the hotel is on a pedestrian lane, he stops at the nearest point."),
    ]},
    { heading: "Best viewpoints and short stops between Chandigarh and Shimla", blocks: [
      table(["Stop", "Approximate point", "Why stop"], [
        ["Pinjore Gardens", "near Kalka, about 25 km", "A Mughal-style garden, good for a short walk"],
        ["Timber Trail resort area", "near Parwanoo", "A well-known tourist stop with a cable car, subject to operation"],
        ["Dharampur", "about 55 km", "Roadside food and valley views"],
        ["Solan", "about 65 km", "A mid-way town with a market"],
        ["Kandaghat and Shoghi viewpoints", "about 80 to 90 km", "Wide views before the final approach"],
      ], "General suggestions; check opening hours before you go."),
      p("A stop of fifteen to twenty minutes every ninety minutes keeps the drive pleasant and allows anyone prone to car sickness to recover."),
    ]},
    { heading: "Hotels and parking in Shimla: asking the right questions", blocks: [
      ol(
        "Does the hotel have parking, or is it on a pedestrian lane?",
        "How far is the hotel from the nearest road that cars can use?",
        "Is there a lift or a porter for luggage?",
        "What is the check-in time, and is early check-in possible?",
        "Does the hotel have a heater and hot water in winter?",
        "Can the hotel share an address pin that the driver can use?"
      ),
      p("We provide the cab and the driver, and you book your own hotel. A short call to the hotel before you leave saves confusion on arrival."),
    ]},
    { heading: "A Shimla fare example for three days", blocks: [
      p("Suppose you plan three days: Chandigarh to Shimla, a local day with Kufri and Naldehra, and the return. That is roughly 230 km on the main road and 80 km of local driving, so about 310 km. The table shows the base distance charge at the published rates; the written quote will show a daily minimum, the driver allowance and extras."),
      roundTripFares(155, "Yardstick for a 310 km total route, shown as twice 155 km at the published per-km rate."),
    ]},
  ],
  faqs: [
    { question: "Where is the best place to stop for breakfast on the way to Shimla?", answer: "Dharampur and Solan have many roadside restaurants with valley views. The driver can suggest a clean one." },
    { question: "Can I visit Kufri and Naldehra in one day?", answer: "Yes. They are in the same direction, about 16 and 22 km from Shimla. Leave after breakfast, and return by late afternoon." },
    { question: "Do hotels in Shimla have car parking?", answer: "Many do, but some are on steep or pedestrian lanes. Ask your hotel before you book." },
    { question: "How cold does Shimla get in winter?", answer: "Temperatures often fall to near freezing, and snow is possible in January and February. Carry warm layers." },
  ],
}

export const MANALI_EXT: Ext = {
  sections: [
    { heading: "Manali road section by section: a driver's view", blocks: [
      table(["Section", "Approximate distance", "Road character", "Typical stop"], [
        ["Chandigarh to Kiratpur", "about 80 km", "Four-lane, quick", "Fuel and a snack"],
        ["Kiratpur to Bilaspur", "about 35 km", "Widened highway with tunnels", "Reservoir views"],
        ["Bilaspur to Sundernagar", "about 30 km", "Hill highway", "Tea and a stretch"],
        ["Sundernagar to Mandi", "about 30 km", "Winding, with traffic", "A lunch stop in Mandi"],
        ["Mandi to Pandoh", "about 15 km", "Beas valley begins", "A dam viewpoint"],
        ["Pandoh to Kullu", "about 65 km", "River road with tunnels", "A quick halt at Aut or Bhuntar"],
        ["Kullu to Manali", "about 40 km", "Valley road; busy in season", "Arrive and check in"],
      ], "Approximate; road works can change distances and times."),
      p("Road works are common on the Manali highway, and the status changes with the monsoon. The driver checks the latest conditions, and we share any important update before the trip."),
    ]},
    { heading: "Where Manali travelers go wrong, and how to avoid it", blocks: [
      ol(
        "**Trying to reach Manali in a single sitting.** Eight to nine hours is long. Plan breaks, and consider a night in Mandi or Kullu.",
        "**Starting late.** After nine, you reach Manali at night, which is tiring.",
        "**Booking a hotel far from the road.** Some are a long walk from the nearest point.",
        "**Underestimating the cold.** Evenings are chilly, even in May.",
        "**Skipping a rest day.** A relaxed day in Manali makes the return easier.",
        "**Overpacking.** The boot fills quickly, and rooms are small."
      ),
      p("A little planning here saves the most common frustrations."),
    ]},
    { heading: "Adventure activities and how a cab trip fits around them", blocks: [
      table(["Activity", "Where", "Season", "Planning note"], [
        ["Paragliding", "Solang and Bir Billing area", "Spring to autumn, weather permitting", "Book with a licensed operator"],
        ["River rafting", "Kullu stretch of the Beas", "Spring and early summer", "Water levels vary"],
        ["Snow activities", "Solang and Atal Tunnel side", "Winter", "Roads can close"],
        ["Trekking", "Various routes from Manali", "Summer to early autumn", "Hire a local guide"],
        ["Skiing", "Solang, in season", "Winter", "Check conditions"],
      ], "General information; availability and rules vary by year and season."),
      p("Adventure operators set their own prices and safety rules, and you book them directly. We provide the cab and the driver, and we plan your day around your booking times."),
    ]},
    { heading: "A Manali fare example for a five-day trip", blocks: [
      p("Consider five days: two for travel and three for local sightseeing. The road distance is about 620 km for the round trip, plus about 150 km of local driving, which brings the total to around 770 km. The table gives the base distance charge at the published rates for that yardstick."),
      roundTripFares(385, "Yardstick for a 770 km total route, shown as twice 385 km at the published per-km rate."),
      p("Your written quote will show the daily minimum, the driver's allowance, tolls, parking and any state taxes on separate lines."),
    ]},
  ],
  faqs: [
    { question: "Where is the best lunch stop on the way to Manali?", answer: "Mandi and Pandoh have many restaurants. The driver can suggest clean places on the day." },
    { question: "Can I do paragliding on this trip?", answer: "Yes, with a licensed operator that you book directly. We plan the day around your slot." },
    { question: "Is it better to stay a night in Mandi or Kullu on the way?", answer: "It splits the drive and makes the trip easier, especially with elders or children. It adds a hotel night but reduces fatigue." },
    { question: "How cold is Manali in May?", answer: "Days are pleasant, and nights are cool. Carry a jacket, even in May." },
  ],
}

export const AMRITSAR_EXT: Ext = {
  sections: [
    { heading: "The Golden Temple visit: how to do it well in a few hours", blocks: [
      ol(
        "**Choose your time.** Early morning and late evening are the quietest and most atmospheric.",
        "**Prepare.** Cover your head, remove shoes at the shoe counter and wash your feet in the channel.",
        "**Walk the parikrama.** The marble walkway around the sarovar takes about 20 to 30 minutes at an easy pace.",
        "**Queue for the sanctum.** Waiting time varies, from a short wait to a couple of hours on busy days.",
        "**Eat at the langar.** The community kitchen serves free vegetarian meals throughout the day.",
        "**Visit the Akal Takht and the museum.** Both are nearby and give context."
      ),
      p("Keep valuables minimal and follow the staff's guidance. The driver waits at a designated parking area, and you can reach the temple by a short walk or e-rickshaw."),
    ]},
    { heading: "Jallianwala Bagh, Partition Museum and the old city: a history day", blocks: [
      table(["Place", "What you see", "Time to allow"], [
        ["Jallianwala Bagh", "A memorial garden, with the well and the bullet marks on the walls", "45 minutes"],
        ["Partition Museum", "Personal stories and objects from 1947", "1.5 to 2 hours"],
        ["Gobindgarh Fort", "A fort converted into a heritage attraction", "2 to 3 hours"],
        ["Hall Bazaar and old city lanes", "Food, textiles and street life", "2 hours"],
        ["Durgiana Temple", "A temple on a water tank, similar in style to the Golden Temple", "45 minutes"],
      ], "General guide; opening hours and rules vary."),
      p("These sights sit close together, and a day of walking with a driver on call works well. Plan a rest in the afternoon, and do the old city in the evening when it is cooler."),
    ]},
    { heading: "Amritsar food guide: what to eat and where to ask the driver to take you", blocks: [
      table(["Dish", "What it is", "When to eat it"], [
        ["Amritsari kulcha", "Stuffed bread with chole and butter", "Breakfast or lunch"],
        ["Lassi", "Thick, sweet buttermilk", "Mid-morning or afternoon"],
        ["Amritsari fish", "Spiced, fried fish", "Lunch or dinner, for those who eat fish"],
        ["Jalebi and milk", "Fried sweets with hot milk", "Morning or evening"],
        ["Chole bhature", "Chickpea curry with fried bread", "Breakfast"],
      ], "A general guide; menus vary."),
      p("Ask the driver for clean, popular places. Street food can be spicy and rich, so go gently on the first day if you are not used to it."),
    ]},
    { heading: "An Amritsar fare example for two days", blocks: [
      p("A two-day trip covers about 460 km on the road, plus 60 km of local driving, so around 520 km. The table shows the base distance charge at the published rates for that yardstick."),
      roundTripFares(260, "Yardstick for a 520 km total route, shown as twice 260 km at the published per-km rate."),
    ]},
  ],
  faqs: [
    { question: "What is the best time to visit the Golden Temple?", answer: "Early morning and late evening are quieter. Weekends and festival days are very crowded." },
    { question: "Can I eat at the langar if I am not Sikh?", answer: "Yes. The community kitchen welcomes everyone, regardless of faith." },
    { question: "How long does the Partition Museum take?", answer: "About one and a half to two hours for most visitors, and longer if you read in detail." },
    { question: "Is Amritsar good in winter?", answer: "Yes, the weather is cool and pleasant, though fog can slow the highway in the early morning." },
  ],
}

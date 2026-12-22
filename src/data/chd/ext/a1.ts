import { p, h3, ol, table } from "@/src/data/enUsCluster/types"
import type { Ext } from "./types"
import { roundTripFares } from "../helpers"

export const A_EXT: Record<string, Ext> = {
  "local-taxi-service-in-chandigarh": { sections: [
    { heading: "Local taxi etiquette: how to get the best from your driver", blocks: [
      p("A local taxi works best when the passenger and the driver share a plan. Tell the driver your list of stops at the start, in the order you would like to visit them. A driver who knows the whole day can suggest a better order, saving fuel and time. Ask about waiting limits for each stop, and mention any place where you expect to spend a long time, such as a hospital or a government office."),
      ol(
        "Share the full list of stops at the start, not one at a time.",
        "Agree on a rough return time, so that the driver can plan breaks.",
        "Keep a phone number the driver can call if you cannot be found.",
        "Mention if you have a fixed appointment, so that he adds a buffer.",
        "Use the same driver for the whole day, if you can, so that he knows your routine."
      ),
      p("A short conversation at the start often matters more than anything else you do."),
    ]},
  ], faqs: [{ question: "Can I add a stop during a local rental?", answer: "Yes. Tell the driver, and the extra distance or time is counted within the package or charged at the quoted rate." }] },

  "chandigarh-airport-taxi-service": { sections: [
    { heading: "Terminal practicalities at Chandigarh airport", blocks: [
      p("Chandigarh International Airport is a compact terminal, and arrivals and departures are straightforward. Even so, a few practical points help. The arrival hall is small, so your driver waits at a marked point outside, and you meet him after you collect your bags. Mobile coverage inside is usually fine, but a spare phone number helps. Parking near the terminal is limited, and the driver may wait in a nearby lot until you call."),
      table(["Situation", "What to do", "Why"], [
        ["You land and cannot find the driver", "Call the number shared with you", "The driver may be waiting in a nearby bay"],
        ["Your bags are delayed", "Message the driver with a new estimate", "He adjusts the wait"],
        ["You arrive with a large group", "Tell us in advance", "We assign a bigger vehicle"],
        ["You want a stop on the way", "Mention it when you book", "The quote covers the extra distance"],
        ["You are travelling with an infant", "Tell us in advance", "We plan the seat and a gentle pace"],
      ], "A practical guide; the booking confirms the details."),
    ]},
    { heading: "A short guide for first-time visitors flying into Chandigarh", blocks: [
      p("Chandigarh is a planned city, and first-time visitors often find it quiet and orderly. From the airport, the drive to the city centre is short, and the roads are wide. If you are heading to the hills, the road from the airport joins the Shimla highway near Zirakpur or Kharar, depending on the route. If you land late, a night in Chandigarh and a morning departure is more comfortable than driving up a mountain in the dark."),
      p("See our [Chandigarh to Shimla cab service](/chandigarh-to-shimla-cab-service) and [Chandigarh to Amritsar cab service](/chandigarh-to-amritsar-cab-service) pages for onward travel."),
    ]},
  ], faqs: [{ question: "Is Chandigarh airport far from the city?", answer: "It is in Mohali, about 12 to 15 km from the centre of Chandigarh, and the drive is short." }, { question: "Can I book an airport taxi for a large family?", answer: "Yes. Tell us the number of people and bags, and we assign an Ertiga, an Innova Crysta or a Tempo Traveller." }] },

  "outstation-cab-from-chandigarh": { sections: [
    { heading: "How to read an outstation quote line by line", blocks: [
      table(["Line", "What it means", "Question to ask"], [
        ["Distance charge", "Kilometers times the per-km rate", "Which kilometers are counted?"],
        ["Daily minimum", "A minimum number of kilometers per day on multi-day trips", "What is the minimum, and does it apply on rest days?"],
        ["Driver allowance", "A daily amount for food and rest", "How many nights are counted?"],
        ["Tolls", "At plazas on your route", "Are they at actual or estimated amounts?"],
        ["Parking", "At hotels and tourist sites", "Is it paid on the spot or added later?"],
        ["State tax or permit", "Where a border is crossed", "Which borders apply to my route?"],
        ["GST", "Applied as it is required", "Is it shown separately?"],
      ], "A guide to reading a quote; our quote shows each line."),
      p("A clear quote is the best protection against disputes. If any line is unclear, ask before you pay the advance."),
    ]},
    { heading: "Outstation trip mistakes to avoid", blocks: [
      ol(
        "**Comparing only the per-km rate.** Compare the full quote, with allowance, tolls and taxes.",
        "**Not stating the route.** A route with many stops costs more than a direct one.",
        "**Forgetting the daily minimum.** On a multi-day trip, it matters.",
        "**Booking too late.** Peak dates fill up, and prices can rise.",
        "**Ignoring the weather.** Landslides and snow can close roads. Keep a spare day.",
        "**Overloading the car.** Keep to the seating capacity for comfort and safety."
      ),
      p("For worked examples, see our [round-trip taxi from Chandigarh](/round-trip-taxi-from-chandigarh) and [one-way taxi service in Chandigarh](/one-way-taxi-service-in-chandigarh) pages."),
    ]},
    { heading: "A week-long outstation plan from Chandigarh", blocks: [
      table(["Day", "Route", "Notes"], [
        ["1", "Chandigarh to Amritsar", "Pilgrimage and the old city"],
        ["2", "Amritsar to Dalhousie", "A long day through Pathankot"],
        ["3", "Dalhousie and Khajjiar", "Forest and meadow"],
        ["4", "Dalhousie to Dharamshala", "McLeod Ganj in the evening"],
        ["5", "Dharamshala local", "Monasteries and walks"],
        ["6", "Dharamshala to Shimla", "A scenic and long drive"],
        ["7", "Shimla to Chandigarh", "A short and easy last day"],
      ], "A sample plan; adjust it to your pace."),
    ]},
  ], faqs: [{ question: "What does a daily minimum mean?", answer: "It is the minimum number of kilometers charged for each day of a multi-day trip. If you drive less, the minimum still applies." }, { question: "Can I plan an outstation trip with no fixed route?", answer: "Yes, but the quote is based on an estimate. Final charges follow the kilometers driven and are explained before you start." }] },

  "one-way-taxi-service-in-chandigarh": { sections: [
    { heading: "One-way versus round trip: a side-by-side example", blocks: [
      p("Suppose you need to reach Delhi from Chandigarh and you do not plan to return. A one-way drop in a sedan is published at ₹3,000 for the base distance. A round trip is published at ₹5,500. If you only need the one-way trip, you save ₹2,500 against a round trip. The difference is clear, but it also shows why one-way availability depends on the date: a car that goes to Delhi has to come back, and the fare reflects that."),
      table(["Trip", "Sedan base fare", "Notes"], [
        ["Chandigarh to Delhi, one-way", "₹3,000", "Published; extras are separate"],
        ["Chandigarh to Delhi, round trip", "₹5,500", "Published; extras are separate"],
        ["Saving by choosing one-way", "₹2,500", "Only if you do not need the return"],
      ], "Published sedan fares for the base distance."),
      roundTripFares(250, "Reference round trip for 250 km each way, shown at the published per-km rates."),
    ]},
    { heading: "One-way trips beyond Delhi: what to ask", blocks: [
      ol(
        "Is a one-way fare available for my date and route?",
        "Is the fare for the base distance, or does it include extras?",
        "Which car classes are available one-way?",
        "How do tolls, parking and state tax appear in the quote?",
        "What is the cancellation rule?"
      ),
      p("For larger cars, one-way fares are on request. Share your route and date, and we respond with the available options."),
    ]},
    { heading: "Practical tips for a one-way journey", blocks: [
      p("A one-way drop ends at a place where the driver does not stay, so plan the arrival carefully. Share the exact drop address, and keep the driver's number handy until you reach the door. Pay any extras as agreed, and take a photo of the car number on arrival if you wish to keep a record. If you are moving house or sending a student, tell us in advance about heavy bags, so that the right vehicle is assigned."),
      table(["Item", "Suggestion"], [
        ["Heavy bags", "Pack in boxes or sturdy bags; tell us the number"],
        ["Fragile items", "Wrap and label; keep on the seat if possible"],
        ["Documents", "Keep with you, not in the boot"],
        ["Arrival time", "Share a window, not a single minute"],
      ], "A practical guide for one-way trips."),
    ]},
  ], faqs: [{ question: "Why are one-way fares not available on every date?", answer: "A one-way trip depends on a car being available at the drop end. When the match is not possible, the fare is higher or unavailable, and we tell you." }, { question: "Is a one-way trip always cheaper than a round trip?", answer: "For the base distance, usually yes. The saving depends on the route and the date." }] },

  "round-trip-taxi-from-chandigarh": { sections: [
    { heading: "Common round-trip patterns and what they cost in distance", blocks: [
      table(["Pattern", "Example", "Typical days", "Distance idea"], [
        ["Same-day return", "Chandigarh to Kasauli and back", "1", "about 120 km"],
        ["Overnight", "Chandigarh to Shimla and back", "2", "about 230 km plus local"],
        ["Weekend", "Chandigarh to Amritsar and back", "2 to 3", "about 460 km plus local"],
        ["Short tour", "Chandigarh to Dharamshala and back", "4", "about 480 km plus local"],
        ["Week-long tour", "A Himachal loop", "7 to 9", "about 950 to 1,250 km"],
      ], "General patterns; your plan may differ."),
      p("Choose the pattern first, and the car and the quote follow."),
    ]},
    { heading: "How to avoid paying for kilometers you do not use", blocks: [
      ol(
        "Plan the loop before you book, to avoid backtracking.",
        "Share the full list of stops, so that the quote is accurate.",
        "Choose hotels close to the main sights, to cut local driving.",
        "Ask about the daily minimum, and plan days that use it well.",
        "Avoid last-minute detours that add extra distance."
      ),
      p("A little planning saves real money on a round trip."),
    ]},
  ], faqs: [{ question: "Does the return leg count toward the fare?", answer: "Yes. A round trip is priced on the full distance, including the return, at the per-km rate." }, { question: "Can I return by a different route?", answer: "Yes. Tell us in advance, so that the quote reflects the route." }] },

  "chandigarh-sightseeing-taxi": { sections: [
    { heading: "Chandigarh's architecture in plain terms: why it is famous", blocks: [
      p("Chandigarh was planned in the 1950s by the architect Le Corbusier, with a team that included Pierre Jeanneret, Maxwell Fry and Jane Drew. The city is divided into sectors of about 800 by 1,200 meters, each with its own market, school and park, and the roads form a grid. The Capitol Complex, with the High Court, the Secretariat and the Legislative Assembly, is considered the finest example of the plan. In 2016, the Capitol Complex was inscribed as a UNESCO World Heritage site as part of Le Corbusier's architectural work."),
      table(["Feature", "What to see", "Note"], [
        ["Capitol Complex", "The Open Hand monument, the Assembly, the High Court", "Entry may need prior permission; check current rules"],
        ["Sector grid", "Planned layout with green belts", "Easy to navigate by sector number"],
        ["Leisure Valley", "A long green corridor through the city", "Parks, gardens and walks"],
        ["Rock Garden", "Sculptures made from waste and stones", "Created by Nek Chand"],
        ["Sukhna Lake", "A man-made lake at the edge of the city", "Boating and a walking promenade"],
      ], "General description; access and hours vary."),
    ]},
    { heading: "Museums and cultural spots worth adding", blocks: [
      ol(
        "**Government Museum and Art Gallery,** with sculptures, miniature paintings and natural history.",
        "**Le Corbusier Centre,** which shows the design story of the city.",
        "**Pierre Jeanneret Museum,** a house museum on the architect's life.",
        "**International Dolls Museum,** popular with children.",
        "**Rose Garden,** one of the largest in Asia, best in February and March.",
        "**Japanese Garden and Terraced Garden,** for a quiet stroll."
      ),
      p("Opening days and hours differ, and some sites close on certain weekdays. We plan your route around the current timings."),
    ]},
    { heading: "Photography tips for a Chandigarh sightseeing day", blocks: [
      p("Chandigarh is quiet and wide, with long lines and strong shadows. The Rock Garden is best in the morning, when the crowds are thin and the light is soft. Sukhna Lake looks best at sunrise or sunset. The Capitol Complex photographs well in clear weather. Always check photography rules at each place, and avoid photographing restricted areas or people without permission."),
      p("For a full plan that includes the nearby hills, see our [tricity cab service](/chandigarh-tricity-cab-service) and [Chandigarh to Kasauli](/chandigarh-to-kasauli-cab-service) pages."),
    ]},
  ], faqs: [{ question: "Why is Chandigarh called a planned city?", answer: "It was designed in the 1950s with a grid of sectors, green belts and a central Capitol Complex, mainly by Le Corbusier." }, { question: "Is the Capitol Complex open to visitors?", answer: "Access is regulated and may need prior permission. Check current rules before you plan." }] },

  "chandigarh-railway-station-taxi": { sections: [
    { heading: "Chandigarh, Kalka and Ambala: which station are you using?", blocks: [
      p("Travelers often confuse the stations. Chandigarh Junction is the main one, in the Industrial Area side of the city. Kalka, about 25 km away, is the start of the hill railway to Shimla. Ambala Cantonment, about 50 km away, is a major junction on the Delhi line. Check your ticket, and tell us the exact station name, so that the driver goes to the right place."),
      table(["Station", "Distance from Chandigarh centre", "Typical use"], [
        ["Chandigarh Junction", "within the city", "Trains from Delhi and other cities"],
        ["Kalka", "about 25 km", "Shimla toy train and some long-distance trains"],
        ["Ambala Cantonment", "about 50 km", "Major junction on the Delhi line"],
        ["Mohali and Panchkula areas", "nearby", "Taxi pickups for local residents"],
      ], "General description; check your ticket and timings."),
    ]},
    { heading: "The Kalka to Shimla toy train and a taxi", blocks: [
      p("The narrow-gauge railway from Kalka to Shimla is a heritage line known for its tunnels and bridges. A common plan is to take a taxi from Chandigarh to Kalka, ride the toy train up the hill and let the driver take the luggage by road to Shimla. The train is slow, and tickets can be limited, so book in advance. The driver meets you at the destination, and you avoid carrying heavy bags on the train."),
      p("See our [Chandigarh to Shimla cab service](/chandigarh-to-shimla-cab-service) page for the road option."),
    ]},
    { heading: "Luggage, trolleys and porters at the station", blocks: [
      ol(
        "Tell the driver your coach and platform, if you can.",
        "Use a licensed porter for heavy bags, and agree on the rate first.",
        "Keep valuables with you, not in the porter's hands.",
        "Ask the driver to wait at a designated pickup point.",
        "Share a phone number, because the station can be crowded."
      ),
    ]},
  ], faqs: [{ question: "Which station should I choose for Shimla?", answer: "Kalka is the usual railhead for the hill railway. For the main road to Shimla, Chandigarh Junction and a cab also work well." }, { question: "Can the driver meet me on the platform?", answer: "Drivers usually wait at a designated pickup point outside. Share your coach number and phone, and he guides you." }] },

  "chandigarh-tricity-cab-service": { sections: [
    { heading: "Tricity landmarks and how drivers use them", blocks: [
      table(["City", "Landmarks drivers use", "Why they matter"], [
        ["Chandigarh", "Sector 17 plaza, PGIMER, Sukhna Lake", "Sector numbers and big landmarks guide the route"],
        ["Mohali", "Phase numbers, PCA Stadium, airport road", "Phase numbers help more than street names"],
        ["Panchkula", "Sector numbers, Mansa Devi complex, the Panchkula-Kalka road", "Sector numbers and main roads"],
        ["Zirakpur", "The Zirakpur flyover, Patiala road and Ambala road junctions", "Heavy traffic and many junctions"],
      ], "General notes; conditions change."),
      p("Giving the driver a landmark along with the address helps when your location is a small lane or a new building."),
    ]},
    { heading: "Daily commuters and the tricity: planning a regular ride", blocks: [
      p("Many professionals live in one city and work in another. A regular cab for the morning and evening commute needs a plan. Agree on a pickup time, a pickup point and a drop point. Share the plan with us, and we tell you what we can offer for repeated bookings, subject to availability. We do not promise a fixed monthly arrangement unless we confirm it in writing."),
      ol(
        "Choose a pickup time with a buffer of ten minutes.",
        "Pick a clear pickup point, not just a sector.",
        "Share a second contact number.",
        "Tell us in advance about changes in schedule.",
        "Ask for the same driver where possible."
      ),
    ]},
    { heading: "Events and match days: how the tricity changes", blocks: [
      p("Mohali's stadium hosts cricket matches, and match days bring heavy traffic and road restrictions. Chandigarh hosts fairs, festivals and political events that can close roads around the Capitol Complex or Sector 17. Plan extra time on these days, and tell the driver your destination early. If a road is closed, he will use an alternative route."),
      p("For the full range of services, see our [local taxi service in Chandigarh](/local-taxi-service-in-chandigarh) page."),
    ]},
  ], faqs: [{ question: "Is a landmark better than an address in Mohali?", answer: "A phase number plus a landmark is the most reliable. Sector and phase names are enough for most drivers." }, { question: "Do match days affect the cab?", answer: "Yes. Roads near the stadium can be restricted, so plan extra time and share your route early." }] },
}

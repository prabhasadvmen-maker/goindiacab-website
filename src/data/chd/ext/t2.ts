import { p, h3, ol, table } from "@/src/data/enUsCluster/types"
import type { Ext } from "./types"

export const T2: Record<string, Ext> = {
  "outstation-cab-from-chandigarh": { sections: [
    { heading: "Questions to ask yourself before booking any outstation cab", blocks: [
      ol(
        "How many people are travelling, and how many bags?",
        "How many hours of driving can the group handle in a day?",
        "Is the road mostly plains, or are there hill sections?",
        "Do I need the car at the destination, or only for the drop?",
        "What is my budget, including extras such as tolls and allowance?",
        "What will I do if the weather or a road closure changes the plan?"
      ),
      p("Your answers decide the car, the route and the trip type, and they make the quote easier to understand."),
    ]},
  ], faqs: [] },

  "one-way-taxi-service-in-chandigarh": { sections: [
    { heading: "A word on honesty in one-way pricing", blocks: [
      p("A one-way fare can look cheap and hide extras, or it can look high and include everything. The only fair way to compare is to look at the full quote. We show the base distance, the allowance, tolls, parking and taxes on separate lines, so that you can add them up yourself. If a one-way fare is not available for your date, we say so, and we offer a round-trip option or a different date."),
    ]},
  ], faqs: [] },

  "round-trip-taxi-from-chandigarh": { sections: [
    { heading: "Round trip with a night halt: how it works day by day", blocks: [
      table(["Day", "Car and driver", "Typical charges"], [
        ["Day 1", "Drive to the destination; the car stays", "Distance charge, allowance"],
        ["Day 2", "Local sightseeing or a rest day", "Daily minimum, allowance"],
        ["Day 3", "Drive back to Chandigarh", "Distance charge, allowance if the night is counted"],
      ], "A typical pattern; the quote shows the exact lines."),
      p("Each night away from base carries the driver's allowance. The daily minimum ensures that a day is counted fairly even if the car is used lightly. Ask how your plan is counted, and check it against the quote."),
      ol(
        "Tell us the number of nights.",
        "Share the places you will visit each day.",
        "Ask about the daily minimum.",
        "Agree on the return time on the last day."
      ),
    ]},
  ], faqs: [] },

  "chandigarh-sightseeing-taxi": { sections: [
    { heading: "Seasonal sightseeing in Chandigarh: what changes through the year", blocks: [
      table(["Season", "What to expect", "Best sights"], [
        ["February to March", "Pleasant, with roses in bloom", "Rose Garden, Leisure Valley"],
        ["April to June", "Hot", "Indoor museums, early morning at Sukhna Lake"],
        ["July to September", "Monsoon", "Sukhna Lake in full water, with care on wet paths"],
        ["October to November", "Clear and comfortable", "Rock Garden, Capitol Complex, parks"],
        ["December to January", "Cold, with fog", "Midday visits, markets and museums"],
      ], "General patterns; weather changes daily."),
      p("Plan outdoor sights for the hours when the weather is kind, and keep indoor places for the heat or the fog."),
    ]},
  ], faqs: [] },

  "chandigarh-railway-station-taxi": { sections: [
    { heading: "Station pickup tips for large families and groups", blocks: [
      p("A family arriving with several bags and children needs room and patience. Tell us the number of passengers and bags in advance, and we assign an Ertiga, an Innova Crysta or a Tempo Traveller. Share a phone number that works, and ask a family member to stay with the luggage while another meets the driver. At a busy station, a clear plan avoids confusion."),
      ol(
        "Share the coach and platform, if you know them.",
        "Keep a list of bags, and count them at loading.",
        "Use a porter for heavy items, and agree on the rate first.",
        "Keep children close, and hold documents safely.",
        "Ask the driver to wait at a clear spot, not in a traffic lane."
      ),
    ]},
  ], faqs: [] },

  "chandigarh-tricity-cab-service": { sections: [
    { heading: "Late-night tricity rides: a short guide", blocks: [
      p("Nightlife in the tricity is modest, but late rides are common: after a wedding, a dinner, a late shift or a flight. A pre-booked cab avoids the problem of finding a ride at midnight. Share the pickup time and the destination, and tell us if you want the driver to wait until you reach your door. A night charge may apply for very late rides, and the quote shows it."),
      table(["Situation", "Suggested approach"], [
        ["After a late wedding", "Pre-book the return with a buffer"],
        ["Late office shift", "Agree on a fixed pickup point"],
        ["Late flight", "Share the flight number and a phone number"],
        ["Dinner and a night out", "Book the ride home in advance"],
      ], "A practical guide to late rides."),
    ]},
  ], faqs: [] },

  "chandigarh-to-shimla-cab-service": { sections: [
    { heading: "Two things that make the Shimla drive easier", blocks: [
      p("First, start before eight. The road is calmer, the light is better and you reach Shimla in time for a relaxed afternoon. Second, keep your first day light. After a four-hour drive, a short walk on the Ridge and an early dinner is enough. Save the bigger sights for the next day."),
    ]},
  ], faqs: [] },

  "chandigarh-to-manali-cab-service": { sections: [
    { heading: "Manali on a budget: practical ways to save without losing comfort", blocks: [
      ol(
        "Travel in April or October, when hotels are cheaper than in May and June.",
        "Choose a sedan for two or three people on a short trip.",
        "Book hotels away from the Mall Road for lower tariffs.",
        "Eat in local restaurants rather than tourist spots.",
        "Share a car with a family or friends to split costs.",
        "Avoid last-minute changes, which add cost."
      ),
      p("Comfort on the long drive is worth protecting, even on a budget. Do not choose a vehicle that will make nine hours miserable."),
    ]},
  ], faqs: [] },

  "chandigarh-to-amritsar-cab-service": { sections: [
    { heading: "Amritsar for a short business trip", blocks: [
      p("Amritsar is also a business city, with trade in textiles, food, tourism and cross-border commerce. A one-day business trip from Chandigarh is possible with an early start. Plan meetings in the afternoon, and keep a buffer for the return. If your meetings end late, a night in Amritsar is more comfortable than a late-night drive."),
      table(["Plan", "Leave Chandigarh", "Meetings", "Return"], [
        ["Same day", "5:30 to 6 AM", "Noon to 4 PM", "Leave by 5 PM"],
        ["Overnight", "10 AM", "Afternoon and evening", "Next morning"],
      ], "A guide; adjust it to your schedule."),
      p("For a family or pilgrim plan, see our [Chandigarh Punjab taxi tour](/chandigarh-to-punjab-taxi-tour) page."),
    ]},
  ], faqs: [] },

  "chandigarh-to-kasauli-cab-service": { sections: [
    { heading: "Planning Kasauli with a baby or a toddler", blocks: [
      p("A short drive and a calm town make Kasauli a good first hill trip with a young child. Keep the drive in the late morning, so that it does not clash with nap times. Carry a stroller that can handle uneven paths, though many lanes are narrow and steep. Pack extra clothes for the cool evenings, and keep a thermos of warm water for feeds."),
      ol(
        "Choose a hotel with a lift or a ground-floor room.",
        "Ask the driver to avoid sudden braking on the bends.",
        "Pack child-friendly snacks and a spare set of clothes.",
        "Plan short walks, with a rest after each.",
        "Keep a first-aid kit and your pediatrician's number handy."
      ),
      table(["Item", "Why it matters"], [
        ["Warm clothes", "The evenings are cool, even in summer"],
        ["Stroller or carrier", "A carrier is easier on steep lanes"],
        ["Snacks and water", "Few cafes open late"],
        ["Medicines", "Pharmacies are limited"],
      ], "A practical guide for families with young children."),
    ]},
  ], faqs: [] },

  "chandigarh-to-dharamshala-cab-service": { sections: [
    { heading: "Tibetan food, cafes and shopping in McLeod Ganj", blocks: [
      p("McLeod Ganj is known for its Tibetan food, and the small restaurants along the main road serve momos, thukpa, laphing and butter tea. Cafes offer a mix of continental dishes and good coffee. Shops sell handicrafts, prayer flags, singing bowls, woollens and books. Quality varies, so look closely and bargain politely."),
      table(["Item", "What to look for", "Tip"], [
        ["Momos and thukpa", "Fresh, hot and with a clear broth", "Ask for the mild version if you are not used to spice"],
        ["Handicrafts", "Hand-finished items from Tibetan cooperatives", "Support known cooperatives"],
        ["Woollens", "Soft, well-stitched garments", "Check labels"],
        ["Books and prayer flags", "Small, easy-to-carry gifts", "Buy from reputable shops"],
        ["Tea and coffee", "Local cafes with a quiet atmosphere", "Try a cafe off the main road"],
      ], "A general guide; quality and prices vary."),
      p("Dress warmly in the evenings, and carry a reusable water bottle."),
    ]},
  ], faqs: [] },

  "chandigarh-to-dalhousie-cab-service": { sections: [
    { heading: "Dalhousie with elders: pacing the days", blocks: [
      p("Dalhousie has gentle slopes and short walks, and it suits elders who like quiet places. The drive is long, so plan a night on the way, either in Amritsar or in Pathankot. Choose a hotel with a lift or a ground-floor room. Plan one outing a day, and leave afternoons free for rest. Keep warm clothing handy, because the evenings are cool even in summer."),
      table(["Day", "Plan", "Note"], [
        ["1", "Chandigarh to Amritsar or Pathankot", "A halfway night"],
        ["2", "To Dalhousie", "Arrive in the afternoon"],
        ["3", "Khajjiar", "A calm meadow day"],
        ["4", "Local walks and rest", "No driving"],
        ["5", "Return", "Aim for an early start"],
      ], "A sample plan; adjust it to your family's pace."),
      p("An Innova Crysta suits this plan best, because of the higher seat and the steady ride."),
    ]},
  ], faqs: [] },

  "chandigarh-to-haridwar-cab-service": { sections: [
    { heading: "What to carry for a Haridwar visit", blocks: [
      ol(
        "A change of clothes for after the dip in the river.",
        "A towel or a light shawl.",
        "A small bag for puja items and offerings.",
        "A waterproof pouch for your phone and wallet.",
        "Slippers that are easy to remove.",
        "Sunscreen and a cap for summer days.",
        "A small cash kitty for offerings and snacks."
      ),
      p("The river is cold in winter and strong in the monsoon. Bathe only at the designated areas, hold the chains where provided and keep children close."),
    ]},
  ], faqs: [] },

  "chandigarh-to-dehradun-cab-service": { sections: [
    { heading: "Dehradun for food and shopping: a short guide", blocks: [
      p("Dehradun is known for its basmati rice, its bakeries and its range of restaurants, from simple cafes to larger family places. Paltan Bazaar is the main shopping street, with clothes, footwear, spices and sweets. Rajpur Road has cafes and boutiques. Dehradun is also known for its schools, and the area around them has small eateries popular with students."),
      table(["Item", "Where", "Note"], [
        ["Basmati rice", "Paltan Bazaar shops", "Compare quality and packing"],
        ["Bakery items", "Local bakeries", "Try fresh items in the morning"],
        ["Street food", "Paltan Bazaar and Clock Tower area", "Choose busy stalls"],
        ["Cafes", "Rajpur Road", "Quiet spots for tea and coffee"],
        ["Gifts", "Handicraft shops", "Look for local wooden and woollen items"],
      ], "A general guide; prices and quality vary."),
      p("A driver who knows the city can suggest reliable shops and restaurants, and he waits while you eat."),
    ]},
    { heading: "Driving in Dehradun: what to expect", blocks: [
      p("Dehradun's roads are busy at office and school hours, and the Clock Tower area is often congested. Parking is limited near markets. Rajpur Road and the road to Mussoorie are busy on weekends. Plan around peak times, and let the driver choose the route. If you have a fixed appointment, add a buffer of fifteen to thirty minutes."),
    ]},
  ], faqs: [] },

  "chandigarh-to-jaipur-cab-service": { sections: [
    { heading: "Shopping in Jaipur: what is worth buying", blocks: [
      table(["Item", "Where", "Tip"], [
        ["Block-printed textiles", "Bagru and Sanganer prints in city shops", "Check the dye and the cloth"],
        ["Blue pottery", "Specialist workshops", "Look for hand-painted pieces"],
        ["Jewellery", "Johari Bazaar", "Buy only from reputed shops and ask for certificates"],
        ["Jutti and leather", "Bapu Bazaar", "Try a fit before buying"],
        ["Lac bangles", "Maniharon ka Rasta", "A colourful gift"],
        ["Spices and sweets", "Local bazaars", "Pack carefully for the return"],
      ], "A general guide; prices and quality vary."),
      p("Bargaining is normal. Start at about half the quoted price, and settle where both sides are comfortable. Be cautious of commission-driven shop suggestions."),
    ]},
  ], faqs: [] },

  "chandigarh-to-rishikesh-cab-service": { sections: [
    { heading: "Rishikesh food: cafes, ashrams and what to expect", blocks: [
      p("Rishikesh is largely vegetarian, with many cafes serving sattvic and continental dishes. Riverside cafes near Laxman Jhula and Ram Jhula have views and a relaxed atmosphere. Ashram kitchens offer simple meals, and some allow day visitors. The famous Chotiwala restaurant is a long-time landmark. Street stalls offer chaat, lassi and sweets."),
      table(["Meal", "Where to ask the driver to stop", "Good for"], [
        ["Breakfast", "A riverside cafe", "Fresh juices, parathas and porridge"],
        ["Lunch", "A family restaurant in town", "North Indian thali"],
        ["Snack", "A stall near the ghat", "Chaat and sweets"],
        ["Dinner", "An ashram or a cafe", "Light vegetarian meals"],
      ], "General suggestions; menus vary."),
      p("Alcohol and non-vegetarian food are not served in the holy areas. Respect the local norms."),
    ]},
    { heading: "Staying in Rishikesh: areas and what to ask", blocks: [
      ol(
        "Ask whether the hotel is near the river or on the main road.",
        "Check the walking distance from the nearest car point.",
        "Ask about yoga classes or river views, if you want them.",
        "Confirm the check-in and check-out times.",
        "Ask about the noise level, because some areas are lively at night."
      ),
      p("Laxman Jhula and Tapovan are lively, and the Ram Jhula side is calmer. Neelkanth Road suits those who want quiet. Choose according to your plans."),
    ]},
  ], faqs: [] },

  "chandigarh-to-mussoorie-cab-service": { sections: [
    { heading: "Staying in Mussoorie: areas and what to expect", blocks: [
      table(["Area", "Character", "Good for"], [
        ["Near the Mall Road", "Lively and central", "First-time visitors who want to walk"],
        ["Landour", "Quiet and old-world", "Slow stays and views"],
        ["Barlowganj", "Calm and green", "Families who like peace"],
        ["Kempty Road side", "Close to the falls", "A short drive to sights"],
      ], "A general guide; availability varies."),
      p("Many hotels in Mussoorie are on slopes, and some are reached by steep lanes. Ask about car access and luggage help. Book early for weekends and holidays, because the town fills quickly."),
    ]},
    { heading: "Mussoorie in the rain and the snow", blocks: [
      p("The monsoon brings mist and heavy rain, and the hills turn green. Landslides can slow the road, and the views are often hidden. Winter brings cold, and in some years, snow, with a fresh charm and slower roads. If you plan around either season, keep a spare day and a flexible mood."),
      ol(
        "Check the weather before you leave Chandigarh.",
        "Carry a raincoat, warm layers and good shoes.",
        "Avoid driving the climb in heavy rain or fog.",
        "Plan indoor options such as cafes and museums.",
        "Accept that views may be hidden, and enjoy the atmosphere."
      ),
    ]},
  ], faqs: [] },

  "wedding-car-rental-in-chandigarh": { sections: [
    { heading: "A simple template to share with us for wedding transport", blocks: [
      table(["Detail", "What to write"], [
        ["Dates", "Arrival days, event days and departure days"],
        ["Venues", "Hotel names, event halls and addresses"],
        ["Guests", "Number, age groups and any special needs"],
        ["Arrivals", "Flight or train numbers and times"],
        ["Contacts", "Coordinator's name and phone number"],
        ["Notes", "Heavy luggage, elders, children, special items"],
      ], "A template for a clear request."),
    ]},
  ], faqs: [] },
}

import { p, ol, table } from "@/src/data/enUsCluster/types"
import type { Ext } from "./types"

export const T3: Record<string, Ext> = {
  "round-trip-taxi-from-chandigarh": { sections: [], faqs: [{ question: "Can I extend a round trip by a day once I am away?", answer: "Usually yes, if the car and the driver are free. Tell us as early as you can, and we recalculate the quote with the extra day." }, { question: "Is the return leg always to Chandigarh?", answer: "A round trip normally returns to the starting point. If you want to end elsewhere, tell us, because it may be priced as a one-way trip." }] },

  "chandigarh-sightseeing-taxi": { sections: [
    { heading: "Sightseeing with a driver who also acts as a local guide", blocks: [
      p("A driver is not a licensed guide, but a Chandigarh driver who has done the circuit hundreds of times knows the practical things: the quietest hour at the Rock Garden, the best parking for Sukhna Lake and the cleanest place for lunch. Ask questions, and listen to the answers. If you want deep history or architectural commentary, book a licensed guide at the site, and let the driver take care of the road."),
    ]},
  ], faqs: [{ question: "Can I hire a licensed guide at the Rock Garden or the Capitol Complex?", answer: "Guides are available at some sites. Ask at the entrance or in advance, and agree on the fee before you begin." }] },

  "chandigarh-railway-station-taxi": { sections: [
    { heading: "Cancellations, changes and delays: what to tell us", blocks: [
      p("Train plans change. A ticket may be waitlisted, a train may be cancelled, or a trip may be postponed. If your plan changes, tell us as early as you can. We confirm what can be done, and we explain how the advance is treated under our policy. Early notice gives us time to reassign the car, and it is better for everyone."),
      ol(
        "Keep your booking details and the driver's number handy.",
        "Share your PNR so that we can track the train.",
        "Tell us immediately if the train is cancelled.",
        "If you reach early, call the driver; he may already be nearby.",
        "If you reach very late, tell us, and we adjust the pickup."
      ),
    ]},
  ], faqs: [{ question: "What if my train is cancelled?", answer: "Tell us as soon as you know. We confirm what can be done about the booking and the advance, based on our policy." }] },

  "chandigarh-tricity-cab-service": { sections: [
    { heading: "Getting the fare right on short tricity rides", blocks: [
      p("Short rides inside the tricity are priced as point-to-point or by the hour, and a minimum charge may apply to a very short trip. If you take several short rides in a day, an hourly package is often cheaper and more convenient. Ask for a quote for both options, and compare them with your plan."),
      table(["Plan", "Better option", "Reason"], [
        ["One short ride", "Point-to-point", "No package needed"],
        ["Three or more short rides", "Hourly package", "Waiting is included"],
        ["A day of meetings", "Eight-hour package", "The driver stays with you"],
        ["Regular commute", "Ask us about repeated bookings", "We confirm what is possible"],
      ], "A guide to choosing; the written quote confirms the details."),
    ]},
  ], faqs: [{ question: "Is there a minimum charge for a short tricity ride?", answer: "A minimum charge may apply to very short trips. The quote shows it before you pay." }] },

  "chandigarh-to-shimla-cab-service": { sections: [], faqs: [{ question: "Can I stop at Kasauli on the way to Shimla?", answer: "Yes. Kasauli is a short detour from the highway. Mention it when you book, so that the quote includes the extra distance." }] },

  "chandigarh-to-manali-cab-service": { sections: [
    { heading: "Questions to ask your hotel in Manali before you travel", blocks: [
      ol(
        "Is there road access to the hotel, and how far is the walk from the car?",
        "Is parking available, and is there a charge?",
        "Does the room have heating and hot water?",
        "What are the check-in and check-out times?",
        "Is there a taxi or a local transport desk for sightseeing?"
      ),
      p("A short call before the trip prevents most problems on arrival, especially after a nine-hour drive."),
    ]},
  ], faqs: [] },

  "chandigarh-to-amritsar-cab-service": { sections: [
    { heading: "Hotels near the Golden Temple: what to check", blocks: [
      table(["Question", "Why it matters"], [
        ["Is the hotel within walking distance of the temple?", "Cars cannot go close; walking or e-rickshaw is the way"],
        ["Is there car parking?", "Lanes are narrow and parking is limited"],
        ["Is there a lift or a ground-floor room?", "Important for elders"],
        ["Is breakfast included?", "Many places open late"],
        ["What is the noise level at night?", "The old city is lively"],
      ], "A checklist for choosing a hotel; hotels are booked by you."),
      p("Share the hotel's name with the driver, and ask the hotel for the best approach road. Some are in lanes where cars cannot enter."),
    ]},
    { heading: "Shopping in Amritsar: what to buy", blocks: [
      ol(
        "**Phulkari dupattas and suits,** from Katra Jaimal Singh and nearby lanes.",
        "**Punjabi jutti,** in a range of colours and sizes.",
        "**Papad, wadi and pickles,** packed in sealed boxes.",
        "**Amritsari kulcha mixes,** where available.",
        "**Religious items,** such as kada, books and keepsakes from shops near the temple."
      ),
      p("Bargain politely, and carry cash for small purchases."),
    ]},
  ], faqs: [] },

  "chandigarh-to-kasauli-cab-service": { sections: [
    { heading: "Kasauli for couples and friends: a relaxed overnight plan", blocks: [
      table(["Time", "Plan"], [
        ["Day 1, afternoon", "Arrive, check in and walk the Mall"],
        ["Day 1, evening", "Sunset at Sunset Point and dinner"],
        ["Day 2, morning", "A walk on the Gilbert Trail and a late breakfast"],
        ["Day 2, midday", "Monkey Point and a quiet lunch"],
        ["Day 2, afternoon", "Return to Chandigarh"],
      ], "A sample plan; adjust it to your mood."),
      p("Kasauli rewards slow travelers. Do less, sit more and let the town set the pace."),
    ]},
    { heading: "Kasauli, Chail and Shimla: choosing the right hill break", blocks: [
      p("If you have one night, Kasauli is the easiest. If you have two, Chail adds forest and a famous cricket ground. If you have three or more, Shimla fills the days with more variety. All three are reached from Chandigarh by the same highway for the first part, and each has its own character. For a longer plan, see our [Chandigarh Himachal taxi tour](/chandigarh-to-himachal-taxi-tour) page."),
    ]},
  ], faqs: [] },

  "chandigarh-to-dharamshala-cab-service": { sections: [
    { heading: "Cricket and Dharamshala: the HPCA Stadium", blocks: [
      p("The HPCA Stadium, set against the Dhauladhar range, is among the most scenic cricket grounds in the world. On match days, hotels fill and roads near the stadium are restricted. If you plan a visit during a match, book early, and ask your driver about parking and the best drop point. On non-match days, the stadium may be viewable from outside, and access rules vary."),
      ol(
        "Check match dates before you plan.",
        "Book hotels well in advance for a match week.",
        "Arrive early to avoid traffic and security queues.",
        "Carry the ticket and a photo ID.",
        "Expect cool weather in the evening, even in summer."
      ),
    ]},
    { heading: "Dharamshala in winter: what changes", blocks: [
      p("Winter brings cold and snow to the upper areas, and McLeod Ganj becomes quiet and magical. The roads above the town can be icy, and some trails close. Hotels may have limited heating, so ask in advance. If you plan a winter trip, keep a flexible schedule, carry thermal clothing and choose a car and a driver who are used to snow."),
    ]},
  ], faqs: [] },

  "chandigarh-to-dalhousie-cab-service": { sections: [
    { heading: "Dalhousie in the monsoon, in snow and in the shoulder months", blocks: [
      table(["Season", "What to expect", "Planning note"], [
        ["April to June", "Pleasant, with clear views", "The busiest time; book early"],
        ["July to September", "Rain and mist", "Landslides can delay the climb"],
        ["October to November", "Clear and cool", "A quiet, scenic window"],
        ["December to February", "Cold, with occasional snow", "Keep spare days"],
      ], "General patterns; weather changes daily."),
      p("The shoulder months of April and October are a good balance of weather and crowds."),
    ]},
    { heading: "Photography and quiet pleasures in Dalhousie", blocks: [
      ol(
        "Early morning mist over the deodar forests.",
        "The old church and colonial buildings on the slopes.",
        "Sunrise from Dainkund Peak.",
        "The meadow at Khajjiar in soft evening light.",
        "A cup of tea at a small cafe on the Mall."
      ),
      p("Dalhousie is a place to slow down. Put the phone away for an hour, and let the town show you its character."),
    ]},
  ], faqs: [] },

  "chandigarh-to-haridwar-cab-service": { sections: [
    { heading: "Where to stay in Haridwar: areas and tips", blocks: [
      table(["Area", "Character", "Good for"], [
        ["Near Har Ki Pauri", "Busy, close to the ghat", "Short walks to the aarti"],
        ["Along the Delhi road", "Wider and easier for cars", "Families with luggage"],
        ["Jwalapur and Kankhal", "Quieter and more local", "A calm stay"],
        ["Near the railway station", "Convenient for trains", "Early departures"],
      ], "A general guide; hotels are booked by you."),
      p("Ask your hotel about parking and the walking distance to the ghat. Some hotels near the ghat are on narrow lanes."),
    ]},
    { heading: "Haridwar's festivals: when crowds multiply", blocks: [
      p("Haridwar sees large crowds on certain dates: Somvati Amavasya, Kartik Purnima, Ganga Dussehra, the Kanwar Yatra and the Kumbh and Ardh Kumbh periods. Roads close, parking becomes scarce and hotels raise rates. If you plan a visit on one of these dates, book early, plan extra time and be ready for crowds. If you prefer calm, choose a weekday outside these dates."),
    ]},
  ], faqs: [] },

  "chandigarh-to-dehradun-cab-service": { sections: [
    { heading: "Dehradun's institutions: visiting the Forest Research Institute and the Indian Military Academy area", blocks: [
      p("The Forest Research Institute, with its colonial-era main building, is one of the most photographed places in Dehradun. It has museums and gardens, and visitors usually need to follow entry rules and timings. The Indian Military Academy area is a restricted zone, and visitors can see parts of it only as allowed. Respect signage and security rules."),
      table(["Place", "What you can usually see", "Note"], [
        ["Forest Research Institute", "The main building, museums and gardens", "Check opening times and entry fees"],
        ["Military institution areas", "Roads and perimeters", "Restricted; follow signs"],
        ["Clock Tower", "A central landmark", "Busy traffic"],
        ["Malsi Deer Park", "A small zoo and park", "A short outing for children"],
      ], "General description; access and hours vary."),
    ]},
    { heading: "Day trips from Dehradun", blocks: [
      ol(
        "**Mussoorie,** about an hour and a half up the hill.",
        "**Rishikesh,** about an hour away on the plains road.",
        "**Haridwar,** about one and a half hours away.",
        "**Chakrata and Lakhamandal,** longer drives into quieter hills.",
        "**Rajaji National Park,** an hour's drive for wildlife enthusiasts, subject to season and permits."
      ),
      p("Tell the driver your plan, and he can suggest the order that fits the roads and the light."),
    ]},
  ], faqs: [] },

  "chandigarh-to-jaipur-cab-service": { sections: [
    { heading: "Jaipur in winter versus summer: choosing your dates", blocks: [
      table(["Season", "Weather", "Crowds", "Our suggestion"], [
        ["November to February", "Pleasant, cool mornings", "High at weddings and holidays", "Book early; the best time"],
        ["March", "Warm and bright", "Moderate", "A good balance"],
        ["April to June", "Very hot", "Lower", "Visit forts early; rest at midday"],
        ["July to September", "Monsoon", "Low", "Green hills, but humid"],
      ], "General patterns; weather changes daily."),
      p("If you must travel in summer, plan sightseeing for the early morning, and keep the afternoon for rest in an air-conditioned hotel."),
    ]},
    { heading: "Cultural evenings and food in Jaipur", blocks: [
      p("Jaipur's evenings are lively. Many hotels and restaurants offer folk music and dance, and some host puppet shows. Rajasthani food is rich and hearty, with dal baati churma, laal maas for non-vegetarians, ghewar as a sweet and plenty of tea. Chokhi Dhani and similar places offer a village-style evening, usually on a ticket basis. Check the timings and the dress code, and plan the return trip in advance."),
    ]},
  ], faqs: [] },

  "chandigarh-to-rishikesh-cab-service": { sections: [
    { heading: "Rishikesh for solo travelers and women: practical tips", blocks: [
      ol(
        "Choose a hotel or an ashram with good reviews and a staffed reception.",
        "Share your plan and the driver's details with someone at home.",
        "Dress modestly, particularly near temples and ghats.",
        "Avoid isolated paths after dark.",
        "Keep a charged phone and some cash.",
        "Ask your driver or hotel for advice if you are unsure about a place."
      ),
      p("Rishikesh is welcoming to solo travelers, but common sense matters, as anywhere."),
    ]},
    { heading: "Bungee, camping and other activities near Rishikesh", blocks: [
      p("Rishikesh offers activities beyond rafting: bungee jumping, flying fox, camping on the sandy riverbanks and trekking in the nearby hills. Providers vary in safety standards, so choose licensed operators with trained staff and check the equipment. Book directly, and avoid operators who pressure you."),
    ]},
  ], faqs: [] },

  "chandigarh-to-mussoorie-cab-service": { sections: [
    { heading: "Cafes, bakeries and Ruskin Bond's Landour", blocks: [
      p("Landour is known for its small bakeries, cafes and a few well-known bookshops. Visitors often come to walk the road, have a pancake or a cheese omelette at a small cafe and browse a bookstore. The writer Ruskin Bond has long lived in this area and written about it, and it is common for visitors to read his stories before they come. The pace here is calm, and the best experiences are simple."),
      table(["Item", "Where", "Tip"], [
        ["Bakeries and cafes", "The Landour bazaar area", "Go early, because some close by evening"],
        ["Bookshops", "Near the Mall and Landour", "Browse for local writing"],
        ["Walks", "Landour road and Lal Tibba", "Wear comfortable shoes"],
        ["Viewpoints", "Lal Tibba", "Clear days give the best views"],
      ], "A general guide; shops and hours vary."),
    ]},
    { heading: "Mussoorie on a weekday versus a weekend", blocks: [
      p("A weekend in Mussoorie means traffic, crowded cafes and long queues for popular sights. A weekday is far calmer. If your dates are flexible, choose Tuesday to Thursday for a more relaxed visit. If you must go at a weekend, start early, book tables in advance and be patient on the road."),
    ]},
  ], faqs: [] },
}

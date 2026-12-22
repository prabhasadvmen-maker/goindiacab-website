import { p, h3, ol, table } from "@/src/data/enUsCluster/types"
import type { Ext } from "./types"
import { roundTripFares } from "../helpers"

export const KASAULI_EXT: Ext = {
  sections: [
    { heading: "Kasauli's history in brief, and why it feels different", blocks: [
      p("Kasauli grew as a British hill station and cantonment in the nineteenth century, and it still has the quiet order of a military town. Unlike Shimla, it never became a mass tourist centre. The lanes are narrow, the houses are old, and the Mall is short. The Central Research Institute, one of the oldest health research institutes in the country, is based here, and the town has a long association with science and medicine."),
      p("This history shapes the place. The pace is slow, the crowds thin out on weekdays, and the best things to do are walk, sit and look at the view. If you want nightlife or shopping, Kasauli will disappoint. If you want calm, it will not."),
    ]},
    { heading: "Walks and viewpoints in Kasauli, with time estimates", blocks: [
      table(["Walk", "Start", "Approximate time", "What you see"], [
        ["Mall Road stroll", "The market area", "30 to 45 minutes", "Shops, cafes, old buildings"],
        ["Gilbert Trail", "Near the Mall", "1 to 1.5 hours", "Pine forest and valley views"],
        ["Sunset Point walk", "Edge of town", "20 to 30 minutes", "Views over the plains at dusk"],
        ["Monkey Point climb", "About 4 km from the market", "30 to 45 minutes", "A temple and wide views"],
        ["Christ Church and surroundings", "In town", "20 minutes", "A colonial church"],
      ], "General guide; routes and access vary, and some areas are controlled by the army."),
      p("Keep to marked paths and follow any instructions in cantonment areas. Wear comfortable shoes, and carry water."),
    ]},
    { heading: "Food and stays in Kasauli: what to expect", blocks: [
      p("Kasauli has a small number of hotels, heritage guest houses and homestays. They fill quickly on weekends and holidays, so book early. Restaurants are mostly simple, with North Indian and Chinese menus, and a few cafes serve continental dishes. Quality varies, and many places close early."),
      ol(
        "Book accommodation before you travel, especially from Friday to Sunday.",
        "Confirm the car access to your hotel, as some lanes are narrow.",
        "Keep cash for small shops, as some places do not accept cards.",
        "Eat early; kitchens often close by nine.",
        "Carry a torch or use your phone light for evening walks, as street lights are few."
      ),
    ]},
    { heading: "Kasauli as a stop on a longer trip", blocks: [
      p("Kasauli sits on the side road off the Shimla highway, so it combines easily with a Shimla trip. Many travelers spend one night in Kasauli on the way up and then continue to Shimla, or stop for lunch on the way back. If you plan a loop, see our [Chandigarh to Shimla cab service](/chandigarh-to-shimla-cab-service) and [Himachal taxi tour](/chandigarh-to-himachal-taxi-tour) pages."),
      roundTripFares(60, "Reference round trip for 60 km each way at the published per-km rate; a short trip may also carry a minimum charge, shown in the quote."),
    ]},
  ],
  faqs: [
    { question: "Is Kasauli crowded on weekends?", answer: "It gets busier, especially in summer, but it remains calmer than larger hill stations. Weekdays are quieter." },
    { question: "Are there ATMs in Kasauli?", answer: "A few, but it is wise to carry cash from Chandigarh, because small shops may not take cards." },
    { question: "Can I go to Kasauli and Shimla in the same trip?", answer: "Yes. Kasauli lies on a side road off the highway, and many travelers combine the two over two or three days." },
    { question: "Is Kasauli suitable for elders?", answer: "Yes, if they do not need long walks. The Mall is short and mostly flat. Hotels with car access make it easier." },
  ],
}

export const DHARAMSHALA_EXT: Ext = {
  sections: [
    { heading: "Understanding Dharamshala: the lower town, McLeod Ganj and Bhagsu", blocks: [
      p("Dharamshala is spread over a slope, and the places on it feel like different towns. The lower part holds government offices, the cricket stadium, courts and markets. McLeod Ganj, about 9 km above, is where the Tibetan community has its temple, monasteries and cafes. Bhagsu is a short walk beyond, with a waterfall and a temple. Dharamkot, higher still, is a quiet village used as a base for trekking and yoga."),
      table(["Area", "Character", "Good for"], [
        ["Lower Dharamshala", "Administrative and busy", "Cricket stadium, Kangra Art Museum, practical errands"],
        ["McLeod Ganj", "Tibetan culture, cafes, shops", "Temple visit, food, evening walks"],
        ["Bhagsu", "Waterfall and temple", "A short walk and a cafe stop"],
        ["Dharamkot", "Quiet and green", "Trekking base, yoga, long stays"],
      ], "A general guide; conditions change."),
    ]},
    { heading: "The Triund trek and other walks from McLeod Ganj", blocks: [
      p("Triund is a popular day trek of about 9 km each way from McLeod Ganj, with a climb through oak and rhododendron forest to a ridge with a mountain view. It takes four to five hours up and three to four hours down for a normal group. Start early, carry water, wear sturdy shoes and check the weather. In winter and during heavy rain, conditions can be dangerous, and local rules may apply."),
      table(["Walk", "Approximate time", "Difficulty", "Note"], [
        ["Bhagsu waterfall", "30 to 45 minutes", "Easy", "Crowded at weekends"],
        ["Dharamkot and Naddi viewpoint", "1 to 1.5 hours", "Easy to moderate", "Good evening light"],
        ["Triund", "7 to 9 hours round trip", "Moderate to hard", "Start early; check conditions"],
        ["Tea garden walk near Palampur", "1 hour", "Easy", "A pleasant half day"],
      ], "Approximate; conditions and rules vary, and local guides help."),
    ]},
    { heading: "Tibetan culture in McLeod Ganj: what to see and how to behave", blocks: [
      ol(
        "**Tsuglagkhang complex.** The temple and the Dalai Lama's residence area. Dress modestly, and follow security checks.",
        "**Tibet Museum.** Tells the story of the Tibetan people, with photographs and records.",
        "**Namgyal Monastery.** A large monastery nearby with a quiet atmosphere.",
        "**Kora walk.** A circuit around the complex, often done in the morning or evening.",
        "**Prayer wheels and flags.** Walk clockwise around them, and do not touch or move the flags.",
        "**Photography.** Ask first, and do not photograph inside prayer halls unless allowed."
      ),
      p("Respect matters here. The Tibetan community in Dharamshala is a refugee community, and many visitors come for reflection."),
    ]},
    { heading: "A Dharamshala fare example for four days", blocks: [
      p("A four-day plan covers about 480 km on the road for the round trip, plus 80 km of local driving, so around 560 km. The table shows the base distance charge at the published rates for that yardstick."),
      roundTripFares(280, "Yardstick for a 560 km total route, shown as twice 280 km at the published per-km rate."),
      p("Your written quote shows the daily minimum, allowance and extras on separate lines. For the western hills, see also our [Chandigarh to Dalhousie cab service](/chandigarh-to-dalhousie-cab-service) page."),
    ]},
  ],
  faqs: [
    { question: "How hard is the Triund trek?", answer: "It is moderate for fit walkers, with a steady climb. Start early, carry water and check the weather and local rules." },
    { question: "Is McLeod Ganj walkable?", answer: "Yes. The town is compact, and most sights are within a short walk of each other. The roads are steep in places." },
    { question: "Can I attend a teaching by the Dalai Lama?", answer: "Public teachings are announced on set dates and need registration. Check the official notices before you plan." },
    { question: "Is Dharamshala good in the monsoon?", answer: "It is green but very wet, and landslides can occur. Allow extra time, and avoid trekking in heavy rain." },
  ],
}

export const DALHOUSIE_EXT: Ext = {
  sections: [
    { heading: "Dalhousie's five hills and the town's colonial layout", blocks: [
      p("Dalhousie was founded in the nineteenth century as a summer retreat for the British, and it spreads across several low hills. The Mall roads at Gandhi Chowk and Subhash Chowk are the social heart, and old churches, schools and bungalows sit on the slopes. The town is quieter than Shimla and smaller than Manali, and its attraction is its stillness."),
      table(["Spot", "Character", "Good for"], [
        ["Gandhi Chowk and Subhash Chowk", "The town's central squares", "Evening walks and food"],
        ["St. John's Church", "A colonial-era church", "A quiet visit"],
        ["Garam Sadak and Thandi Sadak", "Two walking roads on different slopes", "Walks in sun and shade"],
        ["Panchpula", "A spring and a picnic spot", "Easy outings"],
        ["Dainkund Peak", "The highest viewpoint nearby", "Sunrise and wide views"],
      ], "General guide; features and rules vary."),
    ]},
    { heading: "Khajjiar and Chamba: how to plan the two best day trips", blocks: [
      h3("Khajjiar"),
      p("Khajjiar lies about 24 to 25 km from Dalhousie and is a circular meadow surrounded by deodar trees, with a small lake at the centre. Activities such as pony rides and zorbing may be available in season. Plan two to three hours, and add Kalatop wildlife sanctuary if you wish to see the forest."),
      h3("Chamba"),
      p("Chamba lies about 55 km from Dalhousie, on the Ravi river. Its main attractions are the Lakshmi Narayan temple complex and the old town lanes, along with the Bhuri Singh Museum. A day trip works well, with lunch in Chamba and a return in the evening."),
      p("Both are scenic drives, and the road quality varies. Allow extra time in the monsoon."),
    ]},
    { heading: "Practical notes for a Dalhousie stay", blocks: [
      ol(
        "Check that your hotel has heating in winter, as nights can be freezing.",
        "Carry some cash, because ATMs are few.",
        "Expect early dinners; many kitchens close by nine.",
        "Carry a torch for evening walks on unlit roads.",
        "In the monsoon, expect mist and rain, and keep an umbrella.",
        "Keep the driver's number saved, and agree on pickup times each evening."
      ),
      p("If you are combining Dalhousie with Dharamshala, see our [Chandigarh to Dharamshala cab service](/chandigarh-to-dharamshala-cab-service) page."),
    ]},
    { heading: "A Dalhousie fare example for five days", blocks: [
      p("A five-day plan covers about 680 km on the road for the round trip, plus around 150 km of local driving, so about 830 km. The table shows the base distance charge at the published rates for that yardstick."),
      roundTripFares(415, "Yardstick for an 830 km total route, shown as twice 415 km at the published per-km rate."),
    ]},
  ],
  faqs: [
    { question: "How long should I stay in Dalhousie?", answer: "Two nights are enough for the town and Khajjiar. Add a night for Chamba and Kalatop." },
    { question: "Is Khajjiar worth the drive?", answer: "Yes, for the meadow and the deodar forest. It is the main day trip from Dalhousie." },
    { question: "Is Dalhousie crowded?", answer: "It is quieter than larger hill stations, though summer weekends can be busy." },
    { question: "Can I do Dalhousie as a weekend trip from Chandigarh?", answer: "It is a long drive, so a weekend is tight. Three or four days are more comfortable." },
  ],
}

export const HARIDWAR_EXT: Ext = {
  sections: [
    { heading: "The Ganga aarti at Har Ki Pauri: how to experience it well", blocks: [
      p("The evening aarti begins around sunset, and the ghat fills in the hour before. Priests light large lamps, bells ring and thousands of small lamps in leaf boats are floated on the river. The atmosphere is among the strongest in north India."),
      ol(
        "Arrive at least an hour before the aarti to find a spot.",
        "Dress modestly, and keep belongings minimal.",
        "Buy a leaf boat with a lamp from licensed vendors, and set it afloat with care.",
        "Follow the crowd instructions and the police guidance.",
        "Keep children close, and hold valuables securely.",
        "Photography is allowed in most places, but be respectful.",
        "Leave a little time for the walk back to the car park, as the crowd moves slowly."
      ),
      p("The driver parks at a designated lot and waits. Share a meeting point, and agree on a time for the pickup."),
    ]},
    { heading: "Other things to see in Haridwar beyond the main ghat", blocks: [
      table(["Place", "Where", "Good for", "Time"], [
        ["Mansa Devi temple", "Hilltop above the town", "Ropeway or climb; views of the city", "2 hours"],
        ["Chandi Devi temple", "Across the river", "Ropeway; a quieter shrine", "2 hours"],
        ["Maya Devi temple", "Old town", "One of the oldest shrines", "45 minutes"],
        ["Bharat Mata Mandir", "Near the river", "A multi-storey temple", "1 hour"],
        ["Daksh Mahadev temple", "Kankhal", "A well-known Shiva temple", "1 hour"],
        ["Pawan Dham and other modern temples", "Near the highway", "Quick stops", "30 minutes"],
      ], "General guide; hours and ropeway operation vary."),
      p("Many travelers keep Haridwar to a day and move on to Rishikesh. See our [Chandigarh to Rishikesh cab service](/chandigarh-to-rishikesh-cab-service) page."),
    ]},
    { heading: "Rituals, offerings and what to expect from priests", blocks: [
      p("At the ghats, you will meet priests who offer to perform rituals for a fee. Some are genuine and well-regarded, and others pressure visitors. If you want a ritual, ask the hotel or the driver for a reliable recommendation, and agree on the price before you begin. You are free to refuse. Keep your valuables with you, and never hand over money before the work is clear."),
      table(["Offer", "Sensible approach"], [
        ["A ritual for ancestors or a family", "Ask the hotel for a recommended priest; fix the price first"],
        ["A leaf boat with a lamp", "Buy from a licensed vendor at a modest price"],
        ["A guided tour of the ghat", "Agree on the duration and the fee"],
        ["Donations", "Give at an official counter, not to an individual who approaches you"],
      ], "General guidance; use your judgement."),
    ]},
    { heading: "A Haridwar fare example for two days", blocks: [
      p("A two-day trip covers about 420 km on the road for the round trip, plus 40 km of local driving, so around 460 km. The table shows the base distance charge at the published rates for that yardstick."),
      roundTripFares(230, "Yardstick for a 460 km total route, shown as twice 230 km at the published per-km rate."),
    ]},
  ],
  faqs: [
    { question: "What time does the Ganga aarti begin?", answer: "Around sunset, so the time changes through the year. Arrive about an hour early to find a spot." },
    { question: "Is there a dress code at Har Ki Pauri?", answer: "Dress modestly. Shoulders and knees should be covered, and footwear is removed in the ghat area." },
    { question: "Can I do Haridwar and Rishikesh in a day?", answer: "It is possible from Haridwar, but it is rushed. A night in either town is more relaxing." },
    { question: "Are ropeways at Mansa Devi always running?", answer: "Operation depends on weather and maintenance. Check before you plan around it." },
  ],
}

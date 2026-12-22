import { p, h3, ol, table } from "@/src/data/enUsCluster/types"
import type { Ext } from "./types"

export const PUNJAB_EXT: Ext = {
  sections: [
    { heading: "Anandpur Sahib, Patiala and Sirhind: the heritage stretch near Chandigarh", blocks: [
      p("Within about two hours of Chandigarh, three places hold a good share of Punjab's history. They are close enough to see on a short trip, and each has a different character."),
      h3("Anandpur Sahib"),
      p("Anandpur Sahib sits at the foot of the Shivalik hills and is associated with the Khalsa. The Takht Sri Kesgarh Sahib draws pilgrims throughout the year, and the Virasat-e-Khalsa museum is a short walk away. The festival of Hola Mohalla in March brings very large crowds, and roads around the town close or divert, so plan carefully if you travel then."),
      h3("Patiala"),
      p("Patiala was a princely capital, and its old fort, Qila Mubarak, and the Sheesh Mahal remain its main sights. The old bazaar is known for its traditional footwear and for phulkari textiles. Patiala is also famous for its food, and a stop for lunch is part of the experience."),
      h3("Sirhind and Fatehgarh Sahib"),
      p("Fatehgarh Sahib is a significant Sikh pilgrimage site. It lies along the Chandigarh and Ludhiana road, and many travelers stop on the way. The atmosphere is quiet and respectful, and visitors should dress modestly and cover their heads."),
      table(["Place", "Distance from Chandigarh", "Time to allow", "Good for"], [
        ["Anandpur Sahib", "about 80 km", "2 to 3 hours", "Pilgrimage and the heritage museum"],
        ["Patiala", "about 65 km", "3 to 4 hours", "Fort, bazaar and food"],
        ["Fatehgarh Sahib", "about 45 km", "1 to 2 hours", "Pilgrimage on the way to Ludhiana"],
      ], "Approximate figures; opening hours vary."),
    ]},
    { heading: "Amritsar in two days: a practical plan", blocks: [
      p("Amritsar rewards a slower pace. Many first-time visitors rush it in a day and regret it. A two-day plan gives you the temple at both ends of the day, the city's history and a chance to eat well."),
      table(["Time", "Day 1", "Day 2"], [
        ["Morning", "Arrive and check in; langar at the Golden Temple", "Early prayers at the Golden Temple, if you wish"],
        ["Late morning", "Jallianwala Bagh and the Partition Museum", "Old city walk and the bazaars"],
        ["Afternoon", "Rest, then the old city for lunch", "Gobindgarh Fort or Durgiana Temple"],
        ["Evening", "Wagah border ceremony", "Return drive to Chandigarh"],
      ], "A sample plan; adjust to your pace."),
      p("For route and timing details, see our [Chandigarh to Amritsar cab service](/chandigarh-to-amritsar-cab-service) page, and our [Amritsar cab service](/cab-service-in-amritsar) page for local travel."),
    ]},
    { heading: "Food on the Punjab road: where the driver will stop and why", blocks: [
      p("Punjab's highways are lined with dhabas, and a driver who travels this route often knows which ones are clean, which are fast and which are worth a detour. You can ask for what you prefer. The table below suggests how to choose."),
      table(["You want", "Ask for", "What to expect"], [
        ["A quick, safe meal", "A large highway restaurant", "Clean washrooms and a wide menu"],
        ["Traditional Punjabi food", "A family dhaba", "Dal, rajma, paratha, lassi"],
        ["Sweet snacks", "A sweet shop in a town", "Jalebi, pinni and similar items"],
        ["A vegetarian meal", "Pure vegetarian restaurants", "Especially near pilgrim sites"],
        ["Tea and a break", "A roadside tea stall", "Quick and cheap"],
      ], "General guidance; tastes and hygiene vary by place."),
      p("Tell the driver about dietary needs and any allergies. Near gurdwaras, the community kitchen serves vegetarian meals free of charge, and it is a unique experience."),
    ]},
    { heading: "Festivals and events that change your Punjab plan", blocks: [
      ol(
        "**Lohri (January):** Bonfires and celebrations, with traffic in towns.",
        "**Baisakhi (April):** Harvest festival; very large crowds at Amritsar and Talwandi Sabo.",
        "**Hola Mohalla (March):** Crowds at Anandpur Sahib, with road closures.",
        "**Gurpurab dates:** Crowds and special arrangements at major gurdwaras.",
        "**Diwali:** The Golden Temple is lit; Amritsar is very busy.",
        "**Wedding season:** Busy roads on weekends in the cooler months."
      ),
      p("Festival dates change every year. If your trip falls near one, tell us when you book, and we plan the route and the timing around the crowds."),
    ]},
    { heading: "Practical tips for first-time visitors to Punjab", blocks: [
      ol(
        "Carry a scarf or cap for gurdwaras.",
        "Wear footwear that is easy to remove.",
        "Carry a photo ID, especially for Wagah and cantonment areas.",
        "Keep some small cash for parking and donations.",
        "Expect fog on highways in December and January.",
        "Drink water often in summer, when temperatures exceed 40 degrees.",
        "Respect photography rules inside shrines."
      ),
      p("For an extended plan that includes the hills, see our [Chandigarh to Dharamshala](/chandigarh-to-dharamshala-cab-service) and [Chandigarh to Dalhousie](/chandigarh-to-dalhousie-cab-service) pages."),
    ]},
  ],
  faqs: [
    { question: "Which is the best time for a Punjab tour?", answer: "October to March is the main season, with pleasant weather. Fog can affect early mornings in December and January, and summer is hot." },
    { question: "Can I include Wagah on a two-day trip?", answer: "Yes. Plan the border ceremony for the first evening, and keep the second day for the temple and the city." },
    { question: "Do you suggest places for langar or meals?", answer: "The driver can recommend clean dhabas and restaurants on the route. Gurdwaras serve langar, which is free and open to all." },
    { question: "Is a Punjab tour suitable for elders?", answer: "Yes. The roads are flat and the distances are modest. Plan shorter days and regular rest stops." },
    { question: "Can I visit Patiala and Amritsar on the same trip?", answer: "Yes. Patiala is a short drive from Chandigarh, and Amritsar lies further west. A three-day plan covers both." },
  ],
}

export const FAMILY_EXT: Ext = {
  sections: [
    { heading: "A family trip checklist you can actually use", blocks: [
      table(["When", "What to do", "Why it matters"], [
        ["One week before", "Confirm dates, car class and the number of bags", "We can plan the right vehicle"],
        ["Three days before", "Share the pickup address and a phone number", "The driver plans the route and time"],
        ["One day before", "Pack day bags for each row; charge phones", "A smooth start"],
        ["Morning of the trip", "Check the driver's details; load bags", "Avoids last-minute confusion"],
        ["On the road", "Stop every one to two hours", "Rest for children and elders"],
        ["At the destination", "Check the return plan with the driver", "Everyone knows the next step"],
      ], "A practical timeline; adjust it to your family."),
      p("A checklist is not bureaucracy. It is the difference between a trip that flows and a trip that is mostly sorting out small problems."),
    ]},
    { heading: "Keeping children comfortable and entertained", blocks: [
      p("Children are the best judges of whether a trip is going well. A long drive without a plan can turn into a long wail. A few ideas keep the journey calm."),
      ol(
        "**Break the drive into legs.** Tell children there will be a stop in an hour, and keep the promise.",
        "**Pack a mix of snacks.** A little fruit, a few biscuits, and water.",
        "**Bring simple games.** Word games, spotting games and story tapes work without screens.",
        "**Download shows in advance.** Mobile coverage can be patchy on hill roads.",
        "**Dress for the day.** Layers handle both the cold and the heat.",
        "**Keep a plastic bag handy.** For anyone prone to car sickness.",
        "**Let them see the map.** Children enjoy knowing where they are."
      ),
      p("If a child gets car sick, seat them in the front or in the middle row near a window, and ask the driver to avoid sharp braking. Carry medication prescribed by your doctor."),
    ]},
    { heading: "Traveling with grandparents: a different rhythm", blocks: [
      p("Elders often travel slowly and carefully, and that is not a weakness. A trip designed around them is calmer for everybody. Here is how families usually plan."),
      table(["Need", "What families do"], [
        ["Easy entry and exit", "Choose a car with a higher seat, such as an Innova Crysta"],
        ["Regular washroom breaks", "Plan a stop every one to two hours"],
        ["Medicine timings", "Keep a list and set phone alarms"],
        ["Dietary limits", "Carry simple food and eat at known places"],
        ["Fatigue", "Limit daily driving to four to five hours"],
        ["Mobility aids", "Tell us in advance, so that we plan the space"],
      ], "Common practices; adapt them to your family."),
      p("The best trips with elders are those where nobody is rushed. A driver who understands this makes a big difference, and we ask our drivers to take it slow when the passengers are older."),
    ]},
    { heading: "Family routes by season", blocks: [
      table(["Season", "Good family routes", "Notes"], [
        ["Summer (April to June)", "Kasauli, Shimla, Chail, Dalhousie", "Cool escapes; book early"],
        ["Monsoon (July to September)", "Amritsar, Anandpur Sahib, Patiala", "Flat roads, fewer landslides"],
        ["Autumn (October to November)", "Dharamshala, Manali, Dehradun", "Clear views and mild weather"],
        ["Winter (December to February)", "Amritsar, Haridwar, Jaipur", "Avoid heavy snow routes with young children"],
      ], "General suggestions; weather changes daily."),
      p("See our [Chandigarh to Kasauli](/chandigarh-to-kasauli-cab-service), [Chandigarh to Haridwar](/chandigarh-to-haridwar-cab-service) and [Chandigarh to Amritsar](/chandigarh-to-amritsar-cab-service) pages for family-friendly routes."),
    ]},
    { heading: "Money and safety tips for family trips", blocks: [
      ol(
        "Keep a small kitty for tolls, parking and snacks.",
        "Share the driver's name, number and car plate with someone at home.",
        "Carry photo ID for adults, and school IDs or birth certificates for children, if needed.",
        "Keep valuables and medicines in a bag you carry, not in the boot.",
        "Avoid driving after dark on hill roads.",
        "Tell the driver if the schedule changes, so that he can plan."
      ),
    ]},
  ],
  faqs: [
    { question: "What is the best car for a family with small children?", answer: "An Ertiga or an Innova Crysta gives room for a child seat and bags. A sedan works for a family of three or four with modest luggage." },
    { question: "Can the driver stop for a child who feels unwell?", answer: "Yes. Stops for children and elders are normal, and drivers are asked to stop at a safe place when needed." },
    { question: "How far can we drive in a day with elders?", answer: "Four to five hours is comfortable for most elders, with a rest every one to two hours." },
    { question: "Can we bring a car seat?", answer: "Yes. Tell us in advance, and we plan where it fits. You can also ask us about options." },
    { question: "Are family trips cheaper in a larger car?", answer: "Sometimes. An Ertiga at ₹14 per km is cheaper than two sedans at ₹11 each for a group of six, and it keeps everyone together." },
  ],
}

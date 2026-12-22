import { p, h3, ol, table } from "@/src/data/enUsCluster/types"
import type { Ext } from "./types"

export const SHIMLA_MANALI_EXT: Ext = {
  sections: [
    { heading: "Day-by-day: what each day of the six-day route feels like", blocks: [
      h3("Day 1: Chandigarh to Shimla"),
      p("The drive is about 115 km and takes three and a half to four and a half hours. Leave by eight, take a tea break at Dharampur or Solan, and reach Shimla by early afternoon. After check-in, walk the Ridge and the Mall in the evening. Cars cannot enter the Mall, so ask the driver to drop you at the nearest permitted point."),
      h3("Day 2: Kufri, Naldehra and the Shimla hills"),
      p("Kufri is about 16 km from Shimla, and Naldehra about 22 km. In winter, Kufri may have snow, and the road can need extra time. In summer, a late start avoids the crowds. Your driver stays with you, so you can stop at viewpoints and eat when you like."),
      h3("Day 3: Shimla to Manali"),
      p("This is the longest day, about 245 km, and it usually takes seven to eight hours with breaks. The route passes Bilaspur, Sundernagar and Mandi before following the Beas valley to Manali. Start early, eat lunch around Mandi or Pandoh, and aim to reach Manali before dark."),
      h3("Day 4: Manali sightseeing"),
      p("The Hadimba Temple, the Mall and Old Manali fill a relaxed morning. Afternoons can include Solang Valley, where activities depend on the season, or the Atal Tunnel side if you wish to see Sissu. Local taxi rules affect some tourist points in Manali, and we explain how they apply on your dates."),
      h3("Day 5: Naggar, Kullu or a rest day"),
      p("Naggar has a castle and an art gallery, and the road to it is scenic. Kullu has temples and a riverside. Many travelers choose a rest day here, and the plan flexes to your pace."),
      h3("Day 6: Manali to Chandigarh"),
      p("The return is about 310 km and takes eight to nine hours. Leave by six, take breaks at the same towns you used on the way up, and reach Chandigarh by evening. Keep your onward flight or train at least a few hours later, to absorb any delay."),
    ]},
    { heading: "Where to rest overnight: how to choose a hotel area", blocks: [
      p("We provide the cab and the driver, and you book your own hotels. The following guide helps you choose areas that suit a car-based trip."),
      table(["Town", "Area to consider", "Why", "What to confirm with the hotel"], [
        ["Shimla", "Near the Ridge or the Cart Road side", "Easy access for a car drop-off", "Whether the hotel is reachable by road"],
        ["Shimla", "Mashobra or Naldehra side", "Quieter, with forest views", "Distance from the main town"],
        ["Manali", "Near the Mall or Old Manali road", "Walkable evenings", "Parking and car access"],
        ["Manali", "Naggar road or the Solang side", "A calmer stay", "Taxi availability for the next day"],
        ["Mandi or Kullu", "A highway-side hotel", "Splits the long drive", "Early check-in and food"],
      ], "General guidance; hotels are booked by you."),
      p("Tell your hotel the car type and the driver's contact number, so that the staff can guide the driver to the entrance. Many hill hotels have steep approach roads, and a short call prevents confusion."),
    ]},
    { heading: "Altitude, weather and health on the Shimla and Manali route", blocks: [
      p("Shimla stands at roughly 2,200 meters and Manali at about 2,000 meters. These heights do not trouble most travelers, but a few precautions help, particularly if you also visit higher places such as Solang or the Atal Tunnel side."),
      ol(
        "Drink water regularly, even if you do not feel thirsty.",
        "Carry layers; temperatures drop sharply after sunset.",
        "Avoid heavy meals and alcohol on the first night at a new altitude.",
        "If someone has a heart or lung condition, consult a doctor before the trip.",
        "Carry medicines for motion sickness, headache and stomach upset.",
        "Tell the driver if anyone feels unwell, and stop at once."
      ),
      p("Weather changes fast in the mountains. A clear morning can turn into a wet afternoon, and the road can slow down. A flexible plan beats a rigid one."),
    ]},
    { heading: "Budgeting the cab portion of the trip", blocks: [
      p("Because we handle only the cab and the driver, your cab budget is easy to estimate. The main line is the distance charge, then the driver's daily allowance, tolls, parking and any state tax. A rough breakdown looks like this."),
      table(["Cost line", "How it is calculated", "Who pays whom"], [
        ["Distance charge", "Kilometers driven times the per-km rate", "To us, as in your quote"],
        ["Daily minimum", "Applies on multi-day trips", "Included in the quote"],
        ["Driver allowance", "Per night away from base", "To us, as in your quote"],
        ["Tolls", "At plazas on the route", "As shown in the quote"],
        ["Parking", "At sights and hotels", "Paid on the spot or as agreed"],
        ["State taxes", "Where a border is crossed", "As shown in the quote"],
      ], "A guide to the cost lines; the written quote shows the exact amounts."),
      p("Rooms, meals, tickets and activities are outside our fare. Keep a separate budget for them, and talk to your hotel about packages if you want any."),
    ]},
    { heading: "Common mistakes on a Shimla Manali trip, and how to avoid them", blocks: [
      ol(
        "**Too little time.** Four days for both towns leaves two days of driving and two of rest. Six days is kinder.",
        "**Leaving late on the long day.** Shimla to Manali is the longest leg. Start before eight.",
        "**Ignoring the weather.** Landslides and snow can close roads. Keep a spare day.",
        "**Overpacking.** Hotel rooms are small, and the boot fills fast. Pack soft bags.",
        "**Skipping rest.** A rest day in Manali makes the return easier.",
        "**Not telling the driver the plan.** A short briefing at the start helps him plan the stops."
      ),
      p("For details of each leg, see our [Chandigarh to Shimla](/chandigarh-to-shimla-cab-service) and [Chandigarh to Manali](/chandigarh-to-manali-cab-service) pages, and our [Himachal taxi tour](/chandigarh-to-himachal-taxi-tour) page for other routes."),
    ]},
  ],
  faqs: [
    { question: "Do you arrange the hotels on the Shimla Manali route?", answer: "No. We provide the cab and the driver. You book your own hotels, and we can share general advice on areas that suit a car-based trip." },
    { question: "What is the longest day on the Shimla Manali trip?", answer: "The drive from Shimla to Manali, about 245 km and seven to eight hours with breaks. Start early for a safe arrival before dark." },
    { question: "Can I do Shimla and Manali in four days?", answer: "It is possible, but two of those days are mostly driving. Six days give a more relaxed pace and more time for sightseeing." },
    { question: "Is the Atal Tunnel part of the plan?", answer: "It can be, as an add-on from Manali toward Sissu. Access and conditions vary by season, so check before you plan around it." },
    { question: "How much does the cab cost for six days?", answer: "It depends on the car, the route and the nights. Tell us your plan, and we send a written quote with the distance charge, allowance and extras on separate lines." },
  ],
}

export const HIMACHAL_EXT: Ext = {
  sections: [
    { heading: "Himachal at a glance: valleys, towns and what each one offers", blocks: [
      table(["Area", "Main towns", "Known for", "Best months"], [
        ["Shimla district", "Shimla, Kufri, Naldehra, Chail", "Colonial buildings, pine forests, easy access", "March to June, October to November"],
        ["Solan and Sirmaur", "Kasauli, Solan, Nahan", "Quiet hill stays and day trips", "Most of the year"],
        ["Kullu and Manali", "Kullu, Manali, Naggar", "Valley views, snow, adventure", "April to June, December to February for snow"],
        ["Kangra", "Dharamshala, McLeod Ganj, Kangra, Palampur", "Tibetan culture, tea gardens, temples", "March to June, September to November"],
        ["Chamba", "Dalhousie, Khajjiar, Chamba", "Pine meadows and old temples", "April to June, September to November"],
      ], "A general overview; conditions change by season."),
      p("Each of these areas can be a trip on its own. A longer tour joins two or three, and the order matters, because the roads between them are long."),
    ]},
    { heading: "How to join the areas into a sensible route", blocks: [
      p("The simplest way to plan is to think in loops. A loop that goes out one way and returns another avoids repeating the same road and keeps the days interesting."),
      table(["Loop", "Route", "Days", "Comment"], [
        ["Short loop", "Chandigarh, Kasauli, Shimla, Chandigarh", "3", "Gentle and easy"],
        ["Classic loop", "Chandigarh, Shimla, Manali, Chandigarh", "5 to 6", "Most popular"],
        ["Western loop", "Chandigarh, Dharamshala, Dalhousie, Chandigarh", "5 to 6", "Less crowded, more Tibetan culture"],
        ["Grand loop", "Shimla, Manali, Dharamshala, Dalhousie and back", "9", "A full tour for those who love the road"],
      ], "Sample loops; your plan may differ."),
      p("The key principle is to avoid going up and down the same road. If you do Shimla and Manali, return via Mandi and Dharamshala for a change of scene, and add a night in McLeod Ganj."),
    ]},
    { heading: "Driving distances between the main Himachal stops", blocks: [
      table(["From", "To", "Approximate distance", "Typical time"], [
        ["Chandigarh", "Shimla", "115 km", "3.5 to 4.5 hours"],
        ["Shimla", "Manali", "245 km", "7 to 8 hours"],
        ["Manali", "Dharamshala", "about 250 km", "7 to 8 hours"],
        ["Dharamshala", "Dalhousie", "about 120 km", "3 to 4 hours"],
        ["Dalhousie", "Chandigarh", "about 340 km", "8 to 9 hours"],
        ["Chandigarh", "Kasauli", "60 km", "1.5 to 2 hours"],
      ], "Approximate; the real time depends on the traffic and the weather."),
      p("These distances explain why the nine-day loop works well: no leg is longer than a day's drive, and each town has a night to itself."),
    ]},
    { heading: "Seasonal strategy: which months for which route", blocks: [
      ol(
        "**March to June:** All routes are open, and the weather is pleasant. Book early.",
        "**July to September:** The monsoon brings landslides and delays. Choose shorter loops and keep spare days.",
        "**October to November:** Clear skies and good views. A good time for the western loop.",
        "**December to February:** Snow in Manali, Kufri and Dalhousie. Roads can close; plan flexible dates."
      ),
      p("If you wish to see snow, choose January or February, and keep at least one spare day. If you wish to avoid crowds, choose the shoulder months of April or October."),
    ]},
    { heading: "Choosing a car for a long Himachal tour", blocks: [
      table(["Group", "Suggested car", "Why"], [
        ["Two people", "Sedan", "Economical; light luggage"],
        ["Family of four to six", "Ertiga or Innova Crysta", "Space and a steady ride"],
        ["Elders in the group", "Innova Crysta", "Higher seat and a calmer ride"],
        ["Groups of nine to twelve", "Tempo Traveller", "Shared vehicle"],
      ], "A guide for choosing; we confirm the exact car with your booking."),
      p("See our pages on the [Innova Crysta](/innova-crysta-on-rent-in-chandigarh) and the [Tempo Traveller](/tempo-traveller-on-rent-in-chandigarh) for details on each."),
    ]},
  ],
  faqs: [
    { question: "Which Himachal route is best for a first-time visitor?", answer: "The classic loop of Shimla and Manali in five or six days is the most popular. For a gentler start, try Kasauli and Shimla in three days." },
    { question: "Can I include Spiti or Kinnaur?", answer: "Those routes are remote and seasonal, with limited road access. Tell us what you have in mind, and we check what is practical on your dates." },
    { question: "How do I avoid driving the same road twice?", answer: "Plan a loop. For example, go to Manali via Shimla and return through Mandi and Dharamshala." },
    { question: "Is a nine-day Himachal tour too long by road?", answer: "It is long, but no day is longer than a normal day's drive. A rest day in the middle makes it comfortable." },
    { question: "How do I get a quote for the tour?", answer: "Send your dates, the number of people and the places you want. We reply with a day-wise route and an itemised fare." },
  ],
}

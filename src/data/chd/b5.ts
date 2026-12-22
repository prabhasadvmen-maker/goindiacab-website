import { CP, routePage } from "./route"
import { COVER } from "./helpers"
import { p, h3, ol, table } from "@/src/data/enUsCluster/types"

export const TO_KASAULI = routePage({
  slug: "chandigarh-to-kasauli-cab-service", h1: "Kasauli from Chandigarh: A Quiet Hill Day Trip by Cab", dest: "Kasauli", km: 60, hours: "1.5 to 2 hours", mapTo: "Kasauli", variant: 1,
  tagline: "A Quiet Hill Day Trip",
  metaTitle: "Chandigarh to Kasauli Cab: Day Trip & Weekend",
  metaDescription: "Book a Chandigarh to Kasauli cab for a day trip or a weekend. See the route, drive time, sights, the right car and an indicative fare table before you book.",
  keywords: ["chandigarh to kasauli cab service", "chandigarh to kasauli taxi", "kasauli day trip from chandigarh", "chandigarh to kasauli distance", "kasauli taxi booking"],
  intro: "Kasauli is the hill station that Chandigarh keeps for itself. It sits about 60 km away, at roughly 1,900 meters, in a small cantonment of pine and oak where cars are few, the air is cool and nothing seems to be in a hurry. People who find Shimla too crowded and Manali too far often choose Kasauli for a quiet day or a weekend. This page covers the route, the time it takes, what there is to see, how to plan a one-day trip and why a car with a driver makes sense on narrow hill roads.",
  quickA: "Kasauli is about **60 km** from Chandigarh, and the drive takes **1.5 to 2 hours**. It suits a **day trip** or a quiet **weekend**. A **sedan** is enough for the road, and an **Ertiga** suits a family.",
  links: ["chandigarh-to-shimla-cab-service", "chandigarh-sightseeing-taxi", "family-tour-cab-in-chandigarh", "chandigarh-to-himachal-taxi-tour", "sedan-taxi-in-chandigarh", "round-trip-taxi-from-chandigarh"],
  photos: { 3: CP.guestsDriver, 6: CP.seatsWhite },
  overview: {
    heading: "The route from Chandigarh to Kasauli",
    p1: "The drive follows the same road as Shimla for the first stretch, through Zirakpur, Pinjore and Kalka, then turns off near Dharampur and climbs a narrower road to the town. The last 12 to 15 km are a quiet hill road with sharp bends, and the town itself is small and compact.",
    stretches: [["Zirakpur", "about 14 km", "A busy junction"], ["Pinjore and Kalka", "about 25 to 30 km", "The plains end here"], ["Parwanoo", "about 35 km", "Entry into Himachal"], ["Dharampur", "about 50 km", "The turn for Kasauli"], ["Kasauli", "about 60 km", "A military cantonment; roads are narrow"]],
    p2: "Because Kasauli is a cantonment, parts of the area are controlled by the army. Visitors are welcome, but you should follow signs and avoid photographing restricted areas.",
  },
  fareNote: "A Kasauli trip is short, so the fare depends mainly on the distance, the waiting time and whether you stay overnight. The table shows the indicative base distance charge for a round trip, calculated as twice the route distance at the published per-kilometer rate. Driver allowance, tolls, parking and state taxes are listed separately.",
  timing: { heading: "How long it takes and when to leave", paras: [
    "The distance is short but the hill road is slow. Plan about an hour and a half for a clear run and up to two hours on a weekend, when traffic from Chandigarh and Delhi fills the road.",
    "A day trip works best with an early start. Leave Chandigarh by eight, reach Kasauli by ten, walk, eat and see the sights by late afternoon, and drive down before dusk. If you want to see the sunset from Sunset Point, start the drive back right after it, with a driver who knows the road in the dark."],
    table: { head: ["Plan", "Leave Chandigarh", "Return by"], rows: [["Short day trip", "8 to 9 AM", "5 to 6 PM"], ["Relaxed day trip", "7 to 8 AM", "7 PM"], ["Weekend stay", "Friday evening or Saturday morning", "Sunday afternoon"]], caption: "Typical Kasauli timings." } },
  car: { heading: "Which car for Kasauli", rows: [["Sedan", "1 to 3 people", "Easy to park in a small town"], ["Ertiga or Carens", "A family of up to 6", "More room for bags on a weekend"], ["Innova Crysta", "Elders", "Higher seat and easy entry"], ["Tempo Traveller", "Groups of 9 to 12", "Parking is tight, so confirm the stop point"]], para: "Kasauli's lanes are narrow and parking is limited, so a smaller car is easier. If you have a larger group, ask the driver about the stop point." },
  sights: { heading: "What to see in Kasauli", head: ["Place", "Where", "Good for"], rows: [["Monkey Point", "About 4 km from the market", "A small Hanuman temple and views of the plains"], ["Christ Church", "In the town", "A colonial-era church"], ["Gilbert Trail", "Near the Mall", "A forest walk"], ["Sunset Point", "At the edge of the town", "Evening views"], ["Mall Road", "In town", "Shops and cafes"]], paras: ["Kasauli is a place to walk rather than to tick off sights. Most travelers spend a few hours on the Mall, take a short trail and have a long meal.", "Access to some areas is controlled by the army. Follow signs and local guidance."] },
  extra: [
    { heading: "A one-day plan for Kasauli", blocks: [ol("**8:00 AM:** Leave Chandigarh.", "**10:00 AM:** Arrive, walk the Mall and see Christ Church.", "**12:00 PM:** Visit Monkey Point.", "**1:30 PM:** Lunch in the town.", "**3:30 PM:** Walk part of the Gilbert Trail or relax.", "**5:00 PM:** Start the drive back."), p("The day covers about 120 km on the road, so the base distance for a round trip is the figure in the fare table above.")] },
    { heading: "Staying overnight in Kasauli", blocks: [p("A night in Kasauli is quieter than in Shimla. The town has a few heritage guest houses and modern hotels, and the evenings are cool even in summer. Book your hotel with car access, because some properties are on narrow lanes."), p("If you stay overnight, the driver stays too. The daily allowance covers his food and rest, and it appears on a separate line in the quote.")] },
  ],
  season: { rows: [["March to June", "Pleasant, busy at weekends", "Book early; start before 8 AM"], ["July to September", "Monsoon with fog and landslides", "Allow extra time and drive carefully"], ["October to November", "Clear and cool", "A good time for walks"], ["December to February", "Cold, occasional snow", "Carry warm clothes; check the road"]], para: "Weekends are busy because the town is close to Chandigarh and Delhi. A weekday visit is much quieter." },
  itinerary: { heading: "Ideas for combining Kasauli with other places", items: ["**Kasauli and Pinjore:** Pinjore Gardens on the way back.", "**Kasauli and Shimla:** Two nights in Shimla after one in Kasauli.", "**Kasauli and Chail:** A longer hill circuit for three days."], para: "Our [Chandigarh to Shimla cab service](/chandigarh-to-shimla-cab-service) page covers the longer hill trip." },
  tips: { heading: "Tips for a smooth Kasauli trip", items: ["Start early on weekends to avoid the slow stretch near Dharampur.", "Carry a light jacket even in summer.", "Keep cash for parking and small purchases.", "Respect army areas and signs.", "Share the driver's details with someone at home."] },
  faqs: [
    { question: "How far is Kasauli from Chandigarh?", answer: "About 60 km by road. The drive takes one and a half to two hours, depending on the traffic and the day of the week." },
    { question: "Can I visit Kasauli in one day from Chandigarh?", answer: "Yes. Leave by eight, spend the day in the town and return before dark. An overnight stay is quieter and more relaxing." },
    { question: "What is the taxi fare from Chandigarh to Kasauli?", answer: "It depends on the car, the date and the waiting time. The indicative base distance charge is on this page, and the exact quote appears before you pay." },
    { question: "Which car is best for Kasauli?", answer: "A sedan is enough for the road and easier to park. An Ertiga suits a family, and an Innova Crysta adds comfort for elders." },
    { question: "Are there restrictions in Kasauli?", answer: "Kasauli is a cantonment. Some areas are controlled by the army, so follow signs and avoid photographing restricted places." },
    { question: "Is a one-way cab available to Kasauli?", answer: "It depends on the date. Enter the route in the search box, and the one-way option appears with its fare if it is available." },
    { question: "Are tolls and parking included?", answer: "They are shown as separate lines in the fare breakup at current rates, so you see each item before you pay." },
    { question: "Can I add Kasauli to a Shimla trip?", answer: "Yes. Kasauli is on the way. Mention it when you book, so that the quote includes the stop." },
    { question: "Is Kasauli good in the monsoon?", answer: "It is green and quiet, but fog and landslides can slow the road. Allow extra time and avoid driving after dark." },
    { question: "Can I book a Tempo Traveller to Kasauli?", answer: "Yes, but parking is limited. A Tempo Traveller seats up to twelve, and we confirm the stop point for your date." },
  ],
})

import { p, h3, ol, table } from "@/src/data/enUsCluster/types"
import { CP } from "@/src/data/city/photos"
import { mk, COVER, roundTripFares } from "./helpers"

export const TO_SHIMLA = mk({
  slug: "chandigarh-to-shimla-cab-service",
  name: "Chandigarh to Shimla cab",
  h1: "Drive from Chandigarh to Shimla in Comfort, with a Hill-Road Driver",
  tagline: "Hill Road Taxi, One-Way and Round Trip",
  metaTitle: "Chandigarh to Shimla Cab: Route, Time & Car",
  metaDescription: "Book a Chandigarh to Shimla cab for a one-way drop or round trip. See distance, drive time, hill road tips, the best car and a fare table before you confirm.",
  keywords: ["chandigarh to shimla cab service", "chandigarh to shimla taxi", "chandigarh to shimla taxi fare", "chandigarh to shimla one way cab", "chandigarh to shimla distance by road"],
  intro: "The road from Chandigarh to Shimla is the classic first hill drive of northern India. For about 115 km it climbs from the plains near Kalka, through Dharampur, Solan and Shimla's outskirts, to a ridge at roughly 2,200 meters. Most of the route is a modern highway, yet it is still a mountain road, with curves, trucks and weather that can change in an hour. This page covers the route, the time it really takes, the best car, and how to plan a stay in Shimla and nearby Kufri, Naldehra and Chail.",
  quick: { q: "How long does it take to drive from Chandigarh to Shimla?", a: "Shimla is about **115 km** from Chandigarh, and the drive takes **3.5 to 4.5 hours**. Weekends and the May to June season can add an hour. An **Innova Crysta** or **Ertiga** gives the steadiest ride on the hill sections." },
  cover: COVER.innova,
  mapFrom: "Chandigarh",
  mapTo: "Shimla",
  mapTitle: "Chandigarh to Shimla Route Map",
  ctaLabel: "Get Chandigarh to Shimla Fare",
  serviceName: "Chandigarh to Shimla cab service",
  crumb: "Chandigarh to Shimla cab service",
  vehiclesTitle: "Cars for Chandigarh to Shimla",
  faqTitle: "Chandigarh to Shimla cab: frequently asked questions",
  offers: ["One-way drop to Shimla", "Round trip to Shimla", "Shimla and Kufri taxi", "Chandigarh airport to Shimla taxi"],
  photos: { 2: CP.seatsCream, 6: CP.vanSunset },
  links: ["chandigarh-to-kasauli-cab-service", "chandigarh-to-manali-cab-service", "chandigarh-to-shimla-manali-tour-package", "chandigarh-to-himachal-taxi-tour", "innova-crysta-on-rent-in-chandigarh", "chandigarh-airport-taxi-service"],
  sections: [
    { heading: "The route from Chandigarh to Shimla", blocks: [
      p("The journey starts through Zirakpur, where the highway to Shimla splits from the Delhi road, and runs through Pinjore and Kalka at the foot of the Shivalik hills. From Kalka the real climb begins. The highway passes Parwanoo, Dharampur and Solan, before the last stretch into Shimla through Shoghi. The first half is a wide four-lane road, and the last part is a hill road with sharp bends."),
      table(["Stretch", "Approximate distance from Chandigarh", "What to know"], [
        ["Zirakpur", "about 14 km", "A busy junction; the Shimla road branches here"],
        ["Pinjore and Kalka", "about 25 to 30 km", "The plains end; the climb begins"],
        ["Parwanoo", "about 35 km", "Entry into Himachal; a common tea stop"],
        ["Dharampur", "about 55 km", "Roadside restaurants with valley views"],
        ["Solan", "about 65 km", "A mid-way town; traffic can build up"],
        ["Shoghi", "about 90 km", "The approach to Shimla"],
        ["Shimla", "about 115 km", "The Mall Road area has vehicle restrictions"],
      ], "Approximate distances; the final figure depends on your pickup and drop."),
    ]},
    { heading: "Chandigarh to Shimla taxi fare: indicative figures", blocks: [
      p("The fare depends on the car, the date, whether you go one way or round trip, and the pickup and drop addresses. The table shows the indicative base distance charge for a round trip, calculated as twice the route distance at the published per-kilometer rate. Driver allowance, tolls, parking and state taxes are listed separately, and hill routes may be quoted differently."),
      roundTripFares(115),
      p("For a one-way drop, availability and the fare vary by date. Enter the route in the search box, and the quote appears before you pay."),
    ]},
    { heading: "How long the drive really takes", blocks: [
      p("The distance suggests three hours, but few travelers manage that. The reality depends on four things: the day of the week, the season, the weather and the slow vehicles ahead of you on the hill section."),
      table(["Condition", "Likely drive time"], [
        ["Weekday, off-season, clear weather", "3 hours 30 minutes to 4 hours"],
        ["Weekend or school holidays", "4 to 5 hours"],
        ["May to June peak season", "4 to 5 hours or more"],
        ["Monsoon with rain and landslides", "4 to 6 hours; delays are possible"],
        ["Snowfall in winter", "Variable; the road can close for hours"],
      ], "A realistic range, not a promise."),
      p("The best strategy is to start early. Leaving Chandigarh by seven or eight gets you to Shimla around noon, with time to check in and walk the ridge in the afternoon."),
    ]},
    { heading: "Choosing a car for the hill road", blocks: [
      table(["Car", "Suits", "Why"], [
        ["Sedan", "1 to 3 people, light luggage", "Fine for the highway; low seats feel the bends"],
        ["Ertiga or Carens", "A family of up to 6", "Good space; a stable ride for a family"],
        ["Innova Crysta", "Elders, children, heavier luggage", "Higher seats, better ground clearance and a calmer ride"],
        ["Tempo Traveller", "Groups of 9 to 12", "Comfortable; the last stretch needs a driver used to hill roads"],
      ], "We confirm the exact car when your booking is accepted."),
      p("If anyone in your group gets car-sick, choose the Innova Crysta and let the person sit in front. Ask the driver to take breaks at open viewpoints. For vehicle details, see our [Innova Crysta on rent in Chandigarh](/innova-crysta-on-rent-in-chandigarh) page."),
    ]},
    { heading: "Where cars can and cannot go in Shimla", blocks: [
      p("Shimla was built for pedestrians and ponies, and the historic centre still limits vehicles. The Mall Road and the Ridge are largely closed to cars, and parking is scarce. Your driver will take you to the nearest permitted point, often near the Lift, the Cart Road or the Victory Tunnel side, and you walk or take the lift to the Mall."),
      ol(
        "Check your hotel's access before you book. Some hotels are reached only on foot from the road.",
        "If you have heavy bags, ask the hotel about porters.",
        "Tell the driver your hotel's exact name and location, because several roads lead to different parts of the town.",
        "Expect parking charges at paid lots near the main sights."
      ),
    ]},
    { heading: "What to see around Shimla", blocks: [
      table(["Place", "Distance from Shimla", "Good for"], [
        ["Mall Road and the Ridge", "in town", "An evening walk, shops and cafes"],
        ["Jakhu Temple", "about 2 to 3 km", "Panoramic views and a hanuman temple"],
        ["Kufri", "about 16 km", "Pony rides and snow in winter"],
        ["Naldehra", "about 22 km", "A quiet meadow and a golf course"],
        ["Chail", "about 45 km", "A hill town with a high cricket ground"],
        ["Mashobra", "about 12 km", "Forest walks and calm lodges"],
      ], "Approximate distances; opening hours and conditions vary."),
      p("A common plan is two nights in Shimla, a day trip to Kufri and Naldehra, and a drive back through Kasauli if you want an extra stop. For a shorter hill break, see our [Chandigarh to Kasauli cab service](/chandigarh-to-kasauli-cab-service) page."),
    ]},
    { heading: "Seasons: what changes on this road", blocks: [
      table(["Months", "What to expect", "Cab planning"], [
        ["March to June", "Pleasant, busy with tourists", "Book early; expect slow traffic on weekends"],
        ["July to September", "Monsoon rain and landslides", "Allow extra time; check the road status"],
        ["October to November", "Clear skies and good views", "A quiet, pleasant season"],
        ["December to February", "Cold, with snow in some years", "The road may close after snowfall; keep a flexible date"],
      ], "General patterns; weather changes daily."),
      p("If you hope to see snow, plan a January or February trip and keep a spare day. Chains and a driver who knows snow driving matter more than the make of the car."),
    ]},
    { heading: "One-way, round trip and same-day options", blocks: [
      p("A one-way drop works well if you plan to stay in Shimla and return by another route or by train from Kalka. A round trip suits a holiday, because the same car and driver take you to Kufri, Naldehra and back. A same-day round trip is possible but tiring, and the final hill section is better in daylight."),
      p("If you want to compare options, see our pages on [one-way taxi service in Chandigarh](/one-way-taxi-service-in-chandigarh) and [round-trip taxi from Chandigarh](/round-trip-taxi-from-chandigarh)."),
    ]},
    { heading: "Chandigarh airport and railway station to Shimla", blocks: [
      p("Many travelers reach Shimla by flying into Chandigarh or by train to Chandigarh or Kalka. If you land in the evening, think about spending the night in Chandigarh and driving up in daylight. A hill road after dark is slower and tiring."),
      p("Our [Chandigarh airport taxi service](/chandigarh-airport-taxi-service) page explains how pickups work, and you can tell us your flight number when you book."),
    ]},
    { heading: "Safety tips for the hill drive", blocks: [
      ol(
        "Start early and plan to reach Shimla before dark.",
        "Keep a jacket within reach, because temperatures drop as you climb.",
        "Do not insist on overtaking; the road is shared with heavy trucks.",
        "Carry water, motion-sickness tablets and any regular medicines.",
        "Check the weather and road status before each leg.",
        "Share the driver's details with someone at home."
      ),
    ]},
    { heading: "What the fare shows", blocks: [
      ol(
        "**Distance charge** on the kilometers driven.",
        "**Driver allowance** for each night in the hills.",
        "**Tolls** at current rates; this page prints no amount.",
        "**Parking** in Shimla and at tourist spots.",
        "**State taxes** for entering Himachal Pradesh, where applicable.",
        "**Night charge** for very late driving.",
        "**GST** as applicable."
      ),
    ]},
    { heading: "How to book your Chandigarh to Shimla cab", blocks: [
      ol(
        "Enter Chandigarh and Shimla in the search box.",
        "Choose One Way or Round Trip and pick a car.",
        "Read the fare lines and pay the advance.",
        "Share the number of people, the bags and your hotel name.",
        "Receive the driver's name, phone number and car plate before you travel."
      ),
      p("For the full set of Chandigarh services, visit the [best cab service in Chandigarh](/popular-routes/best-cab-service-in-chandigarh) page."),
    ]},
  ],
  faqs: [
    { question: "How far is Shimla from Chandigarh?", answer: "Shimla is about 115 km from Chandigarh by road. The drive takes three and a half to four and a half hours, depending on the day and the season." },
    { question: "What is the taxi fare from Chandigarh to Shimla?", answer: "The fare depends on the car, the date and whether you go one way or round trip. The indicative base distance charge is shown on this page, and the exact quote appears in the search box before you pay." },
    { question: "Which car is best for Chandigarh to Shimla?", answer: "An Innova Crysta gives the steadiest ride on hill curves, and an Ertiga suits a family. A sedan is fine for up to three people with light luggage." },
    { question: "Can I take a taxi from Chandigarh airport to Shimla?", answer: "Yes. The airport is about 130 km from Shimla, and the drive takes three and a half to four and a half hours. If you land late, a night in Chandigarh and a morning drive is safer." },
    { question: "Can cars go to the Mall Road in Shimla?", answer: "The Mall Road and the Ridge are largely closed to cars. The driver drops you at the nearest permitted point, and you walk or take the lift." },
    { question: "Is there snow on the Shimla road in winter?", answer: "Snow is possible in January and February, and the road can close after heavy snowfall. Keep a flexible date and check the road status before you travel." },
    { question: "Can I add Kufri or Naldehra to the trip?", answer: "Yes. Both are short drives from Shimla. Mention them when you book, so that the quote includes the extra distance." },
    { question: "Are tolls and parking included?", answer: "They are shown as separate lines at current rates, so you see each item before you pay. State taxes appear where they apply." },
    { question: "Can I book a one-way cab from Chandigarh to Shimla?", answer: "Yes, depending on the date. Enter the route in the search box, and the one-way option appears with its fare if it is available." },
    { question: "How many days should I plan for Shimla?", answer: "Two to three days suit most travelers, with one day for the town and one for Kufri and Naldehra. A same-day trip is possible but tiring." },
  ],
})

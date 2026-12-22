import { p, h3, ol, table } from "@/src/data/enUsCluster/types"
import { CP } from "@/src/data/city/photos"
import { mk, COVER, roundTripFares } from "./helpers"

export const TO_AMRITSAR = mk({
  slug: "chandigarh-to-amritsar-cab-service",
  name: "Chandigarh to Amritsar cab",
  h1: "Chandigarh to Amritsar by Cab for the Golden Temple and Wagah",
  tagline: "Golden Temple Trip by Road",
  metaTitle: "Chandigarh to Amritsar Cab: Route, Time & Fares",
  metaDescription: "Book a Chandigarh to Amritsar cab for the Golden Temple and Wagah. See distance, drive time, Ludhiana and Jalandhar stops, fares by car and booking tips.",
  keywords: ["chandigarh to amritsar cab service", "chandigarh to amritsar taxi", "chandigarh to amritsar taxi fare", "chandigarh to golden temple cab", "chandigarh to amritsar one way taxi"],
  intro: "Amritsar is about 230 km west of Chandigarh, and the road to it is flat, fast and lined with the fields that made Punjab famous. For pilgrims, the Golden Temple is reason enough to go. For others, it is the evening ceremony at Wagah, the food of the old city or a plan that continues north to Pathankot, Dalhousie and Dharamshala. This page explains the route, how to time it, the best places to stop and how to build a one or two day trip that does not feel like a rush.",
  quick: { q: "How long does it take to drive from Chandigarh to Amritsar?", a: "Amritsar is about **230 km** from Chandigarh, and the drive takes **4 to 5 hours** on the highway through Ludhiana and Jalandhar. A **sedan** is enough for most travelers, and an **Ertiga** suits a family." },
  cover: COVER.ertiga,
  mapFrom: "Chandigarh",
  mapTo: "Amritsar",
  mapTitle: "Chandigarh to Amritsar Route Map",
  ctaLabel: "Get Chandigarh to Amritsar Fare",
  serviceName: "Chandigarh to Amritsar cab service",
  crumb: "Chandigarh to Amritsar cab service",
  vehiclesTitle: "Cars for Chandigarh to Amritsar",
  faqTitle: "Chandigarh to Amritsar cab: frequently asked questions",
  offers: ["One-way drop to Amritsar", "Round trip to Amritsar", "Golden Temple and Wagah taxi", "Chandigarh to Amritsar airport taxi"],
  photos: { 3: CP.vanFront, 7: CP.guestsDriver },
  links: ["chandigarh-to-punjab-taxi-tour", "round-trip-taxi-from-chandigarh", "one-way-taxi-service-in-chandigarh", "sedan-taxi-in-chandigarh", "family-tour-cab-in-chandigarh", "chandigarh-to-delhi-cab-service"],
  sections: [
    { heading: "The route from Chandigarh to Amritsar", blocks: [
      p("The journey runs west through Kharar and Samrala to Ludhiana, then follows the Grand Trunk Road through Phillaur, Jalandhar and Beas to Amritsar. It is a divided national highway for almost the whole way, with toll plazas at regular intervals and a flat landscape of wheat, rice and sugarcane. There are no mountain sections, which makes it an easy drive."),
      table(["Stretch", "Approximate distance from Chandigarh", "What to know"], [
        ["Kharar and Samrala", "about 20 to 50 km", "Smooth highway; moderate traffic"],
        ["Ludhiana", "about 100 km", "The first big city; a bypass avoids the centre"],
        ["Phillaur and Jalandhar", "about 150 to 165 km", "A common lunch stop"],
        ["Beas", "about 200 km", "Near Beas river and a major Radha Soami centre"],
        ["Amritsar", "about 230 km", "The old city has narrow lanes"],
      ], "Approximate distances; the exact route varies with your drop."),
    ]},
    { heading: "Chandigarh to Amritsar taxi fare: indicative figures", blocks: [
      p("Fares depend on the car, the date and whether you go one way or round trip. The table shows the indicative base distance charge for a round trip, which is twice the route distance at the published per-kilometer rate. Driver allowance, tolls, parking and state taxes are listed separately."),
      roundTripFares(230),
      p("If your return is on another day, the car and driver stay with you in Amritsar. For a one-way drop, enter the route in the search box to see whether a fare is available for your date."),
    ]},
    { heading: "Timing the drive: when to leave and when to arrive", blocks: [
      p("Because Amritsar is a pilgrim city, many visitors want to be at the Golden Temple at a specific time, such as for the evening Palki Sahib ceremony or the early morning prayers. Work backward from that time and add a margin. A seven o'clock start from Chandigarh normally reaches Amritsar by noon, with a lunch stop."),
      table(["If you want to", "Leave Chandigarh by"], [
        ["See the Golden Temple at sunrise", "The evening before; stay the night"],
        ["Reach for the afternoon visit", "7 to 8 AM"],
        ["See the Wagah ceremony the same day", "6 to 7 AM"],
        ["Return the same night", "6 AM, and leave Amritsar by 5 PM"],
      ], "A guide for planning, not a promise."),
      p("A same-day return is possible but long, about nine to ten hours of driving. An overnight stay is much more relaxing."),
    ]},
    { heading: "Golden Temple, Jallianwala Bagh and the old city", blocks: [
      p("Cars cannot get close to the Golden Temple. Your driver parks at an allowed area and waits while you walk or take an e-rickshaw to the entrance. Cover your head, remove your shoes and wash your feet in the shallow channel. The community kitchen serves meals throughout the day, and you are welcome to eat there."),
      p("Jallianwala Bagh and the Partition Museum are close to each other and to the temple. The old-city lanes are narrow, so a driver familiar with the area saves time. For a fuller plan of the city, see our [Amritsar cab service](/cab-service-in-amritsar) page."),
    ]},
    { heading: "Wagah border: timing and security", blocks: [
      p("The Wagah ceremony takes place every evening before sunset. The border is about 28 km from the centre of Amritsar, and the timing changes with the season. Arrive about two hours early, carry a photo ID, and leave large bags in the car. Security checks apply to everyone."),
      p("The trip takes three to four hours with the drive and the wait. Plan dinner after the ceremony, because the road is slow when the crowd leaves together."),
    ]},
    { heading: "Choosing a car", blocks: [
      table(["Car", "Suits", "Notes"], [
        ["Sedan", "1 to 3 people", "Economical on a plains highway"],
        ["Ertiga or Carens", "A family of up to 6", "Space for luggage and gifts"],
        ["Innova Crysta", "Elders and long stays", "More legroom for four to five hours"],
        ["Tempo Traveller", "Groups of 9 to 12", "Pilgrim parties and families"],
      ], "We confirm the exact car when your booking is accepted."),
      p("Since the route is flat and smooth, even a sedan is comfortable. For groups, a Tempo Traveller keeps everyone together at the temple parking and at the border. See our [sedan taxi in Chandigarh](/sedan-taxi-in-chandigarh) page for more on car choice."),
    ]},
    { heading: "Winter fog, summer heat and the best months", blocks: [
      table(["Months", "What to expect", "Cab planning"], [
        ["October to March", "Pleasant and cool; the main season", "Fog in December and January; start after 9 AM on foggy days"],
        ["April to June", "Hot, often above 40 degrees", "Visit the temple at dawn; rest in the afternoon"],
        ["July to September", "Monsoon and humidity", "Heavy rain can slow the highway"],
        ["November, Gurpurab and Baisakhi", "Crowds at the temple", "Book the car with your stay"],
      ], "General patterns; festival dates change every year."),
      p("The winter fog on this highway is the main risk. Visibility can drop sharply in the early morning, and your driver will slow down or wait. A later start is safer than a very early one."),
    ]},
    { heading: "Extending the trip: Anandpur Sahib, Patiala and Pathankot", blocks: [
      p("The Amritsar road is a good base for other Punjab places. Anandpur Sahib is a major Sikh pilgrimage site and lies about 80 km from Chandigarh. Patiala has its fort and royal heritage. North of Amritsar, Pathankot leads to Dalhousie and Dharamshala."),
      p("If you want a longer plan, see our [Chandigarh Punjab taxi tour](/chandigarh-to-punjab-taxi-tour) page, which lays out two to five day routes across the state."),
    ]},
    { heading: "Practical tips for pilgrims and families", blocks: [
      ol(
        "Dress modestly and carry a scarf or cap for the temple.",
        "Leave shoes in the car or at the designated shoe counters.",
        "Carry a photo ID for every passenger.",
        "Keep small cash for parking, e-rickshaws and offerings.",
        "Tell the driver about any dietary needs for the meal stops.",
        "Share the driver's details with someone at home."
      ),
    ]},
    { heading: "What the fare shows", blocks: [
      ol(
        "**Distance charge** on the kilometers driven.",
        "**Driver allowance** for each night in Amritsar.",
        "**Tolls** at current rates; this page prints no amount.",
        "**Parking** at the temple area and at the border.",
        "**State taxes,** where a border is crossed.",
        "**Night charge** for very late driving.",
        "**GST** as applicable."
      ),
    ]},
    { heading: "How to book your Chandigarh to Amritsar cab", blocks: [
      ol(
        "Enter Chandigarh and Amritsar in the search box.",
        "Choose One Way or Round Trip and pick a car.",
        "Read the fare lines and pay the advance.",
        "Tell us if you want the Wagah border or a side trip.",
        "Receive the driver's name, phone number and car plate before you travel."
      ),
      p("The [best cab service in Chandigarh](/popular-routes/best-cab-service-in-chandigarh) page lists the full range of services."),
    ]},
  ],
  faqs: [
    { question: "How far is Amritsar from Chandigarh?", answer: "About 230 km by road. The drive takes four to five hours on the highway through Ludhiana and Jalandhar." },
    { question: "What is the taxi fare from Chandigarh to Amritsar?", answer: "It depends on the car, the date and whether you go one way or round trip. The indicative base distance charge is shown on this page, and the exact quote appears before you pay." },
    { question: "Can I do the Golden Temple and Wagah in one day from Chandigarh?", answer: "It is possible but long. Leave by six in the morning, visit the temple, reach the border early and return at night. An overnight stay is more relaxing." },
    { question: "Which car is best for Chandigarh to Amritsar?", answer: "A sedan is enough for up to three people on this flat highway. An Ertiga suits a family, and an Innova Crysta adds legroom for elders." },
    { question: "Is there fog on the highway?", answer: "Yes, in December and January. Visibility can drop sharply in the early morning, so a later start is safer." },
    { question: "Can I get a one-way taxi from Chandigarh to Amritsar?", answer: "Yes, depending on the date. Enter the route in the search box, and the one-way option appears with its fare if it is available." },
    { question: "Are tolls included in the fare?", answer: "They are shown as separate lines at current rates, so you see each item before you pay." },
    { question: "Can I book a taxi from Chandigarh airport to Amritsar?", answer: "Yes. Amritsar is about 230 km away. Share your flight number, and we plan the pickup. Many travelers split the trip with a halt in Ludhiana or Jalandhar." },
    { question: "How should I dress for the Golden Temple?", answer: "Dress modestly, cover your head, remove your shoes at the entrance and wash your feet in the channel. A scarf or cap is useful." },
    { question: "Can I add Anandpur Sahib or Patiala?", answer: "Yes. Mention them when you book, so that the quote includes the extra distance and the plan fits your time." },
  ],
})

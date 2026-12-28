import { p, h3, ol, table } from "@/src/data/enUsCluster/types"
import { CP, CUST } from "./photos"
import type { GuestPhoto } from "@/src/data/intlPhotos"
import type { CityPageData } from "./types"

const gp = (file: string, width: number, height: number, caption: string, alt: string): GuestPhoto => ({ src: `/guest-photos/${file}.jpg`, width, height, caption, alt })

const COVER = gp("amber-fort-jaipur-guests-with-go-india-cab-driver", 720, 960, "Guests with their driver opposite Amber Fort, Jaipur", "A guest, a child and their driver standing opposite Amber Fort in Jaipur during a Rajasthan tour")
const ELEPHANT = gp("rajasthan-guest-meeting-decorated-elephant", 960, 1280, "A guest meeting a decorated elephant on a Rajasthan trip", "A guest gently touching the trunk of a decorated elephant in Rajasthan")
const CARS = gp("rajasthan-guests-beside-white-cars", 493, 1280, "Two guests beside their cars on a road break", "Two smiling guests standing beside white cars during a road trip")

const KM_NOTE = "Kilometre charge only: approximate round-trip distance × per-km rate. Tolls, parking, driver allowance, vehicle entry fees, state charges and any daily minimum are confirmed in your written quote."

export const MOUNT_ABU: CityPageData = {
  path: "/cab-service-in-mount-abu",
  name: "Mount Abu",
  state: "Rajasthan",
  metaTitle: "Mount Abu Taxi Service: Hill SUV ₹16/km",
  metaDescription:
    "Mount Abu taxi with SUV at ₹16/km. Abu Road station transfer, Nakki Lake and Dilwara sightseeing, Udaipur and Ahmedabad cabs. Call 9792-000-555.",
  keywords: [
    "taxi service in mount abu",
    "cab in mount abu",
    "abu road to mount abu taxi",
    "abu road to mount abu taxi fare",
    "abu road to mount abu taxi charges",
    "abu road to mount abu taxi price",
    "abu road to mount abu taxi service",
    "abu road to mount abu car fare",
    "cab charges from abu road to mount abu",
    "abu taxi service",
    "best taxi service in mount abu",
  ],
  h1: "Mount Abu Taxi Service from Abu Road Station",
  h1Tagline: "Abu Road, Sightseeing and Outstation Taxi",
  intro:
    "Mount Abu is Rajasthan's only hill station, a cool shelf of rock, lake and forest high in the Aravalli range. Most visitors arrive at Abu Road below and climb by a winding road, then spend a day or two among temples, viewpoints and the water of Nakki Lake. This page explains taxi service in Mount Abu: per-km rates, vehicles, the Abu Road transfer, a sightseeing plan, trips to Udaipur, Ambaji and Ahmedabad, and the questions travellers ask.",
  quick: {
    q: "What is the Abu Road to Mount Abu taxi fare?",
    a: "Abu Road to Mount Abu is about 28 km of hill road. Per-km rates start at **₹11 for a sedan**, **₹16 for an SUV** and **₹20 for an Innova Crysta**, and a transfer this short is charged as a local trip with a **minimum fare**. Tolls, parking, entry fees and any allowance appear in your written quote. Call or WhatsApp **+91-9792-000-555**.",
  },
  hero: COVER,
  photos: { 0: CUST.welcomeSign, 4: CARS, 10: ELEPHANT, 15: CP.tempoLed, 22: CUST.arrivalSign },
  layout: "route",
  route: {
    badge: "Go India Cab – Mount Abu",
    cover: { src: COVER.src, alt: COVER.alt, position: "50% 55%" },
    newFleet: true,
    moreHref: "/taxi/rajasthan-taxi-service-from-delhi",
    moreLabel: "Delhi to Rajasthan taxi",
    ctaLabel: "Get Mount Abu Cab Fare",
  },
  offers: ["Abu Road station to Mount Abu transfer", "Mount Abu sightseeing cab", "Udaipur and Ahmedabad transfer", "Outstation taxi from Mount Abu"],
  related: [
    { label: "Cab service in Palanpur", href: "/cab-service-in-palanpur", note: "Ambaji, Balaram and Abu Road side" },
    { label: "Cab service in Udaipur", href: "/cab-service-in-udaipur", note: "lakes and palaces, about 165 km" },
    { label: "Cab service in Ahmedabad", href: "/cab-service-in-ahmedabad", note: "about 225 km away" },
    { label: "Cab service in Jodhpur", href: "/cab-service-in-jodhpur", note: "the Blue City, about 265 km" },
    { label: "Cab service in Jaipur", href: "/popular-routes/cab-service-in-jaipur", note: "the Pink City and Amber Fort" },
    { label: "Cab service in Ajmer", href: "/cab-service-in-ajmer", note: "the Dargah and Pushkar side" },
    { label: "Delhi to Rajasthan taxi service", href: "/taxi/rajasthan-taxi-service-from-delhi", note: "fares across the state" },
  ],
  sections: [
    {
      heading: "Taxi service in Mount Abu: what you can book",
      blocks: [
        p("A trip to Mount Abu has two halves. First you have to get up the hill, and then you want to see it. Between them a few different kinds of cab are useful, and it helps to say which one you need."),
        ol(
          "**Abu Road transfer.** From the railway station up to your hotel, and back down.",
          "**Local sightseeing.** Dilwara, Guru Shikhar, Achalgarh, Nakki Lake and the sunset points.",
          "**City to hill transfer.** Direct from Udaipur, Ahmedabad or Jodhpur.",
          "**Temple trip.** Ambaji and the shrines around the foothills.",
          "**Multi-day tour.** Mount Abu as part of a Rajasthan or Gujarat circuit.",
          "**Group travel.** A Tempo Traveller or several cars for families and weddings."
        ),
        p("Go India Cab books a vehicle with a driver. Hotel rooms, boating, entry tickets and guides are separate."),
      ],
    },
    {
      heading: "Mount Abu taxi rates and vehicle list",
      blocks: [
        p("These indicative per-km rates match what we publish for our other North India routes. On a hill road, choose by comfort and luggage as well as price."),
        table(
          ["Vehicle", "Seats", "Rate per km", "Best for"],
          [
            ["Sedan (Dzire / Etios)", "4", "₹11", "Couples, station transfers"],
            ["SUV (Ertiga / Carens)", "6", "₹16", "Families with luggage"],
            ["Innova Crysta", "6 to 7", "₹20", "Hill climbs, elders, long drives"],
            ["Tempo Traveller", "9 and above", "from ₹24", "Groups and wedding guests"],
          ],
          "Indicative rates. The written quote for your date is final."
        ),
        h3("Which car suits the climb?"),
        p("Two or three people with light bags are fine in a sedan. A family with large suitcases should take an SUV. Anyone who feels queasy on bends is usually happier in an Innova Crysta, sitting nearer the front. Larger groups can share one [Tempo Traveller](/tempo-traveller-on-rent-in-delhi), though very big vehicles may face parking limits at some viewpoints."),
      ],
    },
    {
      heading: "Abu Road to Mount Abu taxi: fare, distance and time",
      blocks: [
        p("Abu Road is the railway station for Mount Abu and lies about 28 km below the town. The drive takes 45 minutes to an hour on a well-surfaced road with many bends, climbing through forest. There are good views on the way up, and monkeys on the roadside, which should not be fed."),
        p("Trains arrive at all hours. Send your train number and the driver follows the running status, so a late service does not leave you bargaining on the platform forecourt. Tell us your hotel name, since some lie on narrow lanes near Nakki Lake where cars stop a short walk away."),
        table(
          ["Trip", "Sedan", "SUV", "Innova Crysta"],
          [["Abu Road and back, about 56 km", "₹616", "₹896", "₹1,120"]],
          "Distance figure only. The local minimum, entry fees and waiting make the fare you pay higher; see your written quote."
        ),
      ],
    },
    {
      heading: "What the Abu Road taxi charges include",
      blocks: [
        p("Visitors often hear different numbers for the same short ride. The reason is usually what is left out. Before accepting a price, ask whether it is one way or both ways, for the whole car or per seat, and whether the vehicle entry fee at the hill, parking and tolls are inside it."),
        p("A private cab is for your group alone and leaves when you are ready. Shared jeeps cost less per person but wait to fill and may stop along the way. For families with luggage, or for a late night arrival, the private car is usually worth the difference."),
      ],
    },
    {
      heading: "Mount Abu sightseeing cab: one full day",
      blocks: [
        p("The main sights can be seen in a day if the order is right. Start high while the air is clear and finish with the sunset."),
        ol(
          "**Morning:** Guru Shikhar, the highest point of the Aravallis.",
          "**Late morning:** Achalgarh fort area and the Achaleshwar temple on the way back.",
          "**Noon:** the Dilwara temples once they open to general visitors.",
          "**Afternoon:** Adhar Devi temple or a quiet hour at Trevor's Tank.",
          "**Late afternoon:** boating or a walk at Nakki Lake and Toad Rock.",
          "**Evening:** Sunset Point."
        ),
        p("Weekends and holidays bring queues and one-way traffic arrangements, so fewer stops may be the better day. Your driver waits at the parking areas; some viewpoints need a short walk."),
        table(
          ["Trip", "Sedan", "SUV", "Innova Crysta"],
          [["Local sightseeing loop, about 40 km", "₹440", "₹640", "₹800"]],
          "Distance figure only. Sightseeing is normally priced as a half-day or full-day charge, which will be higher."
        ),
      ],
    },
    {
      heading: "Dilwara Jain temples: visitor tips",
      blocks: [
        p("Dilwara is the reason many people come. The plain outer walls give no hint of what is inside: ceilings, pillars and doorways carved in white marble with astonishing fineness. The oldest of the main temples, Vimal Vasahi, dates from the eleventh century, and Luna Vasahi followed about two hundred years later."),
        p("General visitors are usually admitted from around midday to late afternoon, while earlier hours are for worship. Photography is not allowed, and phones, leather items and footwear are left outside. Dress with shoulders and knees covered and speak quietly. Check the current timings on the day, and ask your driver to hold anything you cannot take in."),
      ],
    },
    {
      heading: "Guru Shikhar and Achalgarh by taxi",
      blocks: [
        p("Guru Shikhar, about 15 km from town, stands at roughly 1,720 metres. The car reaches the parking area and a flight of steps leads to the shrine of Dattatreya and the big bell at the top. On a clear day the view runs far across the plains. In the monsoon you may stand inside a cloud."),
        p("Achalgarh, on the way, has the remains of an old fort and the Achaleshwar Shiva temple. The path to the fort is steep in places, so go only as far as is comfortable. A light jacket is useful even in warm months, as the wind at the top is strong."),
      ],
    },
    {
      heading: "Nakki Lake, Toad Rock and the sunset points",
      blocks: [
        p("Nakki Lake is the centre of town life, with boats, stalls, ice cream and families strolling. Toad Rock sits above it and is reached by a short climb. Cars are restricted around parts of the lakeside at busy hours, so your driver drops you at the nearest permitted spot."),
        p("Sunset Point draws large crowds in season; leave early to find parking and a place to stand. Honeymoon Point is another favourite for evening views. If you prefer quiet, ask the driver about a calmer time, or visit the lake early in the morning before the stalls open."),
      ],
    },
    {
      heading: "Temples, meditation centres and nature",
      blocks: [
        p("Adhar Devi, also called Arbuda Devi, is a shrine set in a rock cleft and reached by several hundred steps. Gaumukh, a spring flowing from a carved cow's mouth, also involves a long stairway. Both suit people who enjoy a climb."),
        p("The town is the headquarters of the Brahma Kumaris, whose halls and Peace Park receive visitors who want a calm hour. The wildlife sanctuary around Mount Abu protects forest, birds and animals including sloth bears; entry to trails is controlled, so arrange any trek with authorised guides. Your cab takes you to the gate."),
      ],
    },
    {
      heading: "Two days in Mount Abu with one car",
      blocks: [
        h3("Day one"),
        p("Climb from Abu Road, check in, rest, then Nakki Lake, Toad Rock and Sunset Point."),
        h3("Day two"),
        p("Guru Shikhar early, Achalgarh on the return, Dilwara after lunch, then drive down for an evening train or stay a second night."),
        p("Booking both days together means your luggage can travel with you on the last afternoon, so there is no return trip up the hill to collect bags."),
      ],
    },
    {
      heading: "Udaipur to Mount Abu taxi",
      blocks: [
        p("Udaipur is about 165 km from Mount Abu, usually three and a half to four and a half hours including the climb. It is the most common pairing for holidays: lakes and palaces below, cool air above. Ranakpur can be visited on a longer route."),
        p("A same-day round trip is possible but long, leaving little time on the hill. One night is far more relaxed. The sights on the Udaipur side are on our [cab service in Udaipur](/cab-service-in-udaipur) page."),
        table(
          ["Trip", "Sedan", "SUV", "Innova Crysta"],
          [["Udaipur return, about 330 km", "₹3,630", "₹5,280", "₹6,600"]],
          KM_NOTE
        ),
      ],
    },
    {
      heading: "Ahmedabad to Mount Abu and Gujarat visitors",
      blocks: [
        p("Much of Mount Abu's weekend traffic comes from Gujarat. Ahmedabad is about 225 km away, a drive of around four and a half to five hours by way of Palanpur. Leaving early on a Saturday avoids the worst of the queue at the foot of the hill."),
        p("On long weekends, rooms and cars fill quickly, so book ahead. Carry identity cards for hotel check-in and note that rules on carrying alcohol into Gujarat are strict; do not ask a driver to take it across the border. For the city end, see our [cab service in Ahmedabad](/cab-service-in-ahmedabad) page."),
        table(
          ["Trip", "Sedan", "SUV", "Innova Crysta"],
          [["Ahmedabad return, about 450 km", "₹4,950", "₹7,200", "₹9,000"]],
          KM_NOTE
        ),
      ],
    },
    {
      heading: "Ambaji temple trip from Mount Abu",
      blocks: [
        p("Ambaji, across the state line in Gujarat, is one of the important shakti shrines and a popular addition to a Mount Abu stay. It is roughly 50 km from the hill and takes about an hour and a half each way. Gabbar hill nearby has a ropeway for those who do not wish to climb."),
        p("Full moon days and Navratri bring very large crowds, so set out early. Crossing into Gujarat may involve permit or tax charges for the vehicle, which are listed in your quote."),
        table(
          ["Trip", "Sedan", "SUV", "Innova Crysta"],
          [["Ambaji return, about 100 km", "₹1,100", "₹1,600", "₹2,000"]],
          KM_NOTE
        ),
      ],
    },
    {
      heading: "Outstation distances from Mount Abu",
      blocks: [
        p("Use these figures to plan an onward journey before asking for a quote."),
        table(
          ["From Mount Abu to", "One-way distance", "Usual time"],
          [
            ["Abu Road", "about 28 km", "45 minutes to 1 hour"],
            ["Ambaji", "about 50 km", "1.5 hours"],
            ["Udaipur", "about 165 km", "3.5 to 4.5 hours"],
            ["Ahmedabad", "about 225 km", "4.5 to 5 hours"],
            ["Jodhpur", "about 265 km", "5 to 6 hours"],
            ["Jaipur", "about 490 km", "9 to 10 hours"],
            ["Delhi", "about 750 km", "13 to 15 hours"],
          ],
          "Approximate road distances; the route chosen changes them."
        ),
        table(
          ["Round trip from Mount Abu", "Sedan", "SUV", "Innova Crysta"],
          [["Jodhpur, about 530 km", "₹5,830", "₹8,480", "₹10,600"]],
          KM_NOTE
        ),
      ],
    },
    {
      heading: "Mount Abu in a Rajasthan tour",
      blocks: [
        p("Many of our guests see the hill as one stop on a longer journey: Jaipur and Amber Fort, then Jodhpur or Udaipur, then a night or two of cool air before flying home from Ahmedabad. Keeping one car and driver throughout saves finding transport in each city and lets the bags stay in the boot."),
        p("Put the long drives on separate days from heavy sightseeing. A written day-by-day route, with hotel names and the flight time at the end, lets us quote accurately and lets you see where the hours go."),
      ],
    },
    {
      heading: "Weddings and group travel",
      blocks: [
        p("The hill's resorts are popular for small weddings and offsites. Guests reach Abu Road by train or drive in from Udaipur and Ahmedabad at different times. Send one list of arrivals, times and hotel names, and name a coordinator."),
        p("We can suggest a mix of sedans for late arrivals, Innova Crystas for elders and Tempo Travellers for groups that travel together. Winter and summer holiday dates should be confirmed early."),
      ],
    },
    {
      heading: "Best time to visit Mount Abu",
      blocks: [
        p("October to March is clear and pleasant by day and properly cold at night, especially in December and January. April to June is when families come to escape the heat of the plains; it is the busiest season and the summer festival is usually held around Buddha Purnima."),
        p("July to September is green, misty and dramatic, with waterfalls and slippery steps. Fog can reduce visibility on the climb, so travel in daylight and do not hurry the driver."),
      ],
    },
    {
      heading: "Hill road safety and comfort",
      blocks: [
        p("The climb is short but full of turns. A steady speed matters more than a quick arrival. If anyone is prone to travel sickness, eat lightly, sit them by a window near the front and ask for a short halt when needed."),
        p("Keep doors and windows managed around monkeys, do not leave food in view and never feed wild animals. Save the driver's number before walking to a viewpoint, because mobile signal can be weak in places."),
      ],
    },
    {
      heading: "Food, shopping and small stops",
      blocks: [
        p("The bazaar near Nakki Lake sells Rajasthani and Gujarati food side by side, from dal baati to thalis, along with roasted corn in the monsoon. Shoppers look for printed cloth, small marble pieces, wooden items and locally made honey and preserves."),
        p("Compare prices and choose your own shop. If you want a stop on the way down, tell the driver at the start of the day so that train time is protected."),
      ],
    },
    {
      heading: "Payments, plan changes and cancellations",
      blocks: [
        p("A booking is confirmed once the advance is paid and you have your details. The balance is paid as written in the quote, by cash, UPI or card where offered. Keep that message until the trip ends."),
        p("Late trains and changed plans happen. Tell us as soon as you know, and agree any new fare before the car moves. Cancellation terms are stated at booking. If something is wrong during the ride, call while it is happening so it can be fixed the same day."),
      ],
    },
    {
      heading: "Families and elderly travellers on the hill",
      blocks: [
        p("Mount Abu suits mixed-age families well if the day is planned around the slowest walker. Nakki Lake and the Dilwara temples need little climbing, while Guru Shikhar, Adhar Devi and Gaumukh all involve steps. Grandparents can enjoy the drive and the view from the parking area while others go up, and nobody needs to feel rushed."),
        p("Carry a warm layer for children in the evening, keep water and regular medicines in the car and tell us about a folding wheelchair before the trip so there is room in the boot. If a young child needs a particular car seat, bring it with you and mention it while booking. A driver who knows the plan can park close, wait patiently and shorten the route when everyone is tired."),
      ],
    },
    {
      heading: "How to choose the best taxi service in Mount Abu",
      blocks: [
        p("Settle these points with any company, including ours, before you travel."),
        ol(
          "Is the fare written down with entry fees, parking, tolls and tax?",
          "Is it for the whole car, and one way or return?",
          "How many hours and which sights does a sightseeing charge cover?",
          "Will you get the driver's name, number and car plate in advance?",
          "Is the car registered for commercial use and well maintained?",
          "What are the advance and cancellation terms?"
        ),
        p("With Go India Cab you see the fare before the 15% advance, and you pay only to the official details given with your booking."),
      ],
    },
    {
      heading: "Booking your Mount Abu cab",
      blocks: [
        ol(
          "Enter pickup, drop, date and time in the search box, or message us on WhatsApp.",
          "Choose a sedan, SUV, Innova Crysta or Tempo Traveller.",
          "Add your train number, hotel name and the places you want to see.",
          "Read the written fare and what it includes.",
          "Pay the advance to confirm and receive your driver's details."
        ),
        p("For a contact number, call or WhatsApp +91-9792-000-555. If you only know your train times, send those; we can suggest how much of the hill fits between them."),
      ],
    },
  ],
  faqs: [
    { question: "How far is Mount Abu from Abu Road?", answer: "About 28 km, which takes 45 minutes to an hour on the hill road." },
    { question: "What is the taxi fare from Abu Road to Mount Abu?", answer: "Rates start at ₹11 per km for a sedan, ₹16 for an SUV and ₹20 for an Innova Crysta, with a local minimum for this short transfer. Ask for the written fare including entry fees." },
    { question: "Can I book an Abu Road taxi for a late night train?", answer: "Yes, book in advance with your train number so the driver follows the running status." },
    { question: "How much does a taxi in Mount Abu cost per km?", answer: "Indicative rates are ₹11 for a sedan, ₹16 for an SUV and ₹20 for an Innova Crysta, with Tempo Travellers from ₹24." },
    { question: "Is one day enough for Mount Abu sightseeing?", answer: "One full day covers Guru Shikhar, Achalgarh, Dilwara, Nakki Lake and a sunset point. Two days are more relaxed." },
    { question: "What time do the Dilwara temples open to visitors?", answer: "General visitors are usually admitted from about midday to late afternoon. Check the current timing on the day." },
    { question: "What is the Udaipur to Mount Abu taxi fare?", answer: "The kilometre charge for a return of about 330 km is roughly ₹3,630 by sedan, ₹5,280 by SUV and ₹6,600 by Innova Crysta." },
    { question: "How long is the drive from Ahmedabad to Mount Abu?", answer: "Around four and a half to five hours for about 225 km, longer on busy weekends." },
    { question: "Can I visit Ambaji from Mount Abu in a day?", answer: "Yes, it is roughly 50 km each way and fits into half a day or a little more." },
    { question: "Which car is best for the hill road?", answer: "An Innova Crysta is the most comfortable for families and anyone who feels sick on bends." },
    { question: "Are entry fees and parking included?", answer: "The written quote states what is included. Confirm the hill vehicle entry fee, parking and tolls before paying." },
    { question: "What is the contact number to book a cab in Mount Abu?", answer: "Call or WhatsApp Go India Cab on +91-9792-000-555." },
    { question: "How early should I book?", answer: "A day or two is enough in quiet weeks, but book well ahead for summer, Diwali, New Year and long weekends." },
    { question: "Can one driver stay with us for a full Rajasthan tour?", answer: "Yes, a multi-day booking normally keeps the same car and driver for the whole route." },
  ],
}

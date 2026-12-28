import { p, h3, ol, table } from "@/src/data/enUsCluster/types"
import { CP } from "./photos"
import type { CityPageData } from "./types"

export const AMBALA: CityPageData = {
  path: "/cab-service-in-ambala",
  name: "Ambala",
  state: "Haryana",
  metaTitle: "Cab Service in Ambala: Chandigarh Airport & Shimla Taxi",
  metaDescription:
    "Book a cab service in Ambala for Chandigarh airport drops, Shimla and Kasauli trips, and Delhi journeys. Written fare and driver details first.",
  keywords: ["cab service in ambala", "taxi service in ambala", "ambala to chandigarh airport taxi", "ambala to delhi taxi", "ambala to shimla taxi", "outstation cabs in ambala"],
  h1: "Ambala Cab Service for Cantt and Hill Trips",
  h1Tagline: "Chandigarh Airport, Hills and Delhi Taxi",
  intro:
    "Ambala is a crossing point. Trains from Delhi split here for Punjab, Himachal and Jammu, the Grand Trunk Road runs through it, and Chandigarh, Panchkula and the Shimla road begin barely an hour away. Because the city is a junction, most cab trips from Ambala are connections: a late train to a hotel, a flight at Chandigarh, a family heading for the hills. Go India Cab arranges these trips with the fare written down first and the driver's details sent before the ride.",
  quick: {
    q: "Which airport should I use from Ambala?",
    a: "Most travelers use **Chandigarh International Airport** at Mohali, which is the nearest large airport, roughly 50 km away. Delhi is about 200 km away and suits long-haul flights with a wider choice. Add your **flight number** when you book, and check your airline's schedule before you decide.",
  },
  hero: CP.vanFront,
  photos: { 3: CP.tempoPink, 7: CP.seatsCream },
  offers: ["Chandigarh airport transfer", "Railway station transfer", "Hill station trip", "Outstation cab"],
  related: [
    { label: "Delhi to Chandigarh cab", href: "/delhi-to-chandigarh-cab", note: "passes through Ambala" },
    { label: "Delhi to Punjab taxi service", href: "/taxi/punjab-taxi-service-from-delhi", note: "fares across Punjab" },
    { label: "Cab service in Ludhiana", href: "/cab-service-in-ludhiana", note: "about 110 km away" },
    { label: "Cab service in Amritsar", href: "/cab-service-in-amritsar", note: "airport, Wagah and outstation" },
  ],
  sections: [
    {
      heading: "Cab service in Ambala: the trips people book",
      blocks: [
        p("A city on a junction produces a particular kind of cab demand. People are rarely staying in Ambala for long, so they want a ride that connects with something else."),
        ol(
          "**Chandigarh airport drop or pickup.** The most common request, timed to your flight.",
          "**Railway station transfer.** A ride from Ambala Cantt or Ambala City station, with a driver who waits if the train is late.",
          "**Hill trips.** Kasauli, Shimla, Manali and Mussoorie.",
          "**Delhi and Punjab trips.** One-way or round trip on the highway.",
          "**Pilgrimage and day trips.** Kurukshetra, Anandpur Sahib and Pinjore."
        ),
        p("We take bookings; we do not run a street taxi stand. Share the trip, receive a car and a quoted amount, and a driver is matched to your booking. Flights, stays and packaged tours are not something we sell."),
      ],
    },
    {
      heading: "Ambala to Chandigarh airport: how long to allow",
      blocks: [
        p("Chandigarh International Airport sits at Mohali, on the far side of the tricity. From Ambala it is roughly 50 km by road, through Zirakpur, and the drive takes about one hour to one hour 30 minutes when traffic is light. The Zirakpur stretch is the weak point, because it is a busy junction where highways meet."),
        p("For a morning flight, leave early enough to clear that stretch. For an international flight, we suggest keeping a margin of at least a couple of hours over the minimum drive time. Add your flight number when you book, and tell us whether you are traveling from Ambala Cantt, Ambala City or a nearby town."),
        table(
          ["Trip from Ambala", "Approximate distance", "Usual drive time"],
          [
            ["Chandigarh airport (Mohali)", "about 50 km", "1 hour to 1 hour 30 minutes"],
            ["Chandigarh city", "about 45 km", "1 hour to 1 hour 15 minutes"],
            ["Panchkula", "about 35 to 40 km", "50 minutes to 1 hour 10 minutes"],
            ["Delhi airport (IGI)", "about 210 km", "3 hours 30 minutes to 4 hours 30 minutes"],
          ],
          "Approximate figures; allow a margin for traffic and tolls."
        ),
      ],
    },
    {
      heading: "Railway station pickups and drops in Ambala",
      blocks: [
        p("Ambala Cantonment is one of the busiest junctions in northern India, and trains arrive at all hours. A late-night arrival with a family and luggage is the case where a pre-booked car helps most."),
        p("When you book, send the train number and the expected arrival time. We follow the status, so a delayed train does not leave the driver at the wrong hour. Your driver's name, phone number and car plate reach you before the trip, and he waits at the pickup area. Tell us whether you arrive at Cantt or City station, because they are some distance apart."),
      ],
    },
    {
      heading: "Choosing a vehicle in Ambala",
      blocks: [
        table(
          ["Vehicle", "Best for", "Things to know"],
          [
            ["Sedan", "1 to 3 people, airport and station rides", "Two medium bags; comfortable on the highway"],
            ["Ertiga or Carens", "Families of up to 6", "More space for luggage on hill trips"],
            ["Innova Crysta", "Hill roads and longer drives", "Higher seats and a steadier ride on curves"],
            ["Tempo Traveller or Force Urbania", "Groups of 9 to 16, pilgrim parties, school and office trips", "One vehicle for the group; confirm seats and luggage"],
          ],
          "We confirm the exact vehicle when your booking is accepted."
        ),
        p("For a hill trip with a family, an Innova Crysta is a popular choice because of its comfort on curved roads. For a group going to Kurukshetra or Anandpur Sahib, a Tempo Traveller keeps everyone together."),
      ],
    },
    {
      heading: "Outstation cabs from Ambala: distances and drive times",
      blocks: [
        table(
          ["Route", "Approximate distance", "Usual drive time"],
          [
            ["Ambala to Kurukshetra", "about 45 km", "1 hour"],
            ["Ambala to Kasauli", "about 80 km", "2 hours to 2 hours 30 minutes"],
            ["Ambala to Shimla", "about 160 to 170 km", "4 to 5 hours"],
            ["Ambala to Ludhiana", "about 110 km", "2 hours to 2 hours 30 minutes"],
            ["Ambala to Amritsar", "about 240 to 250 km", "4 hours 30 minutes to 5 hours 30 minutes"],
            ["Ambala to Dehradun", "about 140 km", "3 to 4 hours"],
            ["Ambala to Delhi", "about 200 km", "3 hours 30 minutes to 4 hours 30 minutes"],
          ],
          "Approximate road distances and times; the route and traffic on the day decide the final figure."
        ),
        p("Distances on hill sections understate the real time on the road. Your quote lists tolls, parking and any state entry charge at current rates."),
      ],
    },
    {
      heading: "Ambala to Shimla and Kasauli: the hill road",
      blocks: [
        p("The road to Shimla leaves the plains at Kalka and climbs through Dharampur and Solan. The first part runs through Chandigarh and Panchkula, so the drive from Ambala is about four to five hours. Kasauli is a short turn off the highway and a quieter hill station, often chosen for a weekend."),
        p("Hill roads have curves, and the driver handles them with care. If someone in your party gets travel sick, sit them in the front, keep the windows open and take a break at a viewpoint. In the monsoon, landslides can slow the road, and the driver will tell you if a different route or a later start is wiser."),
        p("Parking in Shimla is limited, especially near the Mall Road. Your driver will drop you at the nearest allowed point and wait. Book your hotel with a car approach, so that your luggage does not need a long carry."),
      ],
    },
    {
      heading: "Kurukshetra, Pinjore and day trips from Ambala",
      blocks: [
        h3("Kurukshetra"),
        p("Kurukshetra, about 45 km from Ambala, is the field of the Mahabharata, with the Brahma Sarovar, Jyotisar and the Sheikh Chilli tomb. A half-day trip fits easily, and a full day lets you see the museum and the temples in comfort."),
        h3("Pinjore Gardens"),
        p("The Mughal-style gardens at Pinjore, about 45 km from Ambala, are a quiet stop on the way to Shimla. They can be added to a hill trip with little extra time."),
        h3("Anandpur Sahib"),
        p("Anandpur Sahib is a pilgrimage site at the foothills of the Shivaliks. From Ambala it is about 2 hours 30 minutes by road, and many families combine it with Chandigarh in a two-day plan."),
        p("Ambala itself has the Basilica of the Sacred Heart in the cantonment, and the old bazaar areas are known for scientific instruments and hardware. A short city drive can be added to any stay."),
      ],
    },
    {
      heading: "Ambala to Delhi taxi: one-way and round trip",
      blocks: [
        p("Delhi is about 200 km from Ambala, and the usual drive is three and a half to four and a half hours on the Grand Trunk Road and the national highway. The route runs through Kurukshetra, Karnal and Panipat, with toll plazas at regular intervals. A one-way drop to Delhi airport works for travelers who fly out, and a round trip suits a day of business."),
        p("Our [Delhi to Chandigarh cab](/delhi-to-chandigarh-cab) page lists starting fares for the highway that passes through Ambala. If you want a quote from Ambala to Delhi or the other way, enter your pickup and drop in the search box, and the exact fare appears before you pay."),
        p("In winter, fog on the highway between Karnal and Ambala can slow traffic sharply, so a later start is safer than a very early one."),
      ],
    },
    {
      heading: "Army, travelers and families: how Ambala trips differ",
      blocks: [
        p("Ambala has a large cantonment and an air force station, so many trips are made by service families and by visitors to relatives posted here. Departure times often depend on a fixed leave date or a posting order, and a delay can be costly."),
        p("Tell us the exact time the traveler must be at the station or airport, and we plan the pickup with a margin. For family moves, share the number of bags in advance. A group van or two cars may be needed for a household with large luggage."),
      ],
    },
    {
      heading: "What the fare shows",
      blocks: [
        p("Two quotes with the same total can hide very different terms. We split ours into lines, so the pieces can be checked one by one."),
        ol(
          "**Distance.** The road kilometers of your trip.",
          "**Driver allowance.** A fixed daily amount whenever the driver sleeps away from base.",
          "**Tolls.** Toll plazas at current rates. They change from time to time, so this page prints no amount.",
          "**Parking.** At airports, stations and hill-station centres.",
          "**State taxes.** Where a state border is crossed, for example Haryana to Himachal Pradesh.",
          "**Night travel.** A possible extra for very late hours, told to you in advance.",
          "**GST.** Charged as applicable."
        ),
        p("Published outstation rates, per kilometer, are ₹11 for a sedan, ₹14 for an Ertiga or Carens, and ₹16 for an Innova Crysta. Your own quote reflects the route, the day and the car you pick."),
      ],
    },
    {
      heading: "Best time to travel from Ambala",
      blocks: [
        table(
          ["Months", "What to expect", "Cab planning"],
          [
            ["October to March", "Cool and pleasant; snow in Shimla in some winters", "Fog on the highway in December and January"],
            ["April to June", "Hot plains, pleasant hills", "Peak season for Shimla and Kasauli; book early"],
            ["July to September", "Monsoon", "Landslides can slow hill roads; allow extra time"],
            ["Festival dates", "Diwali, Dussehra and Holi", "Trains and roads are busy; book the car with your ticket"],
          ],
          "General patterns; dates change every year."
        ),
        p("If you want snow in Shimla, check the forecast and keep a flexible date, because hill roads can close after heavy snowfall."),
      ],
    },
    {
      heading: "Why a booked car suits a junction city",
      blocks: [
        p("Ambala has many trains, buses and taxis, but the quality of the ride varies. At night, at a busy station, it is hard to compare prices, and drivers may quote different amounts for the same trip. A booked cab fixes the vehicle and the fare in advance, so the late-night arrival is not a negotiation."),
        p("This matters for families with children and for women traveling alone. Share the driver's name, phone number and car plate with someone at home, and use the support number if anything changes. Our team answers by phone and WhatsApp."),
      ],
    },
    {
      heading: "Combining Ambala with Chandigarh, Panchkula and the tricity",
      blocks: [
        p("Many visitors to the area see Ambala as part of a wider trip. Chandigarh has the Rock Garden and Sukhna Lake, Panchkula has the Morni Hills and Pinjore Gardens, and Mohali has the airport and a growing business district. A car with a driver for the day links them all."),
        p("If you plan a long weekend, a good pattern is to arrive by train, check into a hotel in Chandigarh, spend a day in the tricity and a day in the hills at Kasauli or Shimla, and return to Ambala for the train home. Tell us your dates, and we will price the full plan."),
      ],
    },
    {
      heading: "How to book your Ambala cab",
      blocks: [
        ol(
          "Put your pickup, destination, date and time into the search box.",
          "Select the car that fits your group.",
          "Read through the fare lines and pay the advance to confirm.",
          "Share your train or flight number and how many bags you carry.",
          "Expect the driver's name, mobile number and plate before the trip."
        ),
        p("Calling or messaging on WhatsApp also works. Our more than 500 Google reviews, averaging 4.9, are public and worth a look before you book."),
      ],
    },
  ],
  faqs: [
    { question: "How do I book a cab in Ambala?", answer: "Put your route, date and time into the search form, choose the car and pay the advance. Or message us on WhatsApp; we answer with the vehicle and an itemised fare so you can decide before paying." },
    { question: "How far is Chandigarh airport from Ambala?", answer: "Chandigarh International Airport is about 50 km from Ambala, and the drive takes one hour to one hour 30 minutes. Allow extra time for the Zirakpur junction and for tolls, especially for an international flight." },
    { question: "Can I book a cab from Ambala to Shimla?", answer: "Yes. Shimla is about 160 to 170 km away and the drive takes four to five hours. An Innova Crysta is a popular choice for the hill road, and we show any state charges in the quote." },
    { question: "Do you offer railway station pickups at Ambala Cantt?", answer: "Yes. Send the train number and the arrival time, and the driver follows the train status. Tell us whether you arrive at Cantt or City station, because they are at different points of town." },
    { question: "How long does it take to drive from Ambala to Delhi?", answer: "Delhi is about 200 km from Ambala, and the drive takes three and a half to four and a half hours. Fog in winter and traffic near Delhi can add time, so we suggest a margin for flights." },
    { question: "Can I take an Ambala cab to Kurukshetra for a day trip?", answer: "Yes. Kurukshetra is about 45 km away, and a half-day or full-day car with a driver covers Brahma Sarovar, Jyotisar and the museum. The driver waits at each stop." },
    { question: "Which car is best for a family hill trip from Ambala?", answer: "An Innova Crysta gives a steady ride on curved roads and good legroom. An Ertiga suits a family of up to six. For a larger group, a Tempo Traveller or Force Urbania carries everyone together." },
    { question: "Are tolls and parking included in the fare?", answer: "The fare breakup lists tolls and parking on separate lines at current rates, and shows a state charge if your route crosses a state border. You see all of it before paying." },
    { question: "Can I book a one-way cab from Ambala to Amritsar?", answer: "Yes. A one-way drop takes you from Ambala to Amritsar, about 240 to 250 km, and ends there. A round trip is available if you want the same car for the return." },
    { question: "Do you provide group vans for pilgrim and school groups?", answer: "Yes. Send the size of the group, the bags and the dates for a pilgrim, school or office trip, and we propose a Tempo Traveller or Force Urbania. Seats differ by model, so we verify them on acceptance." },
  ],
}

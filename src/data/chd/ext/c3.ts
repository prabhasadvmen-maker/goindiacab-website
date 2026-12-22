import { p, h3, ol, table } from "@/src/data/enUsCluster/types"
import type { Ext } from "./types"
import { roundTripFares } from "../helpers"

export const HYCROSS_EXT: Ext = {
  sections: [
    { heading: "Why the Hycross feels different from the Crysta", blocks: [
      p("The two Innovas look like cousins and drive like strangers. The Crysta is built the old way, on a rigid ladder frame that is strong and forgiving on bad roads. The Hycross uses a car-style monocoque body, which brings a smoother ride, less sway in corners and a quieter cabin. It also offers a strong hybrid system in many versions, which helps with fuel use in city traffic."),
      table(["Point", "Innova Crysta", "Innova Hycross"], [
        ["Build", "Ladder frame, truck-like", "Monocoque, car-like"],
        ["Ride on good roads", "Solid and steady", "Smooth and refined"],
        ["Ride on rough roads", "Very forgiving", "Comfortable; less ruggedness"],
        ["Cabin noise", "Moderate", "Low"],
        ["Fuel", "Diesel", "Petrol or petrol hybrid"],
        ["Rate", "₹16 per km, published", "On request"],
      ], "General description; the exact car assigned decides the details."),
      p("The simple summary: the Crysta is the better tool for rough hill roads, and the Hycross is the better experience on highways and in cities."),
    ]},
    { heading: "Who the Hycross suits best", blocks: [
      p("The Hycross is a premium vehicle, and it makes sense when the car is part of what you are paying for. Four kinds of trip come up again and again."),
      h3("Guests who should be received well"),
      p("A senior colleague, a client or a relative flying in for a function arrives at the airport and sees a modern, quiet, comfortable car. The first impression matters, and the Hycross gives a good one."),
      h3("Long highway journeys"),
      p("On Delhi, Jaipur or Amritsar, the smooth ride and low noise reduce fatigue over several hours. Passengers arrive less tired, which matters if they go straight to a meeting."),
      h3("Wedding and event parties"),
      p("A family might book a Hycross for the elders and the couple's relatives, and keep Ertigas and sedans for the rest. See our [wedding car rental in Chandigarh](/wedding-car-rental-in-chandigarh) page."),
      h3("Travellers who dislike truck-style vehicles"),
      p("Some passengers find a truck-based vehicle harsh on their back. A car-like ride is a real benefit for them."),
    ]},
    { heading: "How an on-request booking is handled, step by step", blocks: [
      ol(
        "**Send the details.** Date, time, pickup, drop and number of passengers.",
        "**We check availability.** Hycross cars are fewer than Crysta cars, so we confirm first.",
        "**You get a quote.** If a Hycross is free, you see the rate and the extra lines.",
        "**You decide.** Accept it, or choose an Innova Crysta at the published ₹16 per km.",
        "**You pay the 15% advance** only after you accept the quote.",
        "**The driver's details arrive** before the trip."
      ),
      p("There is no obligation at the request stage. If the Hycross is not free, you hear that quickly, so that you can plan another option in time."),
    ]},
    { heading: "Planning around availability", blocks: [
      p("Because the Hycross is on request, a little planning helps. Book early for wedding season, festival weekends and long holiday periods. If your dates are fixed, send the request as soon as you know them. If your dates can move, tell us, because a nearby date may have a car free."),
      table(["Situation", "Suggested approach"], [
        ["Fixed date, premium car wanted", "Request early; keep the Crysta as a backup"],
        ["Flexible date", "Send a few options and ask which is free"],
        ["Wedding or event", "Request as soon as dates are set"],
        ["Last-minute need", "Ask for the Crysta, which is more widely available"],
      ], "A planning guide; we confirm availability for your date."),
    ]},
    { heading: "Hycross for airport and city trips", blocks: [
      p("Airport pickups suit the Hycross well. The car is quiet, the boot takes several bags, and the cabin is easy to step into. For a business guest, share the flight number, the arrival time and the guest's name, and the driver waits at arrivals with a name board if requested."),
      p("Inside the city, a Hycross is a comfortable choice for a day of meetings. See our [corporate taxi service in Chandigarh](/corporate-taxi-service-in-chandigarh) and [Chandigarh airport taxi service](/chandigarh-airport-taxi-service) pages."),
      roundTripFares(250, "Reference round trip for 250 km each way, shown for the published classes. The Hycross rate is quoted on request."),
    ]},
  ],
  faqs: [
    { question: "Is the Hycross a hybrid?", answer: "Many Hycross versions offer a hybrid option, but the exact version depends on the car assigned. Tell us if the fuel type matters to you." },
    { question: "Is the Hycross good on hill roads?", answer: "It is comfortable on well-kept hill roads. For long mountain drives on rough surfaces, the Crysta is the more rugged choice." },
    { question: "How many people does a Hycross carry?", answer: "Seven or eight passengers, depending on the layout. For comfort, captain chairs in the middle row are the better option." },
    { question: "How early should I request a Hycross?", answer: "As early as your dates are fixed, especially for weddings and holiday periods. A last-minute request is less likely to find a free car." },
    { question: "Can I switch from the Hycross to the Crysta later?", answer: "Yes, before you pay the advance. We tell you if the Hycross is not free, and the Crysta is available at the published rate." },
  ],
}

export const TEMPO_EXT: Ext = {
  sections: [
    { heading: "Choosing the right Tempo Traveller layout", blocks: [
      p("Not all Tempo Travellers are the same inside. The seat count, the layout and the fittings change from one vehicle to another, and they affect how a group experiences a trip. We assign the vehicle that fits the group, and you can ask about the layout when you book."),
      table(["Layout", "Seats", "What it suits"], [
        ["Standard 12-seater", "Twelve passengers", "Family gatherings, pilgrim parties"],
        ["Pushback 9 to 10 seater", "Nine to ten passengers with more legroom", "Long hill tours"],
        ["Luxury layout with fewer seats", "Fewer passengers, wider seats", "Corporate groups and VIP guests"],
      ], "General description; availability depends on the date."),
      p("If you have a group of ten, choose a twelve-seater for the sake of luggage space. If you have a group of eleven or twelve, choose the layout with the most seats and plan to carry only soft bags."),
    ]},
    { heading: "Tempo Traveller fares across group trips", blocks: [
      p("The Tempo Traveller is priced at ₹26 per km. The table shows the indicative base distance charge for several round trips, and the per-person cost for a group of twelve. Each figure is twice the one-way distance multiplied by ₹26."),
      table(["One-way distance", "Round trip kilometers", "Base charge at ₹26 per km", "Per person for 12", "Typical destination"], [
        ["60 km", "120 km", "₹3,120", "₹260", "Kasauli"],
        ["115 km", "230 km", "₹5,980", "about ₹499", "Shimla"],
        ["230 km", "460 km", "₹11,960", "about ₹997", "Amritsar"],
        ["250 km", "500 km", "₹13,000", "about ₹1,083", "Delhi (published round trip fare)"],
        ["310 km", "620 km", "₹16,120", "about ₹1,343", "Manali"],
      ], "Indicative base distance charge; driver allowance, tolls, parking and state taxes are separate lines."),
      roundTripFares(230, "Reference round trip for a 230 km route each way, shown for every class."),
    ]},
    { heading: "Managing a large group on the road", blocks: [
      p("Moving twelve people is a different skill from moving four. Most delays on group trips come from a few predictable things: people arriving late, bags not loaded, uncertainty about stops and a lack of one clear leader."),
      ol(
        "**Name a group leader.** One person speaks to the driver and to us.",
        "**Share a seating plan** if the group has elders who need the front or the aisle.",
        "**Agree on stops** before the trip, with a time for each.",
        "**Set a loading time** that is earlier than departure.",
        "**Make a headcount** at every stop.",
        "**Keep a WhatsApp group** for the trip, with the driver's number.",
        "**Plan one meal stop** so that people do not wander in different directions."
      ),
    ]},
    { heading: "Hill roads and the Tempo Traveller", blocks: [
      p("A Tempo Traveller is taller and longer than a car, and it handles hill roads differently. A driver who is used to it will take bends wider, use lower gears and avoid squeezing past oncoming traffic. Some towns have narrow lanes where a van cannot enter, so the driver drops you at the nearest point."),
      table(["Place", "What to know"], [
        ["Shimla", "The Mall area is restricted; drop points are at the nearest permitted spot"],
        ["Manali", "Local taxi rules affect some tourist points"],
        ["McLeod Ganj", "Narrow upper roads; the van may stop lower down"],
        ["Mussoorie", "The Mall Road is closed to most vehicles in the evening"],
        ["Kasauli", "Parking is tight; confirm the stop point"],
      ], "General information; conditions change, and we confirm the details for your date."),
      p("For route detail, see our [Chandigarh to Shimla](/chandigarh-to-shimla-cab-service) and [Chandigarh to Manali](/chandigarh-to-manali-cab-service) pages."),
    ]},
    { heading: "Who books a Tempo Traveller and why", blocks: [
      h3("Joint families and reunions"),
      p("A family from Punjab travelling to Haridwar for a ritual, or to Jaipur for a wedding, can keep everyone together. Elders sit at the front, and children and teenagers fill the rear."),
      h3("Pilgrim groups"),
      p("Groups heading to Amritsar, Anandpur Sahib or Vaishno Devi often book one vehicle for the whole trip. The driver waits while the group visits, and the group returns together."),
      h3("School and college trips"),
      p("Teachers and organisers prefer one vehicle with one driver, because it is easier to manage than a convoy."),
      h3("Corporate outings"),
      p("A team of ten going to Kasauli or Shimla for an offsite benefits from a shared journey. See our [corporate taxi service in Chandigarh](/corporate-taxi-service-in-chandigarh) page."),
    ]},
    { heading: "Luggage and roof carriers", blocks: [
      p("The rear compartment of a Tempo Traveller holds a good number of bags, but not unlimited. For a group of twelve with a three-day trip, soft bags fit best. If you carry extra items such as folding chairs, puja material or musical instruments, tell us in advance, and we plan a roof carrier or a second vehicle."),
      ol(
        "List the bags and the special items.",
        "Prefer soft bags over hard cases.",
        "Keep valuables and medicines in a day bag, not in the rear compartment.",
        "Check the roof carrier rule with us for your route."
      ),
    ]},
  ],
  faqs: [
    { question: "How much does a Tempo Traveller cost per person?", answer: "For a full group of twelve on a 250 km route each way, the indicative base charge of ₹13,000 works out to a little over ₹1,000 per person for the round trip, before driver allowance, tolls and parking." },
    { question: "Can a Tempo Traveller go to hill stations?", answer: "Yes, with a driver used to hill roads. Some towns have narrow lanes or restricted areas, so the van may stop at the nearest permitted point." },
    { question: "What is the smallest group for a Tempo Traveller?", answer: "There is no strict minimum, but a Tempo Traveller makes the most sense for nine or more people. For fewer, an Ertiga or an Innova Crysta is often better value." },
    { question: "Can we play music in the Tempo Traveller?", answer: "Most vehicles have a music system. Tell us if you want it, and keep the volume reasonable for the driver's concentration." },
    { question: "Do you provide a roof carrier?", answer: "A roof carrier may be available on request for extra luggage. Ask when you book, and we confirm whether it can be fitted on your date." },
  ],
}

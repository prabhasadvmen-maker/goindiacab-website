import { p, h3, ol, table } from "@/src/data/enUsCluster/types"
import type { Ext } from "./types"
import { roundTripFares } from "../helpers"

export const SEDAN_EXT: Ext = {
  sections: [
    { heading: "How a sedan booking works from request to drop", blocks: [
      p("Most people think of a cab booking as a single click, but there are four small decisions inside it. Knowing them helps you get the right sedan the first time and avoid a phone call on the morning of the trip."),
      h3("1. Pickup and drop"),
      p("Give the full pickup address, not just the sector or the area. In Chandigarh the sector number and the house or shop number together are enough, but in Mohali and Panchkula a landmark helps as well. For the drop, name the hotel, the office or the home, because the driver plans the entry gate and the parking before he leaves."),
      h3("2. Date and time"),
      p("State the time you want to leave, not the time you want to arrive. The driver works back from your departure, adds the time needed to reach you and keeps a margin for traffic. If you must reach a place by a fixed hour, such as a flight or an exam, tell us that as well, and we will plan the start with a buffer."),
      h3("3. Trip type"),
      p("A one-way trip ends at the drop. A round trip returns to Chandigarh, either the same day or on a later date. A multi-day trip keeps the car with you for several days, and a daily kilometer minimum applies. The trip type changes the fare more than any other choice, so check it twice."),
      h3("4. Passengers and bags"),
      p("A sedan's boot is generous for its size, but it is not a van. Count adults, children and bags honestly. A family of four with two large suitcases and two backpacks is a comfortable sedan load. A family of four with four large suitcases is not."),
    ]},
    { heading: "Sedan fares for typical Chandigarh trips: worked examples", blocks: [
      p("The sedan rate is ₹11 per km on outstation trips. The table below turns that rate into base distance charges for distances that people commonly travel from Chandigarh. These are indicative figures: twice the one-way distance, multiplied by ₹11. Driver allowance, tolls, parking and state taxes are separate lines in your quote."),
      table(["One-way distance", "Round trip kilometers", "Base charge at ₹11 per km", "Typical destination"], [
        ["60 km", "120 km", "₹1,320", "Kasauli"],
        ["115 km", "230 km", "₹2,530", "Shimla"],
        ["170 km", "340 km", "₹3,740", "Dehradun"],
        ["230 km", "460 km", "₹5,060", "Amritsar"],
        ["250 km", "500 km", "₹5,500", "Delhi (published round trip fare)"],
      ], "Indicative base distance charge; hill routes can be quoted differently, and extras are listed separately."),
      p("Notice how the Delhi figure matches the published sedan round trip of ₹5,500. That is not a coincidence: it is the same formula. When you see a figure that does not follow this pattern, ask why, because a good quote can always explain itself."),
      roundTripFares(300, "Reference round trip for a 300 km route each way, shown for every class so that you can see what a sedan saves."),
    ]},
    { heading: "Sedan comfort: what you can do to improve a long ride", blocks: [
      p("A sedan will not feel like a limousine, and it does not need to. A few small habits make a long ride in one much more pleasant."),
      ol(
        "**Pack soft bags.** Duffels and backpacks fold into corners; hard cases do not.",
        "**Keep a bag within reach.** Put water, snacks, a charger and a light jacket on the back seat, not in the boot.",
        "**Rotate seats.** On a long drive, switch who sits in front at a rest stop.",
        "**Use sunshades in summer.** A simple window shade lowers the cabin temperature noticeably.",
        "**Stop every two hours.** Ten minutes of standing and walking makes the last hour easier.",
        "**Tell the driver your pace.** Some passengers want to reach quickly, others want a gentle ride. A driver can adjust once he knows."
      ),
    ]},
    { heading: "Safety on the road in a sedan", blocks: [
      p("Highways around Chandigarh are among the better roads in north India, but the standard cautions still apply. Seat belts should be worn by everyone, including those in the back. Children should travel in a child seat or with a suitable restraint, and you can ask us for one when you book. Please avoid asking the driver to speed or to overtake in unsafe places. A driver who is calm and unhurried is the safest driver."),
      p("In fog, which settles over the plains in December and January, visibility can drop to a few meters in the early morning. A later start is nearly always the right choice. In heavy rain, the driver may reduce speed or wait, and that is a good sign, not a delay to resent."),
      table(["Condition", "What a good driver does", "What you can do"], [
        ["Dense fog", "Slows down, uses fog lamps, keeps a longer gap", "Start after nine, if you can"],
        ["Heavy rain", "Reduces speed, avoids waterlogged stretches", "Allow an extra hour"],
        ["Night driving", "Takes a break if tired, avoids poorly lit roads", "Do not insist on a late start"],
        ["Hill road", "Uses lower gears, gives way to trucks", "Keep to the schedule, not the clock"],
      ], "General road-safety practice, not a guarantee of any specific condition."),
    ]},
    { heading: "Sedan versus app-based cabs and shared options", blocks: [
      p("For short rides inside a city, app-based cabs are convenient, and nothing on this page argues against them. A pre-booked sedan from us makes more sense on three kinds of trip. The first is a long outstation journey, where you want a driver who is expected and a fare you can read before you leave. The second is an early morning or late night pickup, when app availability can be thin. The third is a multi-stop day, where a driver who stays with you is easier than booking several short rides."),
      table(["Need", "A pre-booked sedan", "A shared or app ride"], [
        ["Long outstation trip", "Fare and driver known in advance", "Often unavailable or priced at peak"],
        ["Early morning airport run", "Booked the day before, with flight tracking", "Depends on driver availability"],
        ["A day of meetings", "One driver all day", "Several separate bookings"],
        ["Short hop inside a sector", "Overkill", "Usually quicker"],
      ], "A general comparison; your needs decide the best option."),
    ]},
    { heading: "Pre-trip checklist for a sedan booking", blocks: [
      ol(
        "Confirm the pickup address and a phone number the driver can call.",
        "Confirm the date, the time and the trip type.",
        "Count passengers and bags, and share any special item.",
        "Check the fare lines and the 15% advance.",
        "Save the driver's name, number and car plate when they arrive.",
        "Keep a photo ID, especially if you cross a state border.",
        "Carry small cash for tolls and parking, if you want to settle those on the way.",
        "Tell someone at home your route and your expected arrival."
      ),
      p("If you are comparing cars, see our pages on the [Swift Dzire](/swift-dzire-on-rent-in-chandigarh), the [Ertiga](/ertiga-on-rent-in-chandigarh) and the [Innova Crysta](/innova-crysta-on-rent-in-chandigarh)."),
    ]},
  ],
  faqs: [
    { question: "Is a sedan comfortable for a five-hour drive?", answer: "Yes, for two or three people. On a five-hour drive, a sedan is comfortable if the luggage is modest and you stop every couple of hours. If anyone needs extra legroom, an Ertiga or an Innova Crysta is a better choice." },
    { question: "Can I take a sedan on hill roads like Shimla or Kasauli?", answer: "Yes. Sedans work well on those roads in dry weather with a driver who knows the bends. For a long hill drive such as Manali, a car with a higher seat is more comfortable." },
    { question: "How do I calculate my own sedan fare?", answer: "Multiply the kilometers by ₹11. For a round trip, use twice the one-way distance. Then add driver allowance, tolls, parking and any state tax, which appear as separate lines in the quote." },
    { question: "What should I tell you when I book a sedan?", answer: "Share the pickup and drop addresses, the date and time, the trip type, the number of passengers and the number of bags. Mention a child seat or any special item too." },
    { question: "Can I add a stop on the way?", answer: "Yes. Tell us the stop when you book, so that the quote includes the extra distance and time. Adding it on the day is also possible, and the extra kilometers are charged at the same rate." },
  ],
}

export const DZIRE_EXT: Ext = {
  sections: [
    { heading: "Why the Dzire became the default cab in north India", blocks: [
      p("The Swift Dzire did not become the standard taxi by accident. Three qualities explain it. The first is running cost: a small engine, a light body and easy servicing keep costs low, and that shows in the per-kilometer rate. The second is familiarity: drivers know the car, mechanics everywhere can repair it, and passengers recognise it. The third is size: it is compact enough to turn in a narrow lane and still large enough to carry four people and their bags."),
      p("None of this makes it the right car for every trip. It simply explains why, when you ask for a sedan, a Dzire is the car you are most likely to get, and why a page about it is useful."),
    ]},
    { heading: "A Dzire for each kind of trip, from short to long", blocks: [
      table(["Trip", "Typical distance", "Dzire fit", "Notes"], [
        ["Airport to a Chandigarh hotel", "12 to 15 km", "Excellent", "Quick and easy to park"],
        ["Tricity day with meetings", "60 to 100 km", "Excellent", "The driver stays with you"],
        ["Kasauli day trip", "about 120 km round trip", "Very good", "Smaller car is easier on narrow lanes"],
        ["Shimla two-day trip", "about 230 km round trip plus local", "Good", "Three adults with modest bags"],
        ["Amritsar overnight", "about 460 km round trip", "Good", "Flat road; comfortable for three"],
        ["Delhi drop", "about 250 km", "Good", "Published sedan fares apply"],
        ["Manali", "about 310 km each way", "Fair", "A higher seat is easier on a nine-hour hill drive"],
      ], "A guide based on comfort and road type; your needs decide the best car."),
      p("The pattern is clear: the Dzire is best for short and medium trips on mixed roads with up to three or four people. As the distance, the number of passengers or the hill content rises, a bigger car begins to pay for itself."),
    ]},
    { heading: "Dzire fares for local, outstation and airport use", blocks: [
      p("Dzire pricing follows the sedan rate card: ₹11 per km for outstation trips. For local use inside Chandigarh, rental packages by the hour or day may be quoted, and the quote appears before you pay. For airport transfers, a point-to-point fare is usual."),
      table(["Use", "How it is priced", "What to check"], [
        ["Outstation round trip", "Kilometers at ₹11, plus allowance and extras", "Daily kilometer minimum on multi-day trips"],
        ["Outstation one-way", "Depends on route and date", "Availability in the search box"],
        ["Local rental", "Hourly or daily package", "Included hours and kilometers"],
        ["Airport transfer", "Point-to-point fare", "Waiting time after landing"],
      ], "Pricing models by use; the written quote shows the exact figures."),
      roundTripFares(150, "Reference round trip for a 150 km route each way: twice the distance at the published per-km rate. Extras are listed separately."),
    ]},
    { heading: "What a Dzire driver should do for you", blocks: [
      p("The car matters less than the person driving it. A good Dzire driver is punctual, knows the sector layout, keeps the cabin clean and does not need to be asked twice to lower the music. He should also be honest about the road: if a stretch is closed or slow, he tells you early rather than late."),
      ol(
        "**Arrives before the pickup time,** not at it.",
        "**Confirms the destination** before starting, not after the first turn.",
        "**Keeps the car clean,** including the boot, where your bags will go.",
        "**Drives calmly,** with no sudden braking and no racing at lights.",
        "**Handles luggage** or at least offers to.",
        "**Respects your privacy,** on calls and in conversation.",
        "**Explains delays** as they happen."
      ),
      p("If any of this slips, tell us. A cab service is only as good as the people who drive for it, and we would rather hear a complaint than lose a customer."),
    ]},
    { heading: "Fuel types and what they mean for you", blocks: [
      p("Dzire cabs run on petrol, diesel or CNG, depending on the car assigned. For you, the difference shows up in three places: boot space, refuelling stops and the feel of the ride."),
      table(["Fuel", "Boot space", "Refuelling", "Feel"], [
        ["Petrol", "Full boot", "Common and quick", "Smooth and quiet"],
        ["Diesel", "Full boot", "Common", "Torquey on hill roads"],
        ["CNG", "Reduced boot (cylinder inside)", "Needs a CNG station, which can add a stop", "Economical; slightly less power on slopes"],
      ], "General characteristics; the car we assign decides the fuel."),
      p("If you carry a lot of luggage, tell us, so that we do not assign a CNG car with a reduced boot. If you plan a long hill drive, say so as well."),
    ]},
    { heading: "Booking a Dzire for the airport, step by step", blocks: [
      p("Airport pickups are among the most common Dzire bookings. The steps are short."),
      ol(
        "Enter the airport and your destination in the search box.",
        "Add your flight number and the arrival time.",
        "Pick the sedan class and read the fare lines.",
        "Pay the 15% advance.",
        "On the day, the driver tracks your flight and waits at arrivals."
      ),
      p("For full details of airport pickups, see our [Chandigarh airport taxi service](/chandigarh-airport-taxi-service) page, and for the full range of sedans, see [sedan taxi in Chandigarh](/sedan-taxi-in-chandigarh)."),
    ]},
  ],
  faqs: [
    { question: "Is the Swift Dzire a good car for a family of four?", answer: "Yes, if the luggage is modest. Two medium suitcases and a couple of small bags fit comfortably. For more luggage or more people, an Ertiga is a better fit." },
    { question: "Does a Dzire have air conditioning with rear vents?", answer: "Yes. Our cabs are air-conditioned, and the rear passengers get their own vents." },
    { question: "Can a Dzire go from Chandigarh to Delhi?", answer: "Yes. The Delhi route is one of the most common Dzire trips, and the published sedan fare applies: ₹3,000 one-way and ₹5,500 round trip." },
    { question: "What if a Dzire is not available on my date?", answer: "We assign an equivalent sedan and confirm the model when the booking is accepted. The sedan rate of ₹11 per km applies to the class." },
    { question: "Does a CNG Dzire have enough boot space?", answer: "A CNG car has a reduced boot because the cylinder sits inside. If you carry a lot of luggage, tell us, and we assign a petrol or diesel car instead." },
  ],
}

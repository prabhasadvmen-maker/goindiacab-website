import { h3, ol, table } from "@/src/data/enUsCluster/types"
import { fleetTable } from "@/src/data/intl/fleet"
import { S, Q, HUB, WA, VISA, TAJ, TRIANGLE, GROUP, TOURS, KRISHNA, RAJASTHAN, fare, rand, img, type ZaPage } from "./shared"

// Checked 1 January 2027. City transfer ranges (₹600 to ₹1,100) are the guide prices in src/data/blogExtras/bestCab.ts; the exact fare is quoted per address.
// Agra one way ₹4,284 and the day rates are the published fares. Flights: search of airline and fare sites, no non-stop flight from South Africa to Delhi found.
// Keyword Planner, South Africa: delhi airport, indira gandhi international airport, johannesburg to delhi, durban to delhi flights, flights to india from south africa: 100 to 1k a month.
// cape town to delhi flights, johannesburg to delhi flight time, how long is the flight from south africa to india, delhi airport taxi, delhi airport terminal 3, delhi airport hotels: 10 to 100.
export const airport: ZaPage = {
  slug: "delhi-airport-taxi-from-south-africa",
  navTitle: "Delhi airport taxi from South Africa",
  navNote: "Flights from Johannesburg, Durban and Cape Town, Terminal 3 pickup, cab fares and first-night tips",
  metaTitle: "Delhi Airport Taxi from South Africa: Pickup & Cab Fares",
  metaDescription: "Delhi airport taxi for flights from Johannesburg, Durban and Cape Town: Terminal 3 pickup with private driver, cab fares in rand, flight times and hotels.",
  h1: "Delhi Airport Taxi from South Africa",
  h1Tagline: "Terminal 3 Cab Pickup with Driver",
  h1Stacked: true,
  h1Plain: true,
  primaryKeyword: "delhi airport taxi",
  ctaHeading: "Book your Delhi airport pickup",
  intro: "You have been awake since Johannesburg, the children are hungry and it is two in the morning in Delhi. This is the moment when a **Delhi airport taxi** that was booked at home is worth more than its price. We follow your flight, meet you at **Terminal 3** and drive you to your hotel, to your family or straight to Agra. Here is how flights, arrival and pickup fit together.",
  quick: {
    q: "How much is a taxi from Delhi airport?",
    a: `As a guide, a cab from Delhi airport costs **₹600 to ₹800 (${rand(600)} to ${rand(800)}) to Connaught Place**, **₹700 to ₹1,000 to Gurugram** and **₹800 to ₹1,100 to Noida**. We confirm the exact fare for your address in writing. A one-way sedan from Delhi to Agra starts at **${fare(4284)}**. Send your flight number on WhatsApp, and the driver adjusts to delays.`,
  },
  hero: img("/guest-photos/delhi-airport-welcome-guest-with-flowers-and-sign.jpg", 960, 1280, "A welcome inside Delhi airport", "Guest in a dark suit with a suitcase holding a GoIndiaCab sign next to a man with white flowers at Delhi airport"),
  sections: [
    S("Delhi airport taxi fares: city, suburbs and beyond",
      table(
        ["From Terminal 3 to", "Distance", "Guide price, one way"],
        [
          ["Aerocity hotels", "about 5 km", "Quoted for your hotel"],
          ["Connaught Place, central Delhi", "about 15 km", `₹600 to ₹800 (${rand(600)} to ${rand(800)})`],
          ["Gurugram", "about 15 to 20 km", `₹700 to ₹1,000 (${rand(700)} to ${rand(1000)})`],
          ["Noida", "about 35 km", `₹800 to ₹1,100 (${rand(800)} to ${rand(1100)})`],
          ["Agra", "about 235 km", "from " + fare(4284) + " in a sedan"],
        ],
        "Guide prices for a sedan. Airport parking, tolls, state tax and GST may be added and are shown in your quote."
      ),
      "Why a range and not one number? Delhi is fifty kilometres wide. Two hotels with Delhi in their address can be an hour apart. Send us the name of the hotel or a location pin, and you get one exact figure.",
      "Larger vehicles cost more. An Innova Crysta is the right size for four or five people with South African luggage, and a [minibus for your group](" + GROUP + ") makes sense from six."
    ),
    S("Flights from South Africa to Delhi: routes and flight time",
      "**There was no non-stop flight from South Africa to Delhi when we checked on 1 January 2027.** You will change planes once, or twice on some tickets.",
      table(
        ["You start in", "Common places to change", "Total travel time"],
        [
          ["Johannesburg (OR Tambo)", "Dubai, Doha, Addis Ababa", "About 13 to 16 hours on good connections"],
          ["Durban (King Shaka)", "Dubai, or Johannesburg first", "About 14 hours or more"],
          ["Cape Town", "Dubai, Doha, Addis Ababa", "About 15 hours or more"],
        ],
        "Typical times with a short wait. Some tickets take more than 24 hours, so look at the total before you pay."
      ),
      h3("How long is the flight itself?"),
      "From Johannesburg to the Gulf you fly about eight hours, and from there to Delhi a little over three. The rest is waiting. A connection of two to four hours is comfortable. Less than ninety minutes is risky if you travel with parents or small children.",
      "If you fly through Addis Ababa or Nairobi and leave the transit area, India asks for a yellow fever certificate. The details are in our guide to the [India visa for South Africans](" + VISA + ")."
    ),
    S("What time will you land, and what should you do then?",
      "Delhi airport never sleeps. Many flights from the Gulf arrive late at night or before sunrise. This table helps you to plan the first day.",
      table(
        ["Landing time", "Out of the terminal at about", "Our advice"],
        [
          ["2 am to 5 am", "3:30 am to 6:30 am", "Book the hotel from the night before, so your bed is ready"],
          ["7 am to 10 am", "8:30 am to 11:30 am", "Leave bags at the hotel, have lunch, take it slowly"],
          ["11 am to 4 pm", "12:30 pm to 5:30 pm", "Normal check-in. Early dinner, early night"],
          ["5 pm to 9 pm", "6:30 pm to 10:30 pm", "City traffic is heavy. Aerocity is the calm choice"],
          ["10 pm to 1 am", "11:30 pm to 2:30 am", "Roads are empty, and you are in bed within an hour"],
        ]
      ),
      "**Watch the date.** A flight that leaves Johannesburg on Friday evening lands on Saturday in India. If your hotel is booked from Saturday afternoon and you arrive at 3 am, you will wait in the lobby. Write to the hotel, or book one more night."
    ),
    {
      ...S("Meeting your driver at Terminal 3, step by step",
        ol(
          "**Immigration.** Follow the signs for e-Visa. Have the passport, the printed approval and the e-Arrival confirmation ready. Our [e-Arrival Card guide](/blog/india-e-arrival-card) shows the form.",
          "**Baggage hall.** Check the screen for your belt. Trolleys are free.",
          "**Customs.** Use the green channel if you have nothing to declare.",
          "**Money.** Draw a small amount of rupees from a machine before the exit.",
          "**Wi-Fi and WhatsApp.** Open our message with the driver's name, number and car plate.",
          "**Exit.** Walk to the meeting point named in the message. Call the driver if you do not see him.",
          "**Check the plate** and the name. Then get in."
        ),
        "Once you have left the building, security staff will normally not let you back in without a ticket. So use the toilet, change money and connect to the Wi-Fi while you are still inside.",
        "People near the exit may tell you that your driver has gone, that the road is closed or that your hotel is full. Smile and call us. It is an old story, and it ends when you hold up your phone."
      ),
      photo: img("/guest-photos/airport-night-pickup-toyota-guests-with-garlands.jpg", 1135, 1070, "A night pickup at the airport", "Two men with marigold garlands and a driver beside a white Toyota under the lights of an airport car park"),
    },
    S("What if the plane is late or a bag is missing?",
      "Flights with a connection are late more often than direct ones. We plan for it.",
      table(
        ["Situation", "What you do", "What we do"],
        [
          ["Flight delayed", "Nothing, if we have the number", "Move the pickup"],
          ["Connection missed", "Send the new flight number", "Change the date and the driver"],
          ["Long queue at immigration", "Send one message if you can", "The driver waits"],
          ["Suitcase missing", "Report it at the airline desk, take the paper", "The driver waits. Later we can take you to collect it"],
          ["Flight cancelled", "Tell us as soon as you know", "Agree on a new date with you"],
        ]
      ),
      "For this reason we ask for the **flight number that lands in Delhi** and not the one that leaves Johannesburg. They are different if you change planes.",
      "Pack one set of clothes, your medicine and chargers in the hand luggage. Then a lost bag is a nuisance and not a disaster."
    ),
    S("Prepaid taxi, app cab, metro or a booked driver?",
      table(
        ["Option", "Good", "Less good"],
        [
          ["Driver booked from home", "Price known, flight followed, one person to call", "You must book ahead"],
          ["Prepaid taxi counter", "Official, no bargaining", "Queue, older cars, little space for bags"],
          ["App cab such as Uber", "Cheap at quiet hours", "Needs mobile data, prices jump, small boots"],
          ["Airport Express metro", "Fast to New Delhi station, very cheap", "Not at night, hard with big cases"],
          ["Men who approach you inside", "None", "Say no and walk on"],
        ]
      ),
      "A single traveller with a backpack who lands at noon can take the metro and will be fine. A family with five cases at 3 am should not have to think. Choose by your flight time and your luggage, not by what other people say on the internet."
    ),
    S("Hotels near Delhi airport and where to spend the first night",
      table(
        ["Area", "Ride from Terminal 3", "Best for"],
        [
          ["Aerocity", "10 to 15 minutes", "Late landing, early start to Agra"],
          ["Mahipalpur", "10 to 20 minutes", "Simple hotels at low prices. Read recent reviews"],
          ["South Delhi", "30 to 50 minutes", "Leafy streets, good restaurants"],
          ["Connaught Place", "40 to 60 minutes", "Walking distance to shops and metro"],
          ["Karol Bagh, Paharganj", "45 to 70 minutes", "Budget rooms and markets"],
          ["Old Delhi", "60 minutes or more", "Atmosphere. The last metres are often on foot"],
        ],
        "Times outside the rush hour. Between 5 pm and 8 pm they can double."
      ),
      "If you leave for Agra or Jaipur next morning, sleep in Aerocity. You skip the city twice. If you stay in Delhi for two or three days, go to South Delhi or Connaught Place at once, even if the first ride is longer."
    ),
    S("From Delhi airport straight to Agra, Jaipur or the hills",
      "Some guests do not want to see Delhi first. That is possible, if the landing time is right.",
      table(
        ["Destination", "Drive", "Go at once if you land..."],
        [
          ["[Agra](/delhi-airport-to-agra-taxi)", "4 to 4½ hours", "before 3 pm"],
          ["[Jaipur](/delhi-airport-to-jaipur-taxi)", "about 5 hours", "before 2 pm"],
          ["Vrindavan", "3 to 3½ hours", "before 4 pm"],
          ["Haridwar or Rishikesh", "5 to 6½ hours", "before 1 pm"],
          ["Chandigarh", "about 5 hours", "before 2 pm"],
          ["Shimla or Manali", "8 to 14 hours", "never on the first day"],
        ]
      ),
      "The rule is simple: **arrive before dark.** A driver can stay fresh at night, but tired passengers, fog and trucks are a poor start to a holiday.",
      `On the Agra road you can see the Taj Mahal next morning. Read how on our page for a [Taj Mahal taxi from Delhi](${TAJ}). Going west? The [Rajasthan taxi tour](${RAJASTHAN}) can also begin at the airport. For the holy towns in the north, see [Vrindavan, Haridwar and Rishikesh by taxi](${KRISHNA}).`
    ),
    S("Keep the same cab for the rest of your trip",
      "You can book only the airport ride. Many guests keep the car, because a second company means a second search.",
      fleetTable("za", [3, 7], "Day rates for trips outside Delhi, per vehicle, with 250 km and the driver allowance. Tolls, parking, state tax and GST are extra."),
      `A common plan is an airport pickup on day one, two city days and then the [Golden Triangle India tour](${TRIANGLE}) with the same driver. Ideas for 7, 10 and 14 days are on our page about [India tours from South Africa by taxi](${TOURS}).`
    ),
    {
      ...S("Parents, children and wheelchairs at Delhi airport",
        "Terminal 3 is long. From the gate to the exit you may walk more than a kilometre.",
        ol(
          "**Wheelchair:** order it from the airline at least two days before the flight. The helper takes your mother or father from the plane through immigration to the exit, usually in a shorter queue.",
          "**Pushchair:** ask at the gate if it comes back at the aircraft door or on the belt.",
          "**Child seat:** bring your own. Indian cabs seldom have one.",
          "**Food:** there are cafés after customs, but not many choices at 3 am. Keep a snack for children.",
          "**Medicine:** carry it in the cabin with the prescription."
        ),
        "If your parents travel alone to visit you or other relatives, send us both phone numbers. We tell you when the driver has met them and when they have arrived at the door. So nobody in Durban has to lie awake and wait for news."
      ),
      photo: img("/guest-photos/elderly-couple-garlands-bouquet-airport-taxi-pickup.jpg", 770, 1010, "An older couple welcomed at the airport", "Older man and woman with marigold garlands receiving flowers from a driver in white beside a white car"),
    },
    S("Money, SIM and plugs in your first hour",
      h3("Cash"),
      `You need very little. The cab is arranged, so ${fare(3000)} is enough for water, tips and the first meal. Ask the machine for small notes, or break a large one in an airport shop.`,
      h3("Mobile data"),
      "An eSIM is the easiest way. Install it at home and switch it on after landing. South African networks offer roaming in India too, but check the price per day before you leave.",
      h3("Electricity"),
      "India uses 230 volts like South Africa, so your chargers will work. The large South African three-pin plug does not fit most sockets. Bring an adapter for plugs with two or three thin round pins, and carry it in your hand luggage.",
      h3("Water"),
      "Do not drink from the tap. Keep an empty bottle and fill it at a filtered water point inside the terminal, or ask the driver to stop at a shop."
    ),
    S("Flying home: when to leave for the airport",
      "The last ride is the one that people plan worst. Be at Terminal 3 **three to four hours before** an international flight.",
      table(
        ["You leave from", "Allow for the road", "For a 10 pm flight, start at"],
        [
          ["Aerocity", "20 minutes", "6:00 pm"],
          ["Central Delhi", "1 to 1½ hours", "5:00 pm"],
          ["Noida", "1½ to 2 hours", "4:30 pm"],
          ["Agra", "5 to 6 hours with a margin", "1:00 pm"],
          ["Jaipur", "6 to 7 hours with a margin", "12 noon"],
        ]
      ),
      "In December and January, fog can slow the roads and the flights. Spend the last night in or near Delhi if your ticket cannot be changed.",
      "At the door of the terminal, guards check your passport and ticket. Have the ticket on paper or saved offline. Weigh your bags at the hotel, since saris and brass are heavier than they look."
    ),
    S("Changing to a domestic flight in Delhi",
      "Maybe Delhi is not your first stop. Flights to Varanasi, Amritsar, Jaipur or Patna leave from the same airport, but not always from the same terminal.",
      table(
        ["Your next flight", "What to do", "Time to allow"],
        [
          ["Same ticket, same terminal", "Collect bags, clear customs, drop them again", "3 hours"],
          ["Separate ticket, Terminal 3", "New check-in and security", "4 hours"],
          ["Separate ticket, Terminal 1 or 2", "Shuttle or cab to the other terminal", "5 hours"],
          ["Next morning", "Hotel in Aerocity and a short transfer", "A good night's sleep"],
        ]
      ),
      "Terminal 1 is several kilometres from Terminal 3, so you cannot walk. Read the terminal on your ticket twice, as airlines move between the buildings. We can arrange a short cab ride between them and wait with you if the first plane is late.",
      "Domestic flights usually allow only 15 kg of checked luggage. If you bring two cases from South Africa on a separate ticket, pay for the extra weight online before you travel. It is dearer at the desk."
    ),
    S("Night driving, safety and your first impression of Delhi",
      "The first minutes outside can be a shock: horns, warm or smoky air, and lanes that seem to be only a suggestion. This is normal traffic, and your driver has done it for years.",
      h3("What is different from home"),
      "Smash-and-grab at traffic lights is not the usual worry here. Cars stop at red lights at night, and windows stay where they are. People may knock to sell flowers or phone cables. You can simply look ahead.",
      h3("What still needs care"),
      "Wear the seat belt, also in the back. Keep passports in an inside pocket and not in the seat pouch. Send the car number and your live location to somebody at home. If the driver seems tired, ask for a tea stop, even at three in the morning.",
      h3("What we ask of you"),
      "Please do not change the destination to a far-off town in the middle of the night. We would rather agree on a fresh start at seven."
    ),
    S("Airport taxi checklist: what to send us",
      table(
        ["Detail", "Example"],
        [
          ["Flight that lands in Delhi", "Airline, number, date in India"],
          ["Number of people", "4 adults, 1 child aged six"],
          ["Large suitcases", "5"],
          ["First address", "Hotel name or location pin"],
          ["WhatsApp number that works in India", "With +27 or +91"],
          ["Special needs", "Wheelchair, child seat of your own, late dinner"],
          ["Next plans", "Agra on the second day"],
        ]
      ),
      "Send the list on [WhatsApp](" + WA + "). You receive the fare, and a 15% advance confirms the booking. The driver's details follow before you land. If you only need a local ride, the page for an [airport taxi in Delhi](/airport-taxi-in-delhi) has more on city transfers."
    ),
    S("Four South African arrivals and how we would handle them",
      h3("A couple from Cape Town, landing at 3 am"),
      "Hotel in Aerocity from the night before, a ten-minute ride, sleep until nine. Agra in the afternoon.",
      h3("A family of six from Durban, landing at 9 am"),
      "A 9-seat Tempo Traveller for the bags and everybody in one vehicle. Early check-in in South Delhi, which we ask you to arrange with the hotel. Lunch, nap and India Gate at sunset.",
      h3("Two brothers on business from Johannesburg, landing at 6 pm"),
      "A sedan to Gurugram in the evening traffic. Ninety minutes are possible, so the first meeting is next morning and not at dinner.",
      h3("A temple group of twelve on two flights"),
      "The first six have breakfast in the terminal, the others land an hour later. One 16-seater collects all of them and goes directly to Haridwar before noon.",
      `Is your case different? All cars, routes and rates are on the main page for a [taxi in India for South Africans](${HUB}).`
    ),
    S("Business trips and short stays: Gurugram, Noida and trade fairs",
      "Not every traveller from Johannesburg comes for the Taj Mahal. For meetings, the rules are a little different.",
      table(
        ["You need", "Our suggestion"],
        [
          ["One meeting in Gurugram", "Airport transfer and a second ride back"],
          ["Several meetings in a day", "A cab that stays with you for the day"],
          ["A trade fair at Pragati Maidan or Greater Noida", "Early start, fixed pickup gate, driver's number on paper"],
          ["A bill for the company", "Tell us the company name and address before the trip"],
          ["A half-day before the night flight", "Humayun's Tomb or Lodhi Garden, bags in the car"],
        ]
      ),
      "Delhi offices open at about ten, and the worst traffic runs from nine to eleven and from five to eight. A meeting at noon is realistic after a morning landing. One at nine is not.",
      "Paid work and business meetings need the right visa type. A tourist visa is meant for holidays and family visits, so check this before you apply."
    ),
    S("Small phrases that help on arrival",
      table(
        ["English", "Hindi, as it sounds", "When"],
        [
          ["Hello", "Namaste", "To everyone"],
          ["Thank you", "Shukriya or dhanyavaad", "Always welcome"],
          ["No, I do not want it", "Nahi chahiye", "To touts at the exit"],
          ["How much?", "Kitna?", "Tea stall, porter"],
          ["Please stop here", "Yahan rokiye", "In the car"],
          ["Slowly, please", "Dheere chaliye", "On the road"],
          ["Water", "Paani", "Anywhere"],
          ["Where is the toilet?", "Toilet kahan hai?", "Rest stop"],
        ]
      ),
      "If your grandparents spoke Bhojpuri or Hindi at home, you may know half of these already. Use them. Nothing opens a conversation with a Delhi driver faster than a South African who says namaste and then asks about the cricket."
    ),
  ],
  faqs: [
    Q("Can you meet a flight from Johannesburg at Delhi airport at night?", "Yes, at any hour. Send the number of the flight that lands in Delhi, and the driver will be there even if it is late."),
    Q("How long is the flight from South Africa to India?", "From Johannesburg to Delhi about 13 to 16 hours with one good connection. From Durban and Cape Town count on an hour or two more."),
    Q("Are there direct flights from Durban to Delhi?", "We found none on 1 January 2027. The usual route has one change in Dubai, or you travel through Johannesburg."),
    Q("Which terminal do flights from South Africa use in Delhi?", "International flights use Terminal 3 at Indira Gandhi International Airport. Check your ticket for changes."),
    Q("How much is a taxi from Delhi airport to Connaught Place?", `About ₹600 to ₹800, which is ${rand(600)} to ${rand(800)}, for a sedan. We confirm the exact fare before you pay.`),
    Q("How do I find my driver at Delhi airport?", "You get his name, phone number, car plate and the meeting point on WhatsApp. Connect to the airport Wi-Fi before you walk out."),
    Q("Do I pay extra if my flight is delayed?", "We follow the flight and move the pickup. If airport parking grows because of a very long delay, we tell you the cost first."),
    Q("Can I go from Delhi airport directly to the Taj Mahal?", "Yes, if you land before the afternoon. Agra is four to four and a half hours away. The Taj Mahal is closed on Fridays."),
    Q("Is it safe to take a taxi from Delhi airport alone at night?", "Use a booked cab, check the plate, share your live location and sit in the back. Our desk can stay on the phone until you reach the hotel."),
    Q("Can I use Uber at Delhi airport?", "Yes, app cabs have their own pickup area. You need mobile data, and a small car may not hold several large cases."),
    Q("What car do I need for five people with luggage?", "An Innova Crysta with medium cases. With five large ones, take a 9-seat Tempo Traveller or two cars."),
    Q("How much cash should I take out at Delhi airport?", "About ₹3,000 is enough for the first day if your cab and hotel are arranged."),
    Q("Can the driver take me to the airport for the flight home?", "Yes. Tell us the departure time, and we suggest a pickup that gets you there three to four hours before."),
    Q("What is the time difference when I land in Delhi?", "India is 3 hours 30 minutes ahead of South Africa. Set your phone to automatic time."),
  ],
}

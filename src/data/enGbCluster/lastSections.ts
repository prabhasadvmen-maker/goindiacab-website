import { p, h3, ol, table, type ClusterPage } from "@/src/data/enUsCluster/types"

type More = Pick<ClusterPage, "sections" | "faqs">

export const lastAirport: More = {
  sections: [
    {
      heading: "Arriving alone, especially for the first time",
      blocks: [
        p("A solo traveller has nobody to watch the bags or double-check the plan, so a little structure helps. Before leaving home, send one friend or relative your flight number, hotel address and the car registration once you receive it. Agree that you will message when you are in the car and again at the hotel."),
        p("Sit in the back seat, keep your phone charged and follow the route on a map if it reassures you. If the driver proposes stopping at a shop, a travel office or a different hotel, say no and continue to the address you booked. A genuine transfer has one job: taking you where you asked to go."),
        p("Women travelling alone often prefer a daytime arrival or a hotel close to the airport for the first night. Both are sensible. Choose a property that answers the phone at night, and save its number. The women's coach on the Metro and prepaid counters are further options worth knowing about for later in the trip."),
      ],
    },
    {
      heading: "Heavy, awkward and unusual luggage",
      blocks: [
        p("Some arrivals bring more than suitcases: cricket kit, a folded pushchair, a mobility scooter, musical instruments or a box of wedding outfits. None of these is a problem if we know. All of them are a problem at the kerb if we do not."),
        table(
          ["Item", "What to tell us"],
          [
            ["Pushchair", "Folded size, and whether it goes in the hold"],
            ["Wheelchair", "Folding or rigid, and weight"],
            ["Mobility scooter", "Dimensions; it may need a larger vehicle"],
            ["Instrument or kit bag", "Length, and whether it can lie flat"],
            ["Fragile gift boxes", "Count and size, to avoid stacking"],
          ],
          "Vehicle choice depends on the combined load."
        ),
        p("Label every case with your name and Indian address. Photograph the luggage before the flight; it helps with an airline claim and tells us at a glance which car is right. Count the pieces again when they leave the boot."),
      ],
    },
    {
      heading: "Tired driver, tired passenger: setting expectations",
      blocks: [
        p("For a long onward journey straight from the airport, a rested driver matters as much as a rested passenger. Booking ahead lets a driver plan the day around your landing time. Sudden changes, such as deciding at 11 pm to drive to Amritsar, may mean waiting until a suitable driver and car are ready."),
        p("You can help by deciding in advance and saying so. If you are unsure whether to stay in Delhi, book the hotel on a cancellable rate and tell us both options. Stops for tea are welcome on any long drive; they keep everyone alert."),
      ],
    },
    {
      heading: "If something feels wrong at the airport",
      blocks: [
        p("Most arrivals are uneventful. When something does go wrong it is usually small: you cannot see the driver, the phone will not connect or you have walked out of a different door. Do not leave the protected area in a hurry to solve it. Stand somewhere well lit, ring the number in your confirmation and describe what you can see, such as a pillar number or a shop sign."),
        p("If the driver does not answer, message our booking number, and use airport Wi-Fi if roaming has failed. Airport staff and uniformed police are present around arrivals and are the right people to ask for directions. Once you have left the building, re-entry is normally restricted, so check that you have every bag and your passport before passing the exit."),
        p("Never hand your luggage to someone who cannot tell you your name, destination and booking details. A sign can be copied from a glance at yours, so the registration number on your confirmation is the better check. If it does not match, stop and call before anything goes into a boot."),
        p("Keep your patience for the first hour. Both sides are usually looking for each other within a few metres, and one calm phone call settles it."),
      ],
    },
  ],
  faqs: [
    { question: "What if I cannot find my driver?", answer: "Stay in the well-lit arrivals area, call the number in your confirmation, then message the booking number. Check the car registration before loading any bags." },
    { question: "Is a pre-booked taxi a good idea for a solo traveller?", answer: "Yes, particularly at night. You know the driver's name and car registration in advance and can share them with someone at home." },
  ],
}

export const lastDelhi: More = {
  sections: [
    {
      heading: "What a good day with a driver looks like",
      blocks: [
        p("The best days are rarely the fullest. They start early, group places sensibly, leave a proper gap for lunch and end before everyone is irritable. Share your priorities in order, so that if traffic eats an hour, the thing you drop is the one you care about least."),
        p("At the first pickup, take two minutes to go through the plan together. Show the driver the list on your phone, mention any time-fixed appointment and say what pace you like. Some passengers enjoy chatting about the city; others want quiet. Either is fine."),
        p("At each stop, note the car's number plate and where he expects to wait. Keep his number on the home screen. When you come out, ring first and walk second; hunting round a car park in May is no one's idea of a holiday."),
      ],
    },
    {
      heading: "Visiting Delhi with teenagers",
      blocks: [
        p("British teenagers on a family trip often have a shorter patience for forts than their parents. Mix the list: the bird's-eye chaos of Chandni Chowk, a rickshaw ride, the stepwell at Agrasen ki Baoli, street art in Lodhi Colony, shopping at Sarojini Nagar and a café in Hauz Khas."),
        p("Give them one choice each day. Agree meeting points and keep the group together in markets. The car is a useful base where they can cool down, charge a phone and complain quietly while the adults finish a purchase."),
      ],
    },
    {
      heading: "Errands that are easier with a car",
      blocks: [
        p("Family trips come with chores: collecting a tailored outfit, visiting a bank, signing papers at an office, dropping gifts to a relative across town or picking up medicines. Each is small; together they can swallow a day."),
        table(
          ["Errand", "Tip"],
          [
            ["Tailor collection", "Ring ahead and try on before leaving"],
            ["Bank or government office", "Carry passport, OCI and copies; go early"],
            ["Sweet boxes for relatives", "Buy last, and keep out of the sun"],
            ["SIM or phone shop", "Take passport and a photo; activation can take time"],
          ],
          "Office requirements vary, so confirm what is needed before you go."
        ),
        p("Put the errands on the list you send us. Knowing there is paperwork in Connaught Place and a tailor in Lajpat Nagar lets the order be planned around opening hours."),
      ],
    },
    {
      heading: "How to tell us what you want",
      blocks: [
        p("A clear first message gets a clear quote. Instead of asking only for the price of a taxi in Delhi, tell us the date, the pickup address, the number of people and the two or three things that matter most. For example: two adults and one grandparent, hotel in Karol Bagh, Old Delhi in the morning, a tailor in Lajpat Nagar after lunch, finishing by seven."),
        p("From that we can suggest eight or ten hours, a sensible vehicle and an order that avoids crossing the city twice. If something on the list is closed that day, or too far to fit, we would rather say so before you travel than let you discover it from the back seat."),
        p("Send changes as early as you can. A new start time the evening before is easy. A second car requested ten minutes before departure may not be. Keep the conversation in one WhatsApp thread so that the dates, fare and pickup details are all in the same place for everyone travelling."),
      ],
    },
  ],
  faqs: [
    { question: "What details do you need for a Delhi day-hire quote?", answer: "Date, pickup address, start time, number of passengers and the main places you want to visit." },
    { question: "Can the driver help with errands like collecting parcels?", answer: "He can drive you there and wait. He should not be asked to collect money, documents or valuables on your behalf." },
  ],
}

export const lastTriangle: More = {
  sections: [
    {
      heading: "A seven-day version with breathing space",
      blocks: [
        table(
          ["Day", "Morning", "Afternoon", "Sleep"],
          [
            ["1", "Arrive", "Rest", "Delhi"],
            ["2", "Old Delhi", "New Delhi", "Delhi"],
            ["3", "Drive to Agra", "Agra Fort", "Agra"],
            ["4", "Taj Mahal", "Fatehpur Sikri, drive on", "Jaipur"],
            ["5", "Amber Fort", "Rest", "Jaipur"],
            ["6", "City Palace", "Bazaars", "Jaipur"],
            ["7", "Drive to Delhi", "Margin before departure next day", "Delhi"],
          ],
          "An example to adapt, not a fixed programme."
        ),
        p("The afternoon off on day five is deliberate. By then most people have walked more than they do in a fortnight at home. A swim, laundry and an unplanned cup of chai make the last two days far more enjoyable."),
      ],
    },
    {
      heading: "Doing the circuit the other way round",
      blocks: [
        p("Nothing obliges you to go to Agra first. Delhi to Jaipur to Agra works well if your Taj visit would otherwise fall on a Friday, or if a Jaipur festival or family event is fixed early in the week. The distance is the same."),
        p("Ending in Agra leaves the Taj as the final memory, with a half-day drive back to Delhi. Ending in Jaipur gives a longer last road day. Lay your flight times beside the two options and choose the one with the safer margin."),
      ],
    },
    {
      heading: "Couples, anniversaries and proposals",
      blocks: [
        p("Plenty of British couples save the Taj Mahal for a honeymoon or an anniversary. Go at sunrise on a clear month, and view it again from Mehtab Bagh across the river in the evening. Signs, banners and staged props are not generally welcome inside the monument, so keep any celebration discreet."),
        p("Tell us if it is a special trip so that timings can be arranged around it. Flowers, dinners and room decorations are best booked through your hotel."),
      ],
    },
    {
      heading: "After the tour: the last night",
      blocks: [
        p("Consider a final night near the airport if your flight leaves before noon. It removes the morning traffic gamble and gives you time to repack purchases. Weigh bags, keep receipts for valuable items and remember UK customs allowances when bringing goods home; check the current limits on the official UK government pages."),
      ],
    },
    {
      heading: "How the golden triangle feels on the ground",
      blocks: [
        p("Brochure photographs show empty marble and quiet palaces. The reality is livelier. Delhi is loud and layered, Agra's streets around the monument are crowded with shops and rickshaws, and Jaipur's old city moves at the pace of its bazaars. Expect cows on the road, sellers at your elbow and queues at popular gates. None of it spoils the trip if you know it is coming."),
        p("The car matters most in the gaps between sights. It is where you sit in cool air after a hot courtyard, leave the shopping, take off your shoes for ten minutes and look at the next day's plan. On the longer legs it gives you the countryside: mustard fields in late winter, brick kilns, roadside fruit stalls, camel carts as you move into Rajasthan."),
        p("Allow yourself one slow hour each day with nothing booked. British visitors who build that in tend to remember the trip as generous rather than exhausting. A rooftop tea facing the Taj, or an evening walk near your hotel in Jaipur, costs very little and often ends up being the part you describe to friends at home."),
        p("And be kind to your own expectations. You will not see everything, and you do not need to. Three cities seen properly make a better memory than five seen through a windscreen, and whatever you leave out is a fair reason to return."),
      ],
    },
  ],
  faqs: [
    { question: "Can we pay the whole tour in advance?", answer: "A 15% advance confirms the car. How and when the balance is paid is set out in your written confirmation, so read it before travelling and ask us about anything unclear." },
    { question: "What is the golden triangle actually like for a first-time visitor?", answer: "Busy, colourful and rewarding. Expect crowds and traffic, keep two sights a day and leave time to rest." },
    { question: "Can we do Jaipur before Agra?", answer: "Yes. It is useful if the Taj visit would otherwise fall on a Friday or your flights suit that order." },
    { question: "Is the golden triangle suitable for a honeymoon?", answer: "Yes. Allow an unhurried pace, a sunrise Taj visit and a free afternoon in Jaipur." },
  ],
}

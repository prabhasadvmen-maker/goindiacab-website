import { p, h3, ol, table, type ClusterPage } from "@/src/data/enUsCluster/types"

type Extra = Pick<ClusterPage, "sections" | "faqs">

export const moreVisa: Extra = {
  sections: [
    {
      heading: "Filling in the form: section by section",
      blocks: [
        p("Knowing what is coming makes the application much faster. Gather the information before you open the site, because a half-finished form is easy to abandon and awkward to resume. The portal gives you a temporary application ID early on; write it down straight away so you can return to a saved draft."),
        table(
          ["Part of the form", "What to have ready"],
          [
            ["Registration", "Nationality, passport type, date of birth, email, expected arrival date, port of arrival"],
            ["Applicant details", "Name as printed, place of birth, identity number, education level"],
            ["Passport details", "Number, place and date of issue, expiry date, any other passport held"],
            ["Address and family", "Present and permanent address, parents' names and nationality, spouse details"],
            ["Visa details", "Places you expect to visit, previous India visits, port of exit, countries visited recently"],
            ["References", "A contact in India such as your hotel, and one in Singapore"],
          ],
          "Field names on the portal can change; this is the kind of information asked."
        ),
        h3("Answering the awkward questions"),
        p("Some questions surprise first-time applicants, such as parents' places of birth or a list of countries visited in the past ten years. Answer them honestly and as completely as you can. Your old passports and your email history of flight bookings help to rebuild the list. Guessing is worse than taking ten extra minutes."),
        p("For the reference in India, a booked hotel's name, address and phone number work well for a tourist. If you are staying with relatives, use their full address and number, and tell them you have listed them. For the Singapore reference, a family member or your home contact is typical."),
        h3("Photo and scan that pass first time"),
        ol(
          "Face the camera directly against a plain white or light wall.",
          "Use daylight from the front to avoid shadows behind the head.",
          "Remove glasses and keep hair away from the eyes.",
          "Scan or photograph the passport page flat, with all four corners visible.",
          "Check the file type and size limits shown on the upload screen before saving."
        ),
      ],
    },
    {
      heading: "Arriving at Delhi Terminal 3: what the first hour looks like",
      blocks: [
        p("After a flight from Changi you follow the arrival signs to immigration. There is usually a separate set of counters or a marked queue for e-Visa holders. Hand over your passport and printed ETA; the officer takes fingerprints and a photograph, checks your details and stamps the visa."),
        table(
          ["Step", "Tip"],
          [
            ["e-Visa immigration counter", "Keep passport, ETA and first address in your hand"],
            ["Baggage belt", "Note the belt number on the screens; long-haul flights can share the hall"],
            ["Customs", "Declare what the rules require; check limits before flying"],
            ["Cash and SIM counters", "Change only a small amount if you need it"],
            ["Exit", "Once outside you may not be able to re-enter the terminal"],
          ],
          "The hall layout and procedures can change."
        ),
        p("Do not walk out until you know where your driver is waiting. Send him a message while you still have the airport Wi-Fi or your roaming signal. If your flight is delayed, a driver who tracks flight numbers will adjust, which is why we ask for yours."),
      ],
    },
    {
      heading: "Manners and everyday customs that help first-time visitors",
      blocks: [
        p("Much will feel familiar to Singaporeans, especially anyone who knows Little India, but a few habits are worth carrying with you."),
        ol(
          "Remove shoes at temples, gurdwaras and many homes.",
          "Cover your head at gurdwaras and some shrines; a light scarf is enough.",
          "Ask before photographing people, particularly at places of worship.",
          "Use your right hand to give and receive food or money where you can.",
          "Dress modestly outside hotels, with shoulders and knees covered at religious sites.",
          "Expect \"five minutes\" to be approximate and keep your plans flexible."
        ),
        p("Bargaining is normal in bazaars and unusual in fixed-price shops. A friendly smile and a willingness to walk away work better than a long argument. When someone at a monument offers unrequested help, a polite \"no, thank you\" repeated once is enough."),
      ],
    },
  ],
  faqs: [
    { question: "Which airport can I use to enter India with an e-Visa?", answer: "The e-Visa is accepted only at authorised airports and seaports, which include Delhi. The official site lists them; check the list before booking an unusual route." },
    { question: "Do I need to print the India e-Visa?", answer: "Yes. Print the granted ETA and carry it with your passport. A copy on your phone is a useful backup, not a replacement." },
    { question: "Does Singapore's passport strength mean I can skip the visa?", answer: "No. Visa-free access elsewhere does not apply to India. Arrange the e-Visa before you travel." },
  ],
}

export const moreTriangle: Extra = {
  sections: [
    {
      heading: "Delhi to Agra: the first leg in detail",
      blocks: [
        p("The first drive is usually the easiest. Once clear of the city, the Yamuna Expressway is wide and direct, with rest plazas where you can eat and use a toilet. The scenery is flat farmland, so this is a good stretch for children to sleep and adults to catch up on messages."),
        p("Leave before 8 AM if you want to avoid the office rush out of Delhi and Noida. On arrival, check in or drop bags first only if your hotel is on the way to the sights; otherwise go straight to Agra Fort while the bags stay in the locked car with your driver."),
        h3("An extra stop if you have time"),
        p("Vrindavan and Mathura, associated with the life of Krishna, lie between the two cities. Temple timings include a long midday closure at many shrines and lanes are crowded, so add this only if it matters to you and tell us before the trip. It can add two to three hours."),
      ],
    },
    {
      heading: "Agra to Jaipur: the long middle drive",
      blocks: [
        p("This is the day that needs the most thought. Start with whatever you want to see in Agra or at the Taj at sunrise, have breakfast, check out and drive to Fatehpur Sikri. After an hour or two there, continue west into Rajasthan."),
        table(
          ["Stop", "Why", "Time needed"],
          [
            ["Fatehpur Sikri", "Akbar's palace city and the Buland Darwaza", "1.5–2 hours"],
            ["Chand Baori, Abhaneri", "A deep, geometric stepwell", "45 minutes plus a short detour"],
            ["Highway lunch", "Break the afternoon", "45 minutes"],
            ["Keoladeo, Bharatpur", "Bird sanctuary, best in winter", "2–3 hours; choose this or Sikri on a short trip"],
          ],
          "Pick one or two. All of them would push arrival in Jaipur well into the night."
        ),
        p("Aim to reach Jaipur by early evening. Daylight driving is more pleasant and you get a proper dinner and rest before the fort climb."),
      ],
    },
    {
      heading: "Jaipur back to Delhi, or straight to the airport",
      blocks: [
        p("The return leg is long enough to treat with respect. Roads into Delhi through [Gurgaon](/en-sg/delhi-business-travel-airport-transfer) slow down badly in the morning and evening peaks, and rain or roadworks can add more. If you are flying to Singapore the same night, leave Jaipur by late morning at the latest, and earlier for a late afternoon flight."),
        p("Our honest advice is to avoid connecting the drive directly to a tight international departure. A night in Delhi, Gurgaon or Aerocity costs one hotel room and removes the risk of missing the flight. If your departure is late at night, a relaxed drive and a dinner stop near the airport usually works well."),
        h3("Ending in Jaipur instead"),
        p("Jaipur has its own airport with international and domestic connections that change from season to season. Flying out from there, or taking a short domestic flight back to Delhi, can free up half a day. Compare fares and baggage rules before choosing."),
      ],
    },
    {
      heading: "Planning for three generations",
      blocks: [
        p("The Golden Triangle is a popular choice for Singapore families who want grandparents and grandchildren to share one trip. It works when the pace is set by whoever tires first."),
        ol(
          "Take the five or six day version, not the four day one.",
          "Put the big walking sight of each city in the morning.",
          "Book hotels with lifts and ground-floor dining where possible.",
          "Keep one afternoon completely free.",
          "Carry medicines and a written list of them in the car, not in the trunk.",
          "Choose a vehicle with a spare row so that someone can stretch out."
        ),
        p("At Amber Fort, ask about the permitted vehicle drop near the upper gate to reduce climbing. At Fatehpur Sikri, a shuttle covers the last part from the parking area. Elders who prefer to sit can wait in a shaded courtyard while others explore."),
      ],
    },
  ],
  faqs: [
    { question: "Which is better first, Agra or Jaipur?", answer: "Delhi, Agra, Jaipur is the usual order. Reverse it if that keeps your Agra day away from Friday or matches your flight out of Jaipur." },
    { question: "Can we add Fatehpur Sikri without extra days?", answer: "Yes. It lies near the Agra to Jaipur route, so one to two hours on the travel day is enough for the highlights." },
    { question: "Is the car ours alone?", answer: "Yes. It is a private booking for your group, with no other passengers." },
  ],
}

import { p, h3, ol, table, type ClusterPage } from "@/src/data/enUsCluster/types"

type More = Pick<ClusterPage, "sections" | "faqs">

export const moreAgra: More = {
  sections: [
    {
      heading: "Should you stay the night instead?",
      blocks: [
        p("A day trip and an overnight are two different experiences, not a cheap and an expensive version of the same one. With a night in Agra you can see the Taj in the soft light of early morning after a full sleep, spend the previous afternoon at the fort without watching the clock and cross the river at dusk for the view from Mehtab Bagh. Nobody has to stay awake on the expressway."),
        table(
          ["", "Day trip", "One night"],
          [
            ["Time on the road in one day", "7–9 hours", "3.5–4.5 hours"],
            ["Sunrise at the Taj", "Needs a 3 am start", "Easy"],
            ["Sights possible", "Two", "Three or four"],
            ["Hotel change", "None", "One"],
            ["Good for", "Short of days", "Photographers and slower travellers"],
          ],
          "Compare the extra room cost with what you gain."
        ),
        p("If you choose to stay, tell us before booking, since the fare is worked out differently from a same-day return. Pick a hotel with a place for the car, and ask it how early breakfast starts."),
      ],
    },
    {
      heading: "Seeing the Taj with more than your eyes",
      blocks: [
        p("A little background changes the visit. The emperor **Shah Jahan** built the mausoleum for his wife **Mumtaz Mahal**, and work went on for around two decades from the early 1630s. The white marble came from Rajasthan, and the flowers that seem painted on the walls are cut stones set into the marble."),
        p("Look for how the calligraphy around the great arches seems the same size from top to bottom, and how symmetry governs nearly everything, with the emperor's own tomb beside his wife's as the famous exception. Read a short history on the drive down, or hire a guide for an hour; either turns a beautiful building into a story."),
        p("For British visitors there is a further layer: the gardens you walk through were reshaped during the colonial period, and the monument's care has been debated for generations. A good guide will talk about that frankly if asked."),
      ],
    },
    {
      heading: "A realistic account of the crowds",
      blocks: [
        p("The Taj Mahal receives very large numbers of visitors, and weekends and holidays are the fullest. The queue for the classic bench photograph can be long, and the walk through the mausoleum moves in a line. Go early in the day, midweek if you can, and accept that others will be in your pictures."),
        p("Step sideways. A few metres along the side paths, the crowd thins and the views are often better, framed by trees or the arches of the mosque. Allow yourself ten minutes simply to sit."),
      ],
    },
    {
      heading: "Money on an Agra day",
      blocks: [
        p("Carry a modest amount of cash in small notes for shoe attendants, rickshaws, bottled water and tips. Larger restaurants take cards; ticket counters may favour digital payment, and arrangements change, so have both."),
        table(
          ["Cost", "Paid to"],
          [
            ["Car fare", "Go India Cab, as in your confirmation"],
            ["Monument tickets", "Official counter or site"],
            ["Guide", "The guide, price agreed first"],
            ["Lunch and drinks", "Restaurant"],
            ["Shuttle or rickshaw", "Operator on the spot"],
            ["Tip for driver", "Optional, at the end"],
          ],
          "A simple checklist for the day."
        ),
      ],
    },
    {
      heading: "If the day does not go to plan",
      blocks: [
        p("Fog on the expressway, a traffic jam near Noida or a long security queue can each cost an hour. Decide beforehand what you will drop. Usually that is the third sight, never the meal and never the safety margin for an evening appointment."),
        p("If someone falls ill, turn for home or ask the driver to take you to a doctor in Agra. If you miss the last entry time somewhere, do not press him to race across town. There is always a view of the Taj from the fort, and it is a fine one."),
      ],
    },
    {
      heading: "For repeat visitors",
      blocks: [
        p("Many British Indians have seen the Taj as children and come back with their own. On a second visit, spend less time on the obvious and more on the edges: the riverfront gardens, the tomb of Itimad-ud-Daulah, the old market lanes with a local guide, or Akbar's tomb at Sikandra on the Delhi side of the city."),
        p("Sikandra makes a calm last stop before rejoining the road home, with deer on the lawns and far fewer people. Ask for it when you book so that the route allows time."),
      ],
    },
    {
      heading: "Telling a good quote from a vague one",
      blocks: [
        p("A good Agra quote names the car model, the date, the pickup point, whether it is one way or return, the fare, and each item outside it. A vague one says 'best price' and nothing else. Keep the written version on your phone."),
        ol(
          "Is the expressway toll included?",
          "Is Uttar Pradesh state tax included?",
          "Who pays parking?",
          "Is there a night charge for an early start?",
          "What is the charge for an extra stop such as Fatehpur Sikri?"
        ),
        p("We would rather answer these before you travel than discuss them at a toll plaza."),
      ],
    },
    {
      heading: "A word about the early start",
      blocks: [
        p("Set two alarms and pack the night before: passport, tickets, sun hat or warm layer, medicines, charger. Ask the hotel for a packed breakfast and tell the front desk you are leaving early so that the door is open."),
        p("Message the driver when you wake. A five-thirty start that becomes six-thirty moves you into Delhi's school traffic and Agra's late-morning queues, and that hour is rarely recovered."),
      ],
    },
  ],
  faqs: [
    { question: "Is it better to stay overnight in Agra?", answer: "If you want sunrise without a 3 am start and time for more than two sights, yes." },
    { question: "Who built the Taj Mahal?", answer: "The Mughal emperor Shah Jahan, as a mausoleum for his wife Mumtaz Mahal, from the 1630s onwards." },
    { question: "Can we stop at Akbar's tomb in Sikandra?", answer: "Yes, ask when booking. It lies on the Delhi side of Agra and is usually quieter." },
    { question: "Do we need cash in Agra?", answer: "A little in small notes is useful for rickshaws, attendants and tips." },
    { question: "What if fog delays the drive?", answer: "Allow extra time in winter, start a little later if visibility is poor and drop the least important sight if needed." },
    { question: "How long does the whole day trip take?", answer: "Commonly 13 to 15 hours from pickup to drop, depending on traffic and how long you linger." },
  ],
}

export const moreHills: More = {
  sections: [
    {
      heading: "Kasauli and the short Himachal break",
      blocks: [
        p("Not everyone has a week. **Kasauli**, a small cantonment town above the plains, offers pine walks, colonial-era churches and quiet evenings within a day's drive of Delhi. It suits couples and families who want cool air without long hairpin stretches."),
        p("Nearby towns such as Barog and Chail are similar in spirit. Rooms are limited at weekends, so midweek is pleasanter and often cheaper. A three day trip leaves two evenings in the hills, which is enough to breathe."),
      ],
    },
    {
      heading: "Breaking the journey on the way up",
      blocks: [
        p("A sensible overnight halt changes a long hill transfer from an ordeal into part of the holiday."),
        table(
          ["Going to", "Common halt", "Why it helps"],
          [
            ["Manali", "Chandigarh or Mandi", "Leaves the mountain section for the morning"],
            ["Dharamshala", "Chandigarh or Anandpur Sahib area", "Splits a very long day"],
            ["Shimla", "Chandigarh or Kalka", "Allows the morning train"],
            ["Nainital", "Corbett area", "Adds a forest stay"],
          ],
          "Extra nights may change the fare; ask for the revised quote."
        ),
        p("Chandigarh is a pleasant place to pause, with wide planned streets, the Rock Garden and Sukhna Lake. See [Delhi to Chandigarh](/delhi-to-chandigarh-cab)."),
      ],
    },
    {
      heading: "Weekend crowds and holiday jams",
      blocks: [
        p("When the plains are hot, or when a long weekend arrives, half of north India seems to head uphill. Roads into Shimla, Manali, Mussoorie and Nainital can queue for hours. Leave Delhi on a weekday and return on one, if you possibly can."),
        p("Indian public holidays will not be on a British calendar. Tell us your dates and we will mention any clash we know of. Snow weekends have the same effect in winter."),
      ],
    },
    {
      heading: "Courtesies in hill communities",
      blocks: [
        p("Carry your litter down; the hills struggle with waste. Ask before photographing people or prayer spaces. Walk clockwise round Buddhist shrines and prayer wheels, remove shoes at temples and keep voices down at night in village homestays."),
        p("Alcohol rules differ from town to town, and holy towns may forbid it. Smoking in public places is restricted. Water is precious in summer, so shorter showers are a kindness to your hosts."),
      ],
    },
    {
      heading: "Monkeys, dogs and other locals",
      blocks: [
        p("Monkeys in Shimla and several temple towns are bold. Keep food out of sight, hold glasses and phones firmly and do not smile with teeth bared at them or try to feed them. Keep the car windows up when parked among them."),
        p("Do not pet stray dogs. Any bite or scratch from an animal in India should be washed thoroughly and seen by a doctor promptly because of rabies risk, even if it seems trivial."),
      ],
    },
    {
      heading: "Phones, power and working from the hills",
      blocks: [
        p("Signal is good in most towns and patchy on the road and in side valleys. Download maps in advance. Power cuts happen after storms, so carry a charged power bank. If you must join a video call from Britain, remember the time difference and ask your hotel about backup power and reliable Wi-Fi before booking."),
      ],
    },
    {
      heading: "Planning for older parents and toddlers",
      blocks: [
        p("The hills are lovely for grandparents who suffer in the heat, provided the trip is built around them. Favour lower, closer places, level hotels and one move rather than three. Keep a blanket and snacks in the cabin, and stop every ninety minutes."),
        p("With toddlers, plan drives around naps, pack spare clothes within reach for car sickness and take your own car seat if you use one. Check with us that the belts in the vehicle will hold it."),
      ],
    },
    {
      heading: "What happens to the car at your destination",
      blocks: [
        p("On a multi-day booking the car stays with you. Ask what local driving is included, since a trip to a viewpoint or a neighbouring village adds kilometres. In places where outside taxis are restricted from certain routes, a local union vehicle is hired on the spot and paid separately."),
        p("Agree each morning's plan the evening before. The driver needs to park overnight and rest, and some hill hotels offer no driver accommodation, which the allowance helps to cover."),
      ],
    },
    {
      heading: "Coming down again",
      blocks: [
        p("The descent deserves as much margin as the climb. Traffic builds on Sunday afternoons, and a slip on one bend can stop everything. If you fly home to Britain the next day, spend the last night in Delhi, not in the mountains."),
      ],
    },
  ],
  faqs: [
    { question: "What is a good short hill trip from Delhi?", answer: "Kasauli in Himachal or Rishikesh in Uttarakhand work well over three days." },
    { question: "Where should we break the journey to Manali?", answer: "Chandigarh or Mandi are common overnight halts." },
    { question: "Are local taxis needed in the hills?", answer: "On some restricted routes only locally registered vehicles are allowed. These are paid separately." },
    { question: "Are monkeys a problem?", answer: "In some towns, yes. Keep food hidden and do not feed them; see a doctor for any bite or scratch." },
    { question: "Is there mobile signal in the hills?", answer: "Usually in towns, patchy between them. Download maps before leaving." },
    { question: "Should we avoid weekends?", answer: "If you can. Weekend and holiday traffic into popular hill stations can add hours." },
  ],
}

export const moreVisa: More = {
  sections: [
    {
      heading: "Worked examples for British families",
      blocks: [
        h3("A two-week Christmas visit"),
        p("A family of four flying in December for two weeks would usually apply for four separate 30-day tourist e-Visas. At US$25 each that is US$100 in government fees, plus the 3% bank charge, so about US$103. Applications go in during early December at the latest, ideally in November."),
        h3("Two trips in one year"),
        p("Someone attending a wedding in February and returning for Diwali could buy the one-year visa at US$40, rather than two 30-day visas at US$25 each."),
        h3("An April half-term visit"),
        p("The fee list shows a lower US$10 rate for the 30-day visa from April to June. Check how the portal applies it to your dates before assuming it."),
        p("These examples use the official list dated 8 September 2026. Your bank's exchange rate decides the cost in pounds."),
      ],
    },
    {
      heading: "Filling in the form without tripping up",
      blocks: [
        p("The form asks more than British travellers expect: parents' names and places of birth, a spouse's details, previous Indian visas, countries visited in recent years and a reference in India and in the UK. Answer each one; blanks and guesses cause queries."),
        p("Use the hotel booked for your first night, or your relative's full address, as the reference in India, with a working phone number. If you were born in India, or your parents or grandparents were born in India or Pakistan, answer those questions with care and have documents ready."),
        p("Save the temporary application ID shown at the start. It lets you return to a part-finished form."),
      ],
    },
    {
      heading: "The photograph, which causes more trouble than anything",
      blocks: [
        p("Stand against a plain light wall in even daylight. Face the camera squarely with a neutral expression, eyes open and the whole head visible. Avoid shadows behind you, glare on glasses and filters of any kind. The site states the file type and size it accepts, so check before uploading."),
        p("For a baby, lay them on a plain white sheet and photograph from directly above, with no hands in the frame."),
      ],
    },
    {
      heading: "Applying for relatives who are not good with forms",
      blocks: [
        p("Many families have one person who handles everybody's paperwork. You may help, but the answers are the applicant's own and must be true. Keep a separate folder for each person, with passport scan, photograph, application ID, receipt and approval."),
        p("Use an email address you check daily. Approval and queries arrive there, and they are easily lost in a junk folder. Put each person's passport number and visa expiry date into your calendar."),
      ],
    },
    {
      heading: "Checking the approval when it arrives",
      blocks: [
        p("Read the whole document. Compare name, passport number, date of birth, nationality and visa type with your passport. Note the number of entries and the validity dates. A mistake found at home can be raised with the authorities; a mistake found at the check-in desk may end the trip."),
        p("Airlines check these details before letting you board. Print two copies and pack them in different bags."),
      ],
    },
    {
      heading: "Connecting through the Gulf or another country",
      blocks: [
        p("Most one-stop passengers from Britain remain airside in Dubai, Doha or Abu Dhabi and need nothing extra, but transit rules belong to that country and your airline. Separate tickets that require collecting bags can change the picture entirely."),
        p("If your route includes another Indian airport first, you may clear immigration there. Make sure that airport accepts e-Visas."),
      ],
    },
    {
      heading: "A renewed passport and an old visa",
      blocks: [
        p("Visas are tied to passport details. If you hold a multiple-entry e-Visa and then renew your passport, do not assume you can simply carry both. Check the official FAQ for the current position well before travelling, and leave time to apply afresh."),
        p("The same care applies to a change of name after marriage or divorce. The name on the ticket, passport and visa should agree."),
      ],
    },
    {
      heading: "Keeping good records",
      blocks: [
        p("Save the payment receipt and application ID until you are home. If you are charged twice or not at all, they are what you will need. After the trip, note your entry and exit dates; long-validity visa holders need them to keep within the yearly limit."),
        p("When you next plan a visit, check the rules again from the beginning. Fees, forms and arrival requirements have all changed in recent years, and last year's experience is a poor guide."),
      ],
    },
  ],
  faqs: [
    { question: "How much are e-Visas for a family of four?", answer: "Four 30-day tourist e-Visas at US$25 come to US$100, plus the 3% bank charge. The April–June rate is lower." },
    { question: "Can I apply for someone else?", answer: "You can help them, but each person needs a separate application with their own truthful answers." },
    { question: "What address do I give in India?", answer: "Your first hotel or your host's full address, with a working phone number." },
    { question: "How do I photograph a baby for the e-Visa?", answer: "Lay the baby on a plain white sheet and photograph from above, with no hands visible." },
    { question: "Do I need a visa just to change planes in the Gulf?", answer: "Usually not if you stay airside, but check with your airline and the transit country." },
    { question: "What should I check on the approval?", answer: "Name, passport number, date of birth, nationality, visa type, entries and validity dates." },
  ],
}

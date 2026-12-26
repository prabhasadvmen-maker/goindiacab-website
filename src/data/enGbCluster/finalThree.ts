import { p, h3, ol, table, type ClusterPage } from "@/src/data/enUsCluster/types"

type More = Pick<ClusterPage, "sections" | "faqs">

export const finalAgra: More = {
  sections: [
    {
      heading: "Agra with limited mobility",
      blocks: [
        p("A day in Agra can be managed with a wheelchair or a walking stick if it is planned honestly. The distance from the car to the monument is the first hurdle: ask which gate has the easier approach on the day and whether an electric vehicle is running. Inside, the garden paths are largely level but long, and the marble platform needs steps or a ramp."),
        p("Agra Fort has slopes that are tiring to push a chair up, so take a companion with the strength for it, or see the lower courts only. Itimad-ud-Daulah is compact and a gentle alternative. Tell us about the chair when booking so that the boot can take it, and allow extra time everywhere."),
      ],
    },
    {
      heading: "Solo travellers on the Agra road",
      blocks: [
        p("Plenty of people visit the Taj alone and have a wonderful day. Share the car registration with someone at home, keep your phone charged and agree the plan with the driver before leaving Delhi. You decide the stops; you need not explain a refusal to visit a shop."),
        p("At the monument, another visitor or an official photographer can take your picture. Agree any fee before the shutter clicks, and never leave your phone with a stranger who walks off to find a better angle. Aim to be back on the expressway with daylight to spare."),
      ],
    },
    {
      heading: "A winter and a summer version of the same day",
      blocks: [
        table(
          ["", "January", "May"],
          [
            ["Pickup", "Around 7 am, after the worst fog", "Around 5 am, before the heat"],
            ["Taj Mahal", "Late morning, as mist lifts", "Early, then leave promptly"],
            ["Lunch", "Outdoor rooftop can be pleasant", "Air-conditioned dining room"],
            ["Afternoon", "Fort in good light", "Short indoor stop or head home"],
            ["Carry", "Warm layer", "Water, hat, rehydration salts"],
          ],
          "Adjust to the forecast for your date."
        ),
        p("British visitors tend to dress for a warm country and shiver on a January terrace, or plan a full May afternoon outdoors and wilt by two. The same route needs a different clock in each season, and it costs nothing to get right."),
      ],
    },
    {
      heading: "What the driver does, and what he does not",
      blocks: [
        p("He drives safely, knows the parking places, waits while you visit, loads your things and gets you home. He can usually suggest where to eat and how long the next leg will take. He does not walk you round the monuments, sell tickets or change money."),
        p("Treat him as the professional he is. Ask him to slow down or stop whenever you wish, let him have a proper lunch and do not ask him to break traffic rules to make up time. If you would like to thank him, a tip at the end of the day is welcome and entirely your choice."),
      ],
    },
    {
      heading: "Photographs worth planning",
      blocks: [
        ol(
          "The dome framed in the dark arch of the great gate.",
          "The long water channel with its reflection, best when the fountains are still.",
          "A side view from the mosque terrace, with red stone against white marble.",
          "Inlay flowers close up, in raking light.",
          "The distant Taj from a window of Agra Fort.",
          "Sunset from Mehtab Bagh, if you are staying the night."
        ),
        p("Put the camera down for part of the visit. The building is larger and quieter in the mind than on a screen, and the memory of standing there is the thing you came 4,000 miles for."),
      ],
    },
    {
      heading: "After you book: the last checks",
      blocks: [
        p("A day or two before travel, reread your confirmation. Check the date, the pickup address, the vehicle and the fare. Look at the forecast and confirm the day is not a Friday. If your Delhi hotel has changed, tell us, because a new pickup point can change the start time."),
        p("On the evening before, you should have the driver's name, number and car registration. If you have not, message us and ask."),
      ],
    },
  ],
  faqs: [
    { question: "Is the Taj Mahal wheelchair accessible?", answer: "Much of the garden is level, but there are long approaches and steps or ramps to the platform. Take a companion and ask at the entrance." },
    { question: "Can I do the Agra day trip alone?", answer: "Yes. Share your car details with someone and agree the plan with your driver." },
  ],
}

export const finalHills: More = {
  sections: [
    {
      heading: "Choosing by the kind of holiday you want",
      blocks: [
        table(
          ["You want", "Consider", "Why"],
          [
            ["Yoga and a river", "Rishikesh", "Short drive, many courses"],
            ["Victorian architecture", "Shimla", "Old government buildings and a walkable centre"],
            ["Snow peaks and walks", "Manali", "High valley scenery, more days needed"],
            ["Tibetan culture", "McLeod Ganj", "Monasteries and mountain views"],
            ["A lake", "Nainital", "Boating and gentle strolls"],
            ["Quiet", "Kasauli or Landour", "Pine woods, little traffic"],
          ],
          "A starting point for deciding."
        ),
        p("Pick one or two places. The commonest regret we hear about hill trips is too many moves: an afternoon in each town and the rest of the time in the car. Three nights in one place gives you a lazy morning, a walk without a deadline and a second chance at the view."),
      ],
    },
    {
      heading: "A conversation to have before setting off",
      blocks: [
        p("Sit down with everyone who is travelling and ask three questions. Who gets car sick? Who cannot climb stairs? What would each person be sorry to miss? The answers shape the route more than any guidebook."),
        p("Then tell us. If one person wants temples and another wants cafés, Rishikesh and Mussoorie in one trip may please both. If a grandparent wants to see a childhood hill station once more, we plan the day around that visit and leave room for it to run long."),
      ],
    },
    {
      heading: "What a fair hill quote should say",
      blocks: [
        ol(
          "Number of days and nights, with start and end points.",
          "Rate per kilometre and the daily minimum.",
          "Driver allowance per night.",
          "Tolls, parking, state entry taxes and any hill permits.",
          "Whether local sightseeing is included.",
          "What happens if a road closes and the route changes."
        ),
        p("If a figure you are offered elsewhere is far lower, check which of these is missing. Mountain driving takes more fuel, more time and more care than the plains, and a price that ignores this tends to be revised on the road."),
      ],
    },
    {
      heading: "Rain plans and snow plans",
      blocks: [
        p("Have an alternative ready. In heavy rain, spend the day in a museum, a monastery or a café with a window, and move when the road authority says it is safe. In snow, higher viewpoints may be closed to ordinary cars; a short walk near the hotel can be just as lovely."),
        p("Book rooms that allow date changes, keep some cash in case card machines or the network fail and fill the phone battery whenever there is power. None of this is dramatic. It is simply how people who live in the mountains think."),
      ],
    },
    {
      heading: "Flying one way instead",
      blocks: [
        p("Dehradun, Chandigarh and some smaller hill airfields have flights from Delhi. One way by air and one by road can save a day. Small mountain airports are prone to weather cancellations, so do not rely on one the day before flying home to Britain."),
        p("If you use Dehradun or Chandigarh airport, we can quote a pickup there as well as from Delhi. Give the flight number and your onward address."),
      ],
    },
    {
      heading: "What you will remember",
      blocks: [
        p("Visitors rarely talk afterwards about the kilometres. They talk about tea at a roadside stall with cloud in the valley below, the sound of temple bells across the river at dusk, or a child seeing a line of snow peaks for the first time. A car with a patient driver is simply the means of reaching those moments without having to think about the road."),
        p("Plan the trip generously, leave a little unplanned and the hills will look after the rest."),
      ],
    },
    {
      heading: "A final pre-departure checklist",
      blocks: [
        table(
          ["Check", "Done when"],
          [
            ["Road and weather status", "The evening before each long leg"],
            ["Medicines for the whole trip plus spare", "Before leaving Delhi"],
            ["Hotel address and phone saved offline", "Before leaving Delhi"],
            ["Warm layer and waterproof reachable", "Each morning"],
            ["Cash in small notes", "Before entering the hills"],
          ],
          "Five small habits that prevent most problems."
        ),
      ],
    },
    {
      heading: "A first hill trip for visitors from Britain",
      blocks: [
        p("If you have never travelled in the Himalayan foothills, set aside the idea that they resemble the Lake District or the Highlands. The scale is different, the villages climb steep slopes in layers of bright houses and a valley that looks a short walk across can be an hour by road. Cows, goats, buses and lorries share bends that would carry a warning sign at home."),
        p("The pleasure is real and easy to reach. Stop where the driver says it is safe, buy tea from a stall and look down at terraced fields. Walk in the early morning when the air is clearest. In the evening, eat something simple and hot and notice how quiet it becomes once the day visitors leave."),
        p("Keep the first trip modest. Three or four days to one base will show you whether you love mountain roads or merely tolerate them, and there will be a better informed second visit if you do. Tell us honestly how you feel about heights and bends when you book; it changes what we suggest, and there is no prize for going furthest."),
        p("Finally, travel with a little humility about the timetable. Mountain weather changes quickly, a repair crew can close a lane for an hour and a festival procession may take over a town centre. These are part of the place. A book, a flask and a relaxed attitude are worth as much as any itinerary."),
      ],
    },
  ],
  faqs: [
    { question: "Are the Indian hills suitable for a first-time visitor?", answer: "Yes, if the plan is modest: one or two bases, daylight driving and flexible timing." },
    { question: "Which hill station suits elderly visitors?", answer: "Lower, closer places such as Rishikesh or Kasauli, with a level hotel and short drives." },
    { question: "Can you collect us from Chandigarh or Dehradun airport?", answer: "Yes, quoted on request. Send the flight number and destination." },
  ],
}

export const finalVisa: More = {
  sections: [
    {
      heading: "Visa types that holidaymakers sometimes need instead",
      blocks: [
        p("A tourist visa covers holidays and seeing family and friends. If your trip involves something else, look at the other categories on the official portal before applying."),
        table(
          ["Purpose", "Category to look at"],
          [
            ["Trade meetings", "e-Business"],
            ["Treatment at a hospital", "e-Medical, with e-Medical Attendant for a companion"],
            ["Study", "e-Student or the relevant mission visa"],
            ["Passing through", "e-Transit"],
          ],
          "Conditions differ for each; read them on the official site."
        ),
        p("The UK fees for business and medical categories are considerably higher than for tourism, so do not budget from the tourist figures."),
      ],
    },
    {
      heading: "Weddings, ceremonies and family duties",
      blocks: [
        p("Attending a wedding or visiting relatives is what most British Indian families come for, and it normally sits within a tourist or family purpose. Plan for the whole party: one person's delayed approval can hold back a group booking."),
        p("For urgent travel after a bereavement, the four-day rule still matters. There is no official express e-Visa fee, so be wary of any site selling one. Contact the High Commission or visa service in the UK and explain the circumstances; they can tell you what is possible."),
      ],
    },
    {
      heading: "Money matters around the application",
      blocks: [
        p("The fee is charged in US dollars. A UK card may add a foreign transaction charge on top of the 3% bank charge. Pay once, then wait: pressing the button again after a slow page can result in two payments."),
        p("If payment fails but money leaves your account, check the status with your application ID before retrying, and speak to your bank with the reference number."),
      ],
    },
    {
      heading: "What to carry on the day you fly",
      blocks: [
        ol(
          "Passport, and OCI card if you have one.",
          "Two printed copies of the e-Visa approval.",
          "Confirmation of the e-arrival card.",
          "Return or onward ticket.",
          "First night's address and phone number.",
          "Insurance details and emergency contacts."
        ),
        p("Keep all of it in the cabin bag. A suitcase that goes astray should never be holding your permission to enter the country."),
      ],
    },
    {
      heading: "Where people go for help",
      blocks: [
        p("For questions about your own application, use the contact details on the official e-Visa site, or the High Commission of India in London and the Indian consulates in the UK. For British government help while in India, the British High Commission in New Delhi and its consular services are the place."),
        p("Social media groups are full of confident answers that were right once, for someone else. Read them for tips on photographs if you like, and go to the official page for rules."),
      ],
    },
    {
      heading: "A note on how this page is kept honest",
      blocks: [
        p("The fees here come from the Indian government's e-Tourist fee list dated 8 September 2026, and the entry rules from the UK government's India advice and the official e-Visa site, read on 26 December 2026. We have left out anything we could not confirm, including exact processing times."),
        p("If you notice that an official page now says something different, follow it and, if you have a moment, tell us so that we can update this one."),
      ],
    },
    {
      heading: "Frequently muddled terms",
      blocks: [
        table(
          ["Term", "What it means"],
          [
            ["ETA", "Electronic Travel Authorisation: the e-Visa approval you print"],
            ["Validity", "The period in which the visa can be used"],
            ["Stay", "How long you may remain in India"],
            ["Multiple entry", "You may leave and return within the validity"],
            ["e-Arrival card", "An arrival form, separate from the visa"],
            ["OCI", "A long-term status for eligible people of Indian origin"],
          ],
          "Plain-English summaries."
        ),
        p("Mixing up validity and stay is the classic error. A visa valid for five years does not mean you may remain for five years."),
      ],
    },
    {
      heading: "A calm approach for first-time applicants",
      blocks: [
        p("The whole process is manageable if it is done in one unhurried sitting with the documents in front of you. Choose an evening when you are not rushing. Put the passport on the table, have the photograph and passport scan saved where you can find them and write down the address you will give in India. Read each question twice; some are worded more formally than British forms."),
        p("Where a question does not apply, follow the form's own instruction instead of leaving a guess. If you are unsure about something that affects eligibility, such as a previous refusal, an earlier overstay or a parent's nationality, stop and ask the official service before submitting. A truthful answer that needs explaining is far better than a convenient one that later proves wrong."),
        p("Once the payment is made, record the application ID, the date and the amount. Then leave it alone for a few days, checking your email and the status page now and again. When the approval arrives, print it, check every line and put it with your passport. Set a reminder three days before departure to complete the arrival card, and the paperwork is done."),
        p("Travelling as a group, finish one person's application completely before starting the next. Mixing up two passports on one screen is an easy error to make and a tiresome one to repair. A simple list with each name, application ID and approval date shows at a glance who is still waiting."),
      ],
    },
  ],
  faqs: [
    { question: "Where can I check the latest India entry rules from the UK?", answer: "Read the India entry requirements page on gov.uk and the official Indian e-Visa site in the week you apply, and look again shortly before you fly." },
    { question: "Can I fill in all my family's applications at once?", answer: "It is safer to complete one person's form fully before starting the next, so that passport details are not mixed up." },
    { question: "Is there an express India e-Visa?", answer: "There is no official express fee. Be wary of sites selling one." },
    { question: "What does ETA mean on the India visa?", answer: "Electronic Travel Authorisation, the approval you print and carry with your passport." },
  ],
}

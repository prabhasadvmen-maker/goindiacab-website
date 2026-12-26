import type { InternationalPage } from "@/src/data/internationalPages"
import { p, h3, ul, ol, table, localRates, outstationRates, EN_RATES, WA } from "./helpers"

export const enLU: InternationalPage = {
  locale: "en-LU",
  code: "lu",
  country: "Luxembourg",
  short: "Luxembourg",
  flag: "🇱🇺",
  lang: "en",
  inlineLinks: true,
  related: ["fr-FR", "de-DE", "nl-BE", "fr-MC", "de-LI"],
  h1: "Board at Findel, Step Into Your Own Car in Delhi",
  h1Tagline: "chauffeured India travel for Luxembourg residents",
  metaTitle: "Car with Driver in India from Luxembourg | 2027 Rates",
  metaDescription:
    "Travel India from Luxembourg with a private car and driver: Delhi arrival, work visits, Taj Mahal, Rajasthan and family trips. Published rupee rates.",
  metaDescriptionShort: "Private car and driver in India for Luxembourg residents",
  primaryKeyword: "car with driver India from Luxembourg",
  secondaryKeywords: ["private driver India Luxembourg", "India business travel car", "Delhi airport transfer", "Golden Triangle with driver", "Luxembourg to India family visit"],
  intro:
    "Whether you work in Kirchberg, study in Esch or are going home to family, we can have a driver waiting in Delhi. Search fares above or [message us on WhatsApp](" + WA + ").",
  sections: [
    {
      kind: "intro",
      heading: "One small country, many different India trips",
      blocks: [
        p("Few places send such a mixed set of travellers: fund and banking staff with meetings in Gurugram, engineers visiting suppliers, families with relatives across North India, students on a break and couples who have saved leave for Rajasthan. What they share is limited time and a wish to know the cost in advance."),
        p("**Go India Cab** is a Delhi taxi company. We supply a **car with a professional driver** by the hour, by the day or for a whole circuit. You choose where to go; the fare and its parts are written down before you travel. We do not sell flights or hotel packages, which keeps the arrangement simple: you pay for road transport and see exactly what it includes."),
      ],
    },
    {
      kind: "why",
      heading: "Reasons residents of the Grand Duchy book a driver",
      blocks: [
        ul(
          "**No international licence worries** and no learning left-hand traffic after a night flight.",
          "**A private vehicle** that waits while you visit, meet or eat.",
          "**An itemised quote** covering distance, driver allowance, tolls, parking and state taxes.",
          "**Flight-number tracking** for arrivals at odd hours.",
          "**Changes on the go** agreed with a written price when they affect the fare.",
          "**One contact** on phone and WhatsApp throughout."
        ),
      ],
    },
    {
      kind: "airport",
      heading: "Getting from Luxembourg to Delhi",
      blocks: [
        p("Journeys from **Findel** to Delhi involve at least one change, commonly through a European or Gulf hub. Some travellers take the train to Paris, Frankfurt or Brussels and fly from there when the timing or price suits better. Compare total door to door time, not only the air fare."),
        p("Your flight will reach **Indira Gandhi International Airport**, usually Terminal 3. Send us the flight number; the driver follows the schedule. After immigration and baggage claim, message the driver and meet at the arrivals pickup point. Central Delhi is typically 30 to 60 minutes away, and longer for Noida or Faridabad."),
        p("India is **4 hours 30 minutes ahead** of Luxembourg in winter and 3 hours 30 minutes in summer. A call home after your morning in India will find people just starting work."),
        h3("Entry requirements"),
        p("With many nationalities living in Luxembourg, one rule does not fit all. Your passport, not your residence permit, decides which visa you need. Check the official Indian e-Visa portal and your consulate. Indian passport holders and Overseas Citizen of India cardholders follow different procedures, so confirm the documents for every family member."),
      ],
    },
    {
      kind: "city",
      heading: "Work trips: Delhi, Gurugram and Noida",
      blocks: [
        h3("Planning a meeting day"),
        p("Addresses that look close can be an hour apart at peak times. Book the car for the day, share each address with a contact name and leave generous gaps. A local package of eight or ten hours covers most schedules; see [cab service in Delhi](/cab-service-in-delhi)."),
        h3("Arriving for a conference"),
        p("Exhibition halls have their own gates and parking rules. Tell us the venue and the entrance so the driver can agree a pickup spot. Keep laptops and documents with you instead of leaving them in the car."),
        h3("Invoices and expenses"),
        p("If your employer needs company details on the invoice, send them before the booking. Ask for tolls and parking to be shown separately so that your expense claim matches the receipts."),
        h3("A free weekend"),
        p("With one spare day, the Taj Mahal is the usual choice: about 230 km each way on the Yamuna Expressway. With two, sleep in Agra and see it at sunrise. It is closed on Fridays."),
      ],
    },
    {
      kind: "outstation",
      heading: "Leisure itineraries by length of leave",
      blocks: [
        table(
          ["Leave available", "Suggested route", "Pace"],
          [
            ["5 days", "Delhi and Agra", "Relaxed"],
            ["8 days", "Delhi, Agra, Jaipur", "Comfortable"],
            ["12 days", "Add Jodhpur and Udaipur", "Full but manageable"],
            ["15 days", "Add Pushkar and a desert or wildlife stop", "Unhurried"],
            ["20 days", "Rajasthan plus Varanasi by air", "Deep"],
          ],
          "Counted as days on the ground, excluding flights."
        ),
        h3("The first three cities"),
        p("Delhi gives you Mughal and modern India in one place. Agra adds the Taj Mahal and its red fort. Jaipur brings Amber Fort, the City Palace and busy bazaars. The leg from Agra to Jaipur passes Fatehpur Sikri, worth two hours."),
        h3("Going further west"),
        p("[Jodhpur](/delhi-to-jodhpur-cab-service) sits under the walls of Mehrangarh. [Udaipur](/delhi-to-udaipur-cab-service) is calmer, built around lakes. [Jaisalmer](/delhi-to-jaisalmer-cab-service) has its sandstone fort and desert evenings but adds long hours on the road, so give it real time."),
      ],
    },
    {
      kind: "other",
      heading: "Family visits across North India",
      blocks: [
        p("Visiting relatives usually means luggage, gifts and several addresses. Tell us the honest number of suitcases; six passengers do not fit comfortably in an Innova with six large cases. A Tempo Traveller or a second car solves it."),
        p("We drive to [Chandigarh](/delhi-to-chandigarh-cab), [Amritsar](/delhi-to-amritsar-cab-service), [Jalandhar](/delhi-to-jalandhar-cab-service), [Dehradun](/delhi-to-dehradun-cab-service) and many towns between. If parents or an aunt are booking locally on your behalf, give us one person to take decisions so instructions do not cross."),
        h3("Temples and pilgrimages"),
        p("Haridwar, Vrindavan and Ayodhya are frequent requests. Festival days bring road diversions and long walks from parking areas, so plan slack for older relatives."),
      ],
    },
    {
      kind: "other",
      heading: "Escaping the heat: hill stations",
      blocks: [
        p("School summer holidays fall in India's hottest and rainiest months. If that is when you must travel, plan hills. [Nainital](/delhi-to-nainital-cab-service), [Mussoorie](/delhi-to-mussoorie-cab-service) and [Shimla](/delhi-to-shimla-cab) offer cooler air, though June weekends are crowded and monsoon rain from July can close roads."),
        p("Mountain kilometres are slow. Break long climbs, sit children who feel sick towards the front and avoid arriving after dark."),
      ],
    },
    {
      kind: "other",
      heading: "Vehicle list",
      blocks: [
        h3("Sedan"),
        p("Two or three people with modest bags; the economical choice for city and expressway."),
        h3("Ertiga"),
        p("A compact multi-seater that suits a family of four."),
        h3("Innova and Innova Crysta"),
        p("The popular choice for long days, with more space and a steadier ride. See the [Innova Crysta taxi](/delhi-to-agra-innova-crysta-taxi)."),
        h3("Innova Hycross"),
        p("A newer model for those who want a quieter cabin, subject to availability."),
        h3("Tempo Traveller"),
        p("From 9 to 26 seats for reunions, weddings and company groups; see [tempo traveller on rent](/tempo-traveller-on-rent-in-delhi)."),
      ],
    },
    {
      kind: "other",
      heading: "Local rate list for Delhi NCR",
      blocks: [p("Rates are in rupees; your card issuer converts to euros."), localRates(EN_RATES)],
    },
    {
      kind: "other",
      heading: "Outstation rate list",
      blocks: [
        outstationRates(EN_RATES),
        p("Outstation bookings normally carry a minimum distance per day, and a one way multi-day tour may include the car's return to Delhi. Ask to see both in writing. A 15% advance confirms the booking."),
      ],
    },
    {
      kind: "other",
      heading: "Choosing your dates",
      blocks: [
        ul(
          "**All Saints' break:** excellent weather, though Diwali can fill hotels.",
          "**Christmas holidays:** pleasant days, morning fog on the plains and higher demand.",
          "**Carnival week:** one of the nicest times for Rajasthan.",
          "**Easter:** warming quickly; start sightseeing early.",
          "**Summer:** choose the hills or keep city days short."
        ),
      ],
    },
    {
      kind: "other",
      heading: "Working remotely between stops",
      blocks: [
        p("Some travellers keep an eye on work. A car is good for reading, less so for video calls, as signal drops between towns and horns are constant. Schedule calls for hotel evenings, which match the European working day well. Carry a power bank and an offline copy of documents."),
        p("Buy an Indian SIM or eSIM, and check what your Luxembourg operator charges outside the European Union before leaving roaming switched on."),
      ],
    },
    {
      kind: "other",
      heading: "Health, food and comfort",
      blocks: [
        p("See a travel clinic well before departure. Drink sealed bottled water, choose freshly cooked food and go gently with spice on the first days. Put medicines in hand luggage with prescriptions."),
        p("Dress in light layers, cover shoulders and knees at religious sites and wear shoes that slip off easily. Tell us about mobility limits so we can plan drop points close to entrances."),
      ],
    },
    {
      kind: "other",
      heading: "Money and tipping",
      blocks: [
        p("Cards work in hotels and larger shops; carry small rupee notes for shoe stands, porters and washrooms. Cash machines at the airport are convenient on arrival. Tipping the driver is optional and normally done at the end of the trip."),
        p("Decline any shop you do not wish to enter. If you buy carpets or gems, ask for a written invoice and be cautious about schemes that promise resale profit."),
      ],
    },
    {
      kind: "other",
      heading: "Road reality and safety",
      blocks: [
        p("The expressway to Agra is smooth; many state roads pass through villages and are slow. Night driving is best avoided, especially in winter fog. Wear your belt in every seat. If you feel the pace is too fast, say so; our office can also speak to the driver."),
        p("Keep passports on your person, photograph the number plate at pickup and match it with the details sent to you."),
      ],
    },
    {
      kind: "other",
      heading: "Comparing train, flight and car",
      blocks: [
        p("A car is not always the best tool, and saying so saves you money. Between Delhi and Varanasi or Delhi and Mumbai, fly. Fast trains link Delhi with Agra in about two hours and are pleasant for a solo traveller; the car wins when two or more share it, carry bags or want stops on the way. In Rajasthan, where towns are spread out and train times are awkward, a driver is usually the most comfortable option."),
        p("Mixed plans work well. You might take a car from Delhi through Agra to Jaipur and Udaipur, then fly back. Or fly to Jodhpur and begin the road section there. Tell us your fixed flights first and we will fit the driving around them."),
      ],
    },
    {
      kind: "other",
      heading: "A wedding in India",
      blocks: [
        p("Colleagues and friends invited from Europe often arrive on different days. Collect every flight number in one list and name a coordinator. We can then assign cars to airport runs, keep a larger vehicle for the group on ceremony days and arrange a day out for guests who have time to spare."),
        p("Wedding timings shift, so ask how waiting hours and extra kilometres are charged. Agree where vehicles park at the venue, and give the driver's number only to the people who need it."),
      ],
    },
    {
      kind: "other",
      heading: "Travelling alone",
      blocks: [
        p("Solo visitors often choose a private car for its predictability. Share the driver's name, number and registration with someone at home. Sit in the back, keep your hotel address handy and plan arrivals in daylight where you can. If anything makes you uneasy, call our office; you may stop at a public place and wait."),
        p("Company on the road need not mean constant conversation. A polite word that you prefer quiet is perfectly acceptable."),
      ],
    },
    {
      kind: "other",
      heading: "Questions to settle before paying",
      blocks: [
        ul(
          "Which exact vehicle class is reserved.",
          "What daily kilometre minimum applies.",
          "Whether night charges and state taxes are included.",
          "How a cancellation or date change is handled.",
          "Who to phone if the driver cannot be found."
        ),
        p("Put the answers in one message thread so everything is easy to find while travelling. Keep the written quote until you have checked the final bill."),
      ],
    },
    {
      kind: "other",
      heading: "How booking works",
      blocks: [
        ol(
          "Tell us dates, pickup, stops and passenger numbers.",
          "Add flight details and confirmed hotels.",
          "Choose a vehicle that fits people and bags.",
          "Check the written quote and cancellation terms.",
          "Pay the advance and receive driver details before arrival."
        ),
      ],
    },
    {
      kind: "other",
      heading: "Gurugram, Noida and Faridabad in practice",
      blocks: [
        p("**Gurugram** holds many corporate offices and business hotels south west of Delhi, close to the airport. **Noida** lies east across the Yamuna and suits technology and media visits. **Faridabad** to the south is industrial. Trying to cover all three in one day usually means more time in the car than in meetings."),
        p("Group appointments by area, and place the farthest one either first or last. Toll plazas and state entry charges apply when a car crosses from Delhi into neighbouring states, so expect to see them on the bill."),
      ],
    },
    {
      kind: "other",
      heading: "Visiting suppliers outside the capital",
      blocks: [
        p("Engineering and textile contacts may be in Panipat, Sonipat, Manesar, Bhiwadi or further out. Send the factory gate address and a phone number of someone who can guide the driver, since industrial estates are numbered by plot and sector."),
        p("Ask your host about identity checks for visitors and drivers. Some sites do not let outside vehicles enter, so agree where the car will wait. If safety shoes or other gear are needed, keep them in the boot from the start of the day."),
      ],
    },
    {
      kind: "other",
      heading: "Students and first time visitors",
      blocks: [
        p("Young travellers on a tight budget should compare options honestly. A shared car among three or four friends on a fixed route can be reasonable per head, while a single traveller will usually find trains and app taxis cheaper. We are glad to quote, and you can decide."),
        p("If you are on an exchange or internship, save your host institution's address and an emergency contact. Tell the driver when you need to be back, and do not let an exciting plan push you into night travel on rural roads."),
      ],
    },
    {
      kind: "other",
      heading: "Spring in the gardens, autumn in the forts",
      blocks: [
        p("February and March bring flowering gardens in Delhi and comfortable afternoons in Rajasthan. October and early November give green countryside after the rains and the lights of the festival season. Both periods are popular, so confirm cars and rooms early."),
        p("If your leave falls in May, shift the plan north to Uttarakhand or Himachal. Expect busy roads out of Delhi on Friday evenings and Sunday nights, and set departures for weekday mornings where you can."),
      ],
    },
    {
      kind: "other",
      heading: "Food requirements and allergies",
      blocks: [
        p("India is generous to vegetarians, and vegan diners can manage with a little explanation, since butter, ghee and yoghurt appear often. For nut or gluten allergies, carry a card with a short written note in English and Hindi and show it before ordering."),
        p("Your driver can help you find a suitable restaurant but cannot vouch for a kitchen. Keep some safe snacks from home for long stretches, check what may be imported, and choose larger hotels when the allergy is severe."),
      ],
    },
    {
      kind: "other",
      heading: "Keeping the carbon and the pace sensible",
      blocks: [
        p("Fewer, longer stays mean less driving and a calmer trip. Two nights per city cuts packing and lets you walk in the mornings. Where a train does a leg well, use it and book the car at each end."),
        p("Refill from large water containers at hotels where this is offered, decline unneeded plastic and buy crafts from makers or cooperatives when possible. These are small choices, but they suit travellers who care how a journey is made."),
      ],
    },
    {
      kind: "other",
      heading: "What to do in the first 24 hours",
      blocks: [
        ul("Sleep before sightseeing if you landed overnight.", "Withdraw a modest amount of rupees.", "Activate your SIM or eSIM and save the driver's number.", "Confirm the next day's start time.", "Keep your passport and a printed hotel address with you."),
        p("A short walk near the hotel and an early dinner reset the body clock better than a crowded monument. The car can come at mid-morning on day two, when traffic has eased a little."),
      ],
    },
    {
      kind: "other",
      heading: "After the trip",
      blocks: [
        p("Before leaving the car on the last day, look under the seats and in the door pockets. Check the final distance, tolls and parking against your quote and keep the receipt for any payment. If a company is reimbursing you, collect the invoice before you fly."),
        p("Tell us what worked and what did not. Plain feedback helps the next traveller. Colleagues who follow you to India often ask for the same plan, and we can adapt it to their dates, though the price will reflect the season."),
      ],
    },
    {
      kind: "other",
      heading: "Choosing hotels that suit a car",
      blocks: [
        p("Havelis inside old Rajasthani towns are attractive but may sit in lanes too narrow for a vehicle. Ask how guests and luggage reach the door. Hotels on main roads are easier and often have parking, and business travellers should check the distance to the meeting address rather than to the city centre."),
        p("Send us hotel names once booked. We can point out awkward access and adjust departure times to suit the location."),
      ],
    },
    {
      kind: "other",
      heading: "Currency and card habits",
      blocks: [
        p("Rupees are easiest to obtain from a cash machine after arrival. Tell your bank you will use the card in India and check foreign transaction fees. When a terminal offers to charge in euros, paying in rupees usually gives a better rate."),
        p("Carry two cards kept in different places. Retain receipts until you have checked your statement at home."),
      ],
    },
    {
      kind: "other",
      heading: "When schedules slip",
      blocks: [
        p("Meetings overrun and flights arrive late. Tell the driver as soon as you know, and our office if the change affects the next day. Extra hours and kilometres are charged as the quote describes, so there should be no surprise at the end."),
        p("If you must cancel a leg, ask what applies before assuming a refund. Clear written terms protect both sides, and it takes only a minute to request them."),
      ],
    },
    {
      kind: "other",
      heading: "Bringing visiting family or colleagues together",
      blocks: [
        p("Groups that fly in from different countries can meet at one Delhi hotel before setting out. Share a single list of arrivals, choose one person to approve changes and fix a departure time the next morning rather than on the night people land."),
        p("For a company offsite in Jaipur or Agra, say how much luggage and equipment will travel, whether evening transfers to a dinner venue are needed and who settles the bill. A day by day sheet with addresses saves many phone calls."),
        p("Where one vehicle is not enough, ask for two options side by side, such as a Tempo Traveller against two Innova Crystas, and weigh comfort against cost before deciding."),
      ],
    },
    {
      kind: "other",
      heading: "A second trip: beyond the familiar triangle",
      blocks: [
        p("Returning visitors often look to the painted mansions of Shekhawati, the desert edge around Bikaner or the lake towns of Uttarakhand. Stages are longer and hotel choice thinner, so book early and leave a free day after each pair of driving days."),
        p("Tell us what you have already seen and we will draw a route that does not repeat it. A written quote follows, showing distance and extras before you commit, so the second visit can be budgeted as clearly as the first."),
      ],
    },
    {
      kind: "book",
      heading: "Plan your India trip from Luxembourg",
      blocks: [p("Send your dates and we will reply with a written, itemised quote.")],
    },
  ],
  faqs: [
    { question: "Can I book only the airport transfer?", answer: "Yes. A single run from Delhi airport to your hotel is fine; send the flight number, address and bag count." },
    { question: "Will I know the driver before arriving?", answer: "You receive the driver's name, phone number and car registration before pickup." },
    { question: "Can different arrivals be handled in one booking?", answer: "Yes. Send all flight numbers together and we plan the airport runs and the onward departure." },
    { question: "Is the driver's accommodation extra?", answer: "The daily driver allowance covers the driver's stay and meals; you do not book a room." },
    { question: "Can I book an Indian driver while still in Luxembourg?", answer: "Yes. Send dates and stops by form or WhatsApp and you receive a written quote before paying anything." },
    { question: "How much is a private car in India?", answer: "Outstation rates start at ₹11 per km for a sedan and ₹16 for an Innova Crysta, plus driver allowance, tolls and taxes." },
    { question: "Are there direct flights from Luxembourg to Delhi?", answer: "Plan on at least one connection, and check current schedules when you book." },
    { question: "Can I hire a car just for business meetings?", answer: "Yes, hourly packages of eight or ten hours suit a day of appointments in Delhi NCR." },
    { question: "Does the driver speak French or German?", answer: "Normally not. Drivers use practical English; book a licensed language guide separately if needed." },
    { question: "Which car suits a family with many suitcases?", answer: "An Innova Crysta for up to four with luggage; a Tempo Traveller for larger parties." },
    { question: "Can we travel one way and fly back?", answer: "Yes. The quote will show any charge for the car returning empty." },
    { question: "Is night pickup available at Delhi airport?", answer: "Yes, at any hour when we have your flight number in advance." },
    { question: "When should a Christmas trip be booked?", answer: "Six to eight weeks ahead is sensible, as demand is high." },
  ],
}

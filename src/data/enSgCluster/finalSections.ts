import { p, h3, ol, table, type ClusterPage } from "@/src/data/enUsCluster/types"

type More = Pick<ClusterPage, "sections" | "faqs">

export const finalCharDham: More = {
  faqs: [
    { question: "What should we do if someone cannot continue the yatra?", answer: "Tell the driver at once. The person can rest at the last comfortable halt or return to a lower town with a family member. Splitting the group needs a second vehicle or local transport, so discuss this possibility and who decides before leaving Singapore." },
    { question: "Can we bring Ganga water back to Singapore?", answer: "Many families carry a small sealed container from Gangotri or Haridwar. Pack it in checked baggage, seal it well against leaks and check your airline's rules and Singapore's import rules before you fly." },
    { question: "Do the hotels on the route take cards?", answer: "Do not rely on it. Larger hotels in Haridwar and Rishikesh usually do, but small mountain lodges, ponies and roadside stalls often want rupees, and networks for digital payment can drop." },
    { question: "Is one visit to the doctor enough before travelling?", answer: "One consultation some months ahead is a good start. See the doctor again if anyone's health changes, and carry a short written summary of conditions and medicines." },
  ],
  sections: [
    {
      heading: "Panch Prayag and stops along the Alaknanda",
      blocks: [
        p("The drive to and from Badrinath passes a chain of river confluences that many pilgrims treat as holy places in their own right. They also make natural breaks on a long day, so ask your driver which ones fit your schedule."),
        table(
          ["Confluence", "Rivers meeting", "Worth knowing"],
          [
            ["Devprayag", "Bhagirathi and Alaknanda", "From here the river is called the Ganga"],
            ["Rudraprayag", "Alaknanda and Mandakini", "Junction of the Kedarnath and Badrinath roads"],
            ["Karnaprayag", "Alaknanda and Pindar", "A busy market town"],
            ["Nandprayag", "Alaknanda and Nandakini", "A quiet short halt"],
            ["Vishnuprayag", "Alaknanda and Dhauliganga", "Close to Joshimath on the Badrinath road"],
          ],
          "Stop only where parking is safe; the roads are narrow."
        ),
        p("Devprayag in particular rewards ten minutes: the two rivers often arrive in visibly different colours and run side by side before mixing."),
        p("Other worthwhile halts include the Dhari Devi temple between Srinagar and Rudraprayag, and the temples at Guptkashi itself. Treat them as extras. On a day when the road has already cost you two hours, reaching the night halt before dark matters more than one more stop."),
      ],
    },
  ],
}

export const finalAmritsar: More = {
  faqs: [
    { question: "Can we offer seva if we have only one hour?", answer: "Yes. Washing plates or helping in the langar for a short while is welcome. Ask the volunteers where help is needed and follow their lead." },
    { question: "Is there a place to leave luggage near the temple?", answer: "There are cloakroom facilities around the complex, but rules and space vary. If you are travelling with our car, it is usually simpler to leave bags with the driver." },
    { question: "Should children cover their heads too?", answer: "Yes. Everyone does, including young children. A small patka or scarf that ties securely stays on better than a loose cloth." },
    { question: "Can we visit on the way to the airport?", answer: "Only with a generous margin. Queues, narrow lanes and the walk back to the car take longer than expected, so visit the evening before if your flight is early or tight." },
  ],
  sections: [
    {
      heading: "A first evening, hour by hour",
      blocks: [
        p("If you leave Delhi at 6 AM and reach by mid-afternoon, this gentle first evening works well for most families."),
        table(
          ["Time", "Plan"],
          [
            ["3:00 PM", "Check in, wash and rest"],
            ["5:00 PM", "Walk or take a short ride to the temple complex"],
            ["5:30 PM", "Leave shoes, wash hands and feet, enter and begin the parikrama"],
            ["At dusk", "Sit by the water as the lights come on"],
            ["Afterwards", "Join the queue to the sanctum if energy allows"],
            ["Dinner", "Langar, or a simple meal nearby"],
            ["Night", "Watch the closing ceremony if timing suits, then sleep"],
          ],
          "Timings are illustrative; ceremony hours change with the season."
        ),
        p("Leave the sightseeing list for the next day. After eight hours in a car, one unhurried evening at the temple is enough, and it is usually the part that stays with people longest."),
        h3("Early morning on day two"),
        p("The hours before sunrise are cool and hushed, and the morning ceremony in which the Guru Granth Sahib is brought to the sanctum draws devotees from across the city. Go if your body allows it, then return to the hotel for breakfast and a short sleep before the afternoon."),
      ],
    },
    {
      heading: "Keeping in touch and staying comfortable",
      blocks: [
        p("Inside the complex, phones should be silent and calls taken outside. Agree a meeting point, such as the shoe counter you used, because there are several entrances and they can look alike to a tired visitor."),
        ol(
          "Note which gate you entered by.",
          "Write your hotel name and driver's number on a card for children and elders.",
          "Carry a little rupee cash in an inside pocket.",
          "Drink water regularly, especially in summer.",
          "Watch belongings in crowded lanes outside."
        ),
        p("The driver cannot bring the car into the restricted lanes, so fix a pickup point and time before you walk in. A simple arrangement such as the same drop point two and a half hours later works better than calling from inside a noisy crowd."),
      ],
    },
  ],
}

export const finalJaipur: More = {
  faqs: [
    { question: "Can we take the same car from the airport to Jaipur?", answer: "Yes. A morning arrival at Delhi's Terminal 3 can drive straight to Jaipur. Share your flight number so that the pickup follows the actual landing time." },
    { question: "How much walking is there at the forts?", answer: "A fair amount, with steps, ramps and uneven stone. Amber and Mehrangarh both offer ways to reduce the climb, so ask at the gate and tell your driver who finds walking difficult." },
    { question: "Are vegetarian meals easy to find?", answer: "Very easy. Most highway restaurants and city eateries have a large vegetarian menu, and many are purely vegetarian." },
    { question: "What if we want to stay an extra night?", answer: "Ask as early as possible. The car and driver may already have another booking, and an added day changes the fare, which should be confirmed in writing." },
    { question: "Is bargaining expected?", answer: "In street bazaars, yes, politely and with a smile. In fixed-price showrooms and government emporiums it usually is not." },
  ],
  sections: [
    {
      heading: "A long weekend, hour by hour",
      blocks: [
        p("For travellers with three nights, this shape leaves breathing space and still covers the main sights."),
        table(
          ["Day", "Morning", "Afternoon", "Evening"],
          [
            ["Friday", "Leave Delhi by 7 AM", "Arrive, lunch, rest", "Stroll near Hawa Mahal"],
            ["Saturday", "Amber Fort and stepwell", "Jaigarh or lunch and rest", "Sunset at Nahargarh"],
            ["Sunday", "City Palace and Jantar Mantar", "Bazaars", "Dinner with folk music"],
            ["Monday", "Albert Hall or a workshop", "Drive back to Delhi", "Airport or hotel drop"],
          ],
          "Do not book a flight home within a few hours of the planned arrival in Delhi."
        ),
        p("If your flight leaves from Delhi on Monday night, set off from Jaipur by late morning. The run into the capital and across to the airport can absorb far more time than the map suggests."),
        h3("If you prefer to fly out of Jaipur"),
        p("Jaipur has its own airport, with domestic services and some international ones. Booking the last leg by air turns the car hire into a one-way job; ask us to quote both ways and compare the difference with the cost of the ticket."),
      ],
    },
    {
      heading: "Courtesy and photography in Rajasthan",
      blocks: [
        ol(
          "Cover shoulders and knees at temples and the Ajmer dargah, and cover your head where asked.",
          "Remove shoes where others do.",
          "Ask before photographing people, especially women and elders.",
          "Some forts and museums charge a camera fee or forbid flash; read the signs.",
          "Drones are tightly regulated in India, so leave yours at home unless you have confirmed permission.",
          "Tip performers only if you choose to stop and watch."
        ),
        p("Jain temples such as Ranakpur have their own rules, which can include leaving leather items outside and limited visiting hours for non-worshippers. Arrive with time to read the notice at the gate."),
        p("Shopkeepers and hosts are generally warm and talkative. A polite no, said once with a smile and without stopping, ends most unwanted sales conversations."),
      ],
    },
    {
      heading: "What the driver needs from you",
      blocks: [
        p("A good tour is a small partnership. Give the driver the route in writing on the first morning, including hotel names and any fixed appointments such as a safari slot or a dinner booking. Tell him if anyone suffers from motion sickness or needs frequent breaks."),
        p("Be clear about music, air-conditioning and smoking. Agree how you will find each other at crowded monuments: a message when you are ten minutes from the exit is usually enough. If something is not right, such as speed or a noisy phone, say so at once rather than at the end of the week, and contact our helpline if it continues."),
      ],
    },
  ],
}

export const finalBusiness: More = {
  faqs: [
    { question: "Can the same car serve two colleagues on different schedules?", answer: "Only if the timings and addresses fit. If the two of you will be in different places at the same time, book two cars and avoid missed meetings." },
    { question: "Can I leave my suitcase in the car during meetings?", answer: "The car can hold luggage while the driver is with it. Keep passports, laptops and valuables with you, and ask the driver to stay near the car if bags are inside." },
    { question: "Do I need to tip the driver?", answer: "It is customary but not compulsory. Treat it as separate from the fare and from your company claim unless your policy says otherwise." },
    { question: "Can I pay after the trip?", answer: "A 15% advance confirms the booking, and the balance follows the terms in your confirmation. Ask about payment timing before you travel if your company needs an invoice first." },
    { question: "Is a weekend booking different?", answer: "Traffic is usually lighter and the same packages apply. Confirm availability early if you want a long sightseeing day." },
    { question: "What details should I send for a late-night departure?", answer: "Send the flight number, the pickup address, the number of bags and the time you wish to leave. Ask whether a night charge applies so the claim is complete." },
  ],
  sections: [
    {
      heading: "A meeting day, hour by hour",
      blocks: [
        p("This example shows how a 10-hour, 100-km package is used on a day with three appointments. Addresses are illustrative."),
        table(
          ["Time", "Movement", "What to do in the car"],
          [
            ["8:30 AM", "Hotel pickup", "Review the first agenda"],
            ["9:30 – 11:30 AM", "Meeting at Cyber City; car parks nearby", "Leave the sample case in the boot"],
            ["11:45 AM", "Drive to Golf Course Road", "Return calls to Singapore, where it is 2:15 PM"],
            ["12:30 – 2:00 PM", "Working lunch", "Driver takes a meal break"],
            ["2:15 PM", "Drive to the next office", "Write up notes"],
            ["3:00 – 5:00 PM", "Third meeting", "Car waits"],
            ["5:15 – 6:30 PM", "Return to hotel in peak traffic", "Clear email"],
          ],
          "Ten hours from 8:30 AM ends at 6:30 PM; a dinner afterwards would be extra time."
        ),
        p("The time difference helps here. Delhi's late morning is Singapore's early afternoon, so calls home fit naturally into the drives before the home office closes at around 3:30 PM Delhi time."),
      ],
    },
    {
      heading: "Manufacturing and site visits outside the city",
      blocks: [
        p("Engineers and buyers often need places beyond the usual office districts. These are longer drives and should be booked as outstation or full-day trips rather than a standard package if the distance is large."),
        table(
          ["Area", "Direction", "Plan for"],
          [
            ["Manesar", "Beyond Gurgaon", "An early start to beat highway traffic"],
            ["Faridabad and Ballabgarh", "South", "Congested approach roads"],
            ["Bhiwadi and Neemrana", "Towards Jaipur, in Rajasthan", "State entry tax and a full day"],
            ["Sonipat and Kundli", "North", "Truck traffic"],
            ["Greater Noida and Yamuna Expressway", "South-east", "Long distances between sites"],
          ],
          "Send the exact plant address so the quote reflects the real distance."
        ),
        p("Ask the site contact about gate passes for the vehicle and driver. Industrial gates often need the car number in advance, which we can send once the vehicle is assigned."),
      ],
    },
    {
      heading: "Health, food and staying sharp",
      blocks: [
        p("A three-day visit leaves no room for a lost day. Eat hot, freshly cooked food, drink sealed or filtered water and be careful with raw salads and ice away from good hotels. Carry your usual medicines in hand luggage."),
        p("Sleep is the other half. Delhi is two and a half hours behind Singapore, so you may wake early on the first morning. Use the time for exercise or preparation, and do not schedule a late dinner on the night you land."),
      ],
    },
    {
      heading: "A checklist for the week before",
      blocks: [
        ol(
          "Visa approval printed.",
          "e-Arrival card submitted within 72 hours of landing.",
          "Hotel and meeting pins saved.",
          "Car booking confirmed, with flight numbers.",
          "Roaming and a plug adapter arranged.",
          "Company card checked for use in India.",
          "Host informed of your arrival time."
        ),
        p("Send any changes to flights as soon as the airline tells you. An early message costs nothing; a driver waiting for the wrong flight costs everyone an evening."),
      ],
    },
  ],
}

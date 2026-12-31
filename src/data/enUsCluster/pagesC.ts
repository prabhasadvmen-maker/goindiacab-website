import { p, h3, ol, table, type ClusterPage } from "./types"
import { PHOTO, TPH } from "./photos"
import { WA, localRatesTable } from "./shared"

export const pagesC: ClusterPage[] = [
  // 5 ─────────────────────────────────────────────────────────────
  {
    slug: "indian-american-family-wedding-trips-with-driver",
    navTitle: "Family visits and weddings in India",
    navNote: "Cars for relatives, wedding events, hometown drives and trips with children",
    metaTitle: "Family and Wedding Trips in India with a Driver – US Guide",
    metaDescription: "Visiting family or a wedding in India from the USA? Plan airport pickups, cars for wedding events, hometown drives and trips with children and elders.",
    h1: "Family and Wedding Trips in India with a Driver",
    ctaHeading: "Arrange cars for your family visit or wedding",
    primaryKeyword: "wedding car rental India for US families",
    intro: "A trip home is rarely a simple holiday. Relatives land on different flights, the wedding has events at three venues, grandparents cannot sit in a car for six hours without a break and the children want to see the Taj Mahal. A private driver, or several, keeps all of that in order. This guide shows how Indian-American families usually plan the cars for a family trip.",
    quick: {
      q: "How do I arrange cars for a wedding or family visit in India?",
      a: "Tell us the dates, the number of guests and the list of events. We suggest how many cars you need, assign **separate pickups for different flights**, keep cars on standby between wedding events and quote long hometown drives per kilometer. For groups over six, a **Tempo Traveller** or a bus is usually cheaper and easier than many sedans.",
    },
    photos: [TPH.agraFortGroup, TPH.banglaSahib, TPH.langar],
    photoAt: [4, 6],
    sections: [
      {
        heading: "A family trip is different from a holiday",
        blocks: [
          p("Visitors planning a tourist trip choose a route and keep to it. Families visiting relatives work the other way around. The calendar is fixed by weddings, birthdays, religious events and the availability of the people you are visiting, and the route is a long list of short trips. One day it is the airport and a hotel, the next it is an uncle's house across the city, then an afternoon at a temple and an evening at a cousin's engagement."),
          p("Because of that, a car with a driver is more useful than a rental car or a series of ride-hailing bookings. A driver who knows the city and the family's pace saves time at every stop. He can wait while you visit, carry the gifts and suitcases, and take elderly parents door to door without a long walk from the parking area."),
          p("Many Indian-American families also add a few days of sightseeing at the end. The same company can cover that, so you do not need to switch drivers or reconfirm details. Read our [Golden Triangle guide](/en-us/golden-triangle-private-driver-for-us-travelers) and the [Taj Mahal day trip guide](/en-us/delhi-to-taj-mahal-day-trip-for-us-travelers) if you are planning one."),
        ],
      },
      {
        heading: "Airport pickups when relatives land on different flights",
        blocks: [
          p("Family trips rarely start with everyone on the same plane. One group flies from Chicago, a sister comes from New Jersey, a cousin arrives from Dubai and the grandparents land at an hour no one planned. Each flight needs its own pickup, and each pickup needs the right vehicle."),
          p("Send us the flight numbers, the arrival times and the names of the passengers. We track each flight and assign a driver per arrival. Your relatives get the driver's name and phone number, so nobody waits at the curb wondering who is coming. Our [Delhi airport taxi guide for US travelers](/en-us/delhi-airport-taxi-for-us-travelers) explains how a Terminal 3 pickup works."),
          p("If several flights arrive within an hour of one another, a Tempo Traveller can collect everyone together and take them to the same hotel or home. It is often simpler than three sedans, and it keeps the family together from the first moment."),
        ],
      },
      {
        heading: "Planning cars for a wedding",
        blocks: [
          p("Weddings are the busiest days for transport. A typical wedding has a welcome dinner, a mehndi, a sangeet, the ceremony and a reception, often at different venues and at different times of day. Guests need to be at the right place at the right time, and the roads around wedding halls are crowded on auspicious dates."),
          ol(
            "**Count the guests who need a ride,** not the whole guest list. Local relatives often have their own cars. Visitors from abroad usually do not.",
            "**Fix the events and the hours.** Send us a simple timetable with start times and venue names. We plan the pickups backward from those times.",
            "**Add a buffer.** Wedding venues are far from city centers, and a 30-minute drive can take an hour. Plan to leave early.",
            "**Keep one car on standby.** A spare car with a driver handles forgotten items, a late guest or an unexpected hospital visit.",
            "**Agree on the end time.** Decide when the cars finish each night, so drivers can rest before the next event."
          ),
          p("If you need more than three cars for the same events, ask about a Tempo Traveller or a bus. Our [Tempo Traveller for weddings in Delhi](/tempo-traveller-on-rent-for-weddings-in-delhi) page and the [bus rental in Delhi](/bus-rental-in-delhi) page explain the options for larger parties."),
        ],
      },
      {
        heading: "Which vehicle for which family group",
        blocks: [
          table(
            ["Group", "Suggested vehicle", "Why"],
            [
              ["2–3 adults, two large bags", "Sedan (Dzire or Etios)", "Good for city rides and short trips"],
              ["4–5 people with luggage", "Ertiga or Innova", "More space for suitcases and gifts"],
              ["Three generations, 6–7 people", "Innova Crysta", "Higher seats are easier for elders"],
              ["8–12 people, one event", "Tempo Traveller 12-seater", "One vehicle keeps the group together"],
              ["15–26 guests", "Tempo Traveller or a mini bus", "Cheaper than many separate cars"],
            ],
            "Indian sedans have smaller trunks than most American cars. Mention your bags when you ask for a quote."
          ),
          p("Indian-American families often carry more luggage than other visitors because of gifts, clothing for events and items for relatives. If your group has four or more large suitcases, go one vehicle size up. Our [vehicle guide](/en-us/sedan-innova-or-tempo-traveller-for-us-groups-in-india) explains the limits of each car."),
        ],
      },
      {
        heading: "Hometown drives to Punjab, Haryana and Uttar Pradesh",
        blocks: [
          p("A long drive to the village or town where the family is from is often the emotional center of the trip. Roads to Punjab, Haryana and Uttar Pradesh are generally good, but the last 20 km to a village can be slow and narrow."),
          table(
            ["From Delhi to", "Distance (approx.)", "Driving time"],
            [
              ["Mathura and Vrindavan", "150 km / 93 mi", "3 hrs"],
              ["Chandigarh", "250 km / 155 mi", "4.5–5 hrs"],
              ["Haridwar", "215 km / 134 mi", "4.5–5.5 hrs"],
              ["Ludhiana", "315 km / 196 mi", "5–6 hrs"],
              ["Jalandhar", "365 km / 227 mi", "6–7 hrs"],
              ["Amritsar", "450 km / 280 mi", "7–8 hrs"],
              ["Lucknow", "530 km / 330 mi", "8–9 hrs"],
            ],
            "Approximate road distances; the last stretch to a village can add an hour."
          ),
          p("Outstation fares are per kilometer, and the quote shows the return clearly. If the car waits for several days while you stay with family, tell us. We can arrange an overnight stay for the driver, shown as a daily allowance. See our [Delhi to Amritsar cab service](/delhi-to-amritsar-cab-service) page for the longest of these drives, and the [outstation taxi page](/taxi) for other routes."),
        ],
      },
      {
        heading: "Traveling with elders and young children",
        blocks: [
          p("Older relatives may find long drives hard on their knees and backs. An Innova Crysta has higher seats and wide doors, and a driver who stops every two hours makes a big difference. Tell us about medical needs when you book, such as a wheelchair that has to be folded into the trunk, so we can plan the right vehicle."),
          p("Children born in the US may find the traffic, the heat and the crowds overwhelming at first. Plan shorter days at the start. Keep water, snacks and wet wipes in the car, and avoid street food until their stomachs adjust. Child car seats are not standard in Indian taxis, so bring a portable booster and mention it when you book."),
          p("The Taj Mahal is a good first big sight for children because it is easy to understand and the gardens are open and pleasant. The photo on this page shows a family in front of the dome. Agra is a long day from Delhi, so many families sleep there; see our day trip guide for a timetable."),
        ],
      },
      {
        heading: "Showing your children where the family comes from",
        blocks: [
          p("For many parents, the trip is a chance to show their children the places that appear in family stories: the school, the old house, the temple or gurdwara, the village well. Those visits are usually not on any tourist itinerary, and drivers can help by waiting patiently while you walk through the lanes and talk to old neighbors."),
          p("If you are visiting a village you have not seen for years, share the exact name of the place and the nearest big town. Rural addresses are not always easy to find on a map, and an extra phone number of a local relative helps the driver when GPS signals fail."),
          p("Plan quiet time too. A trip packed with visits can wear everyone out. Leave one afternoon free for rest, and keep an hour or two at the end of each day for the car to return and drop you home without rushing."),
        ],
      },
      {
        heading: "Fares, advances and payment",
        blocks: [
          p("All fares are shown in Indian rupees. A small advance confirms a booking on our website, and the balance is paid as agreed in your confirmation. If you pay by card, your US bank converts the amount into dollars and may charge a foreign transaction fee. Our [cost and payment guide](/en-us/private-driver-in-india-cost-for-us-travelers) explains what is included and what is listed separately."),
          p("Here are the published local package rates for Delhi NCR. They apply to city trips, hotel to venue transfers and visits to relatives within the city:"),
          localRatesTable(),
          p("For wedding events, we usually quote a package per car per day with a fixed number of hours. Extra hours are charged at the rate shown in your quote. Ask us for a written plan so you can share it with the wedding organizer."),
        ],
      },
      {
        heading: "Seasons, festivals and dates to watch",
        blocks: [
          p("The Indian wedding season runs mostly from November to February, with a second burst in spring, and the same months are the best for visiting. Hotels, venues and drivers book up early on auspicious dates, so reserve cars as soon as the invitation arrives. Diwali, Holi and the weeks around Dussehra bring heavy traffic and crowded markets, and some roads close for processions."),
          p("Fog from December to January can delay flights and early drives. If a relative lands in the small hours, a driver who already tracks the flight makes the first night easier. Summer weddings are possible but hot, and the monsoon from July to September can flood low roads for a few hours, so allow extra time."),
        ],
      },
      {
        heading: "How to book cars for your family trip",
        blocks: [
          ol(
            "Send your dates, the number of travelers and the list of events or cities on WhatsApp.",
            "Share flight numbers and arrival times for each airport pickup.",
            "Review the quote, which lists vehicles, hours, kilometers, allowance, tolls and taxes.",
            "Pay the advance to confirm.",
            "Share the final timetable a few days before the trip, and send changes as they happen."
          ),
          p("Message us on [WhatsApp](" + WA + ") any time. A change in a wedding schedule is normal, and we will adjust cars and drivers accordingly."),
        ],
      },
    ],
    faqs: [
      { question: "How many cars do we need for a family wedding in India?", answer: "Count the guests who need a ride, not the whole guest list. As a rule, a sedan takes 3 people, an Innova up to 6, and a Tempo Traveller 9 to 26. For more than three cars, a Tempo Traveller or bus is simpler." },
      { question: "Can you collect relatives who arrive on different flights?", answer: "Yes. Send the flight numbers and arrival times. We assign one driver per arrival and give each group the driver's name and phone number." },
      { question: "Can a car stay on standby between wedding events?", answer: "Yes. We quote a package per car per day with a fixed number of hours, and extra hours are charged at the rate in your quote." },
      { question: "Can you drive us to our village in Punjab, Haryana or Uttar Pradesh?", answer: "Yes. Outstation trips are priced per kilometer with the return shown. Share the village name and the nearest large town so the driver can plan the route." },
      { question: "Is a Tempo Traveller better than several cars for a family group?", answer: "For eight or more people traveling together, usually yes. One vehicle keeps the group together and costs less than three or four sedans." },
      { question: "Do you have cars that are comfortable for elderly parents?", answer: "An Innova Crysta has higher seats and wide doors, which suits elders. Tell us about medical needs when booking, such as a folding wheelchair." },
      { question: "Can we bring child car seats?", answer: "Child car seats are not standard in Indian taxis. Bring a portable booster seat and mention it when you book." },
      { question: "Can we pay in US dollars?", answer: "Fares are in Indian rupees. If you pay by card, your bank converts the amount to dollars and may add a foreign transaction fee." },
    ],
    related: ["delhi-airport-taxi-for-us-travelers", "sedan-innova-or-tempo-traveller-for-us-groups-in-india", "private-driver-in-india-cost-for-us-travelers", "delhi-to-taj-mahal-day-trip-for-us-travelers"],
  },
  // 6 ─────────────────────────────────────────────────────────────
  {
    slug: "delhi-ncr-business-travel-driver-for-us-visitors",
    navTitle: "Business travel in Delhi NCR",
    navNote: "A driver for meetings in Gurgaon, Noida and central Delhi, with realistic travel times",
    metaTitle: "Business Travel Driver in Delhi NCR for US Visitors",
    metaDescription: "Visiting Gurgaon, Noida or central Delhi for work? Hire a private driver for meetings and airport transfers, with travel times and local package rates.",
    h1: "Business Travel Driver in Delhi NCR",
    h1Tagline: "For US Visitors",
    ctaHeading: "Book a driver for your Delhi NCR work trip",
    primaryKeyword: "business travel driver Delhi NCR",
    intro: "Delhi NCR is not one city but several large business districts spread across three states, and the traffic between them is hard to predict. A visitor from the US who plans five meetings in a day will spend as much time on the road as in conference rooms. A private driver gives you a quiet place to work, a predictable schedule and no surprises at the end of a long day.",
    quick: {
      q: "How do I get around Delhi NCR for business meetings?",
      a: "Book a **local package** so one car and driver stay with you all day: 8 hours and 80 km, or 10 hours and 100 km, with extra hours and kilometers charged at the rate in your quote. Plan **60 to 90 minutes** between Gurgaon and Noida in daytime traffic. A driver who waits between meetings is more reliable than ordering a new car for every trip.",
    },
    photos: [TPH.humayun, TPH.itimad, TPH.tajGardens],
    photoAt: [4, 6],
    sections: [
      {
        heading: "How Delhi NCR is laid out",
        blocks: [
          p("The National Capital Region is the area around Delhi that includes Gurgaon in Haryana, Noida and Greater Noida in Uttar Pradesh, Faridabad and Ghaziabad. Offices of large companies, startups and consulting firms are scattered across these places. Gurgaon is the most visible, with glass towers around Cyber City and Golf Course Road. Noida has the IT parks of Sectors 62 and 125 and a large media and telecom presence. Central Delhi, including Connaught Place and Nehru Place, has government offices, embassies and older corporate headquarters."),
          p("On a map the distances look manageable. In real traffic they are not. A trip between two business districts on the opposite sides of Delhi can take 90 minutes or more at 6 PM and half that time at 10 AM. This is the main reason business travelers choose a driver who knows the city: he picks routes by the hour, not by the map."),
        ],
      },
      {
        heading: "Typical travel times between business hubs",
        blocks: [
          table(
            ["Route", "Distance (approx.)", "Off-peak", "Rush hour"],
            [
              ["Delhi Airport → Gurgaon Cyber City", "20–25 km / 12–15 mi", "30–40 min", "60–80 min"],
              ["Delhi Airport → Connaught Place", "16–20 km / 10–12 mi", "30–40 min", "50–70 min"],
              ["Connaught Place → Gurgaon", "30 km / 19 mi", "45–60 min", "80–110 min"],
              ["Gurgaon → Noida Sector 62", "45–55 km / 28–34 mi", "70–90 min", "100–140 min"],
              ["Connaught Place → Noida", "22–28 km / 14–17 mi", "40–60 min", "70–100 min"],
              ["Delhi → Faridabad", "30–35 km / 19–22 mi", "45–60 min", "70–100 min"],
            ],
            "Approximate; the exact time depends on your destination address, the hour and the weather."
          ),
          p("Mornings from 8:30 to 10:30 and evenings from 5:30 to 8:30 are the heaviest. If you can, schedule the first meeting for 10:30 or later and keep late afternoons for the same district. That one change often saves an hour a day."),
        ],
      },
      {
        heading: "A driver versus ride-hailing apps",
        blocks: [
          p("Ride-hailing apps work well for a single trip. They work less well for a day of meetings, because every ride means a new driver, a new wait and a price that can double at rush hour. Cancellations at odd hours are common, and a driver who is new to your destination may take the wrong gate."),
          ol(
            "**One car all day.** Your driver waits near the meeting place, so there is no search for a ride after a long meeting.",
            "**A fixed package.** An 8-hour or 10-hour local package has a published price, with extra hours at a set rate.",
            "**Space to work.** Leave documents, a laptop bag or a coat in the car instead of carrying them into each meeting.",
            "**Local judgment.** The driver chooses gates, parking and the safest drop-off point near each building.",
            "**One contact.** You message one person to change a time, instead of managing several bookings."
          ),
          p("For airport transfers at odd hours, our [Delhi airport taxi guide](/en-us/delhi-airport-taxi-for-us-travelers) explains the process. For general city travel, see our [cab service in Delhi](/cab-service-in-delhi) page."),
        ],
      },
      {
        heading: "Local packages and what they include",
        blocks: [
          p("A local package gives you a car, a driver and a set number of hours and kilometers within the city. Most business days fit the 8-hour, 80 km or the 10-hour, 100 km option. Distances between Gurgaon and Noida can exceed those limits quickly, so mention your plan when you ask for a quote."),
          localRatesTable(),
          p("A sedan is enough for one or two executives. If you travel with colleagues, a team of three or four with laptops and bags is more comfortable in an Ertiga or Innova. The [vehicle guide](/en-us/sedan-innova-or-tempo-traveller-for-us-groups-in-india) explains the differences."),
        ],
      },
      {
        heading: "Gurgaon, Noida and the neighboring cities",
        blocks: [
          p("Each district has its own habits. **Gurgaon** has congested approaches, especially the Delhi–Gurgaon expressway at rush hour. Your driver may suggest alternative roads. Our [taxi service in Gurgaon](/taxi-service-in-gurgaon) page explains the local options."),
          p("**Noida** and **Greater Noida** have wide, planned roads, but the bridges across the Yamuna are slow at peak times. See our [cab service in Noida](/popular-routes/cab-service-in-noida) page."),
          p("**Ghaziabad** and **Faridabad** are industrial and residential cities on either side of Delhi. If your meetings are at factories or warehouses, share the exact address and a local contact number, because industrial areas can be hard to find. Our pages for [taxi service in Ghaziabad](/taxi-service-in-ghaziabad) and [taxi service in Faridabad](/taxi-service-in-faridabad) cover those cities."),
        ],
      },
      {
        heading: "Working with a US team from India",
        blocks: [
          p("India is 9.5 to 10.5 hours ahead of US Eastern time and 12.5 to 13.5 hours ahead of the West Coast. A 9 PM call in Gurgaon is 10:30 AM in New York in winter and 11:30 AM in the summer. Because of that, many visitors take late calls from the hotel or the back seat of a car, and they need rides at odd hours."),
          p("If you expect to take calls on the road, tell the driver so he can keep the car quiet and avoid long stops in crowded areas. Check that your phone has data or a local SIM. Mobile coverage is generally good in the cities but patchy on some expressway stretches."),
          p("Late-night returns are fine. Our drivers work around the clock, and we ask only that you share the end time so the driver is rested for the next morning. If a meeting ends later than planned, a message is enough."),
        ],
      },
      {
        heading: "Weekend side trips from a work trip",
        blocks: [
          p("Many business travelers extend a trip with a weekend in Agra or Jaipur. The same driver can take you, and the booking is simple because the airport, the city and the outstation trip are all in one quote. Agra is about four hours away by expressway; read our [Taj Mahal day trip guide](/en-us/delhi-to-taj-mahal-day-trip-for-us-travelers) for a timetable, and remember that the Taj Mahal is closed on Fridays."),
          p("A two-night Jaipur trip fits between a Friday meeting and a Monday morning. See the [Golden Triangle guide](/en-us/golden-triangle-private-driver-for-us-travelers) for drive times and ideas."),
          p("The photo of a visitor with a local host at Fatehpur Sikri shows the kind of stop that works well on the road between Agra and [Jaipur](/en-us/rajasthan-road-trip-with-driver-for-us-travelers)."),
        ],
      },
      {
        heading: "A sample day with five meetings",
        blocks: [
          ol(
            "**8:30 AM:** Pickup at the hotel in Aerocity. Breakfast in the car is easy; keep a bottle of water ready.",
            "**9:30 AM:** First meeting in central Delhi. The driver drops you at the right gate and waits in the nearest parking.",
            "**12:00 PM:** Drive to Gurgaon, about 45 to 60 minutes. Take a call on the way if you need to.",
            "**1:00 PM:** Lunch near the Gurgaon office, then a second and third meeting in the same district.",
            "**5:00 PM:** Leave early for the evening meeting in Noida, because the approach roads fill up after 5:30 PM.",
            "**8:30 PM:** Return to the hotel, or go directly to dinner with colleagues."
          ),
          p("This schedule is full but realistic. The same day with ride-hailing apps often loses an hour or more in waiting. If any meeting runs long, the driver adjusts the order of the evening rather than cancelling a stop."),
        ],
      },
      {
        heading: "Dress, manners and small details",
        blocks: [
          p("Business dress in Delhi NCR is smart and conservative. Suits are common in finance and law offices, while technology companies in Gurgaon and Noida are more relaxed. Carry a light jacket in winter, because air-conditioned offices and the winter mornings are colder than visitors expect."),
          p("Be ready for tea or coffee offered in every meeting. Declining politely is fine, but accepting is part of the welcome. Business cards are still widely exchanged. Keep some in your day bag, and keep a charger and a power bank in the car for long days."),
          p("Tipping the driver at the end of a multi-day trip is appreciated but never required."),
        ],
      },
      {
        heading: "Safety, punctuality and paperwork",
        blocks: [
          p("We plan routes with enough time to arrive early, because punctuality matters in business. Our drivers share their name, number and car plate before the trip, and every car has seat belts. For late-night travel, keep your location shared with a colleague, and message us if you want a driver to wait until you are inside your building."),
          p("If your company needs a particular type of invoice or travel documentation, tell us when you book. We will confirm what we can provide before you pay, so you can check it with your finance team."),
          p("Pay by card on our website, and your bank converts the amount from rupees to dollars. Our [cost guide for US travelers](/en-us/private-driver-in-india-cost-for-us-travelers) explains the fare breakup."),
        ],
      },
      {
        heading: "How to book a business driver",
        blocks: [
          ol(
            "Send your arrival date, the flight number and your hotel or office address.",
            "List the days you need a car and the districts you will visit.",
            "Choose the vehicle and review the quote, which shows hours, kilometers, tolls and taxes.",
            "Pay the advance to confirm.",
            "Receive the driver's name, number and plate before you fly, and send meeting changes by WhatsApp."
          ),
          p("You can message us on [WhatsApp](" + WA + ") at any time, including late at night when your calendar changes."),
        ],
      },
    ],
    faqs: [
      { question: "How long does it take to drive from Delhi Airport to Gurgaon?", answer: "About 30 to 40 minutes at off-peak hours and 60 to 80 minutes at rush hour, depending on the exact address in Gurgaon." },
      { question: "Should I hire a driver for the whole day or order rides as I go?", answer: "For three or more meetings, a local package is more reliable. One car and one driver wait between meetings, so you do not search for a ride each time." },
      { question: "What is a local package?", answer: "A local package gives you a car and driver for a set time and distance in the city, such as 8 hours and 80 km or 10 hours and 100 km. Extra hours and kilometers are charged at the rate in your quote." },
      { question: "How long does it take to go from Gurgaon to Noida?", answer: "About 70 to 90 minutes off-peak and up to two hours or more in rush hour. Schedule meetings in the same district where possible." },
      { question: "Can the driver wait while I attend meetings?", answer: "Yes. Under a local package the car waits, and the driver stays near the meeting place until you are ready." },
      { question: "Can I take late-night calls from the car?", answer: "Yes. India is 9.5 to 10.5 hours ahead of US Eastern time, so late calls are common. Tell the driver so he keeps the car quiet." },
      { question: "Can you arrange a weekend trip to Agra or Jaipur after my meetings?", answer: "Yes. The same driver can take you, and the airport, the city days and the outstation trip can be in a single quote." },
      { question: "What if my company needs a specific invoice?", answer: "Tell us when you book. We will confirm what documentation we can provide before you pay." },
    ],
    related: ["delhi-airport-taxi-for-us-travelers", "private-driver-in-india-cost-for-us-travelers", "sedan-innova-or-tempo-traveller-for-us-groups-in-india", "first-trip-to-india-guide-for-americans"],
  },
]

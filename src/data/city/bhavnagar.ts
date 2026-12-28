import { p, h3, ol, table } from "@/src/data/enUsCluster/types"
import type { GuestPhoto } from "@/src/data/intlPhotos"
import type { CityPageData } from "./types"

const RATE = { sedan: 11, suv: 16, crysta: 20 }
const KM_NOTE = "Distance charge only: approximate return kilometres × the per-km rate. Toll, parking, driver allowance and any minimum billing are added in your written quote."
const HEAD = ["Return trip", "Sedan", "SUV", "Innova Crysta"]
const inr = (n: number) => `₹${n.toLocaleString("en-IN")}`
/** One fare row: return kilometres multiplied by each per-km rate. */
const fare = (label: string, km: number) => [`${label}, about ${km} km`, inr(km * RATE.sedan), inr(km * RATE.suv), inr(km * RATE.crysta)]

const PHOTO: Record<"sign" | "bouquet" | "luggage", GuestPhoto> = {
  sign: {
    src: "/guest-photos/go-india-cab-guests-thumbs-up-with-sign-and-luggage.jpg", width: 946, height: 946,
    caption: "Guests with the Go India Cab sign before their ride",
    alt: "Two guests holding a GoIndiaCab sign beside a white car with their suitcases, one giving a thumbs up",
  },
  bouquet: {
    src: "/guest-photos/guests-with-flower-bouquet-beside-toyota-innova-taxi.jpg", width: 960, height: 1280,
    caption: "A flower welcome beside a Toyota Innova",
    alt: "Smiling guests and a driver holding a flower bouquet together beside a dark Toyota Innova taxi",
  },
  luggage: {
    src: "/guest-photos/go-india-cab-guests-with-backpacks-and-suitcases.jpg", width: 960, height: 960,
    caption: "Travellers with backpacks and suitcases at a car park pickup",
    alt: "Two travellers with backpacks and suitcases holding a GoIndiaCab sign at a car park pickup",
  },
}

export const BHAVNAGAR: CityPageData = {
  path: "/cab-service-in-bhavnagar",
  name: "Bhavnagar",
  state: "Gujarat",
  metaTitle: "Taxi Service in Bhavnagar: Palitana Cab ₹11/km",
  metaDescription:
    "Cab service in Bhavnagar from ₹11/km sedan, ₹16 SUV, ₹20 Innova Crysta. Book a taxi to Palitana, Alang, Ahmedabad, Diu or the airport. Call 9792-000-555.",
  keywords: [
    "cab service in bhavnagar",
    "taxi service in bhavnagar",
    "bhavnagar taxi",
    "bhavnagar taxi booking",
    "one way cab bhavnagar",
    "bhavnagar to ahmedabad taxi",
    "ahmedabad to bhavnagar taxi",
    "ahmedabad to bhavnagar cab",
    "bhavnagar to ahmedabad airport taxi",
    "bhavnagar to palitana taxi",
    "bhavnagar to palitana taxi fare",
    "bhavnagar to alang taxi fare",
    "bhavnagar to mahuva taxi",
    "bhavnagar to diu taxi",
  ],
  heroHeading: "Bhavnagar Taxi Booking: Palitana & Ahmedabad Cab",
  h1: "Cab Service in Bhavnagar for Palitana and Alang",
  h1Tagline: "Local, Airport and Outstation Taxi Booking",
  intro:
    "Bhavnagar sends travellers in every direction: pilgrims to the hill temples of Palitana, buyers and engineers to the ship yards at Alang, families to Ahmedabad for a flight and birdwatchers to the grassland at Velavadar. This guide gives you the taxi rates, road distances, estimated fares and local tips for each of those trips, so you can pick the right car before you call.",
  quick: {
    q: "What does a cab service in Bhavnagar cost?",
    a: "A Bhavnagar taxi starts at **₹11 per km for a sedan**, **₹16 for an SUV** and **₹20 for an Innova Crysta**; Tempo Travellers begin at ₹24. At those rates, a Palitana return of about 110 km has a distance charge of roughly ₹1,210 by sedan, before toll, parking, driver allowance and any minimum billing. For a written fare, call or WhatsApp **+91-9792-000-555**.",
  },
  hero: PHOTO.sign,
  photos: { 3: PHOTO.bouquet, 12: PHOTO.luggage },
  layout: "route",
  route: {
    badge: "Go India Cab – Bhavnagar",
    cover: { src: PHOTO.sign.src, alt: PHOTO.sign.alt },
    newFleet: true,
    moreHref: "/cab-service-in-ahmedabad",
    moreLabel: "Ahmedabad cab service",
    ctaLabel: "Get Bhavnagar Cab Fare",
  },
  offers: ["Bhavnagar airport taxi", "Bhavnagar to Palitana cab", "Bhavnagar to Ahmedabad taxi", "Alang yard visits by car", "Local car hire by the hour"],
  related: [
    { label: "Cab service in Junagadh", href: "/cab-service-in-junagadh", note: "Girnar and Gir taxi" },
    { label: "Cab service in Ahmedabad", href: "/cab-service-in-ahmedabad", note: "about 170 km away" },
    { label: "Cab service in Rajkot", href: "/cab-service-in-rajkot", note: "about 175 km away" },
    { label: "Cab service in Somnath", href: "/cab-service-in-somnath", note: "about 265 km away" },
    { label: "Cab service in Vadodara", href: "/cab-service-in-vadodara", note: "about 205 km away" },
    { label: "Cab service in Dwarka", href: "/cab-service-in-dwarka", note: "for a longer Saurashtra yatra" },
  ],
  sections: [
    {
      heading: "What can you book with a Bhavnagar taxi?",
      blocks: [
        p("Most enquiries from Bhavnagar fall into six types. Tell us which one is yours in the first message and the fare reaches you faster, because each is priced in its own way."),
        ol(
          "**Point to point:** airport, railway station, hotel or hospital.",
          "**Hourly hire:** one car for several stops inside the city.",
          "**Day return:** Palitana, Alang, Velavadar or Mahuva and back by night.",
          "**One-way cab:** a single drop to Ahmedabad, Rajkot or Vadodara.",
          "**Tour with halts:** Diu, Somnath and Gir over two or more days.",
          "**Business duty:** repeated runs for yard, factory or port visitors."
        ),
        p("We arrange the car and its driver. Safari permits, ferry tickets, yard permissions and rooms are booked by you, though the driver's timing can be planned around them."),
      ],
    },
    {
      heading: "Bhavnagar taxi rates per km",
      blocks: [
        p("Use this table for a first estimate. Your own quote depends on the date, the car available, the route and the waiting time."),
        table(
          ["Car type", "Seats", "Rate per km", "Best for"],
          [
            ["Sedan (Dzire / Etios)", "4", "₹11", "Couples, solo business visitors"],
            ["SUV (Ertiga / Carens)", "6", "₹16", "Families of five or six"],
            ["Innova Crysta", "6 to 7", "₹20", "Elders, Diu and Somnath tours"],
            ["Tempo Traveller", "9 and above", "from ₹24", "Sangh groups and office teams"],
          ],
          "Indicative rates. Short local rides carry a minimum fare."
        ),
        p("Why does a short ride cost more per kilometre? The driver still has to reach you, wait and return, so a 6 km drop cannot be billed at ₹66. For anything under about 40 km, ask for the local minimum and ignore the per-km figure."),
      ],
    },
    {
      heading: "Bhavnagar to Palitana taxi and fare",
      blocks: [
        p("Palitana is roughly 55 km from Bhavnagar by way of Sihor, and the drive takes about an hour and a quarter. It is the trip that visitors ask about most, since the Jain temples of Shatrunjaya hill stand above the town."),
        table(HEAD, [fare("Palitana", 110)], KM_NOTE),
        h3("How early should you leave for the climb?"),
        p("Before sunrise. The path has more than 3,500 stone steps, there is little shade in places and the hill is cleared around evening. Leaving Bhavnagar at about 4.45 am puts you at the base near first light. A fit walker may need four to five hours for the climb, darshan and descent; families should allow longer."),
        h3("Is the hill open all year?"),
        p("No. The pilgrimage pauses during the monsoon months and resumes around Kartik Purnima. Confirm the current dates with your dharamshala or the temple trust before you fix a car. Dolis can be hired at the base, and their charges are settled there directly."),
        p("Leather items and food are not taken up to the temples, so leave belts, wallets and snacks behind. Keep valuables with a family member at the dharamshala, not in a parked car."),
      ],
    },
    {
      heading: "A Palitana day with parents or a large family",
      blocks: [
        p("Not everyone will climb. One car can still serve the whole group if you plan for two speeds: the climbers go up at dawn, while the others visit the temples and museum near the foothill and rest until noon."),
        p("Choose an Innova Crysta when knees or backs are a worry, because the seats are easier to get in and out of than those of a sedan. Ask the driver to park near the dharamshala you are using, exchange phone numbers with him and fix a lunch time in advance. Mobile signal on the hill can be uneven."),
        p("If the group is nine or more, a [Tempo Traveller](/tempo-traveller-on-rent-in-delhi) keeps everybody together. Mention walking sticks, wheelchairs and puja items, so luggage space is counted properly."),
      ],
    },
    {
      heading: "Bhavnagar to Ahmedabad taxi",
      blocks: [
        p("The two cities are about 170 km apart. Allow around three to three and a half hours door to door, and more at office hours when you enter Ahmedabad from the Sarkhej side."),
        table(HEAD, [fare("Ahmedabad", 340)], KM_NOTE),
        p("Part of the journey can now use the new expressway towards Dholera, which has shortened travel times. Access points, toll and open stretches have been changing, so ask which road your fare assumes. The older highway takes longer but has more places to stop for tea."),
        p("For a same day return, plan your work in one part of Ahmedabad. Crossing from SG Highway to the old city and back can easily take away two hours. Local rides after you arrive are covered on our [Ahmedabad cab service](/cab-service-in-ahmedabad) page."),
      ],
    },
    {
      heading: "Bhavnagar to Ahmedabad airport taxi",
      blocks: [
        p("The airport is on the far side of Ahmedabad, about 180 km from Bhavnagar. This is why a car booked for the city and a car booked for the terminal should not be timed the same way."),
        p("Start with the reporting time on your ticket, then subtract four hours for the road and city traffic, and another half hour as a cushion. For a 9 am domestic flight with a 7 am reporting time, that means leaving Bhavnagar at about 2.30 am. For an international flight, count from the airline's earlier reporting time."),
        table(HEAD, [fare("Ahmedabad airport", 360)], KM_NOTE),
        p("Share the terminal number as well. If you only need a drop, request the one-way price, which is worked out separately from the return figures here."),
      ],
    },
    {
      heading: "Ahmedabad to Bhavnagar cab pickup",
      blocks: [
        p("Coming the other way? A car can meet you at Ahmedabad airport, Kalupur station or a hotel and bring you straight to Bhavnagar. Send the flight or train number instead of a guessed time, so a delay can be tracked."),
        p("Decide before you land whether you want a meal stop, a detour to Lothal or a direct run. People travelling on to Palitana should say so at booking. Going there first and into Bhavnagar later is a different route with a different distance."),
        p("Wondering about an Ahmedabad to Bhavnagar taxi fare for one direction only? It depends on whether the car has a return booking, which is why two dates in the same week can carry two prices. Shared taxis are not part of our service; the whole car is yours."),
      ],
    },
    {
      heading: "Bhavnagar to Alang taxi for ship yard visits",
      blocks: [
        p("Alang lies about 50 km south of the city, a little over an hour by road. The coast here is one of the largest ship recycling sites in the world, and it draws scrap buyers, surveyors, marine engineers and traders in used ship goods."),
        table(HEAD, [fare("Alang", 100)], KM_NOTE),
        p("A yard is a working industrial site, not a sightseeing stop. Entry and photography need permission from the yard or the authorities, so arrange the pass through your host first. Wear closed shoes and carry identity proof."),
        p("The roadside market selling furniture, crockery, lights and fittings taken from old ships is easier to visit. If you plan to buy something bulky, tell us before the trip. A dining table will not fit in a sedan, and goods need a separate carrier."),
      ],
    },
    {
      heading: "Bhavnagar airport taxi",
      blocks: [
        p("The airport is close, about 5 km from the centre, so the ride is usually 15 to 20 minutes. Flights are few. IndiGo began a direct Navi Mumbai service in March 2026, and timetables at small airports are revised often, so check yours the day before."),
        p("Because there are few flights, a missed one may cost you a whole day. Keep a buffer even for this short distance. Arriving passengers going directly to Palitana, Alang or Mahuva can skip the city altogether; give us the final address and we will quote for the full run."),
      ],
    },
    {
      heading: "Bhavnagar Terminus railway station pickup",
      blocks: [
        p("Long distance trains end at Bhavnagar Terminus in the heart of the city. Some trains also stop at Bhavnagar Para, a separate station, so read the name on your ticket before sharing the pickup point."),
        p("Send your coach number and a phone number that works on arrival. The driver can then wait near the right exit. For an early train out, book the car the previous evening and keep the exact house or hotel location ready on WhatsApp."),
      ],
    },
    {
      heading: "Blackbuck National Park at Velavadar by cab",
      blocks: [
        p("Velavadar's open grassland is around 50 km north of Bhavnagar. Herds of blackbuck graze in plain sight, and the park is also known for wolves, hyenas and the harriers that come to roost in winter."),
        table(HEAD, [fare("Velavadar", 100)], KM_NOTE),
        ol(
          "**Closed season:** the park shuts from 16 June to 15 October every year.",
          "**Permit:** book your slot through the Gujarat forest department before the car.",
          "**Best light:** the first and last hours of the day.",
          "**Clothes:** dull colours, a cap and a light jacket in winter."
        ),
        p("Ask the park office about the rules for vehicles and guides on your date. If a separate safari vehicle is required, your taxi waits at the gate and that waiting is part of the day's hire."),
      ],
    },
    {
      heading: "Koliyak beach and Nishkalank Mahadev",
      blocks: [
        p("About 25 km from Bhavnagar, the Nishkalank Mahadev shrine stands on the sea bed off Koliyak. Pilgrims walk out to it when the tide falls. When the water returns, only the flag and pillar may be seen."),
        p("The tide decides your departure, not the clock on the wall. Look up the low tide time for the exact date, reach the beach a little before it and begin walking back as soon as local people advise. Never try to cross in rising water."),
        p("The sand is wet and slippery in parts, so sandals that can be washed are better than shoes. New moon days, above all in Bhadarvo month, bring big crowds and traffic controls near the village."),
      ],
    },
    {
      heading: "Ghogha ferry terminal taxi",
      blocks: [
        p("Ghogha, some 20 km away, is the jetty for the ro-ro ferry to Hazira near Surat. The sea route saves travellers the long drive around the Gulf of Khambhat."),
        p("Published timings differ from one website to another, and weather can stop a sailing. Take the time only from the ferry operator, ask how early the gate closes and send us that figure. The older Dahej route is reported as suspended, so do not plan around it."),
        p("Most people need a drop at the jetty and a second cab in Surat. Our [Surat cab service](/cab-service-in-surat) page covers rides on that side. If you want the same car to cross with you, ask first, since the vehicle ticket and the driver's return must be agreed."),
      ],
    },
    {
      heading: "Bhavnagar to Mahuva taxi and the coast road",
      blocks: [
        p("Mahuva is about 95 km down the coast, normally two hours or a little more. The town is known for onions, groundnut, coconut groves and carved wooden toys."),
        table(HEAD, [fare("Mahuva", 190)], KM_NOTE),
        p("Three stops make this a full day. Gopnath has a seaside temple linked with the poet Narsinh Mehta. Bagdana, the ashram of Bapa Sitaram, serves food to visitors through the day. Bhavani beach near Mahuva is quiet and lined with palms. List the stops when you ask for a fare, because each one lies a little off the highway."),
      ],
    },
    {
      heading: "Bhavnagar to Diu taxi",
      blocks: [
        p("Diu is about 200 km away and takes four and a half to five and a half hours with a break. The road follows the coast by Mahuva, Rajula and Una."),
        table(HEAD, [fare("Diu", 400)], KM_NOTE),
        p("Two nights suit this trip better than one. Day one is the drive and a sunset at Nagoa. Day two covers the fort, St Paul's Church, the Naida caves and Ghoghla beach. Day three is the return. A driver who stays with you needs a daily allowance and a place to sleep, both of which should be visible in the quote."),
        p("Diu has its own rules on alcohol, but Gujarat is a dry state. Do not carry any back across the border in the cab."),
      ],
    },
    {
      heading: "Somnath and Sasan Gir from Bhavnagar",
      blocks: [
        p("Somnath is about 265 km away, close to six hours on the road, and Sasan Gir is around 245 km. Neither is a sensible day trip. Together they fill three days nicely."),
        ol(
          "**Day 1:** Bhavnagar to Somnath, evening aarti at the temple.",
          "**Day 2:** Triveni Sangam and Bhalka Tirth, then an afternoon drive to Sasan Gir.",
          "**Day 3:** morning safari with a permit booked in advance, then home."
        ),
        table(HEAD, [fare("Somnath", 530)], KM_NOTE),
        p("Gir's main safari also closes for the monsoon. For temple timings and rides once you are there, see [cab service in Somnath](/cab-service-in-somnath)."),
      ],
    },
    {
      heading: "Sarangpur Hanuman and Botad by road",
      blocks: [
        p("The Kashtabhanjan Hanuman temple at Sarangpur, near Botad, is about 80 km from Bhavnagar. Saturdays and Tuesdays are the busiest days, and Hanuman Jayanti fills every approach road."),
        table(HEAD, [fare("Sarangpur", 165)], KM_NOTE),
        p("Leave by 6 am on a weekday for a calmer darshan and be home for a late lunch. Families often add the Swaminarayan temple at Gadhada, which lies in the same direction. The two make a comfortable single day."),
      ],
    },
    {
      heading: "Bhavnagar to Rajkot and Vadodara cab",
      blocks: [
        p("Rajkot is about 175 km west, usually three and a half hours by way of Sihor and the Atkot side. Vadodara is about 205 km, and four to four and a half hours, around the head of the gulf."),
        table(HEAD, [fare("Rajkot", 350), fare("Vadodara", 410)], KM_NOTE),
        p("These are practical routes for court dates, hospital opinions, exams and supplier meetings. If your work may run late, ask the price of a night halt while booking. That is safer than asking a driver to start back at midnight. City details are on the [Rajkot](/cab-service-in-rajkot) and [Vadodara](/cab-service-in-vadodara) pages."),
      ],
    },
    {
      heading: "Distance chart from Bhavnagar",
      blocks: [
        table(
          ["From Bhavnagar to", "Road distance", "Usual drive"],
          [
            ["Airport", "about 5 km", "15 to 20 minutes"],
            ["Ghogha jetty", "about 20 km", "35 minutes"],
            ["Sihor", "about 24 km", "40 minutes"],
            ["Koliyak", "about 25 km", "45 minutes"],
            ["Velavadar", "about 50 km", "1 hour 10 minutes"],
            ["Alang", "about 50 km", "1 hour 15 minutes"],
            ["Palitana", "about 55 km", "1 hour 15 minutes"],
            ["Sarangpur", "about 80 km", "2 hours"],
            ["Mahuva", "about 95 km", "2 to 2.5 hours"],
            ["Lothal", "about 105 km", "2 to 2.5 hours"],
            ["Ahmedabad", "about 170 km", "3 to 3.5 hours"],
            ["Rajkot", "about 175 km", "3.5 hours"],
            ["Diu", "about 200 km", "4.5 to 5.5 hours"],
            ["Vadodara", "about 205 km", "4 to 4.5 hours"],
            ["Somnath", "about 265 km", "5.5 to 6 hours"],
          ],
          "Rounded road distances from the city centre. Actual time varies with traffic, weather and road work."
        ),
      ],
    },
    {
      heading: "Bhavnagar sightseeing in half a day",
      blocks: [
        p("The city was founded in 1723 by Bhavsinhji Gohil and later became one of the better run princely states of the region. Its sights are close together, so four or five hours are enough."),
        ol(
          "**Takhteshwar temple:** white marble on a low hill, with a view across the roofs to the gulf.",
          "**Barton Library and Gandhi Smriti:** old books, photographs and memories of Gandhiji, who studied briefly at Samaldas College here.",
          "**Nilambag Palace:** a royal house that now runs as a heritage hotel.",
          "**Gaurishankar Lake:** also called Bor Talav, pleasant towards sunset.",
          "**Victoria Park:** an old forest reserve on the edge of the city, good for a morning walk.",
          "**Khodiyar temple:** at Rajpara on the Sihor side, a short drive out."
        ),
        p("Museums usually close one day a week and on public holidays. Begin with the indoor places in the late morning and keep the lake for the end."),
      ],
    },
    {
      heading: "Local cab hire in Bhavnagar by the hour",
      blocks: [
        p("For three or more stops, keeping one car is simpler than calling a new ride each time. Local packages are set by both time and distance; four hours with 40 km and eight hours with 80 km are the common sizes."),
        p("The clock normally runs from the agreed reporting time. Extra hours and extra kilometres are charged at rates given in your quote. A run to Sihor, Ghogha or Koliyak can cross the package distance, so mention it before the day begins."),
      ],
    },
    {
      heading: "Pickup areas across the city",
      blocks: [
        p("Cars can be arranged from Waghawadi Road, Hill Drive, Kaliyabid, Sardarnagar, Crescent Circle, Kalanala, Ghogha Circle, Nilambag Circle, Subhashnagar and Chitra GIDC, and from nearby towns such as Sihor and Vartej."),
        p("The lanes around Khar Gate and the old market are narrow. If your house is inside, choose a wider crossing where the driver can stop without blocking the road, and carry bags there a few minutes early."),
      ],
    },
    {
      heading: "One way cab in Bhavnagar: when does it make sense?",
      blocks: [
        p("Book one way if you will stay at the other end, or if you are flying out. Book a return if you will be back the same day or the next."),
        p("A quick test helps. Take the one-way price, add the cost of getting back by train, bus or another cab, then compare it with the return quote. If the gap is small, the return car usually wins, because it waits for you and your bags can stay with the driver."),
        p("One-way fares are fixed for the route and are not calculated by doubling or halving the tables on this page. A flexible departure time sometimes opens up a better price."),
      ],
    },
    {
      heading: "Cars for business visitors and factories",
      blocks: [
        p("Bhavnagar's trade covers diamond polishing, salt, plastics, rolling mills and ship recycling, along with the marine chemicals research institute. Guests often need to see two or three sites that lie far apart."),
        p("Send one sheet with names, phone numbers, addresses, reporting times and billing details. Mark who may approve extra hours. For repeat duty, ask for the terms per day or per month in writing, including Sundays and late evenings."),
      ],
    },
    {
      heading: "Hospital visits and senior travellers",
      blocks: [
        p("People come to Bhavnagar's hospitals from Mahuva, Talaja, Gariadhar and Botad. Others leave for specialists in Ahmedabad. Book the car for the full appointment and not for the drive alone, since tests and queues are hard to predict."),
        p("Tell us if the traveller cannot sit upright for long, needs a wheelchair or must stop often. Keep reports, medicines and water inside the cabin. A cab has no medical equipment or trained attendant; in an emergency, dial 108 for an ambulance."),
      ],
    },
    {
      heading: "When is the best time to visit Bhavnagar?",
      blocks: [
        p("**November to February** is the easiest season. Mornings are cool, Palitana is open, blackbuck are active and the coast is pleasant."),
        p("**March to mid June** turns hot and dry. Shift climbs and park visits to dawn and keep the afternoon for the road or for rest."),
        p("**Mid June to October** is the wet season. The low, flat land around the gulf can flood after heavy rain, while Velavadar and the Palitana hill climb are closed. City work, Mahuva and Diu remain possible if warnings are clear."),
      ],
    },
    {
      heading: "Food stops on the road",
      blocks: [
        p("Breakfast in Bhavnagar means ganthiya with fried chillies and papaya sambharo. Pack a box if you leave before the shops get busy. Pav ganthiya, a local snack, is an evening favourite."),
        p("Restaurants in Palitana town are vegetarian, and many cook without onion or garlic. Between Bhavnagar and Dholera there are long stretches with little to buy, so fill water bottles before leaving. Ask the driver for a clean toilet stop in good time, not at the last moment."),
      ],
    },
    {
      heading: "What should your written fare include?",
      blocks: [
        p("A good quote answers these points without a second call:"),
        ol(
          "Car type, pickup, drop, date and reporting time.",
          "Kilometres and hours covered by the price.",
          "Rate for extra distance and extra time.",
          "Toll, parking and tax: included or paid by you.",
          "Driver allowance and the hours when a night charge applies.",
          "Cancellation terms and the refund of your advance."
        ),
        p("If two operators give very different totals, compare the kilometres and the inclusions first. The lower number often leaves out toll or the driver's charge."),
      ],
    },
    {
      heading: "Checks before the car leaves",
      blocks: [
        p("Match the number plate and driver's name with your booking message. Commercial taxis carry a yellow plate with black letters. Note the odometer reading at the start and end of any trip billed by distance; a phone photo is enough."),
        p("Wear seat belts in both rows. The highway carries salt trucks, tractors and stray cattle, and unlit vehicles are a danger after dark. If the driver asks for a break, agree to it. Share the trip details with someone at home on late rides."),
      ],
    },
    {
      heading: "Taxi near me in Bhavnagar: urgent rides",
      blocks: [
        p("Need a car today? Call instead of filling a form, and give three things: exact location, destination and number of people. We will tell you honestly whether a car can reach you in time."),
        p("App cabs may work for a short city hop, but they can be scarce late at night and for a village drop. For a flight, a train or a dawn start to Palitana, a car confirmed the previous day is the safer choice."),
      ],
    },
    {
      heading: "How to complete your Bhavnagar taxi booking",
      blocks: [
        ol(
          "Call or WhatsApp **+91-9792-000-555**, or fill in the form on this page.",
          "Share your route, date, time, passengers and bags.",
          "Pick a car after reading the written fare.",
          "Pay the 15% advance to confirm.",
          "Receive the driver's name, phone number and car number before pickup."
        ),
        p("Plans change, and that is fine. Tell us as soon as you know, and get the new amount on message before the car moves. The balance is paid as your quote states, by cash, UPI or card where offered."),
      ],
    },
  ],
  faqs: [
    { question: "What is the taxi rate per km in Bhavnagar?", answer: "Rates start at ₹11 per km for a sedan, ₹16 for an SUV, ₹20 for an Innova Crysta and ₹24 for a Tempo Traveller. Short local rides have a minimum fare." },
    { question: "What is the Bhavnagar to Palitana taxi fare?", answer: "The distance charge for a return of about 110 km is roughly ₹1,210 by sedan, ₹1,760 by SUV and ₹2,200 by Innova Crysta. Toll, parking, driver allowance and any minimum billing are extra." },
    { question: "How far is Palitana from Bhavnagar?", answer: "Palitana is about 55 km from Bhavnagar, around an hour and a quarter by car through Sihor." },
    { question: "How much is a taxi from Bhavnagar to Ahmedabad?", answer: "For a return of about 340 km, the distance charge is roughly ₹3,740 by sedan, ₹5,440 by SUV and ₹6,800 by Innova Crysta. A one-way drop is quoted separately." },
    { question: "How long does it take from Bhavnagar to Ahmedabad airport by cab?", answer: "Allow about four hours for the 180 km drive, including city traffic, and add your airline's reporting time." },
    { question: "Can I book an Ahmedabad to Bhavnagar cab?", answer: "Yes. Pickup can be arranged from Ahmedabad airport, railway station or any address in the city. Share your flight or train number." },
    { question: "What is the Bhavnagar to Alang taxi fare?", answer: "A return of about 100 km has a distance charge of roughly ₹1,100 by sedan, ₹1,600 by SUV and ₹2,000 by Innova Crysta, before waiting and other extras." },
    { question: "Can visitors enter the Alang ship breaking yard?", answer: "Only with permission. Arrange entry through a yard or the authorities first. The market for old ship goods outside is easier to visit." },
    { question: "Is Velavadar Blackbuck National Park open all year?", answer: "No, it is closed from 16 June to 15 October every year. Book a permit before you book the cab." },
    { question: "Do you offer one way cabs from Bhavnagar?", answer: "Yes, one-way cabs are available on routes such as Ahmedabad, Rajkot and Vadodara, with the full fare given in writing." },
    { question: "Is there a taxi from Bhavnagar airport?", answer: "Yes, book in advance with your flight number. The city centre is about 5 km from the airport, and direct drops to Palitana or Alang are possible." },
    { question: "How far is Diu from Bhavnagar by car?", answer: "Diu is about 200 km away and takes four and a half to five and a half hours. Two nights make a comfortable trip." },
    { question: "Which car is best for a family trip from Bhavnagar?", answer: "An SUV suits five or six people with light bags. Choose an Innova Crysta for elders or long routes, and a Tempo Traveller for nine or more." },
    { question: "What is the contact number for Bhavnagar taxi booking?", answer: "Call or WhatsApp Go India Cab on +91-9792-000-555 for a written fare." },
  ],
}

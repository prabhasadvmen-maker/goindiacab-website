import { p, h3, ol, table } from "@/src/data/enUsCluster/types"
import type { GuestPhoto } from "@/src/data/intlPhotos"
import type { CityPageData } from "./types"

const rs = (n: number) => `₹${n.toLocaleString("en-IN")}`
/** Ladder rung: destination, one-way distance label, then return distance charges for the three car types. */
const rung = (to: string, away: string, back: number) => [to, away, rs(back * 11), rs(back * 16), rs(back * 20)]

const ALBUM: Record<"couple" | "elders" | "handover", GuestPhoto> = {
  couple: {
    src: "/guest-photos/couple-with-flower-bouquet-beside-white-innova-crysta.jpg", width: 1086, height: 1310,
    caption: "Innova Crysta, our choice for Vapi to Mumbai trips with luggage",
    alt: "Go India Cab guests with a bouquet beside a white Innova Crysta, the taxi offered for Vapi to Mumbai, Daman and Silvassa",
  },
  elders: {
    src: "/guest-photos/elderly-couple-garlands-bouquet-airport-taxi-pickup.jpg", width: 770, height: 1010,
    caption: "Met at the airport pickup lane, bags and all",
    alt: "Elderly couple greeted with garlands and flowers at an airport taxi pickup beside a white sedan",
  },
  handover: {
    src: "/guest-photos/guest-receiving-bouquet-from-driver-innova-crysta.jpg", width: 1080, height: 1350,
    caption: "Your driver, in uniform and on time",
    alt: "Uniformed taxi driver welcoming a guest with flowers in front of an Innova Crysta with a yellow commercial plate",
  },
}

export const VAPI: CityPageData = {
  path: "/cab-service-in-vapi",
  name: "Vapi",
  state: "Gujarat",
  metaTitle: "Vapi Taxi ₹11/km: Mumbai, Daman, Silvassa & Surat Cabs",
  metaDescription:
    "Taxi service in Vapi for Mumbai airport (162 km), Daman (12 km), Silvassa (18 km) and Surat. Sedan ₹11, SUV ₹16, Crysta ₹20 per km. Call 9792-000-555.",
  keywords: [
    "cab service in vapi",
    "taxi service in vapi",
    "vapi to mumbai taxi",
    "vapi to mumbai cab",
    "mumbai to vapi taxi",
    "mumbai to vapi cab",
    "surat to vapi taxi",
    "surat to vapi cab",
    "vapi to daman taxi",
    "vapi to silvassa taxi",
    "vapi to surat taxi",
    "vapi to mumbai airport taxi fare",
    "mumbai airport to vapi taxi fare",
    "surat airport to vapi taxi fare",
    "borivali to vapi cab",
    "best taxi service in vapi",
    "cab booking in vapi",
    "vapi to daman taxi fare",
    "vapi station to daman taxi fare",
    "vapi to silvassa taxi fare",
    "vapi to silvassa cab",
    "daman to vapi taxi",
    "daman taxi service",
    "silvassa taxi service",
    "mumbai to silvassa cab",
    "silvassa to mumbai airport taxi",
    "vapi to shirdi taxi fare",
    "vapi to statue of unity taxi fare",
    "vapi to saputara cab",
    "vapi to umbergaon taxi",
  ],
  heroHeading: "Taxi Service in Vapi: Mumbai, Surat & Daman Cab",
  h1: "Vapi Cab Service for Mumbai, Daman and Silvassa",
  h1Tagline: "Gujarat, Maharashtra and the union territory, all within an hour of one town",
  intro:
    "Stand at Vapi railway station and you are twelve kilometres from a Portuguese fort, eighteen from a lion safari and about half an hour from the Maharashtra border. Few towns in India have so many different places so close. This page therefore works like a milestone road: it starts at kilometre zero and moves outwards. Find how far you want to go, and the fare, time and local rules are waiting there.",
  quick: {
    q: "What is the Vapi to Mumbai taxi fare?",
    a: "Mumbai airport is about 162 km from Vapi. For the 325 km there and back, the distance part of the fare is roughly **₹3,575 by sedan**, **₹5,200 by SUV** and **₹6,500 by Innova Crysta**. Toll, state entry tax, parking and driver allowance are shown separately. A drop without return has its own price. Allow three and a half hours, and more in the evening. To book a cab in Vapi, phone or WhatsApp **+91-9792-000-555**.",
  },
  hero: ALBUM.couple,
  photos: { 18: ALBUM.elders, 26: ALBUM.handover },
  layout: "route",
  route: {
    badge: "Gujarat border town – Vapi",
    cover: { src: ALBUM.couple.src, alt: ALBUM.couple.alt },
    newFleet: true,
    moreHref: "/cab-service-in-surat",
    moreLabel: "Surat cab service",
    ctaLabel: "Check My Vapi Fare",
  },
  vehiclesTitle: "What you can hire in Vapi",
  faqTitle: "Vapi taxi questions, short answers",
  offers: ["Vapi to Mumbai airport taxi", "Mumbai to Vapi cab", "Vapi to Daman and Silvassa taxi", "Surat to Vapi taxi", "GIDC and factory visit cars"],
  related: [
    { label: "Cab service in Valsad", href: "/cab-service-in-valsad", note: "Tithal beach, Dharampur and Saputara" },
    { label: "Cab service in Surat", href: "/cab-service-in-surat", note: "115 km north" },
    { label: "Cab service in Bharuch", href: "/cab-service-in-bharuch", note: "175 km, for Ankleshwar and Dahej" },
    { label: "Cab service in Vadodara", href: "/cab-service-in-vadodara", note: "240 km up the highway" },
    { label: "Cab service in Ahmedabad", href: "/cab-service-in-ahmedabad", note: "340 km" },
    { label: "Statue of Unity cab, Ekta Nagar", href: "/cab-service-in-ekta-nagar", note: "250 km, Statue of Unity" },
  ],
  sections: [
    {
      heading: "The fare ladder, from nearest to farthest",
      blocks: [
        table(
          ["To", "One way", "Sedan", "SUV", "Crysta"],
          [
            rung("Valsad", "35 km", 70),
            rung("Dudhni lake", "50 km", 100),
            rung("Surat", "115 km", 230),
            rung("Surat airport", "125 km", 250),
            rung("Nashik", "140 km", 280),
            rung("Saputara", "150 km", 300),
            rung("Mumbai airport", "162 km", 325),
            rung("South Mumbai", "180 km", 360),
            rung("Navi Mumbai airport", "185 km", 370),
            rung("Shirdi", "230 km", 460),
            rung("Statue of Unity", "250 km", 500),
          ],
          "The three amounts cover the round trip distance at ₹11, ₹16 and ₹20 a kilometre. Toll, taxes, parking and driver allowance come on top."
        ),
        p("Daman, Silvassa and Udvada are missing on purpose. They are too close for a per kilometre fare to mean anything. You will find them priced as local hire a little further down."),
      ],
    },
    {
      heading: "Km 0: Vapi station and your doorstep",
      blocks: [
        p("Vapi sits on the Mumbai to Ahmedabad railway line, and a great many trains halt here. The station has two sides. East leads to the industrial estate and Silvassa. West leads to the old town and Daman. Tell the driver which side you will come out on, because changing sides by car takes far longer than walking over the bridge."),
        p("We also pick up from Chala, Gunjan, Koparli Road, Chharwada, Balitha, Dungra, Salvav and hotels along the highway. A pin on the map works better than \"behind the petrol pump\", as Vapi has quite a few of those."),
      ],
    },
    {
      heading: "Km 5: GIDC, factories and local hire",
      blocks: [
        p("Vapi's industrial estate is one of the biggest in Gujarat, with chemical, paper, pharma and packaging units spread over its phases. Plot numbers do not always run in order. Send the plot number, the phase and a photo of the gate if you have one."),
        p("A local car is booked by time, with some kilometres included. Four hours suits two meetings. Eight hours suits an audit, a site round and an evening train. If you expect to visit Daman or Silvassa in the same day, say it while booking, since both lie outside Gujarat."),
        p("For a single ride across town, an auto is cheaper. Call us when you need the car to stay."),
      ],
    },
    {
      heading: "Km 12: Vapi to Daman taxi fare and plan",
      blocks: [
        p("Daman is about 12 km west, half an hour on a weekday and up to an hour on a Sunday evening. The Vapi to Daman taxi is normally sold in two forms: a simple drop at your hotel, or a half or full day with the car waiting."),
        p("If you are getting off a train, the Vapi station to Daman taxi fare depends on three things: which part of Daman you are going to, the hour, and whether the car returns empty. Devka and Jampore lie on opposite sides of the town, so name the hotel. We fix the amount before your train arrives."),
        h3("A half day that works"),
        ol(
          "Begin with Moti Daman, across the river, where the old fort walls enclose churches, government buildings and quiet streets.",
          "Look at the lighthouse and the river mouth.",
          "Cross to Nani Daman for the smaller St Jerome fort, the fishing jetty and the market.",
          "End at Jampore beach if you want calm, or Devka if you want crowds and snack stalls."
        ),
        p("The sea here goes out a long way at low tide and leaves mud and rock. Look up the tide before promising the children a swim, and stay out of the water in the monsoon."),
        p("On long weekends, hotels and roads fill together. Leave Vapi before nine in the morning and come back after dinner, or before five."),
      ],
    },
    {
      heading: "Km 12, coming back: the rule about bottles",
      blocks: [
        p("Alcohol is sold legally in Daman and in Silvassa. Gujarat is a dry state, and carrying liquor in without a valid permit is an offence. Police do check vehicles on the roads into Vapi."),
        p("Our drivers will not carry it, sealed or open, one bottle or ten. Please do not ask them to look away. The car can be seized and the driver can lose his living. Visitors from outside the state who want to drink legally in Gujarat should ask an authorised hotel about a permit."),
        p("If your group plans an evening in Daman, stay the night there. It is safer, and usually more fun than watching the clock."),
      ],
    },
    {
      heading: "Km 18: Vapi to Silvassa taxi and cab hire",
      blocks: [
        p("Silvassa, the main town of Dadra and Nagar Haveli, is about 18 km east. Trucks use the same road, so the drive can take thirty minutes or a full hour. Avoid the shift changes around eight in the morning and six in the evening."),
        table(
          ["Stop", "Time to give it", "Remember"],
          [
            ["Vanganga garden and lake", "1 hour", "Pleasant after four"],
            ["Swaminarayan temple", "45 minutes", "Closed for part of the afternoon"],
            ["Vasona lion safari", "1.5 hours", "Go early; seats in the safari bus are limited"],
            ["Satmaliya deer park", "1 hour", "Often paired with the safari"],
            ["Tribal museum", "40 minutes", "A good rainy hour"],
          ],
          "Some gardens and parks close on Mondays. Check the day before."
        ),
        p("A Vapi to Silvassa taxi for plant visits is just as common. The industrial areas of Naroli, Khadoli, Piparia and Masat are far apart, so list them in order when you book."),
      ],
    },
    {
      heading: "Starting from Daman or Silvassa instead",
      blocks: [
        p("Our Vapi cars also collect guests across the border, with advance booking. Think of this as a Daman taxi service and a Silvassa taxi service run from one desk."),
        h3("From Daman"),
        p("A Daman to Vapi taxi for the railway station should leave fifty minutes before the train, or ninety on a Sunday evening. Hotels in Devka need a little longer than those in Nani Daman. The taxi stand in town is fine for a short hop; a booked car is better for a fixed train or flight."),
        h3("From Silvassa"),
        p("A Silvassa to Mumbai airport taxi usually joins the highway at Bhilad and does not enter Vapi at all, which saves time. The airport is about 160 km away, so the fare is close to the Vapi one. The same is true of a Mumbai to Silvassa cab in the other direction. Factory guests should send the plot and the village name, as Silvassa's industrial areas are widely spread."),
        h3("Between the two"),
        p("Daman to Silvassa is about 30 km through Vapi, or an hour with traffic. It is priced as a fixed drop."),
      ],
    },
    {
      heading: "Km 19: Udvada and the sacred fire",
      blocks: [
        p("Udvada is a small seaside village that matters to Zoroastrians all over the world. The Iranshah, their most revered fire, has burned here for centuries. Only Zoroastrians may enter the fire temple, but everyone may walk the lanes, admire the old wooden houses and visit the information centre."),
        p("Come hungry. The old Parsi hotels serve lunch at fixed hours, and it is wise to order by phone in the morning. The car can wait near the main street. Please keep voices low and ask before photographing people or homes."),
        p("Pardi, almost the same distance along the highway, has a hill fort and a lake for an extra hour."),
      ],
    },
    {
      heading: "Km 22 to 33: Sarigam, Umargam (Umbergaon) and Bordi",
      blocks: [
        p("South of Vapi, the factories of Sarigam and Umargam bring engineers and buyers from Mumbai every day. Many come by train to Vapi or Umargam and need a car that will stay with them until the last meeting."),
        p("Umargam also has a film and television studio area and a long, plain beach at Nargol nearby, lined with casuarina trees. Carry water and food, for there is little to buy. Across the state line, Bordi has a quieter beach and chikoo orchards. It is about 45 km from Vapi."),
      ],
    },
    {
      heading: "Km 35: Valsad, Tithal and Dharampur",
      blocks: [
        p("**Valsad** is forty-five minutes north, known for its Alphonso and Kesar mango orchards. In May, the scent reaches the road. **Tithal**, 5 km further, has a dark sand beach with two temples and evening stalls selling corn and bhajiya."),
        p("**Dharampur** lies inland, about 45 km from Vapi. It has a science centre, a museum left by its former royal family, a large Jain ashram and green hills that are at their best in August and September. A family can see Tithal and Dharampur in one day by starting at eight."),
        p("Valsad and back is 70 km, or ₹770 by sedan for distance alone. As the car is with you for hours, expect a day package."),
      ],
    },
    {
      heading: "Km 50: Dudhni, for water and hills",
      blocks: [
        p("Dudhni is on the backwater of the Madhuban dam, an hour and a quarter from Vapi through Silvassa. People come for boat rides, forest views and simple tribal food. The last part of the road curves gently, so anyone who feels travel sick should sit in front."),
        p("Boats run according to weather and water. Take the life jacket even if nobody else does. Phone signal is weak, so agree on a return time with the driver before you walk off."),
      ],
    },
    {
      heading: "Km 60: Mahalaxmi temple and Dahanu",
      blocks: [
        p("The Mahalaxmi temple near Dahanu stands beside the highway in Maharashtra, about an hour south of Vapi. It is easy to include on the way to Mumbai, adding forty minutes on an ordinary day. During its annual fair in spring and through Navratri, add much more."),
        p("Dahanu town and its beach are off the main road. Combine them with the temple for a relaxed day out, and buy chikoo products from the farm shops on the way home."),
      ],
    },
    {
      heading: "Km 115: Surat to Vapi taxi, and the other way",
      blocks: [
        p("The highway between the two cities is busy at every hour, but it moves. Count two hours and a bit, plus the time it takes to get into Surat itself. By rate, a return costs ₹2,530 by sedan, ₹3,680 by SUV and ₹4,600 by Crysta before extras."),
        p("People book a Surat to Vapi cab for hospital discharge, factory interviews, textile samples and connecting trains. From Vapi, most go for shopping, treatment, the diamond trade or a flight."),
        p("What should you tell us? The area in Surat. Adajan, Varachha and Sachin are practically three different towns. Local rides over there are explained on our [Surat taxi page](/cab-service-in-surat)."),
      ],
    },
    {
      heading: "Km 125: Surat airport to Vapi taxi fare",
      blocks: [
        p("Surat airport is nearer to Vapi than Mumbai airport and much calmer. Return distance is about 250 km, giving ₹2,750 by sedan, ₹4,000 by SUV and ₹5,000 by Crysta. A one-way ride is quoted for the flight you are on."),
        p("Look at it whenever you fly within India. You may save an hour on the road and another in queues. For most journeys abroad, Mumbai still has far more choice. Schedules change every season, so confirm with the airline before paying for a car."),
      ],
    },
    {
      heading: "Km 140: Nashik and Trimbakeshwar",
      blocks: [
        p("The road to Nashik turns away from the coast and climbs through hills. It is about 140 km and takes three and a half to four hours, longer in heavy rain. Trimbakeshwar, one of the twelve Jyotirlingas, is a natural stop before the city."),
        p("Leave at five, have darshan before the noon crowd and be in Nashik for a late lunch. Coming back the same evening is possible but tiring. A night in Nashik lets you see Panchavati and the river ghats properly, and the vineyards if that is to your taste."),
        p("Avoid this road after dark in the monsoon. Fog, potholes and slow trucks on the bends are a poor mix."),
      ],
    },
    {
      heading: "Km 145: Borivali to Vapi cab",
      blocks: [
        p("Many families live in Mumbai's northern suburbs and work, study or own a flat in Vapi. For them, a Borivali to Vapi cab avoids going into the city at all. The distance is around 145 km, and three hours is fair on a good morning."),
        p("The slow part is between Dahisar, Ghodbunder and Virar, where lorries and local traffic share the road. Leaving Borivali before half past six makes a real difference. Kandivali, Mira Road and Vasai can be the pickup point too, and Vasai or Virar saves some backtracking."),
      ],
    },
    {
      heading: "Km 150: Vapi to Saputara cab for a cooler weekend",
      blocks: [
        p("Gujarat's hill station is about four hours away. Between July and October, clouds sit on the road and waterfalls appear beside it. The rest of the year is quieter and cheaper."),
        p("Take a car with some power if there are five of you, as a loaded small sedan feels the climb. An SUV return is ₹4,800 for the distance, with driver night allowance added for an overnight stay. Book the hotel first during monsoon weekends, then the cab."),
      ],
    },
    {
      heading: "Km 162: Vapi to Mumbai airport taxi",
      blocks: [
        p("This is the journey people worry about, and rightly. The first hundred kilometres are predictable. The last forty are not."),
        table(
          ["Your flight leaves", "Counter opens for you", "Leave Vapi by"],
          [
            ["6 am, international", "3 am", "10.30 pm the night before"],
            ["10 am, domestic", "8 am", "3.30 am"],
            ["3 pm, international", "12 noon", "7 am"],
            ["9 pm, domestic", "7 pm", "1.30 pm"],
            ["11.30 pm, international", "8.30 pm", "3 pm"],
          ],
          "Includes three and a half hours of driving and about an hour or more in hand. Follow your airline's own reporting time."
        ),
        p("The Vapi to Mumbai airport taxi fare on a return basis is ₹3,575, ₹5,200 or ₹6,500 for sedan, SUV or Crysta before toll and taxes. Terminal 2 handles most international flights, while many domestic ones use Terminal 1. Read your ticket and tell the driver."),
        p("Travelling with parents? Request wheelchair help from the airline at least two days earlier. The driver can stop at the terminal kerb, but he cannot come inside with them."),
      ],
    },
    {
      heading: "Km 162 in reverse: Mumbai to Vapi taxi",
      blocks: [
        p("Landing in Mumbai and heading north, you have three choices: a train from Borivali or Andheri side, an app cab that may refuse the distance, or a car booked for you in advance."),
        p("With bags and tired children, the booked car is simplest. A Mumbai to Vapi cab is reserved against your flight number, so a delay does not lose your ride. Tell us the terminal, the number of suitcases and a contact at home."),
        h3("What decides the Mumbai to Vapi taxi price"),
        p("Whether it is one way or return, the car, the hour of landing, airport parking, toll and the state tax for a cab from another state. Ask to have each of these marked \"included\" or \"extra\". The Mumbai airport to Vapi taxi fare looks very different once they are all on the same sheet."),
        p("Late arrivals should consider the clock. After an eleven o'clock landing, you will reach Vapi around half past three. The road is quick at that hour, but ask yourself if a hotel and a fresh morning would be kinder to everybody."),
      ],
    },
    {
      heading: "Km 180: Vapi to Mumbai cab for the city itself",
      blocks: [
        p("Consulates, hospitals, head offices and wholesale markets draw people into town. South Mumbai adds about 20 km to the airport distance, and anything from thirty minutes to two hours in time."),
        p("If you have a morning appointment, aim to cross Dahisar before seven. If your appointment is after lunch, leave Vapi at eight and let the office rush go first. A driver who waits in Mumbai may have to park some distance away, so ring him fifteen minutes before you are ready."),
        p("Several stops? Put the farthest first and work back towards Borivali. You will thank yourself at six in the evening."),
      ],
    },
    {
      heading: "Km 185: Navi Mumbai airport",
      blocks: [
        p("The new Navi Mumbai airport now has passenger flights, chiefly within India, with international routes starting to appear. It is about 185 km from Vapi, usually through Ghodbunder and Thane."),
        p("Check the airport code on your ticket: BOM is the older Mumbai airport and NMI is the new one. They are more than an hour apart, and the wrong one means a missed flight. A return comes to ₹4,070 by sedan and ₹5,920 by SUV before toll."),
      ],
    },
    {
      heading: "Km 230: Vapi to Shirdi taxi, with sense",
      blocks: [
        p("The Vapi to Shirdi taxi fare for the 460 km round trip starts at ₹5,060 by sedan, ₹7,360 by SUV and ₹9,200 by Crysta. A night halt adds the driver's allowance."),
        p("Shirdi is five and a half to six hours away through Nashik. Some people do it in a single day, starting at three in the morning. We advise against it: eleven or twelve hours of driving plus a darshan queue is too much for any driver."),
        p("The better plan takes two days. Go through Trimbakeshwar, reach Shirdi by evening, attend the early aarti the next day and drive home after breakfast. Add Shani Shingnapur only if you have a third day. Thursdays and holidays are the most crowded."),
      ],
    },
    {
      heading: "Km 250: Vapi to Statue of Unity taxi",
      blocks: [
        p("For 500 km there and back, distance alone comes to ₹5,500 by sedan, ₹8,000 by SUV and ₹10,000 by Crysta."),
        p("It is a long but straightforward run up the highway, turning inland near Ankleshwar, and takes about five hours. Stay one night at Ekta Nagar or Rajpipla and use both days well. Reserve the gallery slot online and avoid Mondays, when the site is normally shut."),
        p("The [Bharuch cab guide](/cab-service-in-bharuch) has an hour by hour plan for the statue that you can follow from your hotel."),
      ],
    },
    {
      heading: "Km 300 and more: Pune and Ahmedabad",
      blocks: [
        p("**Pune** is about 300 km away. The route passes Thane and the Mumbai to Pune expressway, and seven hours is realistic. Leave very early to clear Thane before the offices open."),
        p("**Ahmedabad** is around 340 km up the highway, or six to seven hours. Two people will find the train faster and cheaper. Five people with bags, or a patient who cannot climb station stairs, will find the car worth it. On such distances we plan a proper meal halt, and we do not allow one driver to go there and back without rest."),
      ],
    },
    {
      heading: "Borders, permits and who pays the tax",
      blocks: [
        p("Around Vapi, a taxi can pass through Gujarat, Maharashtra and the union territory in one afternoon. Commercial vehicles may need a permit or pay a state entry tax for that. The passenger does not have to arrange anything, but the cost has to sit somewhere."),
        ol(
          "Tell us every place you intend to visit, even a short stop.",
          "Ask whether entry tax is inside the quote.",
          "Keep photo identity with each adult.",
          "Do not switch to a private white-plate car because it is cheaper. In an accident or a check, you may be left without cover."
        ),
        p("A yellow number plate with black letters tells you that the vehicle is registered as a taxi."),
      ],
    },
    {
      heading: "Paying one way or both ways",
      blocks: [
        table(
          ["Your trip", "Ask for", "Because"],
          [
            ["Flight from Mumbai, back after a month", "One way, twice", "The car cannot wait"],
            ["Day in Surat for treatment", "Return", "Finish time is unknown"],
            ["Weekend in Daman", "Two drops", "You will not need a car on the beach"],
            ["Shirdi with parents", "Return with night halt", "Same driver, same seats"],
            ["Moving to Pune", "One way", "Nobody is coming back"],
          ],
          "Mumbai and Surat are popular directions, so one-way prices are often better there than for remote places."
        ),
        p("Whichever you choose, get the amount by message. A figure shouted over a bad phone line helps nobody."),
      ],
    },
    {
      heading: "The person at the wheel",
      blocks: [
        p("A car is only as good as its driver. Before the trip, you receive his name, phone number and the vehicle's number. Match the plate before you sit in."),
        p("He should drive within the limit, keep off the phone and stop when you ask at a safe place. In return, let him rest after four hours, eat on time and refuse a shortcut that he does not trust. Most speak Hindi, and many understand Gujarati. If you need an English speaking driver, ask early and we will try."),
        p("Something not right? Tell the office during the ride and not a week later, so that it can be put right while it matters."),
      ],
    },
    {
      heading: "Rain, heat and mango season",
      blocks: [
        p("**June to September:** Vapi gets very heavy rain. Underpasses flood, the Damanganga rises and the highway slows. Add an hour to any airport plan. Dudhni, Dharampur and Saputara are beautiful, but follow local warnings."),
        p("**October to February:** the easy months. Beaches are pleasant and weekends in Daman are packed, above all around New Year."),
        p("**March to May:** hot and humid by the coast. Travel early, then stop for mangoes in Valsad. A crate fits nicely between two suitcases, if you remembered to choose the bigger car."),
      ],
    },
    {
      heading: "Three loops that bring you home the same night",
      blocks: [
        p("These use one car for the whole day and avoid driving the same road twice where possible."),
        h3("The family loop"),
        p("Silvassa for the lion safari at opening time, lunch in town, a rest, then Jampore beach for sunset. Roughly 75 km in all."),
        h3("The quiet loop"),
        p("Udvada in the morning, a Parsi lunch, Pardi fort for the view and Tithal for the evening. Roughly 90 km. Good for grandparents, as there is little walking apart from the fort, which they can skip."),
        h3("The green loop"),
        p("Silvassa, Dudhni and back between July and October, with a flask of tea and spare socks. Roughly 110 km. Turn back by four, since the hill road has few lights."),
        p("Ask for an eight or ten hour package and give us the whole list. The driver may suggest reversing the order to avoid a festival crowd or a truck queue."),
      ],
    },
    {
      heading: "Should you take the train instead?",
      blocks: [
        p("Sometimes, yes. Alone, with a backpack, going from Vapi to Borivali or Surat station, the train is quick and costs very little. We would take it ourselves."),
        p("The cab wins with three or more people, with heavy bags, at odd hours, for older parents and for any address far from a station. The bullet train station near Vapi is still being built, so do not plan around it until services are announced."),
        p("You can also mix the two: train to Vapi, and a taxi from the platform to Silvassa or Daman."),
      ],
    },
    {
      heading: "Cab booking in Vapi, step by step",
      blocks: [
        ol(
          "Message or ring **+91-9792-000-555** with both addresses, the date and the time.",
          "Say how many people and how many large bags.",
          "Read the reply: car, amount, what is included, what is not.",
          "Pay the 15% advance to hold the car.",
          "Get the driver's details before departure and save his number."
        ),
        p("Everyone claims to be the best taxi service in Vapi. Judge by three simple things: a clear written fare, a commercial plate and a phone that is answered at night. Test us on all three before you pay."),
        p("Need a car within two hours? Please ring, because a message may be read too late. If nothing suitable is free, we will tell you at once."),
      ],
    },
  ],
  faqs: [
    { question: "How far is Mumbai airport from Vapi by taxi?", answer: "About 162 km. The drive takes around three and a half hours, and four or more during evening traffic or heavy rain." },
    { question: "What is the Mumbai to Vapi taxi price?", answer: "On a 325 km return basis, the distance charge is about ₹3,575 by sedan, ₹5,200 by SUV and ₹6,500 by Innova Crysta. Toll, taxes and parking are extra, and one-way rides are quoted separately." },
    { question: "How much does a Vapi to Daman taxi cost?", answer: "Daman is just 12 km away, so the ride is priced as a fixed drop or as a half day or full day hire. Share your hotel name to get the exact amount." },
    { question: "How long does Vapi to Silvassa take?", answer: "Thirty minutes to an hour for 18 km, depending on truck traffic and factory shift times." },
    { question: "What is the Surat to Vapi taxi fare?", answer: "For the 230 km round trip, distance works out to ₹2,530 by sedan, ₹3,680 by SUV and ₹4,600 by Innova Crysta, plus toll and allowances." },
    { question: "Which airport is closest to Vapi?", answer: "Surat airport, about 125 km away, is the closest of the main options. Mumbai airport is about 162 km and has many more flights." },
    { question: "Can I bring alcohol from Daman to Vapi in a cab?", answer: "No. Gujarat is a dry state, and bringing liquor in without a valid permit is an offence. Our drivers will not carry it." },
    { question: "Can I visit Daman and Silvassa on the same day?", answer: "Yes. Start with Silvassa in the morning, have lunch and reach Daman for sunset. Book a full day car and mention both places." },
    { question: "Do you offer Borivali to Vapi cabs?", answer: "Yes, from Borivali and nearby suburbs such as Kandivali, Mira Road and Vasai. The distance is about 145 km from Borivali." },
    { question: "Is one way taxi available from Vapi to Mumbai?", answer: "Yes. The fare depends on the car, the time and your drop area, and it is confirmed in writing before you travel." },
    { question: "What is the taxi fare from Vapi station to Daman?", answer: "It is a fixed drop price that depends on your hotel area, the car and the hour. Send your train number and hotel name, and we confirm the amount before you arrive." },
    { question: "Is there a shared taxi from Vapi to Mumbai?", answer: "We do not sell single seats. The whole car is yours, so three or four people travelling together can split one fare." },
    { question: "Can I book a cab from Mumbai airport to Silvassa?", answer: "Yes. The distance is about 160 km, or three and a half to four hours. Send your flight number and the address in Silvassa." },
    { question: "Can non-Parsis visit Udvada?", answer: "Everyone can visit the village, its lanes and the information centre. Only Zoroastrians may enter the fire temple." },
    { question: "Do you send cars to factories in Vapi GIDC and Sarigam?", answer: "Yes, for single visits and full days. Send the plot number, phase and gate contact while booking." },
    { question: "Which car is right for six people going to Mumbai airport?", answer: "An Innova Crysta if the bags are few. With six large suitcases, take a Tempo Traveller or two cars." },
    { question: "How early should I book a taxi in Vapi?", answer: "One day ahead is enough for most trips. For long weekends, December flights and Navratri, book a week before." },
  ],
}

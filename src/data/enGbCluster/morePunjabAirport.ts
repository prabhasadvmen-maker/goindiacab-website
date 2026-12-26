import { p, h3, ol, table, type ClusterPage } from "@/src/data/enUsCluster/types"

type More = Pick<ClusterPage, "sections" | "faqs">

export const morePunjab: More = {
  sections: [
    {
      heading: "Knowing your part of Punjab helps the plan",
      blocks: [
        p("British Punjabi families often describe home by region, not postcode, and the region changes the best way to get there. **Doaba**, the land between the Beas and the Sutlej, takes in Jalandhar, Hoshiarpur, Kapurthala and Nawanshahr, and is where a great many UK families trace their roots. **Majha** covers Amritsar, Tarn Taran and Gurdaspur, further north. **Malwa**, south of the Sutlej, includes Ludhiana, Moga, Barnala, Sangrur, Patiala and Bathinda."),
        table(
          ["Region", "Typical towns", "Route from Delhi"],
          [
            ["Doaba", "Jalandhar, Phagwara, Nakodar, Hoshiarpur", "NH-44 through Ambala and Ludhiana"],
            ["Majha", "Amritsar, Tarn Taran, Batala", "NH-44 to Jalandhar, then onwards north"],
            ["Eastern Malwa", "Ludhiana, Khanna, Patiala", "NH-44 to Rajpura or Ludhiana"],
            ["Southern Malwa", "Bathinda, Sangrur, Barnala", "Usually through Haryana, not via Ambala"],
          ],
          "The driver picks the road on the day according to traffic and works."
        ),
        p("If your village is in southern Malwa, do not assume the Grand Trunk Road is quickest. Routes through Rohtak or Jind can be shorter to Bathinda and Mansa. Send the pin and let the distance decide."),
      ],
    },
    {
      heading: "A sample arrival day, hour by hour",
      blocks: [
        p("Here is how a typical day might run for a family of four leaving London in the evening and landing in Delhi mid-morning. It is an illustration, not a timetable."),
        table(
          ["Approx. time in India", "What happens"],
          [
            ["10:00", "Touchdown at Terminal 3"],
            ["11:15", "Bags collected, meet the driver, load the car"],
            ["11:30", "Leave the airport and cross to the northern highway"],
            ["13:30", "Lunch stop near Murthal or Panipat"],
            ["15:30", "Tea and leg stretch around Ambala"],
            ["18:00", "Arrive Jalandhar area; village lane by daylight if the season allows"],
          ],
          "Winter daylight is short, and fog or traffic can push everything later."
        ),
        p("Tell relatives a window rather than a time. A promise of six o'clock that becomes nine leaves a cold dinner and worried phone calls. A message from Ambala gives everyone a far better estimate."),
      ],
    },
    {
      heading: "Arranging the car for relatives from Britain",
      blocks: [
        p("Sons and daughters in the UK often book on behalf of parents or grandparents who are travelling alone or are already in India. That works well with a little preparation."),
        p("Give us two numbers: yours, and one that the traveller or an Indian relative will definitely answer. Spell the lead name as it should appear on the sign. Tell us if the passenger does not use WhatsApp, speaks only Punjabi, or needs extra time walking. Forward the driver's details to them on paper or by text, not only in a family group they may not check."),
        p("For a parent living in the village who needs a ride **to** Delhi for a flight back to Britain, the same applies in reverse. Confirm the pickup time the evening before, and ask someone to check that the cases are under the airline's weight limit before they are loaded."),
      ],
    },
    {
      heading: "Toll roads, state borders and why the quote has lines",
      blocks: [
        p("The drive crosses from Delhi into Haryana and then into Punjab. Commercial vehicles such as taxis pay **toll** at plazas along the highway and, where it applies, a state entry tax. These are real costs, not extras invented on the day, and they differ by vehicle."),
        p("A clear quote states which of them are included. If they are listed as extra, ask for an estimate and keep the receipts the driver gives you. Night charges apply only if your quote says so and the drive falls within the stated hours."),
      ],
    },
  ],
  faqs: [
    { question: "Can relatives in the UK book a taxi for parents arriving alone?", answer: "Yes. Send the traveller's flight details, the name for the sign, your number and a local contact, and tell us of any language or mobility needs." },
    { question: "Which road goes to Bathinda from Delhi?", answer: "It is often quicker through Haryana than via Ambala. The driver chooses the route on the day; share your exact destination." },
  ],
}

export const moreAirport: More = {
  sections: [
    {
      heading: "Before you leave Britain: an arrival checklist",
      blocks: [
        table(
          ["When", "Task"],
          [
            ["6–8 weeks before", "Check passport validity and visa or OCI status"],
            ["2–3 weeks before", "Book hotel and car; ask a travel clinic about health advice"],
            ["1 week before", "Sort roaming or eSIM; save our number with +91"],
            ["Day before", "Print confirmation; check the terminal and flight time"],
            ["On board", "Fill in any arrival form required; keep hotel address handy"],
          ],
          "Timings are suggestions; visa processing can take longer."
        ),
        p("British passports generally need to be valid for at least six months from arrival for an Indian visa, with blank pages for stamps. Check the current requirement on the official visa portal and the UK government's travel advice, since rules change and we are a transport company, not a visa agent."),
      ],
    },
    {
      heading: "Flying from Manchester, Birmingham or Scotland",
      blocks: [
        p("Not every British traveller starts at Heathrow. From Manchester, Birmingham, Newcastle, Edinburgh or Glasgow the usual way is one change in the Gulf or a European hub, which shifts your Delhi arrival to a different hour from the London nonstops. Always send the flight number of the final leg."),
        p("A missed connection is more likely with a short layover, especially in winter when UK and European airports have their own weather troubles. If you are rebooked, tell us from the transit airport. A message sent over lounge Wi-Fi saves a driver waiting for a flight you are not on."),
        p("Some long-haul tickets route through Mumbai or another Indian city. In that case you may complete immigration before Delhi, and arrive at the domestic side. The meeting point is different, so it matters that we know."),
      ],
    },
    {
      heading: "What the drive into town is like",
      blocks: [
        p("The first ten minutes are calm: broad roads, hotel towers around Aerocity and clear signs in English. Then Delhi arrives. Lanes are treated as suggestions, horns are used as a greeting and motorbikes slip through gaps a London cyclist would not attempt."),
        p("It looks chaotic and mostly flows. Keep your seat belt on in the back too. If the driving feels too brisk, say 'slowly, please'; the request is perfectly normal. At traffic lights, people may tap on the window selling things or asking for money. Keeping the window up and giving a polite shake of the head is enough."),
        p("In winter you may notice hazy air and a smoky smell. Ask the driver to keep the windows closed and the air on recirculate if you have asthma."),
      ],
    },
    {
      heading: "Hotel check-in problems, and how the car helps",
      blocks: [
        p("A 6 am arrival with a 2 pm check-in is a familiar gap. Choices include booking the previous night, paying for early check-in, leaving bags at reception and going for breakfast, or using a day package for a gentle drive until the room is ready."),
        p("If the hotel is in a narrow lane, as some in Paharganj and Karol Bagh are, the car may have to stop at the end of it. Ask the hotel about vehicle access before booking, particularly if you have heavy cases or limited mobility."),
        p("Should the hotel turn out to be unsuitable, the driver can take you to another one that you choose and have contacted. Be wary of anyone, anywhere, who insists on picking the replacement for you."),
      ],
    },
    {
      heading: "Onward by train or domestic flight",
      blocks: [
        p("Some visitors connect from Terminal 3 to a train at **New Delhi** or **Hazrat Nizamuddin**, or to a domestic flight from Terminal 1 or 2. Leave generous time. Three hours between landing and a train is risky once immigration queues are counted; a later service is wiser."),
        table(
          ["Connection", "Sensible gap after scheduled landing"],
          [
            ["Domestic flight, separate ticket", "5 hours or more"],
            ["Train from New Delhi", "4–5 hours"],
            ["Car to Agra or Jaipur", "No fixed deadline"],
          ],
          "Cautious planning figures, not guarantees."
        ),
        p("This is one reason some families prefer to keep going by car: there is no connection to miss. Compare the fare with the train or flight, including taxis at both ends."),
      ],
    },
    {
      heading: "Lost something in the car?",
      blocks: [
        p("It happens: a passport wallet on the seat, a phone in the door pocket, a child's rabbit under the chair. Message us at once with the booking name and time. The sooner the driver knows, the easier it is to check before the next job."),
        p("For a lost or stolen passport, report it to the police and contact the British High Commission in New Delhi about an emergency travel document. Keep a photocopy and a phone photo of the photo page and visa separately from the original."),
      ],
    },
  ],
  faqs: [
    { question: "Do flights from Manchester arrive at the same terminal?", answer: "International connections normally arrive at Terminal 3, but check your ticket. If you connect through another Indian city you may arrive at a domestic terminal." },
    { question: "Can the car take me to New Delhi railway station?", answer: "Yes. Leave a generous gap between landing and the train, and tell us the departure time." },
    { question: "What if my hotel room is not ready?", answer: "Arrange early check-in with the hotel, leave bags at reception, or book a day package to use the time." },
    { question: "What should I do if I leave something in the taxi?", answer: "Message us immediately with your name and journey time so the driver can check the car." },
  ],
}

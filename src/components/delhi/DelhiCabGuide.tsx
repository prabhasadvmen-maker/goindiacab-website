// Price list, checklist and local tips for /cab-service-in-delhi (moved from the old best-cab page, which now redirects here).
// Local packages: same rates as the Delhi locality pages.
const localPackages = [
  { car: "Wagon-R / Santro", seats: "3+1", p80: "₹1,600", p100: "₹2,000", extra: "₹10/km" },
  { car: "Dzire / Etios (Sedan)", seats: "4+1", p80: "₹2,000", p100: "₹2,400", extra: "₹12/km" },
  { car: "Maruti Ertiga (SUV)", seats: "6+1", p80: "₹2,500", p100: "₹3,000", extra: "₹15/km" },
  { car: "Toyota Innova", seats: "6+1", p80: "₹3,000", p100: "₹3,500", extra: "₹18/km" },
  { car: "Innova Crysta", seats: "6+1", p80: "₹3,500", p100: "₹4,000", extra: "₹20/km" },
  { car: "Innova Hycross", seats: "6+1", p80: "₹3,800", p100: "₹4,300", extra: "₹22/km" },
  { car: "Tempo Traveller", seats: "12", p80: "₹5,500", p100: "₹6,000", extra: "₹25/km" },
  { car: "Tempo Traveller", seats: "16", p80: "₹6,000", p100: "₹6,800", extra: "₹28/km" },
  { car: "Tempo Traveller", seats: "20", p80: "₹7,800", p100: "₹8,500", extra: "₹40/km" },
];

export function DelhiCabGuide() {
  return (
    <>
            <section id="price-list" className="scroll-mt-24 space-y-8">
              <h2 className="text-xl md:text-2xl font-semibold text-gray-900">Delhi Cab Price List</h2>
              <div>
                <h3 className="text-lg font-semibold text-gray-900 mb-3">Local taxi packages inside Delhi</h3>
                <p className="mb-4 text-sm">
                  Use these for shopping, office visits, hospital trips, weddings or sightseeing within Delhi NCR. The car
                  and driver stay with you for the whole package.
                </p>
                <div className="overflow-x-auto rounded-2xl border border-gray-200">
                  <table className="w-full text-sm">
                    <thead className="bg-primary text-white">
                      <tr>
                        <th scope="col" className="px-4 py-3 text-left font-semibold">Vehicle</th>
                        <th scope="col" className="px-4 py-3 text-left font-semibold">Seats</th>
                        <th scope="col" className="px-4 py-3 text-left font-semibold">8 Hrs / 80 Km</th>
                        <th scope="col" className="px-4 py-3 text-left font-semibold">10 Hrs / 100 Km</th>
                        <th scope="col" className="px-4 py-3 text-left font-semibold">Extra Km</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-100">
                      {localPackages.map((p) => (
                        <tr key={p.car + p.seats} className="even:bg-gray-50">
                          <td className="px-4 py-3 font-semibold text-gray-900">{p.car}</td>
                          <td className="px-4 py-3">{p.seats}</td>
                          <td className="px-4 py-3 font-semibold text-primary">{p.p80}</td>
                          <td className="px-4 py-3 font-semibold text-primary">{p.p100}</td>
                          <td className="px-4 py-3">{p.extra}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

              <div className="grid sm:grid-cols-2 gap-4">
                <div className="rounded-2xl border border-gray-200 p-5">
                  <h3 className="font-semibold text-gray-900 mb-3">Included in the fare</h3>
                  <ul className="space-y-2 text-sm">
                    {["AC vehicle and fuel", "Professional driver", "Kilometres and hours of the package", "Pickup from your address in Delhi"].map((x, i) => (
                      <li key={x} className="flex gap-2"><span className="w-6 h-6 rounded-full bg-primary text-white text-xs font-bold flex items-center justify-center shrink-0">{i + 1}</span>{x}</li>
                    ))}
                  </ul>
                </div>
                <div className="rounded-2xl border border-gray-200 p-5">
                  <h3 className="font-semibold text-gray-900 mb-3">Charged as per actuals or quoted separately</h3>
                  <ul className="space-y-2 text-sm">
                    {["Toll tax and parking", "State entry tax (Himachal, Uttarakhand, J&K, Rajasthan)", "Driver night allowance on multi-day trips", "Night charge for 10 PM – 6 AM driving, if applicable", "GST as applicable"].map((x, i) => (
                      <li key={x} className="flex gap-2"><span className="w-6 h-6 rounded-full bg-primary text-white text-xs font-bold flex items-center justify-center shrink-0">{i + 1}</span>{x}</li>
                    ))}
                  </ul>
                </div>
              </div>
              <p className="text-xs text-gray-500">All prices are indicative and confirmed in writing at booking.</p>
            </section>

            {/* ── How to choose ── */}
            <section>
              <h2 className="text-xl font-semibold text-gray-900 mb-4">How to choose the best cab in Delhi: a 7-point checklist</h2>
              <p className="mb-4">
                Whichever company you book with, these checks will save you money and stress. We follow every one of
                them, and you should expect the same from any operator.
              </p>
              <ol className="space-y-3">
                {[
                  ["Ask for the total, not just the per-km rate.", "A low per-km rate can hide a high minimum distance, driver allowance or night charge. Compare the final amount."],
                  ["Confirm who pays tolls and parking.", "On the Delhi–Agra Yamuna Expressway or the Delhi–Jaipur route, tolls add a noticeable amount. Know beforehand."],
                  ["Match the car to your luggage.", "A Dzire boot fits two large suitcases. Four people with four suitcases need an Ertiga or bigger."],
                  ["Check the cab is commercially registered.", "Taxis in India carry yellow number plates and an all-India or state tourist permit for outstation travel."],
                  ["Get driver details before pickup.", "Name, mobile number and vehicle number should reach you in advance, especially for early-morning airport drops."],
                  ["Plan around Delhi traffic.", "Allow extra time between 8–11 AM and 5–9 PM, and leave for IGI Airport at least three hours before an international flight."],
                  ["Read the cancellation terms.", "Know what happens if your plans change before you pay any advance."],
                ].map(([t, d], i) => (
                  <li key={t} className="flex gap-3">
                    <span className="w-7 h-7 rounded-full bg-primary text-white text-xs font-bold flex items-center justify-center shrink-0">{i + 1}</span>
                    <p><strong className="text-gray-900">{t}</strong> {d}</p>
                  </li>
                ))}
              </ol>
            </section>

            {/* ── Local tips ── */}
            <section>
              <h2 className="text-xl font-semibold text-gray-900 mb-4">Local tips for a smoother cab ride in Delhi</h2>
              <ul className="space-y-3">
                {[
                  "Terminal 1 handles domestic flights of several low-cost airlines, while Terminal 3 handles most international and many domestic flights. Check your ticket and tell the driver the exact terminal.",
                  "During winter (December to January) fog can slow highway travel early in the morning. For trips to Agra, Jaipur or Chandigarh, starting after 8 AM is usually safer.",
                  "Hill routes to Shimla, Mussoorie and Nainital get crowded on long weekends. Leaving Delhi before 6 AM avoids most of the traffic at the city exits.",
                  "When air quality is poor, Delhi may restrict certain older diesel vehicles. Our team checks current rules and assigns a vehicle that is allowed to run.",
                  "Carry a printed or digital ID for every traveller; hotels and some state check-posts ask for it.",
                ].map((x, i) => (
                  <li key={x} className="flex gap-2"><span className="w-6 h-6 rounded-full bg-primary text-white text-xs font-bold flex items-center justify-center shrink-0">{i + 1}</span><span>{x}</span></li>
                ))}
              </ul>
            </section>
    </>
  );
}

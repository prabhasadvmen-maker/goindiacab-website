// Delhi to Agra rate list, priced by the same API that prices a booking, so the page never quotes its own numbers.
const API = process.env.NEXT_PUBLIC_API_URL || "https://api.goindiacab.com";
const FROM = "New Delhi, Delhi";
const TO = "Agra, Uttar Pradesh";
const HOUR = { next: { revalidate: 3600 } };

type Vehicle = { id: string; name: string; seats: number; imageUrl?: string };
type Fare = { total: number; perKmAfter: number };

export type AgraRates = {
  distanceKm: number;
  rows: (Vehicle & { oneway: Fare; roundtrip: Fare })[];
};

async function getJson<T>(path: string, body?: object): Promise<T> {
  const res = await fetch(`${API}${path}`, body ? { ...HOUR, method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) } : HOUR);
  if (!res.ok) throw new Error(`${path} failed with ${res.status}`);
  return res.json();
}

/** Returns null when the API cannot be reached; the page then simply leaves the list out. */
export async function getAgraRates(): Promise<AgraRates | null> {
  return getRouteRates(FROM, TO);
}

/** Same pricing for any pair of places. */
export async function getRouteRates(FROM: string, TO: string): Promise<AgraRates | null> {
  try {
    const { distanceKm } = await getJson<{ distanceKm: number }>(`/api/distance?${new URLSearchParams({ from: FROM, to: TO })}`);
    const { vehicles } = await getJson<{ vehicles: Vehicle[] }>("/api/fare/vehicles");
    const price = (vehicleType: string, tripType: string) =>
      getJson<Fare>("/api/fare/calculate", { vehicleType, distanceKm, tripType, days: 1, from: FROM, to: TO });
    const rows = await Promise.all(
      vehicles.map(async (v) => ({ ...v, name: v.name.trim(), oneway: await price(v.id, "oneway"), roundtrip: await price(v.id, "roundtrip") })),
    );
    return { distanceKm, rows };
  } catch {
    return null;
  }
}

const rupees = (n: number) => `₹${n.toLocaleString("en-IN")}`;

export function AgraRateList({ rates, from = "New Delhi", to = "Agra" }: { rates: AgraRates; from?: string; to?: string }) {
  return (
    <section id="rate-list" className="scroll-mt-28">
      <h2 className="text-xl sm:text-2xl font-semibold text-dark mb-2">{from} to {to} Cab Rate List</h2>
      <p className="text-sm text-gray-text mb-5">Estimated fares for about {rates.distanceKm} km from {from} to {to}, including driver allowance and GST.</p>
      <div className="overflow-x-auto rounded-2xl border border-border">
        <table className="w-full text-sm text-left">
          <thead className="bg-primary text-white">
            <tr>
              <th className="px-4 py-3 font-black">Vehicle</th>
              <th className="px-4 py-3 font-black">Seats</th>
              <th className="px-4 py-3 font-black">One Way</th>
              <th className="px-4 py-3 font-black">Round Trip (same day)</th>
            </tr>
          </thead>
          <tbody>
            {rates.rows.map((r) => (
              <tr key={r.id} className="border-t border-border even:bg-gray-50">
                <td className="px-4 py-3 font-bold text-dark">{r.name}</td>
                <td className="px-4 py-3">{r.seats}</td>
                <td className="px-4 py-3 whitespace-nowrap">
                  <span className="font-black text-dark">{rupees(r.oneway.total)}</span>
                  <span className="block text-xs text-gray-text">₹{r.oneway.perKmAfter}/km</span>
                </td>
                <td className="px-4 py-3 whitespace-nowrap">
                  <span className="font-black text-dark">{rupees(r.roundtrip.total)}</span>
                  <span className="block text-xs text-gray-text">₹{r.roundtrip.perKmAfter}/km</span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="text-xs text-gray-text mt-3">Tolls, parking and state taxes may be extra. The final fare depends on your exact pickup and drop points and is shown before you pay.</p>
    </section>
  );
}

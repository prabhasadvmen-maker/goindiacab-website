import { inline } from "@/src/components/agra/AgraClusterPage"
import { TRIP_LINKS, TRIP_LINK_HEADINGS } from "@/src/data/clusterTripLinks"

/** Closing paragraph with links to the sister guides that the page text does not mention. Renders nothing when there is none. */
export function ClusterTripLinks({ path }: { path: string }) {
  const text = TRIP_LINKS[path]
  if (!text) return null
  return (
    <section className="mb-12">
      <h2 className="text-xl font-semibold text-gray-900 mb-4">{TRIP_LINK_HEADINGS[path.slice(1, 6)] ?? TRIP_LINK_HEADINGS[path.slice(1, 3)] ?? TRIP_LINK_HEADINGS.en}</h2>
      <p className="mb-4">{inline(text, "trip")}</p>
    </section>
  )
}

import { AgraClusterPage, clusterMetadata } from "@/src/components/agra/AgraClusterPage"

const SLUG = "delhi-to-agra-route-map"

export const metadata = clusterMetadata(SLUG)

export default function Page() {
  return <AgraClusterPage slug={SLUG} />
}

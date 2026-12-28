import { TempoNetwork } from "@/src/components/delhi/TempoNetwork"
import { AgraClusterPage, clusterMetadata } from "@/src/components/agra/AgraClusterPage"

const SLUG = "delhi-to-agra-tempo-traveller"

export const metadata = clusterMetadata(SLUG)

export default function Page() {
  return (
    <>
      <AgraClusterPage slug={SLUG} />
      <TempoNetwork current="/delhi-to-agra-tempo-traveller" wide />
    </>
  )
}

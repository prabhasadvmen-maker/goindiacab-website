import { TempoNetwork } from "@/src/components/delhi/TempoNetwork"
import { CharDhamLongPage, longPageMetadata } from "@/src/components/charDham/CharDhamLongPage"
import { config } from "./data"

// Rates come from the admin fare zones; re-read at most once an hour.
export const revalidate = 3600

export function generateMetadata() {
  return longPageMetadata(config)
}

export default function Page() {
  return (
    <>
      <CharDhamLongPage c={config} />
      <TempoNetwork current="/dehradun-to-char-dham-tempo-traveller" wide />
    </>
  )
}

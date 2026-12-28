import { TempoNetwork } from "@/src/components/delhi/TempoNetwork"
import { CharDhamPage, charDhamMetadata } from "@/src/components/charDham/CharDhamPage"

const SLUG = "char-dham-yatra-tempo-traveller"

// Rates on this page come from the admin fare zones; re-read at most once an hour.
export const revalidate = 3600

export async function generateMetadata() {
  return charDhamMetadata(SLUG)
}

export default async function Page() {
  return (
    <>
      <CharDhamPage slug={SLUG} />
      <TempoNetwork current="/char-dham-yatra-tempo-traveller" wide />
    </>
  )
}
